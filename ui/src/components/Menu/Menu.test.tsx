import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Menu } from "./Menu";

describe("Menu", () => {
  it("renders menuitem buttons and invokes onSelect", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <Menu
        items={[
          { id: "edit", label: "ویرایش", onSelect },
          { id: "del", label: "حذف", danger: true },
        ]}
      />
    );
    await user.click(screen.getByRole("menuitem", { name: "ویرایش" }));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("menuitem", { name: "حذف" })).toHaveClass("danger");
  });
});
