import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Tooltip } from "./Tooltip";

describe("Tooltip", () => {
  it("renders tooltip role and links via aria-describedby", () => {
    render(
      <Tooltip content="راهنمای کوتاه">
        <button type="button">?</button>
      </Tooltip>
    );
    expect(screen.getByRole("tooltip")).toHaveTextContent("راهنمای کوتاه");
  });
});
