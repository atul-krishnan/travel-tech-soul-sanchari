import { describe, it, expect, beforeEach } from "vitest";
import { POST } from "./route";

function postRequest(body: string) {
  return new Request("http://localhost/api/newsletter", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body,
  });
}

beforeEach(() => {
  // Ensure tests exercise the "no provider configured" path.
  delete process.env.NEWSLETTER_PROVIDER_URL;
  delete process.env.NEWSLETTER_PROVIDER_TOKEN;
});

describe("POST /api/newsletter", () => {
  it("rejects an invalid JSON body with 400", async () => {
    const response = await POST(postRequest("{not json"));
    expect(response.status).toBe(400);
    const data = await response.json();
    expect(data.ok).toBe(false);
  });

  it("rejects a missing email with 422", async () => {
    const response = await POST(postRequest(JSON.stringify({ source: "test" })));
    expect(response.status).toBe(422);
    const data = await response.json();
    expect(data.ok).toBe(false);
    expect(data.error).toMatch(/valid email/i);
  });

  it("rejects a malformed email with 422", async () => {
    const response = await POST(postRequest(JSON.stringify({ email: "not-an-email" })));
    expect(response.status).toBe(422);
  });

  it("accepts a valid email when no provider is configured", async () => {
    const response = await POST(
      postRequest(JSON.stringify({ email: "traveller@example.com", source: "homepage" }))
    );
    expect(response.status).toBe(200);
    const data = await response.json();
    expect(data.ok).toBe(true);
  });

  it("trims whitespace around the email", async () => {
    const response = await POST(
      postRequest(JSON.stringify({ email: "  traveller@example.com  " }))
    );
    expect(response.status).toBe(200);
    const data = await response.json();
    expect(data.ok).toBe(true);
  });
});
