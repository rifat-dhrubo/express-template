import {
  OpenAPIRegistry,
  OpenApiGeneratorV3,
  extendZodWithOpenApi
} from '@asteasolutions/zod-to-openapi';
import { z } from 'zod';

import { env } from '../config/env.js';
import { registerExampleOpenApi } from '../modules/example/example.openapi.js';
import { registerHealthOpenApi } from '../modules/health/health.openapi.js';

extendZodWithOpenApi(z);

export const createOpenApiDocument = () => {
  const registry = new OpenAPIRegistry();

  registerHealthOpenApi(registry);
  registerExampleOpenApi(registry);

  const generator = new OpenApiGeneratorV3(registry.definitions);

  return generator.generateDocument({
    openapi: '3.0.3',
    info: {
      title: 'Express Template API',
      version: '1.0.0',
      description: 'Express API docs generated from Zod schemas.'
    },
    servers: [
      {
        url: `http://localhost:${env.PORT}`,
        description: 'Local'
      },
      {
        url: 'https://api.example.com',
        description: 'Production placeholder'
      }
    ]
  });
};
