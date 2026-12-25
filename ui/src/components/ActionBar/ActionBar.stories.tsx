import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button";
import { ActionBar } from "./ActionBar";

const meta = {
  title: "Components/ActionBar",
  component: ActionBar,
  tags: ["autodocs"],
  args: {
    children: (
      <>
        <span>مبلغ کل: ۱۲,۵۰۰,۰۰۰ تومان</span>
        <Button>ادامه خرید</Button>
      </>
    ),
  },
} satisfies Meta<typeof ActionBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
