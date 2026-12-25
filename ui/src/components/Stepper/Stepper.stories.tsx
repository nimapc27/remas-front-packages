import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stepper } from "./Stepper";

const meta = {
  title: "Components/Stepper",
  component: Stepper,
  tags: ["autodocs"],
  args: {
    current: 1,
    steps: [
      { id: "cart", label: "سبد خرید" },
      { id: "address", label: "آدرس" },
      { id: "pay", label: "پرداخت" },
    ],
  },
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
