import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Breadcrumbs } from "./Breadcrumbs";

describe("Breadcrumbs", () => {
  it("renders links and marks last item as current page", () => {
    render(
      <Breadcrumbs
        items={[{ label: "خانه", href: "/" }, { label: "دستبند" }]}
      />
    );
    expect(screen.getByRole("link", { name: "خانه" })).toHaveAttribute(
      "href",
      "/"
    );
    expect(screen.getByText("دستبند")).toHaveAttribute("aria-current", "page");
  });
});
