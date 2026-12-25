import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Tag } from "./Tag";

describe("Tag", () => {
  it("renders a single span with default variant and size", () => {
    render(<Tag>جدید</Tag>);
    const el = screen.getByText("جدید");
    expect(el.tagName).toBe("SPAN");
    expect(el).toHaveClass("tag", "neutral", "md");
    expect(el.childElementCount).toBe(0);
  });

  it("applies variant and size classes", () => {
    render(
      <Tag variant="success" size="sm">
        موجود
      </Tag>
    );
    expect(screen.getByText("موجود")).toHaveClass("success", "sm");
  });
});
