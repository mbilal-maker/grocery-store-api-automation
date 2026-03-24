import { APIRequestContext, APIResponse } from '@playwright/test';
import * as allure from 'allure-js-commons';

import { env } from '../config/env';

export interface RequestOptions {
  query?: Record<string, string | number | boolean | undefined>;
  data?: unknown;
  headers?: Record<string, string | undefined>;
}

export interface ApiResult<T> {
  response: APIResponse;
  body: T | undefined;
  rawText: string;
}

export abstract class BaseApi {
  constructor(protected readonly request: APIRequestContext) {}

  protected async get<T>(path: string, options: RequestOptions = {}): Promise<ApiResult<T>> {
    return this.send<T>('GET', path, options);
  }

  protected async post<T>(path: string, options: RequestOptions = {}): Promise<ApiResult<T>> {
    return this.send<T>('POST', path, options);
  }

  protected async patch<T>(path: string, options: RequestOptions = {}): Promise<ApiResult<T>> {
    return this.send<T>('PATCH', path, options);
  }

  protected async put<T>(path: string, options: RequestOptions = {}): Promise<ApiResult<T>> {
    return this.send<T>('PUT', path, options);
  }

  protected async delete<T>(path: string, options: RequestOptions = {}): Promise<ApiResult<T>> {
    return this.send<T>('DELETE', path, options);
  }

  private async send<T>(method: string, path: string, options: RequestOptions): Promise<ApiResult<T>> {
    const sanitizedHeaders = this.sanitizeHeaders(options.headers);

    return allure.step(`${method} ${path}`, async () => {
      if (options.query || options.data || Object.keys(sanitizedHeaders).length > 0) {
        await allure.attachment(
          `${method} ${path} - request`,
          JSON.stringify(
            {
              query: options.query ?? {},
              headers: sanitizedHeaders,
              body: options.data ?? null,
            },
            null,
            2,
          ),
          'application/json',
        );
      }

      const response = await this.request.fetch(path, {
        method,
        params: options.query,
        data: options.data,
        headers: this.buildHeaders(options.headers),
        failOnStatusCode: false,
        timeout: env.requestTimeoutMs,
      });

      const rawBuffer = await response.body();
      const rawText = rawBuffer.length ? rawBuffer.toString('utf-8') : '';
      const body = this.parseBody<T>(rawText, response.headers()['content-type']);

      await allure.attachment(
        `${method} ${path} - response`,
        rawText || `<empty body>\nstatus=${response.status()}`,
        this.toAllureMimeType(response.headers()['content-type']),
      );

      return { response, body, rawText };
    });
  }

  private buildHeaders(headers?: Record<string, string | undefined>): Record<string, string> {
    const merged = {
      Accept: 'application/json',
      ...(headers ?? {}),
    };

    return Object.fromEntries(
      Object.entries(merged).filter(([, value]) => value !== undefined && value !== ''),
    ) as Record<string, string>;
  }

  private sanitizeHeaders(headers?: Record<string, string | undefined>): Record<string, string> {
    const cleaned = this.buildHeaders(headers);
    if (cleaned.Authorization) {
      cleaned.Authorization = 'Bearer ***';
    }
    return cleaned;
  }

  private parseBody<T>(rawText: string, contentType?: string): T | undefined {
    if (!rawText) {
      return undefined;
    }

    if (contentType?.includes('application/json')) {
      return JSON.parse(rawText) as T;
    }

    return rawText as T;
  }

  private toAllureMimeType(contentType?: string): string {
    if (!contentType) {
      return 'text/plain';
    }

    if (contentType.includes('application/json')) {
      return 'application/json';
    }

    if (contentType.includes('application/pdf')) {
      return 'application/pdf';
    }

    return 'text/plain';
  }
}
