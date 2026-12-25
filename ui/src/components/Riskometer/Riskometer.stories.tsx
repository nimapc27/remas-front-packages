import type { Meta, StoryObj } from "@storybook/react-vite";
import { RISK_LEVELS, Riskometer } from "./Riskometer";

const meta = {
  title: "Components/Riskometer",
  component: Riskometer,
  tags: ["autodocs"],
  argTypes: {
    risk: {
      control: "select",
      options: RISK_LEVELS,
    },
  },
  args: {
    risk: "zero",
  },
} satisfies Meta<typeof Riskometer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllLevels: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 24, maxWidth: 428 }}>
      {RISK_LEVELS.map((risk) => (
        <Riskometer key={risk} risk={risk} />
      ))}
    </div>
  ),
};
