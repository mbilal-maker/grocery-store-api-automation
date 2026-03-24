import { defineConfig } from '@playwright/test';
import { Status } from 'allure-js-commons';
import * as os from 'node:os';

import { env } from './src/config/env';

export default defineConfig({
  testDir: './tests/specs',
  timeout: env.requestTimeoutMs * 2,
  expect: {
    timeout: 10_000,
  },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: env.retries,
  workers: env.workers,
  outputDir: 'test-results',
  use: {
    baseURL: env.baseURL,
    extraHTTPHeaders: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
  },
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    [
      'allure-playwright',
      {
        resultsDir: env.allureResultsDir,
        detail: true,
        suiteTitle: false,
        categories: [
          {
            name: 'Infrastructure / Network',
            messageRegex: '.*(ECONNRESET|ENOTFOUND|ETIMEDOUT|EAI_AGAIN|socket hang up).*',
            matchedStatuses: [Status.BROKEN, Status.FAILED],
          },
          {
            name: 'Contract / Assertion',
            messageRegex: '.*(Expected|toBe|toEqual|toContain|status).*',
            matchedStatuses: [Status.FAILED],
          },
        ],
        environmentInfo: {
          project: env.projectName,
          base_url: env.baseURL,
          node_version: process.version,
          os_platform: os.platform(),
          os_release: os.release(),
        },
      },
    ],
  ],
});
