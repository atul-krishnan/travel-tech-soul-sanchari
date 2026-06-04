"use client";

import { useState } from "react";
import { site } from "@/lib/content";

type ShareButtonsProps = {
  // Path of the page to share, e.g. "/blog/some-slug".
  path: string;
  title: string;
};

export function ShareButtons({ path, title }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  // Share links use the canonical production domain so a shared link always
  // points at the real site, not a preview or localhost origin.
  const url = `${site.domain}${path}`;
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const links = [
    {
      label: "WhatsApp",
      href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
    },
    {
      label: "X",
      href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    },
    {
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
  ];

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked; fail quietly rather than throwing.
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-bold uppercase text-ink/55">Share</span>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-ivory px-3 py-2 text-xs font-bold text-forest transition hover:border-rust hover:text-rust"
        >
          {link.label}
        </a>
      ))}
      <button
        type="button"
        onClick={copyLink}
        className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-ivory px-3 py-2 text-xs font-bold text-forest transition hover:border-rust hover:text-rust"
      >
        {copied ? "Link copied" : "Copy link"}
      </button>
    </div>
  );
}
