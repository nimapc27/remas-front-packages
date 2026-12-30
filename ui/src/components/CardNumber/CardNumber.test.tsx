import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { CardNumber } from "./CardNumber";

describe("CardNumber", () => {
  it("renders debt variant and handles copy and action clicks", async () => {
    const user = userEvent.setup();
    const onCopy = vi.fn();
    const onAction = vi.fn();

    render(
      <CardNumber
        accountNumber="IR۱۲۴۵۶۸۹۰۱۲۳۴۵۶۷۸۹۰۱۲۳۴"
        ownerName="حمیدرضا قاسم پور"
        amount="۱٬۵۰۰٬۰۰۰٬۰۰۰"
        onCopy={onCopy}
        onAction={onAction}
      />
    );

    expect(screen.getByText("IR۱۲۴۵۶۸۹۰۱۲۳۴۵۶۷۸۹۰۱۲۳۴")).toBeInTheDocument();
    expect(screen.getByText("حمیدرضا قاسم پور")).toBeInTheDocument();
    expect(screen.getByText("۱٬۵۰۰٬۰۰۰٬۰۰۰")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "کپی شماره حساب" }));
    expect(onCopy).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole("button", { name: "ثبت رسید" }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });

  it("applies copied border and renders receipt thumbnails when provided", () => {
    const { container } = render(
      <CardNumber
        variant="debt"
        copied
        accountNumber="IR۱۲۴۵"
        ownerName="کاربر"
        secondaryOwnerInfo="۲۲۸۶۵۴۷۹۸۲"
        amount="۱٬۰۰۰"
        thumbnails={[
          { src: "/receipt-1.png", alt: "رسید اول" },
          { src: "/receipt-2.png", alt: "رسید دوم" },
        ]}
      />
    );

    expect(container.firstChild).toHaveClass("card", "bordered");
    expect(screen.getByText("۲۲۸۶۵۴۷۹۸۲")).toBeInTheDocument();
    expect(screen.getByAltText("رسید اول")).toBeInTheDocument();
    expect(screen.getByAltText("رسید دوم")).toBeInTheDocument();
  });

  it("renders gettingPaid variant with menu button and canceled variant disabled", async () => {
    const user = userEvent.setup();
    const onMenuClick = vi.fn();

    const { rerender } = render(
      <CardNumber
        variant="gettingPaid"
        accountNumber="IR۹۹۹"
        ownerName="فروشنده"
        amount="۵۰۰٬۰۰۰"
        onMenuClick={onMenuClick}
      />
    );

    expect(
      screen.queryByRole("button", { name: "ثبت رسید" })
    ).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "گزینه‌های بیشتر" }));
    expect(onMenuClick).toHaveBeenCalledTimes(1);

    rerender(
      <CardNumber
        variant="canceled"
        accountNumber="IR۹۹۹"
        ownerName="فروشنده"
      />
    );

    expect(screen.getByText("لغو شده")).toBeInTheDocument();
    expect(
      screen.getByText("لطفا مبلغی به این حساب واریز نشود")
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "کپی شماره حساب" })
    ).toBeDisabled();
    expect(screen.getByRole("button", { name: "ثبت رسید" })).toBeDisabled();
  });
});
