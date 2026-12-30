# Changelog (`remas-front-packages`)

تمام تغییرات پکیج‌های مشترک `@remas/*` در این فایل ثبت می‌شوند.

## 2026-12-31

### `@remas/ui@1.9.1`

- به‌روزرسانی `storybook` و `@storybook/react-vite` به `^11.1.2`.

### `@remas/ui@1.9.0`

- همگام‌سازی با نسخه `1.1.2` فایل فیگما (`Remas Design System`):
  - افزودن کامپوننت `RequestCard` (`@remas/ui/RequestCard`) مطابق `Cards / Request` با عنوان رنگی (`tone`)، اسلات وضعیت (`status`)، منوی سه‌نقطه (`onMenuClick`) و ردیف `تاریخ`.
  - افزودن کامپوننت `CardNumber` (`@remas/ui/CardNumber`) مطابق `Melted Gold / Card Number` با واریانت‌های `debt`، `gettingPaid` و `canceled`، حالت `copied` و ردیف تصاویر بندانگشتی رسید (`thumbnails` با ابعاد `56×56` و فاصله `6px`).
  - به‌روزرسانی مستندات نسخه فیگما در `ui/package.json`، `ui/README.md` و `ui/COMPONENTS.md`.

## 2026-12-30

### `@remas/api@0.4.0`

- همگام‌سازی با `openapi-v2.json` و `openapi-v4.json`:
  - جایگزینی `LoginWithOtpDto` با `AuthenticationDto` و `LoginStatus` (`Init: 0`, `Pending: 1`, `Approved: 2`, `Rejected: 3`) مطابق پاسخ جدید `POST /v4/Account/LoginWithOTP` و `POST /v2/Account/LoginWithOTP`.
  - حذف `MobileImageCover` از `CollectionGroupDto` در `@remas/api/v4`.
- به‌روزرسانی `api/scripts/update-swagger.ts`.

## 2026-12-25

### `@remas/ui@1.8.0`

- افزودن ماژول `@remas/ui/responsive` (`ui/src/responsive.ts`):
  - ثابت‌های `BREAKPOINTS` و `MEDIA_QUERIES`
  - توابع کمکی `mediaDown`، `mediaUp` و `mediaBetween`
  - هوک‌های SSR-safe با `useSyncExternalStore`: `useMediaQuery`، `useIsMobile` و `useIsDesktop`
- افزودن تست‌های واحد در `ui/src/responsive.test.tsx`.

### `@remas/ui@1.7.0` (`afb7bcd`)

- همگام‌سازی کامل مقیاس تایپوگرافی `Typography` با فیگما (`Remas Design System`):
  - **Display (`700`)**: `displayL` (`64/96`، موبایل `56/84`)، `displayM` (`56/84`، موبایل `48/72`)، `displayS` (`48/72`، موبایل `40/60`)
  - **Headline (`600`)**: `headlineXL` (`40/60`، موبایل `32/48`)، `headlineL` (`32/48`، موبایل `28/42`)، `headlineM` (`28/42`، موبایل `24/36`)، `headlineS` (`24/36`، موبایل `20/30`)
  - **Title (`700`)**: `titleXL` (`20/30`) تا `titleXS` (`12/18`)
  - **Body (`400`)**: `bodyXXXL` (`24/36`) تا `bodyXS` (`10/16`)
  - **Label (`600`)**: `labelL` (`16/24`) تا `labelXXS` (`8/12`)
- افزودن توکن‌های `--rm-label-xs-size`/`line` و `--rm-label-xxs-size`/`line` در `ui/src/tokens.css`.
- به‌روزرسانی Storybook (`Typography.stories.tsx`)، تست‌های Vitest (`Typography.test.tsx`) و `ui/COMPONENTS.md`.

### `@remas/ui@1.6.0` (`2a563cd`)

- افزودن کامپوننت `CarouselDots` به `@remas/ui` و `@remas/ui/Carousel` با `cva` (`size: "sm" | "md"`, `tone: "primary" | "overlay"`).
- افزودن تست‌های واحد در `Carousel.test.tsx` و به‌روزرسانی `ui/COMPONENTS.md`.

### `@remas/api@0.3.1` (`e599e9d`)

- به‌روزرسانی فایل‌های OpenAPI (`openapi-v2.json` و `openapi-v4.json`).
- افزودن فیلد `MobileImageCover: string | null` به `CollectionGroupDto` در `@remas/api/v4`.
- افزودن فایل راهنمای ریشه `README.md` برای مخزن `remas-front-packages`.

### انتشار اولیه ساب‌ماژول (`e0a8646`)

- استخراج پکیج‌های مشترک Bun workspace در مخزن `remas-front-packages`:
  - `@remas/ui@1.5.7`
  - `@remas/icons@0.1.1`
  - `@remas/form@0.2.6`
  - `@remas/utils@0.2.2`
  - `@remas/api@0.3.0`
