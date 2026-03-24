import { env } from '../../src/config/env';
import {
  buildAddCartItemPayload,
  buildQuantityUpdatePayload,
  buildReplaceCartItemPayload,
} from '../../src/data/test-data';
import {
  extractString,
  getCartItemId,
  getCartItemProductId,
  getCartItemQuantity,
  normalizeCartItems,
  selectTwoDistinctInStockProducts,
} from '../../src/utils/parsers';
import { applyAllureMetadata } from '../../src/utils/allure';
import { test, expect } from '../fixtures/api.fixture';

test('Cart item lifecycle should support create, add, update, replace, and delete', async ({ api }) => {
  await applyAllureMetadata({
    parentSuite: env.projectName,
    suite: 'Carts',
    subSuite: 'Cart Item Lifecycle',
    epic: 'Grocery Store API Automation',
    feature: 'Carts',
    story: 'Manage cart items with fully dynamic data',
    owner: 'Muhammad Bilal',
    severity: 'critical',
    tags: ['api', 'cart', 'crud'],
    description: 'Creates a cart, adds a dynamic product, updates quantity, replaces the product, and deletes the item without using hardcoded ids.',
  });

  const productsResult = await api.products.getProducts({ results: env.resultsLimit });
  expect(productsResult.response.status()).toBe(200);
  expect(Array.isArray(productsResult.body)).toBe(true);

  const { primary, replacement } = selectTwoDistinctInStockProducts(productsResult.body ?? []);

  const createCartResult = await api.carts.createCart();
  expect(createCartResult.response.status()).toBe(201);
  const cartId = extractString(createCartResult.body as Record<string, unknown>, ['cartId']);

  const addPayload = buildAddCartItemPayload(primary);
  const addItemResult = await api.carts.addItem(cartId, addPayload);
  expect(addItemResult.response.status()).toBe(201);
  const addedItemId = extractString(addItemResult.body as Record<string, unknown>, ['itemId', 'id']);

  const initialCartItemsResult = await api.carts.getCartItems(cartId);
  expect(initialCartItemsResult.response.status()).toBe(200);
  const initialItems = normalizeCartItems(initialCartItemsResult.body);
  const addedItem = initialItems.find((item) => getCartItemId(item) === addedItemId);
  expect(addedItem).toBeDefined();
  expect(getCartItemProductId(addedItem!)).toBe(primary.id);

  const updatePayload = buildQuantityUpdatePayload(addPayload.quantity ?? 1);
  const updateQuantityResult = await api.carts.updateQuantity(cartId, addedItemId, updatePayload);
  expect(updateQuantityResult.response.status()).toBe(204);

  const updatedCartItemsResult = await api.carts.getCartItems(cartId);
  expect(updatedCartItemsResult.response.status()).toBe(200);
  const updatedItems = normalizeCartItems(updatedCartItemsResult.body);
  const updatedItem = updatedItems.find((item) => getCartItemId(item) === addedItemId);
  expect(updatedItem).toBeDefined();
  expect(getCartItemQuantity(updatedItem!)).toBe(updatePayload.quantity);

  const replacePayload = buildReplaceCartItemPayload(replacement);
  const replaceItemResult = await api.carts.replaceItem(cartId, addedItemId, replacePayload);
  expect(replaceItemResult.response.status()).toBe(204);

  const replacedCartItemsResult = await api.carts.getCartItems(cartId);
  expect(replacedCartItemsResult.response.status()).toBe(200);
  const replacedItems = normalizeCartItems(replacedCartItemsResult.body);
  const replacedItem = replacedItems.find((item) => getCartItemId(item) === addedItemId);
  expect(replacedItem).toBeDefined();
  expect(getCartItemProductId(replacedItem!)).toBe(replacement.id);
  expect(getCartItemQuantity(replacedItem!)).toBe(replacePayload.quantity ?? 1);

  const deleteItemResult = await api.carts.deleteItem(cartId, addedItemId);
  expect(deleteItemResult.response.status()).toBe(204);

  const finalCartItemsResult = await api.carts.getCartItems(cartId);
  expect(finalCartItemsResult.response.status()).toBe(200);
  const finalItems = normalizeCartItems(finalCartItemsResult.body);
  expect(finalItems.some((item) => getCartItemId(item) === addedItemId)).toBe(false);
});
