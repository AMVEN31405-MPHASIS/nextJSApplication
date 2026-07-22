import type { Response } from 'express';

export interface ApiSuccessResponse<T> {
  success: true;
  message: string;
  data: T;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  errorCode?: string;
  details?: unknown;
}

export function sendSuccess<T>(res: Response, message: string, data: T, statusCode = 200): Response {
  const payload: ApiSuccessResponse<T> = {
    success: true,
    message,
    data
  };

  return res.status(statusCode).json(payload);
}

export function sendError(
  res: Response,
  message: string,
  statusCode = 500,
  errorCode?: string,
  details?: unknown
): Response {
  const payload: ApiErrorResponse = {
    success: false,
    message,
    ...(errorCode ? { errorCode } : {}),
    ...(details ? { details } : {})
  };

  return res.status(statusCode).json(payload);
}
