import { NextResponse } from "next/server";
import { contactFields, validateContact } from "@/data/contact-form";
import { site } from "@/data/site";
import { hasSupabaseServiceRole } from "@/lib/supabase/config";
import { supabaseInsertAsService } from "@/lib/supabase/rest";
import type { ContactSubmissionInsert } from "@/lib/supabase/types";

/**
 * Contact form endpoint.
 *
 * Delivery options (set in .env.local / your hosting dashboard):
 *   1. RESEND_API_KEY + CONTACT_TO_EMAIL (+ optional CONTACT_FROM_EMAIL)  → email via resend.com
 *   2. CONTACT_WEBHOOK_URL → JSON POST to any webhook (n8n, Zapier, Make, Slack…)
 *   3. SUPABASE_SERVICE_ROLE_KEY (+ NEXT_PUBLIC_SUPABASE_URL) → each enquiry is also stored in the
 *      `contact_submissions` table (server-side only; the browser never sees the key).
 * Any combination may be set. With neither set, development logs the message and succeeds;
 * production returns a clear 503 so messages are never silently lost.
 */

export const runtime = "nodejs";

const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  // spam protection: honeypot + too-fast submissions
  if (body.company_website || (typeof body.elapsed === "number" && body.elapsed < 1500)) {
    return NextResponse.json({ message: "Thank you! Your message has been sent." });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ message: "Too many messages. Please wait a few minutes and try again." }, { status: 429 });
  }

  const { ok, errors, clean } = validateContact(body);
  if (!ok) return NextResponse.json({ message: "Please correct the highlighted fields.", errors }, { status: 422 });

  const rows = contactFields.map((f) => ({ label: f.label, value: clean[f.name] || "—" }));
  const text = rows.map((r) => `${r.label}: ${r.value}`).join("\n");
  const html = `<h2 style="font-family:sans-serif;color:#071433">New enquiry — ${escape(site.name)}</h2><table style="font-family:sans-serif;border-collapse:collapse">${rows
    .map((r) => `<tr><td style="padding:6px 12px;font-weight:bold;color:#8B1E2D;vertical-align:top">${escape(r.label)}</td><td style="padding:6px 12px;white-space:pre-wrap">${escape(r.value)}</td></tr>`)
    .join("")}</table>`;

  // 1) Store the enquiry in Supabase (when configured) so no message is ever lost.
  let stored = false;
  if (hasSupabaseServiceRole()) {
    const row: ContactSubmissionInsert = {
      full_name: clean.fullName ?? "",
      email: clean.email ?? "",
      phone: clean.phone || null,
      service: clean.service || null,
      message: clean.message ?? "",
      payload: clean,
      source: site.domain,
      user_agent: req.headers.get("user-agent")?.slice(0, 300) ?? null,
    };
    try {
      await supabaseInsertAsService("contact_submissions", row);
      stored = true;
    } catch (err) {
      console.error("[contact] Supabase insert failed:", err);
    }
  }

  // 2) Notify by email and/or webhook.
  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const webhook = process.env.CONTACT_WEBHOOK_URL;
  let delivered = false;

  try {
    if (resendKey && to) {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || `${site.name} <onboarding@resend.dev>`,
          to: to.split(",").map((s) => s.trim()),
          reply_to: clean.email,
          subject: `New enquiry: ${clean.service || "General"} — ${clean.fullName}`,
          text,
          html,
        }),
      });
      if (!r.ok) throw new Error(`Resend error ${r.status}: ${await r.text()}`);
      delivered = true;
    }
    if (webhook) {
      const r = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...clean, submittedAt: new Date().toISOString(), source: site.domain }),
      });
      if (!r.ok) throw new Error(`Webhook error ${r.status}`);
      delivered = true;
    }
  } catch (err) {
    console.error("[contact] delivery failed:", err);
    if (stored) return NextResponse.json({ message: "Thank you! Your message has been received. We'll get back to you shortly." });
    return NextResponse.json({ message: `We couldn't send your message right now. Please email us at ${site.contact.email}.` }, { status: 502 });
  }

  if (!delivered && !stored) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] (dev — no delivery configured)\n" + text);
      return NextResponse.json({ message: "Thank you! Your message has been received. (Development mode: configure email delivery to receive it.)" });
    }
    console.error("[contact] No delivery method configured. Set RESEND_API_KEY + CONTACT_TO_EMAIL, CONTACT_WEBHOOK_URL, or SUPABASE_SERVICE_ROLE_KEY.");
    return NextResponse.json({ message: `Our form is temporarily unavailable. Please email us at ${site.contact.email}.` }, { status: 503 });
  }

  return NextResponse.json({ message: "Thank you! Your message has been sent. We'll get back to you shortly." });
}
