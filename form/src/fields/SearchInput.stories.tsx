import type { Meta, StoryObj } from "@storybook/react-vite";
import { Form, Formik } from "formik";
import { SearchInput } from "./SearchInput";

const meta = {
  title: "Form/SearchInput",
  component: SearchInput,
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
    name: "query",
    label: "جستجو",
    placeholder: "نام محصول یا کد کالا...",
    fullWidth: true,
  },
} satisfies Meta<typeof SearchInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <Formik initialValues={{ query: "" }} onSubmit={() => {}}>
      {({ values }) => (
        <Form style={{ display: "grid", gap: 12, maxWidth: 360 }}>
          <SearchInput {...args} />
          <pre dir="ltr" style={{ margin: 0, fontSize: 12 }}>
            {JSON.stringify(values)}
          </pre>
        </Form>
      )}
    </Formik>
  ),
};
