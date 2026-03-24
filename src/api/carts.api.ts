import {
  AddCartItemRequest,
  CartCreateResponse,
  ReplaceCartItemRequest,
  UpdateCartItemRequest,
} from '../types/api.types';
import { BaseApi } from './base.api';

export class CartsApi extends BaseApi {
  async createCart() {
    return this.post<CartCreateResponse>('/carts');
  }

  async getCart(cartId: string) {
    return this.get(`/carts/${cartId}`);
  }

  async getCartItems(cartId: string) {
    return this.get(`/carts/${cartId}/items`);
  }

  async addItem(cartId: string, payload: AddCartItemRequest) {
    return this.post(`/carts/${cartId}/items`, { data: payload });
  }

  async updateQuantity(cartId: string, itemId: string, payload: UpdateCartItemRequest) {
    return this.patch(`/carts/${cartId}/items/${itemId}`, { data: payload });
  }

  async replaceItem(cartId: string, itemId: string, payload: ReplaceCartItemRequest) {
    return this.put(`/carts/${cartId}/items/${itemId}`, { data: payload });
  }

  async deleteItem(cartId: string, itemId: string) {
    return this.delete(`/carts/${cartId}/items/${itemId}`);
  }
}
