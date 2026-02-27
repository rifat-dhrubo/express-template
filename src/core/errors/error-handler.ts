import { isHttpError } from 'http-errors';
import { z } from 'zod';

import { AppError } from './app-error.js';

import type { NextFunction, Request, Response } from 'express';

interface ValidationDetail {
  field: string;
  message: string;
}

const normalizeZodIssues = (issues: z.ZodIssue[]): ValidationDetail[] => {
  return issues.map((issue) => ({
    field: issue.path.length > 0 ? issue.path.join('.') : 'request',
    message: issue.message
  }));
};

const logError = (req: Request, err: unknown): void => {
  if (err instanceof Error) {
    console.error(`[${req.method} ${req.originalUrl}] ${err.stack ?? err.message}`);
    return;
  }

  console.error(`[${req.method} ${req.originalUrl}] Non-error thrown`, err);
};

export const errorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction
): void => {
  void _next;
  logError(req, err);

  if (err instanceof z.ZodError) {
    res.status(422).json({
      code: 'VALIDATION_ERROR',
      message: 'Validation failed',
      details: normalizeZodIssues(err.issues)
    });
    return;
  }

  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      code: err.code,
      message: err.message,
      details: err.details
    });
    return;
  }

  if (isHttpError(err)) {
    res.status(err.statusCode).json({
      code: err.statusCode >= 500 ? 'INTERNAL_SERVER_ERROR' : 'HTTP_ERROR',
      message: err.statusCode >= 500 ? 'Internal server error' : err.message,
      details: null
    });
    return;
  }

  res.status(500).json({
    code: 'INTERNAL_SERVER_ERROR',
    message: 'Internal server error',
    details: null
  });
};
