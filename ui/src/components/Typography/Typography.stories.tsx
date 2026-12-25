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
        "displayL",
        "displayM",
        "displayS",
        "headlineXL",
        "headlineL",
        "headlineM",
        "headlineS",
        "titleXL",
        "titleL",
        "titleM",
        "titleS",
        "titleXS",
        "bodyXXXL",
        "bodyXXL",
        "bodyXL",
        "bodyL",
        "bodyM",
        "bodyS",
        "bodyXS",
        "labelL",
        "labelM",
        "labelS",
        "labelXS",
        "labelXXS",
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
      <Typography variant="displayL">Display L — نمایشی بزرگ</Typography>
      <Typography variant="displayM">Display M — نمایشی متوسط</Typography>
      <Typography variant="displayS">Display S — نمایشی کوچک</Typography>
      <Typography variant="headlineXL">Headline XL — تیتر خیلی بزرگ</Typography>
      <Typography variant="headlineL">Headline L — تیتر اصلی</Typography>
      <Typography variant="headlineM">Headline M — تیتر بخش</Typography>
      <Typography variant="headlineS">Headline S — تیتر کوچک</Typography>
      <Typography variant="titleXL">Title XL — عنوان خیلی بزرگ</Typography>
      <Typography variant="titleL">Title L — عنوان کارت</Typography>
      <Typography variant="titleM">Title M — زیرعنوان</Typography>
      <Typography variant="titleS">Title S — عنوان کوچک</Typography>
      <Typography variant="titleXS">Title XS — عنوان خیلی کوچک</Typography>
      <Typography variant="bodyXXXL">Body XXXL — متن بدنه ۳XL</Typography>
      <Typography variant="bodyXXL">Body XXL — متن بدنه ۲XL</Typography>
      <Typography variant="bodyXL">Body XL — متن بدنه XL</Typography>
      <Typography variant="bodyL">Body L — متن بدنه بزرگ</Typography>
      <Typography variant="bodyM">Body M — متن بدنه پیش‌فرض</Typography>
      <Typography variant="bodyS">Body S — متن بدنه کوچک</Typography>
      <Typography variant="bodyXS">Body XS — متن بدنه خیلی کوچک</Typography>
      <Typography variant="labelL">Label L — برچسب بزرگ</Typography>
      <Typography variant="labelM">Label M — برچسب متوسط</Typography>
      <Typography variant="labelS">Label S — برچسب کوچک</Typography>
      <Typography variant="labelXS">Label XS — برچسب خیلی کوچک</Typography>
      <Typography variant="labelXXS">Label XXS — برچسب ریز</Typography>
    </div>
  ),
};
