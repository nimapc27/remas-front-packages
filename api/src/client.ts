import axios, {
  type AxiosError,
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from "axios";
import type { ApiVersion } from "./common";

declare module "axios" {
  interface AxiosRequestConfig {
    /** Overrides the default `createApiClient` API version prefix (`"v1"`). */
    version?: ApiVersion;
    skipAuthRedirect?: boolean;
  }
}

export interface CreateApiClientOptions {
  baseUrl: string | undefined;
  defaultVersion?: ApiVersion;
  getToken?: () => string | undefined;
  onAuthError?: (status: 401 | 403, error: AxiosError) => void;
}

export function createApiClient({
  baseUrl,
  defaultVersion = "v1",
  getToken,
  onAuthError,
}: CreateApiClientOptions): AxiosInstance {
  const client = axios.create({
    baseURL: `${baseUrl}/${defaultVersion}`,
    headers: {
      accept: "application/json",
      "Content-Type": "application/json",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    },
  });

  client.interceptors.request.use((config) => {
    if (config.version) {
      config.baseURL = `${baseUrl}/${config.version}`;
    }
    return config;
  });

  client.interceptors.request.use((req: InternalAxiosRequestConfig) => {
    let token = getToken?.();

    if (req.method?.toLowerCase() === "get" && req.params?.token) {
      token = req.params.token;
      delete req.params.token;
    } else if (req.method?.toLowerCase() === "post" && req.data?.token) {
      token = req.data.token;
      delete req.data.token;
    }

    if (token && token !== "undefined" && token !== "null") {
      req.headers.Authorization = `Bearer ${token}`;
    } else {
      delete req.headers.Authorization;
    }

    return req;
  });

  client.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      if (typeof window === "undefined") {
        return Promise.reject(error);
      }

      const status = error.response?.status;
      if (
        !error.config?.skipAuthRedirect &&
        (status === 401 || status === 403)
      ) {
        onAuthError?.(status, error);
      }

      return Promise.reject(error);
    }
  );

  return client;
}
