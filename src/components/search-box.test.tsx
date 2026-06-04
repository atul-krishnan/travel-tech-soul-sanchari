import { describe, it, expect, afterEach, vi } from "vitest";
import { cleanup, render, screen, fireEvent } from "@testing-library/react";
import { SearchBox } from "./search-box";

const push = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

afterEach(() => {
  cleanup();
  push.mockClear();
});

describe("SearchBox", () => {
  it("navigates to the search page with the encoded query on submit", () => {
    render(<SearchBox />);
    const input = screen.getByRole("searchbox");
    fireEvent.change(input, { target: { value: "spiti valley" } });
    fireEvent.submit(input.closest("form")!);
    expect(push).toHaveBeenCalledWith("/search?q=spiti%20valley");
  });

  it("does not navigate when the query is empty or whitespace", () => {
    render(<SearchBox />);
    const input = screen.getByRole("searchbox");
    fireEvent.change(input, { target: { value: "   " } });
    fireEvent.submit(input.closest("form")!);
    expect(push).not.toHaveBeenCalled();
  });

  it("pre-fills the input with the initial query", () => {
    render(<SearchBox initialQuery="kerala" />);
    expect(screen.getByRole("searchbox")).toHaveValue("kerala");
  });
});
