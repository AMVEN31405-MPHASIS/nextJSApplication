import type { TokenPayload } from '@/core/security/jwt.helper';

declare global {
  namespace Express {
    interface Request {
      user?: TokenPayload;
    }
  }
}

export {};
