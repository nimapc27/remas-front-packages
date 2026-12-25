import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card } from "./Card";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["outlined", "flat", "elevated"],
    },
    compact: {
      control: "boolean",
    },
  },
  args: {
    variant: "outlined",
    compact: false,
    children: "محتوای کارت محصول یا اطلاعات.",
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
