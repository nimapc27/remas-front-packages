import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";
import { ButtonLoading } from "./ButtonLoading";

const VARIANTS = [
  "primary",
  "secondary",
  "tertiary",
  "outline",
  "p-outline",
  "on-color",
  "text",
  "success",
  "unsuccess",
] as const;

const SIZES = ["sm", "md", "lg", "xl", "2xl"] as const;

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: VARIANTS,
    },
    size: {
      control: "select",
      options: SIZES,
    },
    corner: {
      control: "select",
      options: ["angle", "round"],
    },
    disabled: {
      control: "boolean",
    },
    fullWidth: {
      control: "boolean",
    },
    iconOnly: {
      control: "boolean",
    },
  },
  args: {
    children: "عنوان دکمه",
    variant: "primary",
    size: "md",
    corner: "angle",
    disabled: false,
    fullWidth: false,
    iconOnly: false,
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllVariants: Story = {
  render: (args) => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
      {VARIANTS.map((variant) => (
        <Button key={variant} {...args} variant={variant}>
          {variant}
        </Button>
      ))}
      <Button {...args} disabled>
        disabled
      </Button>
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 12,
      }}>
      {SIZES.map((size) => (
        <Button key={size} {...args} size={size}>
          سایز {size.toUpperCase()}
        </Button>
      ))}
    </div>
  ),
};

export const Corners: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 12 }}>
      <Button {...args} corner="angle">
        Angle
      </Button>
      <Button {...args} corner="round">
        Round
      </Button>
    </div>
  ),
};

export const Loading: Story = {
  render: (args) => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
      <ButtonLoading {...args} loading>
        در حال ارسال
      </ButtonLoading>
      {[0, 50, 75, 100].map((progress) => (
        <ButtonLoading key={progress} {...args} loading progress={progress}>
          {progress}%
        </ButtonLoading>
      ))}
    </div>
  ),
};
