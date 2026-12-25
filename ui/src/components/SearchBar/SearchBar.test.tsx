import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SearchBar } from "./SearchBar";

describe("SearchBar", () => {
  it("renders searchbox role with default Persian label", () => {
    render(<SearchBar />);
    expect(screen.getByRole("searchbox", { name: "جستجو" })).toHaveAttribute(
      "type",
      "search"
    );
  });
});
