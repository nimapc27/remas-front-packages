import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox, Radio, Switch } from "./Selector";

const meta = {
  title: "Components/Selector",
  component: Checkbox,
  tags: ["autodocs"],
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const All: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 12 }}>
      <Checkbox label="تایید قوانین و مقررات" defaultChecked />
      <Radio label="ارسال با پست" name="ship" defaultChecked />
      <Radio label="تحویل حضوری" name="ship" />
      <Switch label="دریافت پیامک اطلاع‌رسانی" defaultChecked />
    </div>
  ),
};
