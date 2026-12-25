import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./Badge";

const meta = {
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "success", "error"],
    },
    dot: {
      control: "boolean",
    },
  },
  args: {
    count: 5,
    max: 99,
    variant: "primary",
    dot: false,
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <Badge count={3} variant="primary" />
      <Badge count={12} variant="secondary" />
      <Badge count={120} variant="error" />
      <Badge dot variant="success" />
    </div>
  ),
};
