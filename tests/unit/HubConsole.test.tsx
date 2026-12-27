import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HubConsole } from "@/components/home/HubConsole";
import { en } from "@/lib/i18n/dictionaries/en";

const dict = en.home.console;
const scenarios = dict.scenarios;

const firstStep = (index: number) => scenarios[index]!.steps[0]!.text;
const lastStep = (index: number) => scenarios[index]!.steps.at(-1)!.text;

function renderConsole() {
  render(<HubConsole dict={dict} conceptDemoLabel={en.common.conceptDemo} />);
  return within(screen.getByRole("tabpanel"));
}

describe("HubConsole", () => {
  it("renders one tab per scenario and marks it as a demo with sample data", () => {
    renderConsole();
    expect(screen.getAllByRole("tab")).toHaveLength(scenarios.length);
    expect(screen.getByText(en.common.conceptDemo)).toBeInTheDocument();
  });

  it("starts with the task step and reveals all five steps over time", async () => {
    const panel = renderConsole();

    // Step 1 (task) is visible immediately, the result is not yet.
    expect(panel.getByText(firstStep(0))).toBeInTheDocument();
    expect(panel.queryByText(lastStep(0))).not.toBeInTheDocument();

    // The controlled sequence finishes on its own (5 steps × 650 ms).
    await waitFor(
      () => expect(panel.getByText(lastStep(0))).toBeInTheDocument(),
      { timeout: 6000 },
    );
    for (const step of scenarios[0]!.steps) {
      expect(panel.getByText(step.text)).toBeInTheDocument();
    }
  });

  it("shows the owner's decision only once the sequence has finished", async () => {
    const panel = renderConsole();
    const decision = scenarios[0]!.decision;

    expect(panel.queryByText(decision)).not.toBeInTheDocument();
    await waitFor(
      () => expect(panel.getByText(decision)).toBeInTheDocument(),
      { timeout: 6000 },
    );
    expect(panel.getByText(dict.decisionLabel)).toBeInTheDocument();
  });

  it("does not repeat a generic done status for every step", async () => {
    const panel = renderConsole();
    await waitFor(
      () => expect(panel.getByText(lastStep(0))).toBeInTheDocument(),
      { timeout: 6000 },
    );
    expect(panel.queryByText(dict.statusRunning)).not.toBeInTheDocument();
  });

  it("switches scenarios on click and restarts the sequence", () => {
    const panel = renderConsole();
    const second = scenarios[1]!;

    fireEvent.click(screen.getByRole("tab", { name: second.chip }));

    expect(screen.getByRole("tab", { name: second.chip })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(panel.getByText(firstStep(1))).toBeInTheDocument();
    // Restart: later steps hidden again right after switching.
    expect(panel.queryByText(lastStep(1))).not.toBeInTheDocument();
  });

  it("supports arrow-key navigation between scenarios", () => {
    renderConsole();
    const tabs = screen.getAllByRole("tab");

    fireEvent.keyDown(tabs[0]!, { key: "ArrowDown" });

    expect(tabs[1]).toHaveAttribute("aria-selected", "true");
  });

  it("offers a replay control", async () => {
    const panel = renderConsole();

    await waitFor(
      () => expect(panel.getByText(lastStep(0))).toBeInTheDocument(),
      { timeout: 6000 },
    );

    fireEvent.click(screen.getByRole("button", { name: dict.replay }));
    expect(panel.queryByText(lastStep(0))).not.toBeInTheDocument();
    expect(panel.getByText(firstStep(0))).toBeInTheDocument();
  });
});
