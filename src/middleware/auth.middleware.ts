import type { NextFunction, Request, Response } from 'express';

import { ConflictError, UnauthorizedError } from '@/core/errors/app-error';
import { verifyAccessToken } from '@/security';

interface IdempotencyEntry {
  state: 'pending' | 'completed';
  statusCode: number;
  body: unknown;
  expiresAt: number;
}

const idempotencyStore = new Map<string, IdempotencyEntry>();
const IDEMPOTENCY_TTL_MS = 24 * 60 * 60 * 1000;

function pruneExpiredEntries(): void {
  const now = Date.now();

  for (const [key, entry] of idempotencyStore.entries()) {
    if (entry.expiresAt <= now) {
      idempotencyStore.delete(key);
    }
  }
}

export function authenticateRequest(req: Request, _res: Response, next: NextFunction): void {
  const authHeader = req.get('authorization');

  if (!authHeader?.startsWith('Bearer ')) {
    next(new UnauthorizedError('Authorization token is required'));
    return;
  }

  const token = authHeader.slice('Bearer '.length).trim();

  if (!token) {
    next(new UnauthorizedError('Authorization token is required'));
    return;
  }

  try {
    req.user = verifyAccessToken(token);
    next();
  } catch (error) {
    next(error);
  }
}

export function enforceIdempotency(req: Request, res: Response, next: NextFunction): void {
  const idempotencyKey = req.get('Idempotency-Key') ?? req.get('x-idempotency-key');

  if (!idempotencyKey) {
    next();
    return;
  }

  pruneExpiredEntries();

  const existingEntry = idempotencyStore.get(idempotencyKey);

  if (existingEntry) {
    if (existingEntry.state === 'pending') {
      next(new ConflictError('Idempotency key is already being processed'));
      return;
    }

    res.status(existingEntry.statusCode).json(existingEntry.body);
    return;
  }

  const entry: IdempotencyEntry = {
    state: 'pending',
    statusCode: 200,
    body: {},
    expiresAt: Date.now() + IDEMPOTENCY_TTL_MS
  };

  idempotencyStore.set(idempotencyKey, entry);

  const originalJson = res.json.bind(res);
  const originalSend = res.send.bind(res);

  res.json = ((body: unknown) => {
    entry.statusCode = res.statusCode || 200;
    entry.body = body;
    entry.state = 'completed';
    return originalJson(body);
  }) as typeof res.json;

  res.send = ((body: unknown) => {
    entry.statusCode = res.statusCode || 200;
    entry.body = body;
    entry.state = 'completed';
    return originalSend(body);
  }) as typeof res.send;

  res.on('finish', () => {
    if (entry.state === 'pending') {
      entry.statusCode = res.statusCode || 200;
      entry.state = 'completed';
    }
  });

  next();
}
