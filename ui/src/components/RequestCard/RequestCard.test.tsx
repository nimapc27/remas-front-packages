import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Tag } from "../Tag";
import { RequestCard } from "./RequestCard";

describe("RequestCard", () => {
  it("renders title with tone, status slot, and all rows including date", () => {
    render(
      <RequestCard
        title="خرید نقد حاضر"
        tone="success"
        status={<Tag variant="secondary">بدون پاسخ</Tag>}
        rows={[
          { key: "weight", label: "وزن", value: "۷", unit: "گرم" },
          { key: "rate", label: "فی", value: "۷۴۳٬۴۶۲٬۰۰۰", unit: "ریال" },
          {
            key: "total",
            label: "مبلغ کل",
            value: "۷۴۳٬۴۶۲٬۰۰۰",
            unit: "ریال",
          },
          { key: "doc", label: "شماره سند", value: "۲۵۳۲۱" },
          { key: "date", label: "تاریخ", value: "۲۲ اردیبهشت ۱۴۰۵" },
        ]}
      />
    );

    const title = screen.getByText("خرید نقد حاضر");
    expect(title).toHaveClass("title", "toneSuccess");
    expect(screen.getByText("بدون پاسخ")).toBeInTheDocument();
    expect(screen.getByText("وزن")).toBeInTheDocument();
    expect(screen.getByText("گرم")).toBeInTheDocument();
    expect(screen.getByText("شماره سند")).toBeInTheDocument();
    expect(screen.getByText("۲۵۳۲۱")).toBeInTheDocument();
    expect(screen.getByText("تاریخ")).toBeInTheDocument();
    expect(screen.getByText("۲۲ اردیبهشت ۱۴۰۵")).toBeInTheDocument();
  });

  it("calls onMenuClick when menu button is clicked", async () => {
    const user = userEvent.setup();
    const onMenuClick = vi.fn();
    render(
      <RequestCard
        title="درخواست فروش"
        tone="error"
        rows={[{ label: "وزن", value: "۳", unit: "گرم" }]}
        onMenuClick={onMenuClick}
      />
    );

    expect(screen.getByText("درخواست فروش")).toHaveClass("toneError");
    await user.click(screen.getByRole("button", { name: "گزینه‌های بیشتر" }));
    expect(onMenuClick).toHaveBeenCalledTimes(1);
  });
});
