import { nextConfig } from '@luxenlo/config/eslint/next';

const config = [
  ...nextConfig,
  {
    ignores: ['.next/**', 'out/**', 'build/**', 'next-env.d.ts'],
  },
];

export default config;
