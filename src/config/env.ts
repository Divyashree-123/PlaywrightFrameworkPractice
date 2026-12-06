import { config } from 'dotenv';
import { z } from 'zod';

config();

const envSchema = z.object({
  BASE_URL: z.url(),
  SAUCE_USERNAME: z.string().min(1),
  SAUCE_PASSWORD: z.string().min(1),
  SAUCE_PROBLEM_USER: z.string().min(1).default('problem_user'),
  HEADED: z
    .enum(['true', 'false'])
    .default('false')
    .transform((value) => value === 'true'),
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  console.error('Invalid environment variables:');
  for (const issue of result.error.issues) {
    console.error(`- ${issue.path.join('.')}: ${issue.message}`);
  }
  process.exit(1);
}

export const env = result.data;
