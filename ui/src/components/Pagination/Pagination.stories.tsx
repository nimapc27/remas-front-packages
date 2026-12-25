import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Pagination } from "./Pagination";

const meta = {
  title: "Components/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  args: {
    page: 1,
    totalPages: 5,
    onChange: () => {},
  },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {
  render: (args) => {
    const [p, setP] = useState(args.page);
    return <Pagination {...args} page={p} onChange={setP} />;
  },
};

export const ManyPages: Story = {
  args: {
    page: 1,
    totalPages: 80,
  },
  render: (args) => {
    const [p, setP] = useState(args.page);
    return <Pagination {...args} page={p} onChange={setP} />;
  },
};
