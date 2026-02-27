import { AppError } from './app-error.js';

import type { NextFunction, Request, Response } from 'express';

export const notFound = (req: Request, _res: Response, next: NextFunction): void => {
  next(
    new AppError(404, 'NOT_FOUND', 'Resource not found', {
      path: req.originalUrl
    })
  );
};
