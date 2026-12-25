const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

export function digitsFaToEn(value: string): string {
  return value.replace(/[۰-۹]/g, (ch) => String(PERSIAN_DIGITS.indexOf(ch)));
}

export function digitsArToEn(value: string): string {
  return value.replace(/[٠-٩]/g, (ch) => String(ARABIC_DIGITS.indexOf(ch)));
}

export function normalizeDigits(value: string): string {
  return digitsArToEn(digitsFaToEn(value));
}

export function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]);
}

export function addCommas(value: number | string): string {
  if (typeof value !== "number" && typeof value !== "string") return "";
  const raw = value.toString().replace(/,/g, "");
  const normalized = normalizeDigits(raw);
  if (!/^-?\d+(\.\d+)?$/.test(normalized)) return "";

  const isNegative = normalized.startsWith("-");
  const unsigned = isNegative ? normalized.slice(1) : normalized;
  const [intPart, decPart] = unsigned.split(".");
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const formatted = decPart ? `${grouped}.${decPart}` : grouped;
  return isNegative ? `-${formatted}` : formatted;
}
