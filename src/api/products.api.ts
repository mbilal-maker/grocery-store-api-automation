import { Product, ProductQuery } from '../types/api.types';
import { BaseApi } from './base.api';

export class ProductsApi extends BaseApi {
  async getProducts(query?: ProductQuery) {
    return this.get<Product[]>('/products', { query });
  }

  async getProduct(productId: number | string) {
    return this.get<Product>(`/products/${productId}`);
  }
}
