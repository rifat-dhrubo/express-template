import { z } from 'zod';

export const errorResponseSchema = z.object({
  code: z.string(),
  message: z.string(),
  details: z.unknown().nullable()
});

export const validationErrorResponseSchema = z.object({
  code: z.literal('VALIDATION_ERROR'),
  message: z.literal('Validation failed'),
  details: z.array(
    z.object({
      field: z.string(),
      message: z.string()
    })
  )
});

export const defaultErrorResponses = {
  404: {
    description: 'Not found',
    content: {
      'application/json': {
        schema: errorResponseSchema
      }
    }
  },
  422: {
    description: 'Validation error',
    content: {
      'application/json': {
        schema: validationErrorResponseSchema
      }
    }
  },
  500: {
    description: 'Internal server error',
    content: {
      'application/json': {
        schema: errorResponseSchema
      }
    }
  }
} as const;
