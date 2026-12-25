export const API_VERSIONS = ["v1", "v2", "v4"] as const;
export type ApiVersion = (typeof API_VERSIONS)[number];

export interface ApiResponse<T, M = any> {
  Message: string | null;
  Success: boolean;
  Content: T;
  Meta: M;
}

export type PaginatedResType<T, N extends string, M = any> = ApiResponse<
  {
    PageNumber: number;
    TotalCount: number;
  } & Record<N, T>,
  M
>;
