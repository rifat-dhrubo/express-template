import { Router } from 'express';

import { getHealthStatus } from './health.service.js';

const healthRouter = Router();

healthRouter.get('/', (_req, res) => {
  res.status(200).json(getHealthStatus());
});

export { healthRouter };
