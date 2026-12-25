import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SideMenu } from "./SideMenu";

describe("SideMenu", () => {
  it("marks active navigation item", () => {
    render(
      <SideMenu
        items={[
          { id: "dash", label: "داشبورد", href: "/dashboard", active: true },
          { id: "orders", label: "سفارش‌ها", href: "/orders", badge: 2 },
        ]}
      />
    );
    expect(screen.getByRole("link", { name: "داشبورد" })).toHaveAttribute(
      "aria-current",
      "page"
    );
    expect(screen.getByText("2")).toBeInTheDocument();
  });

  it("supports flush variant, icon, and footer", () => {
    render(
      <SideMenu
        variant="flush"
        items={[
          {
            id: "dash",
            label: "داشبورد",
            href: "/dashboard",
            icon: <span data-testid="dash-icon" />,
          },
        ]}
        footer={<button type="button">خروج از حساب</button>}
      />
    );
    expect(screen.getByTestId("dash-icon")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "خروج از حساب" })
    ).toBeInTheDocument();
  });
});
