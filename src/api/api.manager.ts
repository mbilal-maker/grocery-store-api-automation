import { APIRequestContext } from '@playwright/test';

import { ApiClientsApi } from './api-clients.api';
import { CartsApi } from './carts.api';
import { OrdersApi } from './orders.api';
import { ProductsApi } from './products.api';
import { StatusApi } from './status.api';

export class ApiManager {
  readonly status: StatusApi;
  readonly products: ProductsApi;
  readonly carts: CartsApi;
  readonly apiClients: ApiClientsApi;
  readonly orders: OrdersApi;

  constructor(request: APIRequestContext) {
    this.status = new StatusApi(request);
    this.products = new ProductsApi(request);
    this.carts = new CartsApi(request);
    this.apiClients = new ApiClientsApi(request);
    this.orders = new OrdersApi(request);
  }
}
