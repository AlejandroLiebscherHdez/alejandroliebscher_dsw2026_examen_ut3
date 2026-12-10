import { env } from '../config/env.js';
import type { Request, Response } from 'express';
export class AppError extends Error {
constructor(
public readonly statusCode: number,
message: string,
public readonly code: string,
public readonly resourceId: string,
) {
super(message);
this.name = 'AppError';
}
}
export function notFound(req: Request, res: Response): void {
  if (env.DEPURACION === 1) {
    console.log('[notFound]', req.requestId, req.method, req.path);
  }
  
  res.status(404).json({
    error: 'NOT_FOUND',
    message: `Route not found: ${req.method} ${req.path}`,
  });
}