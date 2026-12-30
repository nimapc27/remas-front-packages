import { BankMellat, BankMelli } from "@remas/icons";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { CardNumber } from "./CardNumber";

const meta = {
  title: "Components/CardNumber",
  component: CardNumber,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["debt", "gettingPaid", "canceled"],
    },
    copied: {
      control: "boolean",
    },
  },
  args: {
    variant: "debt",
    copied: false,
    accountNumber: "IR۱۲۴۵۶۸۹۰۱۲۳۴۵۶۷۸۹۰۱۲۳۴",
    ownerName: "حمیدرضا قاسم پور",
    bankLogo: <BankMellat size={24} />,
    amount: "۱٬۵۰۰٬۰۰۰٬۰۰۰",
    onCopy: () => {},
    onAction: () => {},
  },
} satisfies Meta<typeof CardNumber>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 16, maxWidth: 360 }}>
      <CardNumber
        variant="debt"
        accountNumber="IR۱۲۴۵۶۸۹۰۱۲۳۴۵۶۷۸۹۰۱۲۳۴"
        ownerName="حمیدرضا قاسم پور"
        bankLogo={<BankMellat size={24} />}
        amount="۱٬۵۰۰٬۰۰۰٬۰۰۰"
        onCopy={() => {}}
        onAction={() => {}}
      />
      <CardNumber
        variant="debt"
        copied
        accountNumber="IR۱۲۴۵۶۸۹۰۱۲۳۴۵۶۷۸۹۰۱۲۳۴"
        ownerName="حمیدرضا قاسم پور"
        secondaryOwnerInfo="۲۲۸۶۵۴۷۹۸۲"
        bankLogo={<BankMellat size={24} />}
        amount="۱٬۵۰۰٬۰۰۰٬۰۰۰"
        thumbnails={[
          { id: "r1", src: "https://placehold.co/56x56", alt: "رسید ۱" },
          { id: "r2", src: "https://placehold.co/56x56", alt: "رسید ۲" },
        ]}
        onCopy={() => {}}
        onAction={() => {}}
      />
      <CardNumber
        variant="gettingPaid"
        accountNumber="IR۱۲۴۵۶۸۹۰۱۲۳۴۵۶۷۸۹۰۱۲۳۴"
        ownerName="حمیدرضا قاسم پور"
        bankLogo={<BankMelli size={24} />}
        amount="۱٬۵۰۰٬۰۰۰٬۰۰۰"
        onMenuClick={() => {}}
      />
      <CardNumber
        variant="canceled"
        accountNumber="IR۱۲۴۵۶۸۹۰۱۲۳۴۵۶۷۸۹۰۱۲۳۴"
        ownerName="حمیدرضا قاسم پور"
        bankLogo={<BankMellat size={24} />}
      />
    </div>
  ),
};
