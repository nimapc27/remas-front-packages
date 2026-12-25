import { normalizeDigits } from "./persian";

export function isValidIranMobile(phone: string): boolean {
  return /^09\d{9}$/.test(normalizeDigits(phone).trim());
}

export function isValidIranNationalCode(code: string): boolean {
  const normalized = normalizeDigits(code).trim();
  if (!/^\d{10}$/.test(normalized)) return false;
  if (/^(\d)\1{9}$/.test(normalized)) return false;

  const digits = normalized.split("").map(Number);
  const sum = digits
    .slice(0, 9)
    .reduce((acc, digit, index) => acc + digit * (10 - index), 0);
  const remainder = sum % 11;
  const check = digits[9];

  return remainder < 2 ? check === remainder : check === 11 - remainder;
}

export function isValidLicenseUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function checkPasswordRules(password: string) {
  return {
    minLength: password.length >= 8,
    hasLetterAndNumber:
      /[a-zA-Z\u0600-\u06FF]/.test(password) && /[0-9۰-۹٠-٩]/.test(password),
  };
}
