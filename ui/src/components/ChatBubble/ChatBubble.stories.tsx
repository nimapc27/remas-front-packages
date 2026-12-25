import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChatBubble } from "./ChatBubble";

const meta = {
  title: "Components/ChatBubble",
  component: ChatBubble,
  tags: ["autodocs"],
  argTypes: {
    sender: {
      control: "select",
      options: ["incoming", "outgoing"],
    },
  },
  args: {
    sender: "incoming",
    children: "سلام، چطور می‌تونم کمکتون کنم؟",
  },
} satisfies Meta<typeof ChatBubble>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Conversation: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 8, maxWidth: 420 }}>
      <ChatBubble sender="incoming">
        سلام، در مورد سفارشم سوال داشتم.
      </ChatBubble>
      <ChatBubble sender="outgoing">
        سلام! لطفاً شماره سفارش را ارسال کنید.
      </ChatBubble>
    </div>
  ),
};
