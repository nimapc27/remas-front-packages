# @remas/icons

پکیج واحد آیکن‌های ریماس گالری — شامل کل آیکن‌های `iconsax-reactjs` به‌علاوه آیکن‌ها و لوگوهای اختصاصی ریماس با `"sideEffects": false`.

همه آیکن‌ها فقط از `@remas/icons` ایمپورت می‌شوند:

```tsx
import {
  ArrowLeft,
  Heart,
  RemasLogo,
  RemasWordmark,
  BankSaman,
} from "@remas/icons";

// یا ایمپورت مستقیم آیکن اختصاصی از subpath
import RemasLogo from "@remas/icons/RemasLogo";
```

## آیکن‌ها و لوگوهای اختصاصی

- `RemasLogo`: لوگوی اصلی ریماس (`Remas Design System.fig`)
- `RemasWordmark`: تایپوگرافی برند ریماس برای هدر
- `RemasEmblem`: نشان لوزی ریماس
- ۸ لوگوی بانک ایرانی از `Remas Design System.fig`: `BankMellat`، `BankMelli`، `BankParsian`، `BankPasargad`، `BankSaderat`، `BankSaman`، `BankSepah`، `BankTejarat`

## اسکریپت‌ها

```bash
bun --filter @remas/icons type-check
```
