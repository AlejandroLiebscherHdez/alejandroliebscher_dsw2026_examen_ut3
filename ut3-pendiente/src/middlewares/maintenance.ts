import { env } from '../config/env.js';
import type { NextFunction, Request, Response } from 'express';

export function maintenance(req: Request, res: Response, next: NextFunction): void {

  if (env.MANTENIMIENTO === 0) {
    next();
  }
    res.status(503).json({
    error: 'MAINTENANCE',
    message: `Service temporarily unavailable`,
  });
}
