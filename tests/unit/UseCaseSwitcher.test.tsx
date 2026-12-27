import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { UseCaseSwitcher } from "@/components/home/UseCaseSwitcher";
import { en } from "@/lib/i18n/dictionaries/en";

const dict = en.useCasesPage.switcher;
const plannedLabel = en.common.inDevelopment;

describe("UseCaseSwitcher", () => {
  it("renders a tab for every use case", () => {
    render(<UseCaseSwitcher dict={dict} plannedLabel={plannedLabel} />);
    expect(screen.getAllByRole("tab")).toHaveLength(dict.cases.length);
  });

  it("shows the first use case by default", () => {
    render(<UseCaseSwitcher dict={dict} plannedLabel={plannedLabel} />);
    const first = dict.cases[0]!;
    expect(screen.getByRole("tabpanel")).toHaveTextContent(first.summary);
  });

  it("switches the panel without a reload when a tab is clicked", () => {
    render(<UseCaseSwitcher dict={dict} plannedLabel={plannedLabel} />);
    const second = dict.cases[1]!;

    fireEvent.click(screen.getByRole("tab", { name: new RegExp(second.title) }));

    expect(screen.getByRole("tabpanel")).toHaveTextContent(second.summary);
  });

  it("presents only the three public use cases", () => {
    render(<UseCaseSwitcher dict={dict} plannedLabel={plannedLabel} />);
    expect(dict.cases.map((item) => item.id)).toEqual([
      "orders",
      "documents",
      "business-data",
    ]);
    expect(screen.queryByRole("tab", { name: /quote|invoice|planned/i })).toBeNull();
    expect(screen.queryByText(plannedLabel)).toBeNull();
  });
});
