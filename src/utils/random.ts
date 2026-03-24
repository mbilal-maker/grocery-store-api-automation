import { randomInt as randomIntFromCrypto, randomUUID } from 'node:crypto';

export function randomInt(min: number, max: number): number {
  return randomIntFromCrypto(min, max + 1);
}

export function uniqueEmail(prefix = 'playwright.api'): string {
  const id = randomUUID().replace(/-/g, '').slice(0, 12);
  return `${prefix}.${Date.now()}.${id}@example.com`;
}

export function uniqueName(prefix = 'Playwright Client'): string {
  return `${prefix} ${Date.now()}-${randomUUID().slice(0, 8)}`;
}

export function randomComment(prefix = 'Automation update'): string {
  return `${prefix} ${Date.now()}-${randomUUID().slice(0, 8)}`;
}
