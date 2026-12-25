import { Button } from "@remas/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Form, Formik } from "formik";
import { TextInput } from "./TextInput";

const meta = {
  title: "Form/TextInput",
  component: TextInput,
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
  },
  args: {
    name: "mobile",
    label: "شماره موبایل",
    placeholder: "۰۹۱۲۳۴۵۶۷۸۹",
    helperText: "کد تأیید به این شماره پیامک می‌شود.",
    size: "md",
    fullWidth: false,
    disabled: false,
  },
} satisfies Meta<typeof TextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <Formik initialValues={{ mobile: "" }} onSubmit={() => {}}>
      {({ values }) => (
        <Form style={{ display: "grid", gap: 12, maxWidth: 360 }}>
          <TextInput {...args} />
          <pre dir="ltr" style={{ margin: 0, fontSize: 12 }}>
            {JSON.stringify(values)}
          </pre>
        </Form>
      )}
    </Formik>
  ),
};

export const ValidationError: Story = {
  render: (args) => (
    <Formik
      initialValues={{ mobile: "0912" }}
      initialTouched={{ mobile: true }}
      validateOnMount
      onSubmit={() => {}}>
      <Form style={{ display: "grid", gap: 12, maxWidth: 360 }}>
        <TextInput
          {...args}
          validate={(value) =>
            typeof value === "string" && /^09\d{9}$/.test(value)
              ? undefined
              : "شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود."
          }
        />
        <Button type="submit" size="sm">
          بررسی
        </Button>
      </Form>
    </Formik>
  ),
};
