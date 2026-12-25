import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DatePicker } from "./DatePicker";

describe("DatePicker", () => {
  it("renders native date and time input types", () => {
    render(
      <>
        <DatePicker label="تاریخ" />
        <DatePicker label="ساعت" mode="time" />
      </>
    );
    expect(screen.getByLabelText("تاریخ")).toHaveAttribute("type", "date");
    expect(screen.getByLabelText("ساعت")).toHaveAttribute("type", "time");
  });
});
