import { defaultErrorResponses } from '../../docs/components.js';

import { exampleGreetingResponseSchema, exampleQuerySchema } from './example.schema.js';

import type { OpenAPIRegistry } from '@asteasolutions/zod-to-openapi';

export const registerExampleOpenApi = (registry: OpenAPIRegistry): void => {
  registry.registerPath({
    method: 'get',
    path: '/api/v1/example/greet',
    tags: ['Example'],
    operationId: 'exampleGreetGet',
    summary: 'Get greeting message',
    request: {
      query: exampleQuerySchema
    },
    responses: {
      200: {
        description: 'Greeting response',
        content: {
          'application/json': {
            schema: exampleGreetingResponseSchema
          }
        }
      },
      ...defaultErrorResponses
    }
  });
};
