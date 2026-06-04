import { describe, it, expect, afterEach } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { SocialLinks } from "./social-links";
import { socials } from "@/lib/content";

afterEach(cleanup);

describe("SocialLinks", () => {
  it("renders a link for every configured social profile", () => {
    render(<SocialLinks />);
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(socials.length);
  });

  it("points each link at the configured url and opens in a new tab safely", () => {
    render(<SocialLinks />);
    socials.forEach((social) => {
      const link = screen.getByLabelText(`${social.label}: ${social.handle}`);
      expect(link).toHaveAttribute("href", social.url);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", expect.stringContaining("noopener"));
    });
  });

  it("exposes accessible labels including the handle", () => {
    render(<SocialLinks />);
    const instagram = socials.find((s) => s.platform === "instagram");
    if (instagram) {
      expect(
        screen.getByLabelText(`Instagram: ${instagram.handle}`)
      ).toBeInTheDocument();
    }
  });
});
