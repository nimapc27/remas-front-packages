import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Pagination } from "./Pagination";

describe("Pagination", () => {
  it("marks current page and handles next click", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Pagination page={1} totalPages={3} onChange={onChange} />);
    expect(screen.getByRole("button", { name: "1" })).toHaveAttribute(
      "aria-current",
      "page"
    );
    await user.click(screen.getByRole("button", { name: "صفحه بعد" }));
    expect(onChange).toHaveBeenCalledWith(2);
  });

  it("truncates many pages on page 1 and hides prev arrow", () => {
    render(<Pagination page={1} totalPages={80} onChange={vi.fn()} />);
    expect(
      screen.queryByRole("button", { name: "صفحه قبل" })
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "صفحه بعد" })
    ).toBeInTheDocument();
    for (const num of ["1", "2", "3", "4", "80"]) {
      expect(screen.getByRole("button", { name: num })).toBeInTheDocument();
    }
    expect(screen.queryByRole("button", { name: "5" })).not.toBeInTheDocument();
    expect(screen.getAllByText("...")).toHaveLength(1);
  });

  it("shows both ellipses and arrows when current page is in the middle", () => {
    render(<Pagination page={40} totalPages={80} onChange={vi.fn()} />);
    expect(
      screen.getByRole("button", { name: "صفحه قبل" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "صفحه بعد" })
    ).toBeInTheDocument();
    for (const num of ["1", "39", "40", "41", "80"]) {
      expect(screen.getByRole("button", { name: num })).toBeInTheDocument();
    }
    expect(screen.getAllByText("...")).toHaveLength(2);
  });

  it("truncates end pages on last page and hides next arrow", () => {
    render(<Pagination page={80} totalPages={80} onChange={vi.fn()} />);
    expect(
      screen.getByRole("button", { name: "صفحه قبل" })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "صفحه بعد" })
    ).not.toBeInTheDocument();
    for (const num of ["1", "77", "78", "79", "80"]) {
      expect(screen.getByRole("button", { name: num })).toBeInTheDocument();
    }
    expect(screen.getAllByText("...")).toHaveLength(1);
  });

  it("renders links when getPageHref is provided", () => {
    render(
      <Pagination
        page={2}
        totalPages={5}
        getPageHref={(p) => (p <= 1 ? "/products" : `/products?page=${p}`)}
      />
    );
    const activeLink = screen.getByRole("link", { name: "2" });
    expect(activeLink).toHaveAttribute("aria-current", "page");
    expect(activeLink).toHaveAttribute("href", "/products?page=2");
    expect(screen.getByRole("link", { name: "صفحه قبل" })).toHaveAttribute(
      "href",
      "/products"
    );
    expect(screen.getByRole("link", { name: "صفحه بعد" })).toHaveAttribute(
      "href",
      "/products?page=3"
    );
  });
});
