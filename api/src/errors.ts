import type { AxiosError } from "axios";

export function getApiErrorMessage(err: unknown, fallback: string): string {
  const axiosErr = err as AxiosError<{
    Message?: string | null;
    message?: string | null;
    title?: string | null;
    errors?: Record<string, string[]>;
  }>;
  const data = axiosErr?.response?.data;
  if (data) {
    if (typeof data.Message === "string" && data.Message.trim()) {
      return data.Message;
    }
    if (typeof data.message === "string" && data.message.trim()) {
      return data.message;
    }
    if (data.errors) {
      const firstError = Object.values(data.errors).flat()[0];
      if (firstError) return firstError;
    }
    if (typeof data.title === "string" && data.title.trim()) {
      return data.title;
    }
  }
  if (err instanceof Error && err.message.trim()) {
    return err.message;
  }
  return fallback;
}
