import type { Meta, StoryObj } from "@storybook/react-vite";
import { List } from "./List";

const meta = {
  title: "Components/List",
  component: List,
  tags: ["autodocs"],
  args: {
    items: [
      { id: "1", content: "وزن خالص", trailing: "۴.۲ گرم" },
      { id: "2", content: "عیار", trailing: "۱۸ عیار" },
    ],
  },
} satisfies Meta<typeof List>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
