import type { Meta, StoryObj } from "@storybook/react-vite";
import { InfoBar } from "./InfoBar";

const meta = {
  title: "Components/InfoBar",
  component: InfoBar,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    project: {
      control: "select",
      options: ["remas", "meltedGold"],
    },
    color: {
      control: "select",
      options: ["lightGold", "lightGreen", "gold", "green"],
    },
  },
  args: {
    size: "md",
    project: "remas",
    color: "lightGold",
    prefix: "توجه:",
    children:
      "سبد خرید شما تا ۱۴:۴۴ دقیقه اعتبار داشته و پس از آن وضعیت موجودی و قیمت محصولات به‌روزرسانی خواهند شد.",
    onClose: () => {},
  },
} satisfies Meta<typeof InfoBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 12, maxWidth: 680 }}>
      <InfoBar size="sm" project="remas" color="lightGold" onClose={() => {}}>
        نوار اطلاع‌رسانی کوچک ریماس (Light Gold)
      </InfoBar>
      <InfoBar
        size="md"
        project="meltedGold"
        color="lightGreen"
        prefix="توجه:"
        onClose={() => {}}>
        نوار اطلاع‌رسانی متوسط آب‌شده (Light Green)
      </InfoBar>
      <InfoBar
        size="lg"
        project="meltedGold"
        color="lightGold"
        title="محصول قابل سفارش"
        onClose={() => {}}>
        نوار اطلاع‌رسانی بزرگ با عنوان.
      </InfoBar>
      <InfoBar project="meltedGold" color="green" title="تأیید شده">
        پیام وضعیت سبز آب‌شده.
      </InfoBar>
      <InfoBar project="meltedGold" color="gold" title="یادآوری">
        پیام وضعیت طلایی آب‌شده.
      </InfoBar>
    </div>
  ),
};
