import { test as base, expect } from '@playwright/test';

import { ApiManager } from '../../src/api/api.manager';
import { buildRegisterClientPayload } from '../../src/data/test-data';
import { RegisterClientRequest } from '../../src/types/api.types';

interface ApiFixtures {
  api: ApiManager;
  authToken: string;
  registeredClientPayload: RegisterClientRequest;
}

export const test = base.extend<ApiFixtures>({
  api: async ({ request }, use) => {
    await use(new ApiManager(request));
  },

  registeredClientPayload: async ({}, use) => {
    await use(buildRegisterClientPayload());
  },

  authToken: async ({ api, registeredClientPayload }, use) => {
    const { response, body } = await api.apiClients.registerClient(registeredClientPayload);

    expect(response.status()).toBe(201);
    expect(body?.accessToken).toBeTruthy();

    await use(String(body?.accessToken));
  },
});

export { expect };
