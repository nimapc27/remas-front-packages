import type { Meta, StoryObj } from "@storybook/react-vite";
import { Chip } from "./Chip";

const meta = {
  title: "Components/Chip",
  component: Chip,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["outlined", "filled", "secondary"],
    },
    size: {
      control: "select",
      options: ["sm", "lg"],
    },
    selected: {
      control: "boolean",
    },
    disabled: {
      control: "boolean",
    },
  },
  args: {
    children: "طلا ۱۸ عیار",
    selected: false,
    disabled: false,
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const States: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      <Chip>پیش‌فرض</Chip>
      <Chip selected>انتخاب‌شده</Chip>
      <Chip disabled>غیرفعال</Chip>
    </div>
  ),
};

export const Filled: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      <Chip variant="filled" size="lg">
        پیش‌فرض
      </Chip>
      <Chip variant="filled" size="lg" selected>
        انتخاب‌شده
      </Chip>
      <Chip variant="filled" size="lg" disabled>
        غیرفعال
      </Chip>
    </div>
  ),
};

export const Secondary: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      <Chip variant="secondary" size="lg">
        پیش‌فرض
      </Chip>
      <Chip variant="secondary" size="lg" selected>
        انتخاب‌شده
      </Chip>
      <Chip variant="secondary" size="lg" disabled>
        غیرفعال
      </Chip>
    </div>
  ),
};
