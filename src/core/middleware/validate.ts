import type { NextFunction, Request, RequestHandler, Response } from 'express';
import type { ZodType } from 'zod';

interface ParsedRequestShape {
  body?: unknown;
  query?: unknown;
  params?: unknown;
}

type ValidatedRequest<TSchema extends ZodType<ParsedRequestShape>> = Request & {
  validated: ReturnType<TSchema['parse']>;
};

export const validateInput = <TSchema extends ZodType<ParsedRequestShape>>(
  schema: TSchema
): RequestHandler => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const parsed = schema.safeParse({
      body: req.body as unknown,
      query: req.query as unknown,
      params: req.params as unknown
    });

    if (!parsed.success) {
      next(parsed.error);
      return;
    }

    req.validated = parsed.data;
    next();
  };
};

export const withValidated = <TSchema extends ZodType<ParsedRequestShape>>(
  schema: TSchema,
  handler: (
    req: ValidatedRequest<TSchema>,
    res: Response,
    next: NextFunction
  ) => void | Promise<void>
): RequestHandler[] => {
  const runHandler: RequestHandler = (req, res, next) => {
    void Promise.resolve(handler(req as ValidatedRequest<TSchema>, res, next)).catch(next);
  };

  return [validateInput(schema), runHandler];
};
