import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Dropdown } from "./Dropdown";

describe("Dropdown", () => {
  it("renders native select options and triggers onChange", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <Dropdown
        label="عیار"
        defaultValue="18"
        onChange={onChange}
        options={[
          { value: "18", label: "۱۸ عیار" },
          { value: "24", label: "۲۴ عیار" },
        ]}
      />
    );
    await user.selectOptions(screen.getByLabelText("عیار"), "24");
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(screen.getByLabelText("عیار")).not.toHaveClass("round");
  });

  it("applies round class when corner is round", () => {
    render(
      <Dropdown
        label="عیار"
        corner="round"
        options={[{ value: "18", label: "۱۸ عیار" }]}
      />
    );
    expect(screen.getByLabelText("عیار")).toHaveClass("round");
  });
});
