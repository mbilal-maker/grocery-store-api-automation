import { Product, UnknownRecord } from '../types/api.types';

export function extractPrimitive(source: UnknownRecord | undefined, keys: string[]): string | number {
  if (!source) {
    throw new Error(`Unable to extract a value. Expected one of: ${keys.join(', ')}`);
  }

  for (const key of keys) {
    const value = source[key];
    if (typeof value === 'string' || typeof value === 'number') {
      return value;
    }
  }

  throw new Error(`Unable to extract a value. Expected one of: ${keys.join(', ')}. Received keys: ${Object.keys(source).join(', ')}`);
}

export function extractString(source: UnknownRecord | undefined, keys: string[]): string {
  return String(extractPrimitive(source, keys));
}

export function extractNumber(source: UnknownRecord | undefined, keys: string[]): number {
  const value = extractPrimitive(source, keys);
  const parsed = Number(value);
  if (Number.isNaN(parsed)) {
    throw new Error(`Unable to parse number from value: ${String(value)}`);
  }
  return parsed;
}

export function normalizeCartItems(payload: unknown): UnknownRecord[] {
  if (Array.isArray(payload)) {
    return payload.filter((item): item is UnknownRecord => typeof item === 'object' && item !== null);
  }

  if (payload && typeof payload === 'object') {
    const record = payload as UnknownRecord;
    const candidates = [record.items, record.cartItems, record.data];

    for (const candidate of candidates) {
      if (Array.isArray(candidate)) {
        return candidate.filter((item): item is UnknownRecord => typeof item === 'object' && item !== null);
      }
    }
  }

  return [];
}

export function normalizeOrders(payload: unknown): UnknownRecord[] {
  if (Array.isArray(payload)) {
    return payload.filter((item): item is UnknownRecord => typeof item === 'object' && item !== null);
  }

  if (payload && typeof payload === 'object') {
    const record = payload as UnknownRecord;
    const candidates = [record.orders, record.data, record.results];

    for (const candidate of candidates) {
      if (Array.isArray(candidate)) {
        return candidate.filter((item): item is UnknownRecord => typeof item === 'object' && item !== null);
      }
    }
  }

  return [];
}

export function getCartItemId(item: UnknownRecord): string {
  return extractString(item, ['itemId', 'id']);
}

export function getCartItemProductId(item: UnknownRecord): number {
  if (typeof item.productId === 'number' || typeof item.productId === 'string') {
    return Number(item.productId);
  }

  const product = item.product;
  if (product && typeof product === 'object' && product !== null) {
    return extractNumber(product as UnknownRecord, ['id', 'productId']);
  }

  throw new Error(`Unable to extract product id from cart item: ${JSON.stringify(item, null, 2)}`);
}

export function getCartItemQuantity(item: UnknownRecord): number {
  return extractNumber(item, ['quantity']);
}

export function selectTwoDistinctInStockProducts(products: Product[]): { primary: Product; replacement: Product } {
  const inStockProducts = products.filter((product) => product.inStock);

  if (inStockProducts.length < 2) {
    throw new Error('At least two in-stock products are required to validate replace-item behavior.');
  }

  return {
    primary: inStockProducts[0],
    replacement: inStockProducts.find((product) => product.id !== inStockProducts[0].id) ?? inStockProducts[1],
  };
}
