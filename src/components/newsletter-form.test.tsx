import { describe, it, expect, afterEach, vi } from "vitest";
import { cleanup, render, screen, fireEvent } from "@testing-library/react";
import { NewsletterForm } from "./newsletter-form";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function fillAndSubmit(email = "traveller@example.com") {
  fireEvent.change(screen.getByLabelText("Email address"), {
    target: { value: email },
  });
  fireEvent.submit(screen.getByRole("button").closest("form")!);
}

describe("NewsletterForm", () => {
  it("renders the signup heading, input, and button", () => {
    render(<NewsletterForm />);
    expect(screen.getByText(/The Sanchari Letter/i)).toBeInTheDocument();
    expect(screen.getByLabelText("Email address")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sign up" })).toBeInTheDocument();
  });

  it("mentions the lead magnet when one is provided", () => {
    render(<NewsletterForm leadMagnet="Monsoon Packing Checklist" />);
    expect(screen.getByText(/Monsoon Packing Checklist/)).toBeInTheDocument();
  });

  it("shows a success message after a successful signup", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ ok: true }),
      })
    );

    render(<NewsletterForm source="homepage" />);
    fillAndSubmit();

    expect(await screen.findByText(/you're on the list/i)).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledWith(
      "/api/newsletter",
      expect.objectContaining({ method: "POST" })
    );
  });

  it("posts the entered email and source to the API", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ ok: true }),
    });
    vi.stubGlobal("fetch", fetchMock);

    render(<NewsletterForm source="resources" />);
    fillAndSubmit("reader@example.com");

    await screen.findByText(/you're on the list/i);
    const body = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(body).toEqual({ email: "reader@example.com", source: "resources" });
  });

  it("shows the server error message when signup fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        json: async () => ({ ok: false, error: "Please enter a valid email address." }),
      })
    );

    render(<NewsletterForm />);
    fillAndSubmit();

    expect(
      await screen.findByText("Please enter a valid email address.")
    ).toBeInTheDocument();
  });

  it("shows a network error message when the request throws", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));

    render(<NewsletterForm />);
    fillAndSubmit();

    expect(await screen.findByText(/network error/i)).toBeInTheDocument();
  });
});
