import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AppBar, BottomNav } from "./Navigation";

describe("Navigation", () => {
  it("renders AppBar and BottomNav with active item", () => {
    render(
      <>
        <AppBar>ریماس</AppBar>
        <BottomNav
          items={[
            { id: "home", label: "خانه", href: "/", active: true },
            { id: "cart", label: "سبد", href: "/cart" },
          ]}
        />
      </>
    );
    expect(screen.getByRole("banner")).toHaveTextContent("ریماس");
    expect(screen.getByRole("link", { name: "خانه" })).toHaveAttribute(
      "aria-current",
      "page"
    );
  });
});
