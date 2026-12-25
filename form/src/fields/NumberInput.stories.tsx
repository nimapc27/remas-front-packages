import { Button } from "@remas/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Form, Formik } from "formik";
import { NumberInput } from "./NumberInput";

const meta = {
  title: "Form/NumberInput",
  component: NumberInput,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    fullWidth: {
      control: "boolean",
    },
    disabled: {
      control: "boolean",
    },
    returnNumber: {
      control: "boolean",
    },
  },
  args: {
    name: "amount",
    label: "مقدار عددی",
    placeholder: "مثلاً 1,250",
    size: "md",
    fullWidth: true,
    disabled: false,
  },
} satisfies Meta<typeof NumberInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <Formik initialValues={{ amount: "" }} onSubmit={() => {}}>
      {({ values }) => (
        <Form style={{ display: "grid", gap: 12, maxWidth: 360 }}>
          <NumberInput {...args} />
          <pre dir="ltr" style={{ margin: 0, fontSize: 12 }}>
            {JSON.stringify(values)}
          </pre>
        </Form>
      )}
    </Formik>
  ),
};

export const Currency: Story = {
  args: {
    name: "price",
    label: "مبلغ (تومان)",
    placeholder: "مثلاً 25,000,000",
    returnNumber: true,
    textAlign: "left",
    maskedProps: { scale: 0 },
  },
  render: (args) => (
    <Formik initialValues={{ price: 25000000 }} onSubmit={() => {}}>
      {({ values }) => (
        <Form style={{ display: "grid", gap: 12, maxWidth: 360 }}>
          <NumberInput {...args} />
          <pre dir="ltr" style={{ margin: 0, fontSize: 12 }}>
            {JSON.stringify(values)} (typeof: {typeof values.price})
          </pre>
        </Form>
      )}
    </Formik>
  ),
};

export const DecimalWeight: Story = {
  args: {
    name: "weight",
    label: "وزن طلا (گرم)",
    placeholder: "مثلاً 4.25",
    returnNumber: true,
    maskedProps: { scale: 2, min: 0.01, max: 1000, thousandsSeparator: "" },
  },
  render: (args) => (
    <Formik
      initialValues={{ weight: "" as string | number }}
      validate={(values) => {
        const num = Number(values.weight);
        if (!values.weight || Number.isNaN(num) || num < 0.01) {
          return { weight: "حداقل وزن مجاز ۰.۰۱ گرم است." };
        }
        return {};
      }}
      onSubmit={() => {}}>
      {({ values }) => (
        <Form style={{ display: "grid", gap: 12, maxWidth: 360 }}>
          <NumberInput {...args} />
          <Button type="submit" size="sm">
            ثبت وزن
          </Button>
          <pre dir="ltr" style={{ margin: 0, fontSize: 12 }}>
            {JSON.stringify(values)}
          </pre>
        </Form>
      )}
    </Formik>
  ),
};
