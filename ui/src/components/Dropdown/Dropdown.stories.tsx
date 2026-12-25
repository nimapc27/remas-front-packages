import type { Meta, StoryObj } from "@storybook/react-vite";
import { Dropdown } from "./Dropdown";

const meta = {
  title: "Components/Dropdown",
  component: Dropdown,
  tags: ["autodocs"],
  argTypes: {
    corner: {
      control: "select",
      options: ["angle", "round"],
    },
  },
  args: {
    label: "نوع طلا",
    placeholder: "انتخاب کنید",
    defaultValue: "",
    corner: "angle",
    options: [
      { value: "18k", label: "طلا ۱۸ عیار" },
      { value: "24k", label: "طلا ۲۴ عیار" },
      { value: "coin", label: "سکه" },
    ],
  },
} satisfies Meta<typeof Dropdown>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
