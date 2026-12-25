import type { Meta, StoryObj } from "@storybook/react-vite";
import { SideMenu } from "./SideMenu";

const meta = {
  title: "Components/SideMenu",
  component: SideMenu,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["card", "flush"],
    },
  },
  args: {
    items: [
      { id: "dash", label: "داشبورد", href: "#", active: true },
      { id: "wallet", label: "طلای آب‌شده", href: "#" },
      { id: "orders", label: "سفارش‌ها", href: "#", badge: 1 },
    ],
  },
} satisfies Meta<typeof SideMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Flush: Story = {
  args: {
    variant: "flush",
    footer: <span>خروج از حساب</span>,
  },
};
