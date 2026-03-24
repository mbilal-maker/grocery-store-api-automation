import { env } from '../../src/config/env';
import { applyAllureMetadata } from '../../src/utils/allure';
import { test, expect } from '../fixtures/api.fixture';

test('GET /status should return UP', async ({ api }) => {
  await applyAllureMetadata({
    parentSuite: env.projectName,
    suite: 'Health Checks',
    subSuite: 'Status Endpoint',
    epic: 'Grocery Store API Automation',
    feature: 'Status',
    story: 'Validate API availability',
    owner: 'Muhammad Bilal',
    severity: 'critical',
    tags: ['api', 'smoke', 'status'],
    description: 'Verifies that the API status endpoint responds with a healthy UP status.',
  });

  const { response, body } = await api.status.getStatus();

  expect(response.status()).toBe(200);
  expect(body).toBeDefined();
  expect(body?.status).toBe('UP');
});
