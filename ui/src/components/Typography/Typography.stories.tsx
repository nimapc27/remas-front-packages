import type { Meta, StoryObj } from "@storybook/react-vite";
import { Typography } from "./Typography";

const meta = {
  title: "Components/Typography",
  component: Typography,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: [
        "headlineL",
        "headlineM",
        "titleL",
        "titleM",
        "bodyL",
        "bodyM",
        "labelL",
        "labelM",
        "labelS",
      ],
    },
    tone: {
      control: "select",
      options: [
        "strong",
        "normal",
        "soft",
        "cta",
        "onColor",
        "success",
        "error",
        "disable",
      ],
    },
    truncate: {
      control: "boolean",
    },
  },
  args: {
    children: "ریماس گالری — طراحی و فروش طلا و جواهر",
    variant: "bodyM",
    tone: "normal",
    truncate: false,
  },
} satisfies Meta<typeof Typography>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Scale: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 12 }}>
      <Typography variant="headlineL">Headline L — تیتر اصلی</Typography>
      <Typography variant="headlineM">Headline M — تیتر بخش</Typography>
      <Typography variant="titleL">Title L — عنوان کارت</Typography>
      <Typography variant="titleM">Title M — زیرعنوان</Typography>
      <Typography variant="bodyL">Body L — متن بدنه بزرگ</Typography>
      <Typography variant="bodyM">Body M — متن بدنه پیش‌فرض</Typography>
      <Typography variant="labelL">Label L — برچسب بزرگ</Typography>
      <Typography variant="labelM">Label M — برچسب متوسط</Typography>
      <Typography variant="labelS">Label S — برچسب کوچک</Typography>
    </div>
  ),
};
