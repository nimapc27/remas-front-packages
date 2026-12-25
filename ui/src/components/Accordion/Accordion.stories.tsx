import type { Meta, StoryObj } from "@storybook/react-vite";
import { Accordion } from "./Accordion";

const meta = {
  title: "Components/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  args: {
    items: [
      {
        id: "1",
        title: "نحوه ارسال سفارش چگونه است؟",
        content: "ارسال با پست بیمه‌شده انجام می‌شود.",
        defaultOpen: true,
      },
      {
        id: "2",
        title: "آیا ضمانت اصالت دارد؟",
        content: "تمامی محصولات همراه فاکتور رسمی ارسال می‌شوند.",
      },
    ],
  },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
