import { env } from '../config/env.js';

import type { NextFunction, Request, Response } from 'express';

export const openApiAccess = (req: Request, res: Response, next: NextFunction): void => {
  if (env.OPENAPI_PUBLIC) {
    next();
    return;
  }

  res.status(403).json({
    code: 'FORBIDDEN',
    message: 'OpenAPI docs are disabled',
    details: {
      path: req.originalUrl
    }
  });
};
