import type { Meta, StoryObj } from "@storybook/react-vite";
import { Form, Formik } from "formik";
import { RadioInput } from "./RadioInput";

const meta = {
  title: "Form/RadioInput",
  component: RadioInput,
  tags: ["autodocs"],
  args: {
    name: "businessType",
    value: "storefront",
    label: "طلافروشی ویترین‌دار",
  },
} satisfies Meta<typeof RadioInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Group: Story = {
  render: () => (
    <Formik initialValues={{ businessType: "storefront" }} onSubmit={() => {}}>
      {({ values }) => (
        <Form style={{ display: "grid", gap: 8 }}>
          <RadioInput
            name="businessType"
            value="storefront"
            label="طلافروشی ویترین‌دار"
          />
          <RadioInput name="businessType" value="online" label="آنلاین‌شاپ" />
          <RadioInput
            name="businessType"
            value="distributor"
            label="بنکدار / پخش‌کننده"
          />
          <pre dir="ltr" style={{ margin: 0, fontSize: 12 }}>
            {JSON.stringify(values)}
          </pre>
        </Form>
      )}
    </Formik>
  ),
};
