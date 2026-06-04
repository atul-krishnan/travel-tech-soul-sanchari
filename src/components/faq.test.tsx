import { describe, it, expect, afterEach } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { FaqSection } from "./faq";

afterEach(cleanup);

const faqs = [
  { question: "Is Spiti safe?", answer: "Yes, with proper acclimatisation." },
  { question: "When to go?", answer: "Mid-June to September." },
];

describe("FaqSection", () => {
  it("renders nothing when there are no FAQs", () => {
    const { container } = render(<FaqSection faqs={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders every question and answer", () => {
    render(<FaqSection faqs={faqs} />);
    expect(screen.getByText("Is Spiti safe?")).toBeInTheDocument();
    expect(screen.getByText("Yes, with proper acclimatisation.")).toBeInTheDocument();
    expect(screen.getByText("When to go?")).toBeInTheDocument();
  });

  it("emits FAQPage structured data with one entry per question", () => {
    const { container } = render(<FaqSection faqs={faqs} />);
    const script = container.querySelector('script[type="application/ld+json"]');
    const data = JSON.parse(script!.innerHTML);
    expect(data["@type"]).toBe("FAQPage");
    expect(data.mainEntity).toHaveLength(2);
    expect(data.mainEntity[0]["@type"]).toBe("Question");
    expect(data.mainEntity[0].acceptedAnswer.text).toBe(
      "Yes, with proper acclimatisation."
    );
  });
});
