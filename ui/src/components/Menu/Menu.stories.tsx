import type { Meta, StoryObj } from "@storybook/react-vite";
import { Menu } from "./Menu";

const meta = {
  title: "Components/Menu",
  component: Menu,
  tags: ["autodocs"],
  args: {
    items: [
      { id: "profile", label: "پروفایل کاربری" },
      { id: "orders", label: "سفارش‌ها" },
      { id: "logout", label: "خروج", danger: true },
    ],
  },
} satisfies Meta<typeof Menu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
