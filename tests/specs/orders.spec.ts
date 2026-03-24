import { env } from '../../src/config/env';
import { buildAddCartItemPayload, buildCreateOrderPayload, buildUpdateOrderPayload } from '../../src/data/test-data';
import { applyAllureMetadata } from '../../src/utils/allure';
import { extractString, normalizeOrders } from '../../src/utils/parsers';
import { test, expect } from '../fixtures/api.fixture';

test('GET /orders should reject unauthenticated requests', async ({ api }) => {
  await applyAllureMetadata({
    parentSuite: env.projectName,
    suite: 'Orders',
    subSuite: 'Authorization',
    epic: 'Grocery Store API Automation',
    feature: 'Orders',
    story: 'Protect order endpoints',
    owner: 'OpenAI',
    severity: 'critical',
    tags: ['api', 'orders', 'auth'],
    description: 'Confirms that the orders endpoint enforces bearer-token authentication.',
  });

  const { response } = await api.orders.getOrders('invalid-token');
  expect(response.status()).toBe(401);
});

test('Order lifecycle should support create, read, update, list, and delete', async ({ api, authToken }) => {
  await applyAllureMetadata({
    parentSuite: env.projectName,
    suite: 'Orders',
    subSuite: 'Order Lifecycle',
    epic: 'Grocery Store API Automation',
    feature: 'Orders',
    story: 'Manage orders using a dynamically generated client and cart',
    owner: 'Muhammad Bilal',
    severity: 'blocker',
    tags: ['api', 'orders', 'crud'],
    description: 'Registers a new API client, creates an order from a dynamic cart, validates the order, updates it, lists it, and deletes it.',
  });

  const productsResult = await api.products.getProducts({ results: env.resultsLimit });
  expect(productsResult.response.status()).toBe(200);
  expect(Array.isArray(productsResult.body)).toBe(true);

  const products = productsResult.body ?? [];
  const selectedProduct = products.find((product) => product.inStock) ?? products[0];
  expect(selectedProduct).toBeDefined();

  const createCartResult = await api.carts.createCart();
  expect(createCartResult.response.status()).toBe(201);
  const cartId = extractString(createCartResult.body as Record<string, unknown>, ['cartId']);

  const addItemPayload = buildAddCartItemPayload(selectedProduct!);
  const addItemResult = await api.carts.addItem(cartId, addItemPayload);
  expect(addItemResult.response.status()).toBe(201);

  const createOrderPayload = buildCreateOrderPayload(cartId);
  const createOrderResult = await api.orders.createOrder(authToken, createOrderPayload);
  expect(createOrderResult.response.status()).toBe(201);
  const orderId = extractString(createOrderResult.body as Record<string, unknown>, ['orderId', 'id']);

  const getOrderResult = await api.orders.getOrder(authToken, orderId);
  expect(getOrderResult.response.status()).toBe(200);
  expect(getOrderResult.body).toBeDefined();

  const returnedOrderId = extractString(getOrderResult.body as Record<string, unknown>, ['id', 'orderId']);
  expect(returnedOrderId).toBe(orderId);

  if ((getOrderResult.body as Record<string, unknown>).customerName) {
    expect((getOrderResult.body as Record<string, unknown>).customerName).toBe(createOrderPayload.customerName);
  }

  const updatePayload = buildUpdateOrderPayload();
  const updateOrderResult = await api.orders.updateOrder(authToken, orderId, updatePayload);
  expect(updateOrderResult.response.status()).toBe(204);

  const listOrdersResult = await api.orders.getOrders(authToken);
  expect(listOrdersResult.response.status()).toBe(200);
  const orders = normalizeOrders(listOrdersResult.body);
  expect(orders.some((order) => extractString(order, ['id', 'orderId']) === orderId)).toBe(true);

  const cartAfterOrderResult = await api.carts.getCart(cartId);
  expect(cartAfterOrderResult.response.status()).toBe(404);

  const deleteOrderResult = await api.orders.deleteOrder(authToken, orderId);
  expect(deleteOrderResult.response.status()).toBe(204);

  const getDeletedOrderResult = await api.orders.getOrder(authToken, orderId);
  expect(getDeletedOrderResult.response.status()).toBe(404);
});
