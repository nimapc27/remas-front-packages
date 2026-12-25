import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CardsList } from "./CardsList";

describe("CardsList", () => {
  it("renders title, headerAction, and children in vertical orientation by default", () => {
    render(
      <CardsList title="تاریخ:" headerAction={<span>مشاهده همه</span>}>
        <div>کارت ۱</div>
        <div>کارت ۲</div>
      </CardsList>
    );
    expect(screen.getByText("تاریخ:")).toBeInTheDocument();
    expect(screen.getByText("مشاهده همه")).toBeInTheDocument();
    const items = screen.getByText("کارت ۱").parentElement;
    expect(items).toHaveClass("items", "vertical");
  });

  it("supports horizontal orientation and disabled state", () => {
    const { container } = render(
      <CardsList orientation="horizontal" disabled title="کارت‌ها">
        <div>کارت ۱</div>
      </CardsList>
    );
    const root = container.firstElementChild;
    expect(root).toHaveClass("cardsList", "disabled");
    expect(root).toHaveAttribute("aria-disabled", "true");
    const items = screen.getByText("کارت ۱").parentElement;
    expect(items).toHaveClass("items", "horizontal");
  });
});
