import jwt, { type SignOptions } from 'jsonwebtoken';

import { env } from '@/config/env';
import { UnauthorizedError } from '@/core/errors/app-error';

export interface TokenPayload {
  sub: string;
  email?: string;
  role?: string;
}

export function signAccessToken(payload: TokenPayload, options?: SignOptions): string {
  const signOptions: SignOptions = {
    expiresIn: env.jwtExpiresIn as SignOptions['expiresIn'],
    ...options
  };

  return jwt.sign(payload, env.jwtSecret, signOptions);
}

export function verifyAccessToken(token: string): TokenPayload {
  try {
    return jwt.verify(token, env.jwtSecret) as TokenPayload;
  } catch {
    throw new UnauthorizedError('Invalid or expired token');
  }
}
