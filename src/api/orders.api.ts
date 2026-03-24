import { CreateOrderRequest, CreateOrderResponse, UpdateOrderRequest } from '../types/api.types';
import { BaseApi } from './base.api';

export class OrdersApi extends BaseApi {
  async getOrders(accessToken: string) {
    return this.get('/orders', {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
  }

  async getOrder(accessToken: string, orderId: string) {
    return this.get(`/orders/${orderId}`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
  }

  async createOrder(accessToken: string, payload: CreateOrderRequest) {
    return this.post<CreateOrderResponse>('/orders', {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      data: payload,
    });
  }

  async updateOrder(accessToken: string, orderId: string, payload: UpdateOrderRequest) {
    return this.patch(`/orders/${orderId}`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      data: payload,
    });
  }

  async deleteOrder(accessToken: string, orderId: string) {
    return this.delete(`/orders/${orderId}`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
  }
}
