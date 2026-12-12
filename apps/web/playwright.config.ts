import { existsSync } from 'node:fs';
import { defineConfig } from '@playwright/test';

const SYSTEM_CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const hasSystemChrome = process.platform === 'win32' && existsSync(SYSTEM_CHROME);

export default defineConfig({
  testDir: './e2e',
  timeout: 45_000,
  expect: {
    timeout: 10_000,
  },
  fullyParallel: false,
  retries: 0,
  reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:3030',
    trace: 'off',
    launchOptions: hasSystemChrome ? { executablePath: SYSTEM_CHROME } : undefined,
  },
  webServer: {
    command: 'node node_modules/next/dist/bin/next start -p 3030 -H 127.0.0.1',
    url: 'http://127.0.0.1:3030',
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
    env: {
      NODE_ENV: 'production',
    },
  },
});
