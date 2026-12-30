# پکیج‌های مشترک ریماس گالری (`remas-front-packages`)

پکیج‌های مشترک Bun workspace (`@remas/*`) برای پروژه‌های فرانت‌اند ریماس گالری که در مخزن [`remas-front-packages`](https://github.com/nimapc27/remas-front-packages.git) (شاخه `main`) نگهداری می‌شوند و به‌صورت Git Submodule در مسیر `packages/` قرار می‌گیرند.

## ۱. فهرست پکیج‌ها

| پکیج           | نسخه    | مستندات                              | توضیح                                                                  |
| -------------- | ------- | ------------------------------------ | ---------------------------------------------------------------------- |
| `@remas/ui`    | `1.9.1` | [ui/README.md](./ui/README.md)       | دیزاین سیستم ریماس، توکن‌های فیگما (`tokens.css`)، Vitest و Storybook   |
| `@remas/icons` | `0.1.1` | [icons/README.md](./icons/README.md) | آیکن‌های `iconsax-reactjs` و آیکن‌های اختصاصی ریماس و بانک‌ها             |
| `@remas/form`  | `0.2.6` | [form/README.md](./form/README.md)   | فیلدهای فرم متصل به Formik، Yup و `react-imask`                        |
| `@remas/utils` | `0.2.2` | [utils/README.md](./utils/README.md) | ابزارهای تاریخ شمسی/میلادی (`date-fns-jalali`) و پردازش اعداد/متن فارسی |
| `@remas/api`   | `0.4.0` | [api/README.md](./api/README.md)     | تایپ‌های OpenAPI (`v1`، `v2`، `v4`)، کلاینت Axios و خطایابی              |

## ۲. راه‌اندازی در پروژه میزبان

### کلون اولیه همراه با ساب‌ماژول

```bash
git clone --recurse-submodules <repo-url>
```

### مقداردهی روی کلون موجود

```bash
git submodule sync --recursive
git submodule update --init --recursive
```

### تنظیم workspace در `package.json` میزبان

```json
{
  "workspaces": ["packages/*"],
  "dependencies": {
    "@remas/api": "workspace:*",
    "@remas/form": "workspace:*",
    "@remas/icons": "workspace:*",
    "@remas/ui": "workspace:*",
    "@remas/utils": "workspace:*"
  }
}
```

## ۳. گردش کار توسعه و انتشار تغییر

برای جلوگیری از حالت **detached HEAD** داخل ساب‌ماژول، پیش از ویرایش روی شاخه `main` بروید:

```bash
git -C packages checkout main
git -C packages pull
```

هنگام تغییر هر پکیج:

1. در صورت تغییر کد، فیلد `version` در `packages/<pkg>/package.json` را طبق semver افزایش دهید.
2. در صورت تغییر exportها، propها، وابستگی‌ها یا اسکریپت‌ها، فایل `packages/<pkg>/README.md` را به‌روزرسانی کنید و تغییر را در [CHANGELOG.md](./CHANGELOG.md) ثبت کنید.
3. ابتدا تغییرات را داخل `packages/` کامیت و پوش کنید:

   ```bash
   git -C packages add -A
   git -C packages commit -m "feat(ui): ..."
   git -C packages push origin main
   ```

4. سپس پوینتر جدید ساب‌ماژول را در مخزن والد کامیت کنید:

   ```bash
   git add packages
   git commit -m "chore: update packages submodule"
   ```

## ۴. اسکریپت‌های پرکاربرد از ریشه مخزن میزبان

```bash
# اجرای Storybook پکیج UI
bun --filter @remas/ui storybook

# اجرای تست‌های پکیج UI
bun --filter @remas/ui test

# به‌روزرسانی فایل‌های OpenAPI در @remas/api
bun --filter @remas/api update-swagger

# بررسی تایپ‌های یک پکیج مشخص
bun --filter @remas/<pkg> type-check
```
