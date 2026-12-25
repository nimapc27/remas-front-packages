import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Spinner } from "./Spinner";

describe("Spinner", () => {
  it("renders a single status element with accessible label", () => {
    render(<Spinner size="lg" variant="secondary" />);
    const spinner = screen.getByRole("status", { name: "در حال بارگذاری" });
    expect(spinner).toHaveClass("spinner", "lg", "secondary");
    expect(spinner.childElementCount).toBe(0);
  });
});
