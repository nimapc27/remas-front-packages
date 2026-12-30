# Remas UI (`@remas/ui`) — Component List

Source: [Remas Design System (Figma)](https://www.figma.com/design/9ENYQXTYDU75KIULpwUmGI/Remas-Design-System) — Version: `1.1.2` | Last Updated: `2026-12-30T21:05:16.776Z`.
Total: **35 / 35**.

## Components (35 pages, excluding Cover / Others / logo / Internal Only Canvas)

| #   | Figma Page                   | Package Component             | Last Updated | Notes                                                                                                |
| --- | ---------------------------- | ----------------------------- | ------------ | ---------------------------------------------------------------------------------------------------- |
| 1   | Color                        | `tokens.css`                  | 2026-12-13   | Extracted from Figma (`--rm-*`, `@layer ui`, includes Alert info/warning tokens)                     |
| 2   | Button                       | `Button`, `ButtonLoading`     | 2026-12-24   | Synced with `.fig` `4:69` (`success`/`unsuccess` variants, `2xl` size, SM `r=6px`, MD/LG/XL `r=8px`) |
| 3   | Icon Button                  | `IconButton`                  | 2026-12-24   | Wraps `Button` with `iconOnly` (supports `success`/`unsuccess` and `2xl` `64×64`)                    |
| 4   | Typography                   | `Typography`                  | 2026-12-25   | Full Figma scale (`Display`, `Headline` responsive, `Title`, `Body`, `Label` + XS/XXS tokens)        |
| 5   | Textfield                    | `TextField`                   | 2026-12-13   | Label, helper, error, RTL icons                                                                      |
| 6   | Tags                         | `Tag`                         | 2026-12-13   | Semantic status/category tags                                                                        |
| 7   | Badge                        | `Badge`                       | 2026-12-13   | Dot & counter badge                                                                                  |
| 8   | Chips                        | `Chip`                        | 2026-12-17   | Selectable chip (`aria-pressed`), `variant` (`outlined`/`filled`/`secondary`), `size` (`sm`/`lg`)    |
| 9   | Alerts                       | `Alert`                       | 2026-12-13   | Synced with `.fig` `Toast` (`#e6f3fa` info, `#fff7ea` warning)                                       |
| 10  | Progress bar                 | `ProgressBar`                 | 2026-12-13   | Linear progress (`role="progressbar"`)                                                               |
| 11  | Loading                      | `Spinner`                     | 2026-12-13   | Accessible spinner (`role="status"`)                                                                 |
| 12  | Tabs                         | `Tabs`                        | 2026-12-13   | Underline & pills variants (`role="tablist"`)                                                        |
| 13  | Drop Down                    | `Dropdown`                    | 2026-12-24   | Native `<select>` (`48px` height, `corner` `"angle"`/`"round"` `16px`), label & error                |
| 14  | Tooltip                      | `Tooltip`                     | 2026-12-13   | CSS hover/focus tooltip (`role="tooltip"`)                                                           |
| 15  | Accordion                    | `Accordion`                   | 2026-12-13   | Native `<details>/<summary>`, synced with `.fig` (`#dadada`, `r=12px`, `min-h=64`)                   |
| 16  | Buttom Sheet - Dialogue      | `Modal`                       | 2026-12-13   | Native `<dialog>` with `dialog` / `sheet` variants                                                   |
| 17  | Search Bar                   | `SearchBar`                   | 2026-12-13   | Wraps `TextField` with `type="search"`                                                               |
| 18  | List                         | `List`                        | 2026-12-13   | Semantic `<ul>/<li>` with trailing slot                                                              |
| 19  | Menu                         | `Menu`                        | 2026-12-13   | `role="menu"` / `menuitem`, danger state                                                             |
| 20  | Selector                     | `Checkbox`, `Radio`, `Switch` | 2026-12-13   | Native `<input>` controls                                                                            |
| 21  | Cards                        | `Card`, `RequestCard`         | 2026-12-31   | Outlined, flat, elevated cards + `RequestCard` (3-dot menu & `تاریخ` row from Figma `v1.1.2`)        |
| 22  | Stepper                      | `Stepper`                     | 2026-12-13   | Ordered step indicator (`aria-current="step"`)                                                       |
| 23  | Pagination                   | `Pagination`                  | 2026-12-13   | Accessible page nav (`aria-current="page"`)                                                          |
| 24  | Breadcrumbs                  | `Breadcrumbs`                 | 2026-12-13   | Semantic breadcrumb trail                                                                            |
| 25  | Icons                        | `Icon`                        | 2026-12-13   | Lightweight accessible SVG wrapper                                                                   |
| 26  | Action                       | `ActionBar`                   | 2026-12-13   | Bottom/inline action bar container                                                                   |
| 27  | Slider                       | `Slider`                      | 2026-12-13   | Native `<input type="range">`                                                                        |
| 28  | Carousel                     | `Carousel`, `CarouselDots`    | 2026-12-25   | CSS scroll-snap carousel region & dot pagination indicators                                          |
| 29  | Banner                       | `Banner`                      | 2026-12-13   | Primary, secondary, light banners                                                                    |
| 30  | Side menu                    | `SideMenu`                    | 2026-12-17   | Vertical navigation (`card`/`flush`, icons, badges, `linkComponent`, footer)                         |
| 31  | AppBar / Header / Bottom nav | `AppBar`, `BottomNav`         | 2026-12-13   | Header & mobile bottom navigation                                                                    |
| 32  | Footer                       | `Footer`                      | 2026-12-13   | Semantic `<footer>` landmark                                                                         |
| 33  | Date / Time Picker           | `DatePicker`                  | 2026-12-13   | Native `date` / `time` / `datetime-local`                                                            |
| 34  | Guage (Riskometer)           | `Riskometer`                  | 2026-12-24   | 4-segment bar + active pill badge (`zero`/`low`/`mid`/`high` + backwards-compatible `value`)         |
| 35  | Chat                         | `ChatBubble`                  | 2026-12-13   | Incoming / outgoing RTL message bubble                                                               |

## Others Page Components (Added 2026-12-17)

| Figma Node                  | Package Component | Last Updated | Notes                                                                                                        |
| --------------------------- | ----------------- | ------------ | ------------------------------------------------------------------------------------------------------------ |
| `Others / Info Bar`         | `InfoBar`         | 2026-12-17   | `size` (`sm`/`md`/`lg`), `project` (`remas`/`meltedGold`), `color` (`lightGold`/`lightGreen`/`gold`/`green`) |
| `Others / Cards list`       | `CardsList`       | 2026-12-17   | `orientation` (`vertical`/`horizontal`), `disabled`, `title`, `headerAction`                                 |
| `Melted Gold / Card Number` | `CardNumber`      | 2026-12-31   | `debt` / `gettingPaid` / `canceled`, `copied` border, receipt `thumbnails` row (`56×56`, `6px` gap)          |

## Non-component Figma Pages

- `Cover`
- `Others`
- `logo`
- `Internal Only Canvas`
