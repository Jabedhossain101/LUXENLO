import globals from 'globals';
import { baseConfig } from '@luxenlo/config/eslint/base';

export default [
  ...baseConfig,
  {
    languageOptions: {
      globals: {
        ...globals.browser,
      },
    },
  },
];
