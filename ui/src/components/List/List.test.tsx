import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { List } from "./List";

describe("List", () => {
  it("renders list items", () => {
    render(<List items={[{ id: "1", content: "آیتم اول" }]} />);
    expect(screen.getByRole("list")).toBeInTheDocument();
    expect(screen.getByText("آیتم اول")).toBeInTheDocument();
  });
});
