import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ChatBubble } from "./ChatBubble";

describe("ChatBubble", () => {
  it("applies incoming/outgoing alignment class", () => {
    render(<ChatBubble sender="outgoing">سلام</ChatBubble>);
    expect(screen.getByText("سلام")).toHaveClass("bubble", "outgoing");
  });
});
