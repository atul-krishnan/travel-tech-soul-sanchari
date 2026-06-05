import { describe, it, expect, afterEach, vi } from "vitest";
import { cleanup, render, screen, fireEvent } from "@testing-library/react";
import { WaitlistForm } from "./waitlist-form";

const whatsappHref = "https://wa.me/917994156854?text=Hi";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function fillAndSubmit(email = "traveller@example.com") {
  fireEvent.change(screen.getByLabelText("Email address"), {
    target: { value: email },
  });
  fireEvent.submit(
    screen.getByRole("button", { name: /join the waitlist/i }).closest("form")!
  );
}

describe("WaitlistForm", () => {
  it("renders the heading, input, and join button", () => {
    render(<WaitlistForm whatsappHref={whatsappHref} />);
    expect(
      screen.getByRole("heading", {
        name: /get first access to the first airplane mode retreat/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Email address")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /join the waitlist/i })
    ).toBeInTheDocument();
  });

  it("offers a WhatsApp link to the provided number", () => {
    render(<WaitlistForm whatsappHref={whatsappHref} />);
    const link = screen.getByRole("link", { name: /whatsapp/i });
    expect(link).toHaveAttribute("href", whatsappHref);
    expect(link).toHaveAttribute("target", "_blank");
  });

  it("posts the email with the default airplane-mode source", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ ok: true }),
    });
    vi.stubGlobal("fetch", fetchMock);

    render(<WaitlistForm whatsappHref={whatsappHref} />);
    fillAndSubmit("reader@example.com");

    await screen.findByText(/on the list/i);
    const body = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(body).toEqual({
      email: "reader@example.com",
      source: "airplane-mode-waitlist",
    });
  });

  it("shows the server error message when the signup fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        json: async () => ({ ok: false, error: "Please enter a valid email address." }),
      })
    );

    render(<WaitlistForm whatsappHref={whatsappHref} />);
    fillAndSubmit();

    expect(
      await screen.findByText("Please enter a valid email address.")
    ).toBeInTheDocument();
  });

  it("shows a network error message when the request throws", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));

    render(<WaitlistForm whatsappHref={whatsappHref} />);
    fillAndSubmit();

    expect(await screen.findByText(/network error/i)).toBeInTheDocument();
  });
});
