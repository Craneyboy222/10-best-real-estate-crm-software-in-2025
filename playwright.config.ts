import { PlaywrightTestConfig } from '@playwright/test';

const config: PlaywrightTestConfig = {
  use: {
    baseURL: 'http://localhost:3000',
    headless: true,
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
  },
  testDir: '__tests__/e2e',
  retries: 1,
  reporter: [['list'], ['json', { outputFile: 'test-results.json' }]],
};

export default config;