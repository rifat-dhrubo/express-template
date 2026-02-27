import { config } from 'dotenv';
import { z } from 'zod';

config();

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(8000),
  OPENAPI_PUBLIC: z
    .enum(['true', 'false'])
    .default('true')
    .transform((value) => value === 'true')
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  const issues = parsed.error.issues.map((issue) => ({
    field: issue.path.join('.') || 'env',
    message: issue.message
  }));

  throw new Error(`Invalid environment variables: ${JSON.stringify(issues)}`);
}

export const env = parsed.data;
