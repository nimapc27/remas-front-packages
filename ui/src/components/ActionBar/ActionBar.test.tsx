import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ActionBar } from "./ActionBar";

describe("ActionBar", () => {
  it("renders action bar container", () => {
    render(<ActionBar>اکشن</ActionBar>);
    expect(screen.getByText("اکشن")).toHaveClass("bar");
  });
});
