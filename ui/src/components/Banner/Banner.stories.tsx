import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button";
import { Banner } from "./Banner";

const meta = {
  title: "Components/Banner",
  component: Banner,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "light"],
    },
  },
  args: {
    variant: "primary",
    children: (
      <>
        <span>جشنواره فروش ویژه طلای ۱۸ عیار</span>
        <Button variant="on-color" size="sm">
          مشاهده
        </Button>
      </>
    ),
  },
} satisfies Meta<typeof Banner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
