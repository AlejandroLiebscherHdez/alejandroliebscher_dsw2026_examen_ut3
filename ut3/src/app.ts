// createApp() returns a configured Express application.
// Importing this file MUST NOT open a TCP port — .listen() lives in server.ts.
// Middleware runs in the order it is registered (see Activity 1):
// requestId → logger → express.json → routers → notFound → errorHandler.

import express from 'express';
import type { Application } from 'express';

import { env } from './config/env.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { logger } from './middlewares/logger.js';
import { notFound } from './middlewares/notFound.js';
import { requestId } from './middlewares/requestId.js';
import { articlesRouter } from './routes/articles.js';
import { healthRouter } from './routes/health.js';

export function createApp(): Application {
  const app = express();

  app.use(requestId);
  app.use(logger);
  app.use(express.json());

  // Mostramos el mensaje únicamente con DEPURACION=1.
  app.use((req, _res, next) => {
    if (env.DEPURACION === 1) {
      console.log('[3] JSON procesado', req.requestId, req.body);
    }
    next();
  });

  app.use('/health', healthRouter);
  app.use('/api/v1/articles', articlesRouter);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}