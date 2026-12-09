import { Router, type Request, type Response } from 'express';
import { checkDatabaseHealth } from '../db';
import type { HealthResponse } from '../types/health';

export const healthRouter = Router();

healthRouter.get('/health', async (_req: Request, res: Response<HealthResponse>) => {
  const db = await checkDatabaseHealth();

  res.status(200).json({
    status: 'ok',
    db,
    timestamp: new Date().toISOString(),
  });
});
