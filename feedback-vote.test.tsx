import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Accordion } from "@/routes/index";

const richItem = [{ q: "How do I unlock Domain Expansion?", rich: true, a: "Clear Shibuya Incident." }];
const plainItem = [{ q: "What are Cursed Points?", a: "Earned from missions and events." }];

describe("Helpful feedback vote", () => {
  it("shows 1 like and removes the Yes/No buttons after pressing Yes", () => {
    render(<Accordion items={richItem} initial={0} />);

    fireEvent.click(screen.getByRole("button", { name: "Yes" }));

    expect(screen.getByText("1 like")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Yes" })).toBeNull();
    expect(screen.queryByRole("button", { name: "No" })).toBeNull();
  });

  it("shows 1 dislike and removes the Yes/No buttons after pressing No", () => {
    render(<Accordion items={richItem} initial={0} />);

    fireEvent.click(screen.getByRole("button", { name: "No" }));

    expect(screen.getByText("1 dislike")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Yes" })).toBeNull();
    expect(screen.queryByRole("button", { name: "No" })).toBeNull();
  });

  it("offers the feedback action on an item without the shrine artwork too", () => {
    render(<Accordion items={plainItem} initial={0} />);

    expect(screen.getByText("Was this helpful?")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "No" }));

    expect(screen.getByText("1 dislike")).toBeInTheDocument();
    expect(screen.queryByText("Was this helpful?")).toBeNull();
  });
});
