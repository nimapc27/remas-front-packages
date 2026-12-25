import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Slider } from "./Slider";

describe("Slider", () => {
  it("renders native range slider", () => {
    render(<Slider aria-label="قیمت" min={0} max={100} defaultValue={40} />);
    expect(screen.getByRole("slider", { name: "قیمت" })).toHaveValue("40");
  });
});
