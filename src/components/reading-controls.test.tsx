import { describe, it, expect, afterEach, beforeEach } from "vitest";
import { cleanup, render, screen, fireEvent } from "@testing-library/react";
import { ReadingControls } from "./reading-controls";

const storageKey = "soul-sanchari-reading-scale";

beforeEach(() => {
  localStorage.clear();
  document.documentElement.style.removeProperty("--reading-scale");
});

afterEach(cleanup);

describe("ReadingControls", () => {
  it("renders A− and A+ controls", () => {
    render(<ReadingControls />);
    expect(screen.getByLabelText("Decrease text size")).toBeInTheDocument();
    expect(screen.getByLabelText("Increase text size")).toBeInTheDocument();
  });

  it("increases the reading scale and persists it", () => {
    render(<ReadingControls />);
    fireEvent.click(screen.getByLabelText("Increase text size"));
    expect(
      document.documentElement.style.getPropertyValue("--reading-scale")
    ).toBe("1.15");
    expect(localStorage.getItem(storageKey)).toBe("1.15");
  });

  it("restores a previously saved scale on mount", () => {
    localStorage.setItem(storageKey, "1.3");
    render(<ReadingControls />);
    expect(
      document.documentElement.style.getPropertyValue("--reading-scale")
    ).toBe("1.3");
  });

  it("disables A− at the smallest size", () => {
    localStorage.setItem(storageKey, "0.9");
    render(<ReadingControls />);
    expect(screen.getByLabelText("Decrease text size")).toBeDisabled();
  });

  it("disables A+ at the largest size", () => {
    localStorage.setItem(storageKey, "1.3");
    render(<ReadingControls />);
    expect(screen.getByLabelText("Increase text size")).toBeDisabled();
  });
});
