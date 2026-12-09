import type { NextFunction, Request, Response } from 'express';

export interface ApiErrorPayload {
  readonly error: string;
  readonly message: string;
}

export class HttpError extends Error {
  public readonly statusCode: number;

  constructor(statusCode: number, message: string) {
    super(message);
    this.name = 'HttpError';
    this.statusCode = statusCode;
  }
}

export function notFoundHandler(req: Request, res: Response<ApiErrorPayload>): void {
  res.status(404).json({
    error: 'NOT_FOUND',
    message: `Route ${req.method} ${req.originalUrl} was not found.`,
  });
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response<ApiErrorPayload>,
  _next: NextFunction,
): void {
  const statusCode = err instanceof HttpError ? err.statusCode : 500;
  const message =
    err instanceof HttpError
      ? err.message
      : 'An unexpected internal server error occurred.';

  if (statusCode >= 500) {
    console.error('[HTTP] Unhandled server error:', err);
  }

  res.status(statusCode).json({
    error: statusCode >= 500 ? 'INTERNAL_SERVER_ERROR' : 'REQUEST_ERROR',
    message,
  });
}
