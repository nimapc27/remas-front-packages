import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Tabs } from "./Tabs";

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["underline", "pills"],
    },
  },
  args: {
    value: "specs",
    onChange: () => {},
    variant: "underline",
    items: [
      { value: "specs", label: "مشخصات" },
      { value: "reviews", label: "نظرات" },
      { value: "faq", label: "سوالات متداول" },
    ],
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {
  render: (args) => {
    const [val, setVal] = useState(args.value);
    return <Tabs {...args} value={val} onChange={setVal} />;
  },
};
