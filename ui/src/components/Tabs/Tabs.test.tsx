import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Tabs } from "./Tabs";

describe("Tabs", () => {
  it("marks active tab and calls onChange", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <Tabs
        aria-label="بخش‌ها"
        value="a"
        onChange={onChange}
        items={[
          { value: "a", label: "مشخصات" },
          { value: "b", label: "نظرات" },
        ]}
      />
    );
    expect(screen.getByRole("tab", { name: "مشخصات" })).toHaveAttribute(
      "aria-selected",
      "true"
    );
    await user.click(screen.getByRole("tab", { name: "نظرات" }));
    expect(onChange).toHaveBeenCalledWith("b");
  });
});
