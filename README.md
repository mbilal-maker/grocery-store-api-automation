# Grocery Store API Automation - Playwright Automation Framework

This project converts the provided Postman collection into a Playwright API automation framework using a clean Page Object Model style service layer, Playwright fixtures, and Allure reporting.

## What is included

- Playwright API tests built on `APIRequestContext`
- POM-style reusable endpoint objects for:
  - Status
  - Products
  - Carts
  - API Clients
  - Orders
- Fully dynamic test data for:
  - `clientEmail`
  - `clientName`
  - `cartId`
  - `itemId`
  - `orderId`
  - `productId` selection
  - `customerName`
  - order comments
- Allure reporting with environment details and defect categories
- Clean fixtures for authenticated and unauthenticated scenarios
- Request/response attachments for easier debugging in Allure

## Project structure

```text
grocery-store-api-automation/
├── package.json
├── playwright.config.ts
├── tsconfig.json
├── .env.example
├── src/
│   ├── api/
│   ├── config/
│   ├── data/
│   ├── types/
│   └── utils/
└── tests/
    ├── fixtures/
    └── specs/
```

## Why this is POM-friendly for an API project

For UI automation, Page Object Model usually maps one class to one screen. For API automation, the same idea is best applied as one reusable object per endpoint domain. That is why this framework uses endpoint/service objects such as:

- `StatusApi`
- `ProductsApi`
- `CartsApi`
- `ApiClientsApi`
- `OrdersApi`

This keeps responsibilities separated, makes tests readable, and avoids duplicated request code.

## Setup

### 1) Install dependencies

```bash
npm install
```

### 2) Create a local environment file

Copy `.env.example` to `.env` and update values if needed.

Example:

```bash
cp .env.example .env
```

### 3) Run the tests

```bash
npm test
```

## Allure report setup

Allure's Playwright adapter writes raw result files during test execution, and then the Allure CLI generates the HTML report. The Allure docs note that Allure Report requires Java and that the Playwright adapter is added through the reporter configuration. This project is already configured for that flow.

### Generate the report

```bash
npm run report:allure:generate
```

### Open the generated report

```bash
npm run report:allure:open
```

### Generate and open in one command

```bash
npm run report:allure
```

### Serve directly from raw results

```bash
npm run report:allure:serve
```

## Test coverage mapped from the collection

### Status
- `GET /status`

### Products
- `GET /products`
- `GET /products/:productId`

### Carts
- `POST /carts`
- `GET /carts/:cartId/items`
- `POST /carts/:cartId/items`
- `PATCH /carts/:cartId/items/:itemId`
- `PUT /carts/:cartId/items/:itemId`
- `DELETE /carts/:cartId/items/:itemId`

### API Clients / Authentication
- `POST /api-clients`

### Orders
- `GET /orders` (unauthorized and authorized coverage)
- `POST /orders`
- `GET /orders/:orderId`
- `PATCH /orders/:orderId`
- `DELETE /orders/:orderId`

## Dynamic design choices

To keep the framework flexible and avoid brittle hardcoded data:

- `BASE_URL` comes from `.env`
- product ids are fetched dynamically from the products API
- client registration uses unique emails every run
- carts are created dynamically per scenario
- item ids and order ids are extracted from live API responses
- update payloads and comments are generated at runtime
- request parameters such as product category and result size are environment-driven

## Notes

- This is an API automation project, so browser installation is not required for the current tests.
- Because the framework uses dynamic data, tests are isolated and can run independently.
- Allure request/response attachments make debugging much easier when an API assertion fails.
