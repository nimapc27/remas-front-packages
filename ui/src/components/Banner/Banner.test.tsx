import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Banner } from "./Banner";

describe("Banner", () => {
  it("renders banner variant", () => {
    render(<Banner variant="light">پیشنهاد ویژه</Banner>);
    expect(screen.getByText("پیشنهاد ویژه")).toHaveClass("banner", "light");
  });
});
