# @remas/api

Shared API types (versioned by OpenAPI spec `v1`, `v2`, `v4`) and reusable Axios client/error utilities for Remas Gallery apps.

## Exports

- `@remas/api`: `API_VERSIONS`, `ApiVersion`, `ApiResponse`, `PaginatedResType`, `createApiClient`, `getApiErrorMessage`, plus `v1`, `v2`, `v4` namespaces.
- `@remas/api/v1`: v1 product detail and customer profile DTOs.
- `@remas/api/v2`: v2 auth, product filter/options/description, FAQ, banner, and about-us DTOs.
- `@remas/api/v4`: v4 OTP/partner auth, collections, brands, rates, menu, and contact-us DTOs.
- `@remas/api/client`: `createApiClient` factory and `axios` request config augmentation (`version`, `skipAuthRedirect`).
- `@remas/api/errors`: `getApiErrorMessage` helper.

## Usage

```ts
import type { ApiResponse } from "@remas/api";
import { getApiErrorMessage } from "@remas/api/errors";
import { createApiClient } from "@remas/api/client";
import type { ProductDetailsApi } from "@remas/api/v1";
import { WholesaleProductSort, type GetAllSubProducts } from "@remas/api/v2";
import { BusinessPartnerType, type MenuBarApiTypes } from "@remas/api/v4";
```

## Scripts & OpenAPI Specs

- OpenAPI specs live in `packages/api/openapi/` (`openapi-v1.json`, `openapi-v2.json`, `openapi-v4.json`).
- Run `bun --filter @remas/api update-swagger` (or `bun run update-swagger` from repo root) to refresh the OpenAPI specs from Swagger.
