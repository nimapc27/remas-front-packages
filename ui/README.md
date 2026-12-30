# @remas/ui

پکیج دیزاین سیستم ریماس گالری — مبتنی بر CSS Modules، `class-variance-authority` (`cva`)، `clsx`، متغیرهای کامل فیگما (`--Base-*`, `--Surface-*`, `--Text-*`, `--Icon-*`, `--Border-Divider-*`) و `@layer ui`.

- **نسخه دیزاین سیستم فیگما:** `1.1.2` (`2026-12-30T21:05:16.776Z`)

## ۱. راه‌اندازی

پکیج در `packages/ui` به‌عنوان Bun workspace تعریف شده و در اپ Next.js با `"@remas/ui": "workspace:*"` متصل است.

فایل توکن‌ها را یک بار در `src/app/layout.tsx` ایمپورت کنید:

```tsx
import "@remas/ui/tokens.css";
```

تمامی ۹۱ توکن رنگی `Collection 1` فایل دیزاین سیستم فیگما دقیقاً با نام Dev Mode فیگما در `tokens.css` تعریف شده‌اند (مانند `--Base-Primary-Primary-2`، `--Base-System-Warning`، `--Surface-Background-BG-1`، `--Text-Strong`، `--Icon-Normal` و `--Border-Divider-Soft`) و هیچ alias قدیمی `--rm-*` برای رنگ‌ها استفاده نمی‌شود.

## ۲. نحوه ایمپورت (Tree-shaking)

پکیج با `"sideEffects": ["*.css"]` و `optimizePackageImports: ["@remas/ui"]` در Next.js پیکربندی شده تا ایمپورت فقط کامپوننت مورد نظر را در باندل قرار دهد:

```tsx
// ایمپورت از barrel (tree-shaken)
import { Accordion, Button } from "@remas/ui";

// یا ایمپورت مستقیم از subpath (حداکثری‌ترین ایزولاسیون)
import { Accordion } from "@remas/ui/Accordion";
import { Button, ButtonLoading } from "@remas/ui/Button";
```

## ۳. لایه استایل (`@layer ui`)

تمامی استایل‌های `tokens.css` و CSS Moduleها داخل `@layer ui` قرار دارند تا بدون `!important` و درگیری specificity، با کلاس‌های اپ یا Tailwind قابل override باشند.

اگر ترتیب لایه‌ها را در CSS سراسری کنترل می‌کنید:

```css
@layer ui, utilities;
```

## ۴. اسکریپت‌ها

از ریشه پروژه:

```bash
bun run ds:storybook   # اجرای Storybook روی پورت 6006 (همراه استوری‌های @remas/form و نوار متادیتای نسخه/کامیت)
bun run ds:test        # اجرای تست‌های Vitest
```

یا مستقیماً روی پکیج:

```bash
bun --filter @remas/ui type-check
bun --filter @remas/ui storybook:build
bun --filter @remas/ui test:watch
```

## ۵. ابزارهای ریسپانسیو (`@remas/ui/responsive`)

ثابت‌ها، توابع ساخت مدیا کوئری و هوک‌های SSR-safe در `@remas/ui` و `@remas/ui/responsive` اکسپورت شده‌اند:

- `BREAKPOINTS` (`xs: 480`, `sm: 576`, `md: 768`, `lg: 992`, `xl: 1200`, `xxl: 1440`)
- `MEDIA_QUERIES` (`mobile`, `tablet`, `desktop`)، `mediaDown(bp)`، `mediaUp(bp)`، `mediaBetween(min, max)`
- هوک‌های `useMediaQuery(query, defaultValue)`، `useIsMobile(defaultValue)`، `useIsDesktop(defaultValue)`

```tsx
import { BREAKPOINTS, useIsMobile } from "@remas/ui/responsive";
```

## ۶. لیست کامپوننت‌ها

فهرست کامل ۳۵ صفحه فیگما و وضعیت پیاده‌سازی در [COMPONENTS.md](./COMPONENTS.md) نگهداری می‌شود.

## ۷. مسیر صفحه (`Breadcrumbs`)

از نسخه `1.8.1`، بردکرامب با الگوی سایت هماهنگ است: فلش ۱۲ پیکسلی رو به چپ بین آیتم‌ها، فاصله ۴ پیکسل، متن ۱۲ پیکسل با وزن عادی، لینک با `--Text-Strong` و صفحه فعلی با `--Text-Normal`. رنگ فلش از `--Icon-Normal` می‌آید. فلش‌ها تزئینی هستند و برای صفحه‌خوان خوانده نمی‌شوند.

```tsx
import { Breadcrumbs } from "@remas/ui";

<Breadcrumbs
  className={styles.breadcrumbs}
  items={[
    { label: "صفحه اصلی", href: "/" },
    { label: "راهنمای خرید طلای کم اجرت" },
  ]}
/>;
```

- `items`: آرایه آیتم‌های دارای `label: string` و `href?: string`.
- `className?: string`: برای عرض، تراز و فاصله بیرونی متناسب با صفحه.
- ترتیب در RTL: خانه، والدها، صفحه فعلی؛ از معکوس‌کردن آرایه یا جهت خودداری کنید.
- آیتم آخر حتی با داشتن `href` به‌صورت متن با `aria-current="page"` نمایش داده می‌شود.
- برای صفحات جدید و اصلاح بردکرامب‌ها از همین کامپوننت استفاده کنید؛ ظاهر مشترک را در پکیج اصلاح کنید، نه با کامپوننت موازی در اپ.
