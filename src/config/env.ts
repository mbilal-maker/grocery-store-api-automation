import dotenv from 'dotenv';

dotenv.config();

function required(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}. Please add it to your .env file.`);
  }
  return value;
}

function optionalNumber(name: string, fallback: number): number {
  const value = process.env[name]?.trim();
  if (!value) {
    return fallback;
  }

  const parsed = Number(value);
  if (Number.isNaN(parsed)) {
    throw new Error(`Environment variable ${name} must be a valid number. Received: ${value}`);
  }

  return parsed;
}

function optionalString(name: string): string | undefined {
  const value = process.env[name]?.trim();
  return value || undefined;
}

export const env = Object.freeze({
  baseURL: required('BASE_URL'),
  resultsLimit: optionalNumber('PRODUCT_RESULTS_LIMIT', 20),
  productCategory: optionalString('PRODUCT_CATEGORY'),
  requestTimeoutMs: optionalNumber('REQUEST_TIMEOUT_MS', 30_000),
  workers: optionalNumber('PW_WORKERS', 2),
  retries: optionalNumber('PW_RETRIES', 1),
  allureResultsDir: optionalString('ALLURE_RESULTS_DIR') ?? 'allure-results',
  allureReportDir: optionalString('ALLURE_REPORT_DIR') ?? 'allure-report',
  projectName: optionalString('USER_FRIENDLY_PROJECT_NAME') ?? 'Grocery Store API Automation',
});
