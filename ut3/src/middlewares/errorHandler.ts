import type { NextFunction, Request, Response } from 'express';

import { env } from '../config/env.js';
import { AppError } from '../errors/AppError.js';
import { AppErrorDescription } from '../errors/AppErrorDescription.js';

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction,
): void {
  const isProduction = env.NODE_ENV === 'production';

  // Ejercicio 3: controlar los mensajes de depuración.
  if (env.DEPURACION === 1) {
    console.log('[errorHandler]', req.requestId, err.message);
  }

  // Los console.error deben ejecutarse siempre.
  console.error(
    JSON.stringify({
      requestId: req.requestId,
      error: err.message,
      stack: isProduction ? undefined : err.stack,
    }),
  );

  // Ejercicio 1: gestionar el nuevo tipo de error.
  if (err instanceof AppErrorDescription) {
    res.status(err.statusCode).json({
      error: err.code ?? 'ERROR',
      message: err.message,
    });
    return;
  }

  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      error: err.code ?? 'ERROR',
      message: err.message,
    });
    return;
  }

  if (err instanceof SyntaxError && 'body' in err) {
    res.status(400).json({
      error: 'INVALID_JSON',
      message: 'Request body is not valid JSON',
    });
    return;
  }

  res.status(500).json({
    error: 'INTERNAL_ERROR',
    message: isProduction
      ? 'An unexpected error occurred'
      : err.message,
  });
}