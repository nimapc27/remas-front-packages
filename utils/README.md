# @remas/utils

ابزارهای مشترک تاریخ (میلادی و شمسی) و پردازش اعداد/متن فارسی برای اپ و پکیج‌های ریماس گالری — با `"sideEffects": false` و پیکربندی `optimizePackageImports`.

## ۱. توابع موجود

### تاریخ (`date.ts` — مبتنی بر `date-fns` و `date-fns-jalali`)

- `fDate(d, isJalali = true, format = "yyyy/MM/dd")`: فرمت تاریخ شمسی یا میلادی
- `fTime(d, isJalali = true)`: فرمت ساعت (`HH:mm`)
- `fDateTime(d, isJalali = true, format = "yyyy/MM/dd HH:mm")`: فرمت تاریخ و ساعت شمسی یا میلادی

### فارسی و اعداد (`persian.ts`)

- `addCommas(value)`: جدا کردن سه‌رقمی اعداد با پشتیبانی از ارقام فارسی/عربی و اعداد اعشاری/منفی
- `digitsFaToEn(value)`: تبدیل ارقام فارسی (`۰-۹`) به انگلیسی (`0-9`)
- `digitsArToEn(value)`: تبدیل ارقام عربی (`٠-٩`) به انگلیسی (`0-9`)
- `normalizeDigits(value)`: تبدیل هم‌زمان ارقام فارسی و عربی به انگلیسی (`0-9`)
- `toPersianDigits(value)`: تبدیل ارقام انگلیسی (`0-9`) به فارسی (`۰-۹`)

### اعتبارسنجی (`validators.ts`)

- `isValidIranMobile(phone)`: اعتبارسنجی شماره موبایل ایران (`09xxxxxxxxx`) با نرمال‌سازی ارقام
- `isValidIranNationalCode(code)`: اعتبارسنجی کد ملی ۱۰ رقمی ایران بر اساس رقم کنترل
- `isValidLicenseUrl(url)`: اعتبارسنجی نشانی وب (`http:` / `https:`)
- `checkPasswordRules(password)`: بررسی قوانین رمز عبور (`minLength` و `hasLetterAndNumber`)

## ۲. نحوه ایمپورت

پکیج با `"@remas/utils": "workspace:*"` در ریشه پروژه و پکیج‌ها قابل استفاده است:

```ts
// ایمپورت از barrel
import {
  addCommas,
  digitsFaToEn,
  fDate,
  fDateTime,
  isValidIranMobile,
  normalizeDigits,
  toPersianDigits,
} from "@remas/utils";

// یا ایمپورت مستقیم از subpath
import { fDateTime } from "@remas/utils/date";
import { addCommas, normalizeDigits } from "@remas/utils/persian";
import { isValidIranNationalCode } from "@remas/utils/validators";
```

## ۳. اسکریپت‌ها

```bash
bun --filter @remas/utils type-check
```
