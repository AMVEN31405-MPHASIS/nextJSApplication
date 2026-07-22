import type { NextFunction, Request, Response } from 'express';

import { AppError } from '@/core/errors/app-error';
import { logger } from '@/core/logger/logger';
import { sendError } from '@/shared/response/response-wrapper';

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  void _next;

  const isAppError = err instanceof AppError;
  const statusCode = isAppError ? err.statusCode : 500;
  const errorCode = isAppError ? err.code : 'INTERNAL_SERVER_ERROR';
  const details = isAppError ? err.details : undefined;

  logger.error('Request failed', {
    message: err.message,
    stack: err.stack,
    statusCode,
    errorCode
  });

  sendError(res, err.message || 'Internal Server Error', statusCode, errorCode, details);
}
