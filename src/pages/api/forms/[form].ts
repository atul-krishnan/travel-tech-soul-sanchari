import type { APIRoute } from "astro";
import { getEntry } from "astro:content";
import { isFormName } from "@/lib/forms/definitions";
import { handleForm, type FormResult } from "@/lib/forms/handle";
import { sendMail } from "@/lib/forms/mail";
import { subscribe } from "@/lib/forms/mailerlite";
import { saveLead } from "@/lib/forms/leads";
import { resourceUrl } from "@/lib/content";

export const prerender = false;

const MAX_BYTES = 32 * 1024;

export const POST: APIRoute = async ({ params, request, clientAddress, site }) => {
  const name = params.form ?? "";
  const wantsJson = (request.headers.get("accept") ?? "").includes("application/json");
  if (!isFormName(name)) return new Response("Not found", { status: 404 });

  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BYTES) return respond({ status: 413, ok: false, message: "That message is too long." });

  // Only accept submissions from our own pages.
  const origin = request.headers.get("origin");
  if (origin && site && new URL(origin).host !== site.host && new URL(origin).host !== new URL(request.url).host) {
    return respond({ status: 403, ok: false, message: "Forbidden." });
  }

  let input: FormData | Record<string, unknown>;
  try {
    const type = request.headers.get("content-type") ?? "";
    input = type.includes("application/json") ? await request.json() : await request.formData();
  } catch {
    return respond({ status: 400, ok: false, message: "Sorry, we could not read that form." });
  }

  const result = await handleForm(name, input, clientAddress ?? "unknown", {
    sendMail,
    subscribe,
    saveLead,
    site: (site ?? new URL(request.url)).href,
    findPrompt: async (slug) => {
      const p = await getEntry("prompts", slug);
      return p ? { slug: p.id, title: p.data.title, prompt: p.data.prompt, tips: p.data.tips } : null;
    },
    findResource: async (slug) => {
      const r = await getEntry("resources", slug);
      if (!r) return null;
      const href = r.data.file ?? resourceUrl(r);
      return { title: r.data.title, url: new URL(href, site ?? request.url).href };
    },
  });
  return respond(result);

  function respond(r: FormResult) {
    const headers: Record<string, string> = { "Cache-Control": "no-store" };
    if (r.retryAfter) headers["Retry-After"] = String(r.retryAfter);
    if (wantsJson) {
      return new Response(JSON.stringify({ ok: r.ok, message: r.message, errors: r.errors, data: r.data }), {
        status: r.status,
        headers: { ...headers, "Content-Type": "application/json" },
      });
    }
    // No-JS fallback: redirect to a status page. Only the form name and outcome
    // go in the URL, never what the reader typed.
    const to = `/thanks?form=${encodeURIComponent(name)}&status=${r.ok ? "sent" : "error"}`;
    return new Response(null, { status: 303, headers: { ...headers, Location: to } });
  }
};

export const ALL: APIRoute = () => new Response("Method not allowed", { status: 405, headers: { Allow: "POST" } });
