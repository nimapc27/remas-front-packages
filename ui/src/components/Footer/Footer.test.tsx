import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Footer } from "./Footer";

describe("Footer", () => {
  it("renders semantic contentinfo landmark", () => {
    render(<Footer>© ریماس گالری</Footer>);
    expect(screen.getByRole("contentinfo")).toHaveTextContent("© ریماس گالری");
  });
});
