import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./Button";
import { ButtonLoading } from "./ButtonLoading";

function CustomLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a href={href} className={className} data-custom-link="true">
      {children}
    </a>
  );
}

describe("Button", () => {
  it("renders minimal DOM (no wrapper elements for text)", () => {
    render(<Button>ثبت سفارش</Button>);
    const btn = screen.getByRole("button", { name: "ثبت سفارش" });
    expect(btn).toBeInTheDocument();
    expect(btn).toHaveAttribute("type", "button");
    expect(btn).toHaveClass("button", "primary", "md", "angle");
    expect(btn.childElementCount).toBe(0);
  });

  it("applies variant, size, corner, fullWidth, and iconOnly classes", () => {
    render(
      <Button variant="unsuccess" size="xl" corner="round" fullWidth iconOnly>
        +
      </Button>
    );
    const btn = screen.getByRole("button", { name: "+" });
    expect(btn).toHaveClass(
      "unsuccess",
      "xl",
      "round",
      "fullWidth",
      "iconOnly"
    );
  });

  it("applies success variant and 2xl size classes", () => {
    render(
      <Button variant="success" size="2xl" iconOnly aria-label="تایید">
        ✓
      </Button>
    );
    const btn = screen.getByRole("button", { name: "تایید" });
    expect(btn).toHaveClass("success", "xxl", "iconOnly");
  });

  it("renders rightIcon before label and leftIcon after label (RTL order)", () => {
    render(
      <Button
        rightIcon={<span data-testid="right-icon" />}
        leftIcon={<span data-testid="left-icon" />}>
        متن
      </Button>
    );
    const btn = screen.getByRole("button", { name: "متن" });
    const right = screen.getByTestId("right-icon");
    const left = screen.getByTestId("left-icon");
    expect(btn.firstElementChild).toBe(right);
    expect(btn.lastElementChild).toBe(left);
  });

  it("handles click when enabled", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>کلیک</Button>);
    await user.click(screen.getByRole("button", { name: "کلیک" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("blocks interaction when disabled", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        غیرفعال
      </Button>
    );
    const btn = screen.getByRole("button", { name: "غیرفعال" });
    expect(btn).toBeDisabled();
    await user.click(btn);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("renders anchor element when href is provided", () => {
    render(
      <Button href="/products" variant="secondary" size="lg">
        مشاهده
      </Button>
    );
    const link = screen.getByRole("link", { name: "مشاهده" });
    expect(link).toHaveAttribute("href", "/products");
    expect(link).toHaveClass("button", "secondary", "lg", "angle");
    expect(link.childElementCount).toBe(0);
  });

  it("renders custom linkComponent when href and linkComponent are provided", () => {
    render(
      <Button href="/about" linkComponent={CustomLink}>
        درباره ما
      </Button>
    );
    const link = screen.getByRole("link", { name: "درباره ما" });
    expect(link).toHaveAttribute("data-custom-link", "true");
    expect(link).toHaveAttribute("href", "/about");
  });
});

describe("ButtonLoading", () => {
  it("renders plain Button with no extra nodes when not loading", () => {
    render(<ButtonLoading>ارسال</ButtonLoading>);
    const btn = screen.getByRole("button", { name: "ارسال" });
    expect(btn).not.toHaveAttribute("aria-busy");
    expect(btn.childElementCount).toBe(0);
  });

  it("renders loading state with spinner and clamps progress css var", () => {
    render(
      <ButtonLoading loading progress={150}>
        در حال ارسال
      </ButtonLoading>
    );
    const btn = screen.getByRole("button", { name: "در حال ارسال" });
    expect(btn).toHaveAttribute("aria-busy", "true");
    expect(btn).toHaveAttribute("aria-disabled", "true");
    expect(btn).toHaveAttribute("data-loading", "true");
    expect(btn).toHaveClass("loading", "hasProgress");
    expect(btn.style.getPropertyValue("--rm-progress")).toBe("100%");
    expect(btn.childElementCount).toBe(1);
    expect(btn.querySelector(".spinner")).toBeInTheDocument();
  });

  it("hides label in iconOnly loading state", () => {
    render(
      <ButtonLoading loading iconOnly aria-label="بارگذاری">
        ×
      </ButtonLoading>
    );
    const btn = screen.getByRole("button", { name: "بارگذاری" });
    expect(btn.textContent).toBe("");
    expect(btn.querySelector(".spinner")).toBeInTheDocument();
  });
});
