import { RegisterClientRequest, RegisterClientResponse } from '../types/api.types';
import { BaseApi } from './base.api';

export class ApiClientsApi extends BaseApi {
  async registerClient(payload: RegisterClientRequest) {
    return this.post<RegisterClientResponse>('/api-clients', { data: payload });
  }
}
