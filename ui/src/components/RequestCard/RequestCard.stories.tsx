import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tag } from "../Tag";
import { RequestCard } from "./RequestCard";

const meta = {
  title: "Components/RequestCard",
  component: RequestCard,
  tags: ["autodocs"],
  argTypes: {
    tone: {
      control: "select",
      options: ["success", "error", "normal"],
    },
  },
  args: {
    title: "خرید نقد حاضر",
    tone: "success",
    status: (
      <Tag variant="secondary" size="sm">
        بدون پاسخ
      </Tag>
    ),
    onMenuClick: () => {},
    rows: [
      { key: "weight", label: "وزن", value: "۷", unit: "گرم" },
      { key: "rate", label: "فی", value: "۷۴۳٬۴۶۲٬۰۰۰", unit: "ریال" },
      { key: "total", label: "مبلغ کل", value: "۷۴۳٬۴۶۲٬۰۰۰", unit: "ریال" },
      { key: "doc", label: "شماره سند", value: "۲۵۳۲۱" },
      { key: "date", label: "تاریخ", value: "۲۲ اردیبهشت ۱۴۰۵" },
    ],
  },
} satisfies Meta<typeof RequestCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
