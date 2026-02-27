import { defaultErrorResponses } from '../../docs/components.js';

import { healthResponseSchema } from './health.schema.js';

import type { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';

export const registerHealthOpenApi = (registry: OpenAPIRegistry): void => {
  registry.registerPath({
    method: 'get',
    path: '/health',
    tags: ['Health'],
    operationId: 'healthGet',
    summary: 'Get service health',
    responses: {
      200: {
        description: 'Health status',
        content: {
          'application/json': {
            schema: healthResponseSchema
          }
        }
      },
      ...defaultErrorResponses
    }
  });
};
