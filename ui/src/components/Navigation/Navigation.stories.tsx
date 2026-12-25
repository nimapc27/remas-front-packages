import type { Meta, StoryObj } from "@storybook/react-vite";
import { AppBar, BottomNav } from "./Navigation";

const meta = {
  title: "Components/Navigation",
  component: AppBar,
  tags: ["autodocs"],
} satisfies Meta<typeof AppBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AppBarAndBottomNav: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 24 }}>
      <AppBar>
        <strong>ریماس گالری</strong>
        <span>سبد خرید</span>
      </AppBar>
      <BottomNav
        items={[
          { id: "home", label: "خانه", href: "#", active: true },
          { id: "cat", label: "دسته‌بندی", href: "#" },
          { id: "cart", label: "سبد خرید", href: "#" },
          { id: "profile", label: "پروفایل", href: "#" },
        ]}
      />
    </div>
  ),
};
