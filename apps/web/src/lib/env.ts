import { validateEnv, webEnvSchema, type WebEnv } from '@luxenlo/validation';

export function getWebEnv(): WebEnv {
  return validateEnv(
    webEnvSchema,
    {
      NODE_ENV: process.env.NODE_ENV,
      NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
      NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
      NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    },
    '@luxenlo/web',
  );
}
