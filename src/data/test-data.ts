import {
  AddCartItemRequest,
  CreateOrderRequest,
  Product,
  RegisterClientRequest,
  ReplaceCartItemRequest,
  UpdateCartItemRequest,
  UpdateOrderRequest,
} from '../types/api.types';
import { randomComment, randomInt, uniqueEmail, uniqueName } from '../utils/random';

export function buildRegisterClientPayload(): RegisterClientRequest {
  return {
    clientName: uniqueName('Playwright API Client'),
    clientEmail: uniqueEmail('playwright.client'),
  };
}

export function buildAddCartItemPayload(product: Product): AddCartItemRequest {
  return {
    productId: product.id,
    quantity: randomInt(1, 3),
  };
}

export function buildQuantityUpdatePayload(currentQuantity: number): UpdateCartItemRequest {
  return {
    quantity: currentQuantity >= 5 ? 2 : currentQuantity + 1,
  };
}

export function buildReplaceCartItemPayload(product: Product): ReplaceCartItemRequest {
  return {
    productId: product.id,
    quantity: randomInt(1, 4),
  };
}

export function buildCreateOrderPayload(cartId: string): CreateOrderRequest {
  return {
    cartId,
    customerName: uniqueName('API Customer'),
    comment: randomComment('Order created by automation'),
  };
}

export function buildUpdateOrderPayload(): UpdateOrderRequest {
  return {
    comment: randomComment('Order updated by automation'),
  };
}
