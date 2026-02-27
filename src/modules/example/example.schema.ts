import { z } from 'zod';

export const exampleRequestSchema = z.object({
  query: z.object({
    name: z.string().trim().min(1).max(50).default('world')
  })
});

export type ExampleRequest = z.infer<typeof exampleRequestSchema>;
