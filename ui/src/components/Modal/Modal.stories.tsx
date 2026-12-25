import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button } from "../Button";
import { Modal } from "./Modal";

const meta = {
  title: "Components/Modal",
  component: Modal,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["dialog", "sheet"],
    },
    open: {
      control: "boolean",
    },
  },
  args: {
    open: false,
    onClose: () => {},
    title: "عنوان دیالوگ",
    variant: "dialog",
    children: "محتوای پنجره یا باتم شیت.",
  },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>باز کردن</Button>
        <Modal {...args} open={open} onClose={() => setOpen(false)} />
      </>
    );
  },
};
