import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Accordion } from "./Accordion";

describe("Accordion", () => {
  it("toggles native details element on summary click", async () => {
    const user = userEvent.setup();
    render(
      <Accordion
        items={[{ id: "1", title: "سوال اول", content: "پاسخ اول" }]}
      />
    );
    const summary = screen.getByText("سوال اول");
    const details = summary.closest("details");
    expect(details).not.toHaveAttribute("open");
    await user.click(summary);
    expect(details).toHaveAttribute("open");
  });
});
