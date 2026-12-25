import { format as formatGregorian } from "date-fns";
import { format as formatJalali } from "date-fns-jalali";

const toDate = (d: Date | string | number | null | undefined): Date | null => {
  if (!d) return null;
  const date = d instanceof Date ? d : new Date(d);
  return Number.isNaN(date.getTime()) ? null : date;
};

const normalizeFormat = (formatStr: string): string => {
  return formatStr.replace(/YYYY/g, "yyyy").replace(/DD/g, "dd");
};

export const fDate = (
  d: Date | string | number | null | undefined,
  isJalali = true,
  format = "yyyy/MM/dd"
): string => {
  const date = toDate(d);
  if (!date) return "";
  const fmt = normalizeFormat(format);
  return isJalali ? formatJalali(date, fmt) : formatGregorian(date, fmt);
};

export const fTime = (
  d: Date | string | number | null | undefined,
  isJalali = true
): string => {
  const date = toDate(d);
  if (!date) return "";
  return isJalali
    ? formatJalali(date, "HH:mm")
    : formatGregorian(date, "HH:mm");
};

export const fDateTime = (
  d: Date | string | number | null | undefined,
  isJalali = true,
  format = "yyyy/MM/dd HH:mm"
): string => {
  const date = toDate(d);
  if (!date) return "";
  const fmt = normalizeFormat(format);
  return isJalali ? formatJalali(date, fmt) : formatGregorian(date, fmt);
};
