import type { Meta, StoryObj } from "@storybook/react-vite";
import { Form, Formik } from "formik";
import { DateInput } from "./DateInput";

const meta = {
  title: "Form/DateInput",
  component: DateInput,
  tags: ["autodocs"],
  argTypes: {
    mode: {
      control: "select",
      options: ["date", "time", "datetime-local"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
  },
  args: {
    name: "deliveryDate",
    label: "تاریخ تحویل",
    mode: "date",
  },
} satisfies Meta<typeof DateInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DateMode: Story = {
  render: (args) => (
    <Formik initialValues={{ deliveryDate: "2026-12-15" }} onSubmit={() => {}}>
      {({ values }) => (
        <Form style={{ display: "grid", gap: 12, maxWidth: 320 }}>
          <DateInput {...args} />
          <pre dir="ltr" style={{ margin: 0, fontSize: 12 }}>
            {JSON.stringify(values)}
          </pre>
        </Form>
      )}
    </Formik>
  ),
};

export const TimeMode: Story = {
  args: {
    name: "deliveryTime",
    label: "ساعت تحویل",
    mode: "time",
  },
  render: (args) => (
    <Formik initialValues={{ deliveryTime: "14:30" }} onSubmit={() => {}}>
      {({ values }) => (
        <Form style={{ display: "grid", gap: 12, maxWidth: 320 }}>
          <DateInput {...args} />
          <pre dir="ltr" style={{ margin: 0, fontSize: 12 }}>
            {JSON.stringify(values)}
          </pre>
        </Form>
      )}
    </Formik>
  ),
};
