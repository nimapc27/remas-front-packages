import { Button } from "@remas/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Form, Formik } from "formik";
import { DropdownInput } from "./DropdownInput";

const CITY_OPTIONS = [
  { value: "tehran", label: "تهران" },
  { value: "isfahan", label: "اصفهان" },
  { value: "shiraz", label: "شیراز" },
  { value: "mashhad", label: "مشهد" },
];

const meta = {
  title: "Form/DropdownInput",
  component: DropdownInput,
  tags: ["autodocs"],
  argTypes: {
    corner: {
      control: "select",
      options: ["angle", "round"],
    },
  },
  args: {
    name: "city",
    label: "شهر",
    placeholder: "انتخاب شهر",
    options: CITY_OPTIONS,
  },
} satisfies Meta<typeof DropdownInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <Formik initialValues={{ city: "" }} onSubmit={() => {}}>
      {({ values }) => (
        <Form style={{ display: "grid", gap: 12, maxWidth: 360 }}>
          <DropdownInput {...args} />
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
      initialValues={{ city: "" }}
      initialTouched={{ city: true }}
      validateOnMount
      onSubmit={() => {}}>
      <Form style={{ display: "grid", gap: 12, maxWidth: 360 }}>
        <DropdownInput
          {...args}
          validate={(value) => (value ? undefined : "انتخاب شهر الزامی است.")}
        />
        <Button type="submit" size="sm">
          تأیید
        </Button>
      </Form>
    </Formik>
  ),
};
