import type { Meta, StoryObj } from "@storybook/react-vite";
import { Alert } from "./Alert";

const meta = {
  title: "Components/Alert",
  component: Alert,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["info", "success", "warning", "error"],
    },
  },
  args: {
    variant: "info",
    title: "اطلاع‌رسانی",
    children: "ارسال رایگان برای سفارش‌های بالای ۵ میلیون تومان.",
  },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 12, maxWidth: 480 }}>
      <Alert variant="info" title="اطلاعات">
        پیام اطلاع‌رسانی نمونه.
      </Alert>
      <Alert variant="success" title="موفق">
        عملیات با موفقیت انجام شد.
      </Alert>
      <Alert variant="warning" title="هشدار">
        لطفاً اطلاعات را دوباره بررسی کنید.
      </Alert>
      <Alert variant="error" title="خطا" onClose={() => {}}>
        خطا در برقراری ارتباط با سرور.
      </Alert>
    </div>
  ),
};
