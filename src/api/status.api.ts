import { ApiStatusResponse } from '../types/api.types';
import { BaseApi } from './base.api';

export class StatusApi extends BaseApi {
  async getStatus() {
    return this.get<ApiStatusResponse>('/status');
  }
}
