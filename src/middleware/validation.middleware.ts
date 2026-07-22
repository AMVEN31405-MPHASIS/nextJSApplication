import type { NextFunction, Request, RequestHandler, Response } from 'express';
import { ZodError, type ZodSchema } from 'zod';

import { ValidationError } from '@/core/errors/app-error';

export function validateRequest<T>(
  schema: ZodSchema<T>,
  target: 'body' | 'query' | 'params' = 'body'
): RequestHandler {
  return (req: Request, _res: Response, next: NextFunction): void => {
    try {
      schema.parse(req[target]);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        next(new ValidationError('Request validation failed', error.flatten()));
        return;
      }

      next(error);
    }
  };
}
