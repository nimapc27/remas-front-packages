import type { Meta, StoryObj } from "@storybook/react-vite";
import { Form, Formik } from "formik";
import { SliderInput } from "./SliderInput";

const meta = {
  title: "Form/SliderInput",
  component: SliderInput,
  tags: ["autodocs"],
  args: {
    name: "weight",
    min: 1,
    max: 100,
    step: 1,
  },
} satisfies Meta<typeof SliderInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <Formik initialValues={{ weight: 35 }} onSubmit={() => {}}>
      {({ values }) => (
        <Form style={{ display: "grid", gap: 12, maxWidth: 360 }}>
          <SliderInput {...args} />
          <div style={{ fontSize: 14 }}>
            مقدار انتخاب‌شده: {values.weight} گرم
          </div>
        </Form>
      )}
    </Formik>
  ),
};
