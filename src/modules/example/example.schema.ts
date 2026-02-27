import { z } from 'zod';

export const exampleQuerySchema = z.object({
  name: z.string().trim().min(1).max(50).default('world')
});

export const exampleRequestSchema = z.object({
  query: exampleQuerySchema
});

export const exampleGreetingResponseSchema = z.object({
  message: z.string()
});

export type ExampleRequest = z.infer<typeof exampleRequestSchema>;
