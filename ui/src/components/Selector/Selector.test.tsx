import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Checkbox, Radio, Switch } from "./Selector";

describe("Selector", () => {
  it("renders native checkbox, radio, and switch roles", () => {
    render(
      <>
        <Checkbox label="قوانین" defaultChecked />
        <Radio label="گزینه ۱" name="g" />
        <Switch label="اعلان" />
      </>
    );
    expect(screen.getByRole("checkbox", { name: "قوانین" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "گزینه ۱" })).toBeInTheDocument();
    expect(screen.getByRole("switch", { name: "اعلان" })).toBeInTheDocument();
  });
});
