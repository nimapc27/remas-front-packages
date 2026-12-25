import type { Meta, StoryObj } from "@storybook/react-vite";
import { Form, Formik } from "formik";
import { SwitchInput } from "./SwitchInput";

const meta = {
  title: "Form/SwitchInput",
  component: SwitchInput,
  tags: ["autodocs"],
  args: {
    name: "smsAlert",
    label: "اطلاع‌رسانی پیامکی نوسان قیمت",
  },
} satisfies Meta<typeof SwitchInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <Formik initialValues={{ smsAlert: true }} onSubmit={() => {}}>
      {({ values }) => (
        <Form style={{ display: "grid", gap: 12 }}>
          <SwitchInput {...args} />
          <pre dir="ltr" style={{ margin: 0, fontSize: 12 }}>
            {JSON.stringify(values)}
          </pre>
        </Form>
      )}
    </Formik>
  ),
};
