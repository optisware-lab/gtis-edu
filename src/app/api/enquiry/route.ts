import { NextResponse } from "next/server";
import { escapeHtml, validateEnquiry, type EnquiryInput } from "@/lib/enquiry";
import site from "@content/site.json";

/**
 * Delivers admissions and contact enquiries to the school's inbox via the
 * Resend email API (https://resend.com). Configure in the hosting environment:
 *
 *   RESEND_API_KEY   secret API key (server-only, never exposed to the browser)
 *   ENQUIRY_TO       destination address(es), comma separated; defaults to the school email
 *   ENQUIRY_FROM     verified sender, e.g. "GTIS Website <enquiries@gtischool.com>"
 *
 * If delivery is not configured the endpoint answers 503 and the form shows the
 * school's email and phone instead of pretending the message was sent.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return NextResponse.json({ ok: false, error: "Invalid origin." }, { status: 403 });
  }

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "Too many messages. Please try again in a few minutes." }, { status: 429 });
  }

  let body: Partial<EnquiryInput>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const { data, errors } = validateEnquiry(body);

  // Honeypot: bots fill hidden fields. Pretend success, send nothing.
  if (data.website) return NextResponse.json({ ok: true });

  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, error: "Please check the highlighted fields.", fieldErrors: errors }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM;
  const to = (process.env.ENQUIRY_TO ?? site.email).split(",").map((s) => s.trim()).filter(Boolean);

  if (!apiKey || !from) {
    console.error("[enquiry] Email delivery is not configured (RESEND_API_KEY / ENQUIRY_FROM missing).");
    return NextResponse.json(
      { ok: false, error: "Online enquiries are temporarily unavailable.", notConfigured: true },
      { status: 503 },
    );
  }

  const isAdmissions = data.kind === "admissions";
  const subject = isAdmissions
    ? `Admissions enquiry: ${data.studentName} (${data.department})`
    : `Website message: ${data.subject || "General enquiry"}`;

  const rows: [string, string | undefined][] = [
    [isAdmissions ? "Parent/Guardian" : "Name", data.parentName],
    ["Telephone", data.phone],
    ["Email", data.email],
    ...(isAdmissions
      ? ([
          ["Student", data.studentName],
          ["Department", data.department],
        ] as [string, string][])
      : ([["Subject", data.subject]] as [string, string | undefined][])),
  ];

  const html = `
    <div style="font-family:Arial,sans-serif;color:#16213a;max-width:600px">
      <h2 style="color:#0c1d3c;border-bottom:3px solid #c9a045;padding-bottom:8px">${escapeHtml(subject)}</h2>
      <table style="border-collapse:collapse;width:100%">
        ${rows
          .filter(([, v]) => v)
          .map(
            ([k, v]) =>
              `<tr><td style="padding:6px 12px 6px 0;color:#4f5a6e;white-space:nowrap">${k}</td><td style="padding:6px 0"><strong>${escapeHtml(v!)}</strong></td></tr>`,
          )
          .join("")}
      </table>
      <p style="margin-top:18px;color:#4f5a6e">Message</p>
      <p style="white-space:pre-wrap;background:#f9f4ea;padding:14px;border-radius:8px">${escapeHtml(data.message)}</p>
      <p style="font-size:12px;color:#8a93a5">Sent from the GTIS website enquiry form. Reply directly to respond to the sender.</p>
    </div>`;

  const text = `${subject}\n\n${rows
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n")}\n\nMessage:\n${data.message}`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to, reply_to: data.email, subject, html, text }),
    });
    if (!res.ok) {
      console.error("[enquiry] Resend error", res.status, await res.text());
      return NextResponse.json({ ok: false, error: "We could not send your message right now." }, { status: 502 });
    }
  } catch (err) {
    console.error("[enquiry] Network error", err);
    return NextResponse.json({ ok: false, error: "We could not send your message right now." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
