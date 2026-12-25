import type { Meta, StoryObj } from "@storybook/react-vite";
import { TextField } from "./TextField";

const meta = {
  title: "Components/TextField",
  component: TextField,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    fullWidth: {
      control: "boolean",
    },
    disabled: {
      control: "boolean",
    },
  },
  args: {
    label: "شماره موبایل",
    placeholder: "09123456789",
    helperText: "کد تأیید به این شماره پیامک می‌شود.",
    size: "md",
    fullWidth: false,
    disabled: false,
  },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const ErrorState: Story = {
  args: {
    label: "کد ملی",
    defaultValue: "123",
    error: "کد ملی باید ۱۰ رقم باشد.",
  },
};
