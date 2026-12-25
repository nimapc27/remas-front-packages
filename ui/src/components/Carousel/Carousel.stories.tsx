import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card } from "../Card";
import { Carousel } from "./Carousel";

const meta = {
  title: "Components/Carousel",
  component: Carousel,
  tags: ["autodocs"],
  args: {
    "aria-label": "نمونه اسلایدر",
    children: [1, 2, 3, 4].map((n) => (
      <Card key={n} style={{ width: 200 }}>
        کارت شماره {n}
      </Card>
    )),
  },
} satisfies Meta<typeof Carousel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
