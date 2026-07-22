import type { NextFunction, Request, Response } from 'express';

type LogMeta = Record<string, unknown>;

function writeLog(level: 'INFO' | 'WARN' | 'ERROR' | 'DEBUG', message: string, meta?: LogMeta): void {
  const payload = {
    timestamp: new Date().toISOString(),
    level,
    message,
    ...(meta ? { meta } : {})
  };

  const line = JSON.stringify(payload);

  if (level === 'ERROR') {
    console.error(line);
    return;
  }

  console.log(line);
}

export const logger = {
  info: (message: string, meta?: LogMeta): void => writeLog('INFO', message, meta),
  warn: (message: string, meta?: LogMeta): void => writeLog('WARN', message, meta),
  error: (message: string, meta?: LogMeta): void => writeLog('ERROR', message, meta),
  debug: (message: string, meta?: LogMeta): void => writeLog('DEBUG', message, meta)
};

export function requestLogger(req: Request, res: Response, next: NextFunction): void {
  const start = Date.now();

  res.on('finish', () => {
    const durationMs = Date.now() - start;
    logger.info('HTTP request completed', {
      method: req.method,
      path: req.originalUrl,
      statusCode: res.statusCode,
      durationMs,
      ip: req.ip
    });
  });

  next();
}
