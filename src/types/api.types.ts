export interface ApiStatusResponse {
  status: string;
}

export interface Product {
  id: number;
  category: string;
  name: string;
  inStock: boolean;
  [key: string]: unknown;
}

export interface ProductQuery {
  [key: string]: string | number | boolean | undefined;
  category?: string;
  results?: number;
  available?: boolean;
}

export interface CartCreateResponse {
  created: boolean;
  cartId: string;
  [key: string]: unknown;
}

export interface AddCartItemRequest {
  productId: number;
  quantity?: number;
}

export interface UpdateCartItemRequest {
  quantity: number;
}

export interface ReplaceCartItemRequest {
  productId: number;
  quantity?: number;
}

export interface RegisterClientRequest {
  clientName: string;
  clientEmail: string;
}

export interface RegisterClientResponse {
  accessToken: string;
  [key: string]: unknown;
}

export interface CreateOrderRequest {
  cartId: string;
  customerName: string;
  comment?: string;
}

export interface CreateOrderResponse {
  created?: boolean;
  orderId?: string;
  id?: string;
  [key: string]: unknown;
}

export interface UpdateOrderRequest {
  customerName?: string;
  comment?: string;
}

export type UnknownRecord = Record<string, unknown>;
