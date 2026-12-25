import type { Meta, StoryObj } from "@storybook/react-vite";
import { Form, Formik } from "formik";
import { CheckboxInput } from "./CheckboxInput";

const meta = {
  title: "Form/CheckboxInput",
  component: CheckboxInput,
  tags: ["autodocs"],
  args: {
    name: "acceptRules",
    label: "قوانین و شرایط همکاری را می‌پذیرم",
  },
} satisfies Meta<typeof CheckboxInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = {
  render: (args) => (
    <Formik initialValues={{ acceptRules: true }} onSubmit={() => {}}>
      {({ values }) => (
        <Form style={{ display: "grid", gap: 12 }}>
          <CheckboxInput {...args} />
          <pre dir="ltr" style={{ margin: 0, fontSize: 12 }}>
            {JSON.stringify(values)}
          </pre>
        </Form>
      )}
    </Formik>
  ),
};

export const Group: Story = {
  args: {
    name: "categories",
    label: "النگو",
  },
  render: () => (
    <Formik
      initialValues={{ categories: ["bangles"] as string[] }}
      onSubmit={() => {}}>
      {({ values }) => (
        <Form style={{ display: "grid", gap: 8 }}>
          <CheckboxInput name="categories" value="bangles" label="النگو" />
          <CheckboxInput name="categories" value="rings" label="انگشتر" />
          <CheckboxInput name="categories" value="necklaces" label="گردنبند" />
          <pre dir="ltr" style={{ margin: 0, fontSize: 12 }}>
            {JSON.stringify(values)}
          </pre>
        </Form>
      )}
    </Formik>
  ),
};
