import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card } from "../Card";
import { CardsList } from "./CardsList";

const meta = {
  title: "Components/CardsList",
  component: CardsList,
  tags: ["autodocs"],
  argTypes: {
    orientation: {
      control: "select",
      options: ["vertical", "horizontal"],
    },
    disabled: {
      control: "boolean",
    },
  },
  args: {
    orientation: "vertical",
    disabled: false,
    title: "تاریخ: ۱۴۰۵/۰۹/۲۷",
  },
} satisfies Meta<typeof CardsList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <CardsList {...args}>
      <Card>کارت اول</Card>
      <Card>کارت دوم</Card>
      <Card>کارت سوم</Card>
    </CardsList>
  ),
};

export const HorizontalAndDisabled: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 16 }}>
      <CardsList orientation="horizontal" title="افقی (فعال)">
        <Card>کارت ۱</Card>
        <Card>کارت ۲</Card>
        <Card>کارت ۳</Card>
      </CardsList>
      <CardsList orientation="horizontal" disabled title="افقی (غیرفعال)">
        <Card>کارت ۱</Card>
        <Card>کارت ۲</Card>
      </CardsList>
    </div>
  ),
};
