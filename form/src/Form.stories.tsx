import { Button } from "@remas/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Form, Formik } from "formik";
import { useState } from "react";
import {
  CheckboxInput,
  DateInput,
  DropdownInput,
  NumberInput,
  RadioInput,
  SearchInput,
  SliderInput,
  SwitchInput,
  TextInput,
} from "./index";

interface SampleFormValues {
  query: string;
  fullName: string;
  budget: number | string;
  city: string;
  deliveryDate: string;
  weight: number;
  businessType: string;
  categories: string[];
  smsAlert: boolean;
}

const INITIAL_VALUES: SampleFormValues = {
  query: "",
  fullName: "",
  budget: 25000000,
  city: "",
  deliveryDate: "2026-12-15",
  weight: 25,
  businessType: "storefront",
  categories: ["bangles"],
  smsAlert: true,
};

function CompleteFormDemo() {
  const [submittedValues, setSubmittedValues] =
    useState<SampleFormValues | null>(null);

  return (
    <Formik
      initialValues={INITIAL_VALUES}
      validate={(values) => {
        const errors: Partial<Record<keyof SampleFormValues, string>> = {};
        if (!values.fullName.trim()) {
          errors.fullName = "نام همکار الزامی است.";
        }
        if (!values.city) {
          errors.city = "شهر را انتخاب کنید.";
        }
        return errors;
      }}
      onSubmit={(values) => setSubmittedValues(values)}>
      {({ values, resetForm }) => (
        <Form style={{ display: "grid", gap: 16, maxWidth: 460 }}>
          <SearchInput
            name="query"
            label="جستجوی سریع"
            placeholder="جستجو در کالاها..."
            fullWidth
          />

          <TextInput
            name="fullName"
            label="نام و نام خانوادگی همکار"
            placeholder="مثال: گالری ریماس"
            fullWidth
          />

          <NumberInput
            name="budget"
            label="بودجه خرید (تومان)"
            placeholder="مثلاً 25,000,000"
            returnNumber
            maskedProps={{ scale: 0 }}
          />

          <DropdownInput
            name="city"
            label="شهر"
            placeholder="انتخاب شهر"
            options={[
              { value: "tehran", label: "تهران" },
              { value: "isfahan", label: "اصفهان" },
              { value: "shiraz", label: "شیراز" },
              { value: "mashhad", label: "مشهد" },
            ]}
          />

          <DateInput name="deliveryDate" label="تاریخ تحویل" mode="date" />

          <div style={{ display: "grid", gap: 6 }}>
            <span style={{ fontSize: 14 }}>
              حداقل وزن سفارش: {values.weight} گرم
            </span>
            <SliderInput name="weight" min={5} max={200} step={5} />
          </div>

          <fieldset
            style={{
              border: 0,
              margin: 0,
              padding: 0,
              display: "grid",
              gap: 6,
            }}>
            <legend style={{ fontSize: 14, marginBottom: 4 }}>
              نوع کسب‌وکار
            </legend>
            <RadioInput
              name="businessType"
              value="storefront"
              label="طلافروشی ویترین‌دار"
            />
            <RadioInput name="businessType" value="online" label="آنلاین‌شاپ" />
          </fieldset>

          <fieldset
            style={{
              border: 0,
              margin: 0,
              padding: 0,
              display: "grid",
              gap: 6,
            }}>
            <legend style={{ fontSize: 14, marginBottom: 4 }}>
              دسته‌بندی‌ها
            </legend>
            <CheckboxInput name="categories" value="bangles" label="النگو" />
            <CheckboxInput name="categories" value="rings" label="انگشتر" />
          </fieldset>

          <SwitchInput name="smsAlert" label="دریافت پیامک تغییرات قیمت" />

          <div style={{ display: "flex", gap: 8 }}>
            <Button type="submit" variant="primary">
              ثبت فرم
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                resetForm();
                setSubmittedValues(null);
              }}>
              بازنشانی
            </Button>
          </div>

          <pre dir="ltr" style={{ margin: 0, fontSize: 12 }}>
            {JSON.stringify(submittedValues ?? values, null, 2)}
          </pre>
        </Form>
      )}
    </Formik>
  );
}

const meta = {
  title: "Form/CompleteForm",
  component: CompleteFormDemo,
  tags: ["autodocs"],
} satisfies Meta<typeof CompleteFormDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
