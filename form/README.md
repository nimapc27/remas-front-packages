# @remas/form

فیلدهای فرم متصل به Formik در ریماس گالری — رپر کامپوننت‌های ورودی `@remas/ui` (و `react-imask` برای ورودی عددی) با `"sideEffects": false` و پشتیبانی از `optimizePackageImports`.

## ۱. فیلدهای موجود

| کامپوننت        | پایه UI                     | کاربرد                                                        |
| --------------- | --------------------------- | ------------------------------------------------------------- |
| `TextInput`     | `TextField` از `@remas/ui`  | ورودی متنی، موبایل، رمز عبور                                  |
| `NumberInput`   | `TextField` + `react-imask` | ورودی عددی با جداکننده هزارگان و پشتیبانی از ارقام فارسی/عربی |
| `DropdownInput` | `Dropdown` از `@remas/ui`   | لیست انتخابی بومی                                             |
| `SearchInput`   | `SearchBar` از `@remas/ui`  | فیلد جستجو                                                    |
| `DateInput`     | `DatePicker` از `@remas/ui` | انتخاب تاریخ و ساعت                                           |
| `SliderInput`   | `Slider` از `@remas/ui`     | اسلایدر عددی                                                   |
| `CheckboxInput` | `Checkbox` از `@remas/ui`   | چک‌باکس تکی یا گروهی                                           |
| `RadioInput`    | `Radio` از `@remas/ui`      | دکمه رادیویی                                                  |
| `SwitchInput`   | `Switch` از `@remas/ui`     | کلید تغییر وضعیت                                              |

## ۲. نحوه استفاده و ایمپورت

پکیج از طریق workspace با `"@remas/form": "workspace:*"` متصل است:

```tsx
import { DropdownInput, NumberInput, TextInput } from "@remas/form";
// یا ایمپورت مستقیم از subpath:
import { TextInput } from "@remas/form/TextInput";
import { Form, FormikProvider, useFormik } from "formik";
import * as Y from "yup";

const schema = Y.object({
  fullName: Y.string().required("نام الزامی است"),
  budget: Y.number().min(1000, "حداقل ۱,۰۰۰ تومان").required("مبلغ الزامی است"),
  city: Y.string().required("شهر را انتخاب کنید"),
});

export function PartnerForm() {
  const formik = useFormik({
    initialValues: { fullName: "", budget: 25000000, city: "" },
    validationSchema: schema,
    onSubmit: (values) => {
      console.log(values);
    },
  });

  return (
    <FormikProvider value={formik}>
      <Form noValidate>
        <TextInput name="fullName" label="نام همکار" fullWidth />
        <NumberInput
          name="budget"
          label="بودجه خرید (تومان)"
          returnNumber
          textAlign="left"
          maskedProps={{ scale: 0 }}
        />
        <DropdownInput
          name="city"
          label="شهر"
          options={[{ value: "tehran", label: "تهران" }]}
        />
      </Form>
    </FormikProvider>
  );
}
```

### ویژگی‌های `NumberInput`

- تبدیل خودکار ارقام فارسی و عربی (`digitsFaToEn` / `digitsArToEn` از `@remas/utils`)
- پراپ `returnNumber?: boolean` برای ذخیره مقدار عددی (`number`) در Formik به‌جای رشته
- پراپ `textAlign?: "left" | "right" | "center" | "start" | "end"` برای تراز متن داخل اینپوت
- پراپ `maskedProps` برای تنظیم `min`، `max`، `scale`، `radix`، `thousandsSeparator`، `padFractionalZeros` و `normalizeZeros`

## ۳. اسکریپت‌ها

```bash
bun --filter @remas/form type-check
bun run ds:storybook   # مشاهده استوری‌های Form/* همراه با CompleteForm
```
