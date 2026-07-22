import type { NextFunction, Request, Response } from 'express';

import { NotFoundError } from '@/core/errors/app-error';

export function notFoundHandler(req: Request, _res: Response, next: NextFunction): void {
  next(new NotFoundError(`Route not found: ${req.originalUrl}`));
}
