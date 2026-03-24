import { env } from '../../src/config/env';
import { applyAllureMetadata } from '../../src/utils/allure';
import { test, expect } from '../fixtures/api.fixture';

test('GET /products should return an inventory list', async ({ api }) => {
  await applyAllureMetadata({
    parentSuite: env.projectName,
    suite: 'Products',
    subSuite: 'Get Products',
    epic: 'Grocery Store API Automation',
    feature: 'Products',
    story: 'List available products',
    owner: 'Muhammad Bilal',
    severity: 'critical',
    tags: ['api', 'products', 'regression'],
    description: 'Validates that the products endpoint returns a non-empty inventory list using environment-driven query parameters.',
  });

  const { response, body } = await api.products.getProducts({
    category: env.productCategory,
    results: env.resultsLimit,
  });

  expect(response.status()).toBe(200);
  expect(Array.isArray(body)).toBe(true);
  expect((body ?? []).length).toBeGreaterThan(0);

  for (const product of body ?? []) {
    expect(typeof product.id).toBe('number');
    expect(typeof product.name).toBe('string');
    expect(product.name.length).toBeGreaterThan(0);
    expect(typeof product.category).toBe('string');
    expect(typeof product.inStock).toBe('boolean');
  }
});

test('GET /products/:productId should return the selected product details', async ({ api }) => {
  await applyAllureMetadata({
    parentSuite: env.projectName,
    suite: 'Products',
    subSuite: 'Get Single Product',
    epic: 'Grocery Store API Automation',
    feature: 'Products',
    story: 'Read product details dynamically',
    owner: 'OpenAI',
    severity: 'critical',
    tags: ['api', 'products', 'read'],
    description: 'Fetches a product dynamically from the list endpoint, then validates the single-product endpoint using that id.',
  });

  const productsResponse = await api.products.getProducts({
    category: env.productCategory,
    results: env.resultsLimit,
  });

  expect(productsResponse.response.status()).toBe(200);
  expect(Array.isArray(productsResponse.body)).toBe(true);

  const products = productsResponse.body ?? [];
  const selectedProduct = products.find((product) => product.inStock) ?? products[0];
  expect(selectedProduct).toBeDefined();

  const { response, body } = await api.products.getProduct(selectedProduct!.id);

  expect(response.status()).toBe(200);
  expect(body).toBeDefined();
  expect(body?.id).toBe(selectedProduct!.id);
  expect(body?.name).toBe(selectedProduct!.name);
  expect(body?.category).toBe(selectedProduct!.category);
});
