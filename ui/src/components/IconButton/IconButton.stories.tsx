import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconButton } from "./IconButton";

const meta = {
  title: "Components/IconButton",
  component: IconButton,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: [
        "primary",
        "secondary",
        "tertiary",
        "outline",
        "p-outline",
        "on-color",
        "text",
        "success",
        "unsuccess",
      ],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg", "xl", "2xl"],
    },
    corner: {
      control: "select",
      options: ["angle", "round"],
    },
    disabled: {
      control: "boolean",
    },
  },
  args: {
    "aria-label": "افزودن",
    children: "+",
    variant: "primary",
    size: "md",
    corner: "round",
  },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
