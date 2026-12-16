/**
 * One-off send for the 16 December 2026 LIVDOR masterclass reminder.
 * Production-only, gated by STARTING_SOON_TOKEN. Remove after the send.
 */
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { activeMemberRecipients } from "@/lib/member-recipients";
import { renderEmail } from "@/lib/mail/layout";
import { oneClickUnsubscribeUrl, unsubscribeUrl, wantsList } from "@/lib/mail/send";
import { sendEmail } from "@/lib/email";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

const SLUG = "laser-led-and-dose";
const SUBJECT = "Starting soon: Laser, LED and dose, 7pm tonight";
const LINK = "https://www.trichollective.net/events/laser-led-and-dose";
const TEST_TO = "ag@experrt.com";

function mailFor(email: string) {
  return renderEmail({
    preheader: "Our sponsored masterclass with LIVDOR starts in 20 minutes.",
    image: "gathering",
    heading: "Starting soon",
    body: [
      'Our masterclass "Laser, LED and dose: understanding the specifications" starts at 7pm UK time tonight, online. Adam Bond of LIVDOR and Karley Weir explain what laser and LED actually mean, what wavelength, output, coverage and dose tell you, and how to read any device\'s specification with a client in mind. This masterclass teaches; it does not sell.',
    ].join("\n\n"),
    cta: { label: "Join the masterclass", href: LINK },
    signoff: "Trichollective",
    reason: "Sponsored by LIVDOR. Members join free.",
    unsubscribeUrl: unsubscribeUrl(email, "updates"),
  });
}

function authorised(req: Request) {
  const token = process.env.STARTING_SOON_TOKEN;
  return !!token && req.headers.get("x-send-token") === token;
}

async function audience() {
  const event = await prisma.event.findUnique({
    where: { slug: SLUG },
    select: { id: true, published: true, joinUrl: true },
  });
  if (!event?.published) throw new Error("That masterclass is not published.");
  const all = await activeMemberRecipients();
  const people: { email: string }[] = [];
  let optedOut = 0;
  for (const r of all) {
    const email = r.email.toLowerCase();
    if (!email.includes("@") || email.endsWith(".local")) continue;
    if (!(await wantsList(email, "updates"))) {
      optedOut++;
      continue;
    }
    people.push({ email });
  }
  return { eventId: event.id, joinUrlPresent: !!event.joinUrl, people, optedOut };
}

export async function POST(req: Request) {
  if (!authorised(req)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const url = new URL(req.url);
  const mode = url.searchParams.get("mode") ?? "count";
  const from = process.env.AUTH_EMAIL_FROM ?? null;
  if (!process.env.AUTH_RESEND_KEY || !from) {
    return NextResponse.json({ error: "Email is not configured on this deployment." }, { status: 500 });
  }

  if (mode === "test") {
    const { html, text } = mailFor(TEST_TO);
    const res = await sendEmail({
      to: TEST_TO,
      subject: SUBJECT,
      html,
      text,
      unsubscribeUrl: oneClickUnsubscribeUrl(TEST_TO, "updates"),
      tag: "event-starting-preview",
    });
    return NextResponse.json({
      ok: !!res.ok && !res.skipped,
      mode: "test",
      to: TEST_TO,
      from,
      subject: SUBJECT,
      link: LINK,
      id: res.id ?? null,
      skipped: !!res.skipped,
      html,
      text,
    });
  }

  const { eventId, joinUrlPresent, people, optedOut } = await audience();

  if (mode === "count") {
    return NextResponse.json({
      mode: "count",
      from,
      link: LINK,
      joinUrlPresent,
      recipients: people.length,
      optedOut,
      includesTest: people.some((p) => p.email === TEST_TO),
    });
  }

  if (mode !== "send") return NextResponse.json({ error: "Unknown mode." }, { status: 400 });

  const skipTest = url.searchParams.get("includeTest") !== "1";
  const key = process.env.AUTH_RESEND_KEY;
  const replyTo = process.env.EMAIL_REPLY_TO || undefined;
  const pending: { email: string; html: string; text: string }[] = [];
  let skipped = 0;

  for (const person of people) {
    if (skipTest && person.email === TEST_TO) {
      skipped++;
      continue;
    }
    const ref = `event-starting-livdor:${eventId}:${person.email}`;
    try {
      await prisma.emailLog.create({ data: { ref, to: person.email } });
    } catch {
      skipped++;
      continue;
    }
    const rendered = mailFor(person.email);
    pending.push({ email: person.email, html: rendered.html, text: rendered.text });
  }

  const sent: string[] = [];
  const failed: { email: string; error: string }[] = [];

  for (let i = 0; i < pending.length; i += 100) {
    const chunk = pending.slice(i, i + 100);
    const res = await fetch("https://api.resend.com/emails/batch", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify(
        chunk.map((m) => ({
          from,
          to: [m.email],
          subject: SUBJECT,
          html: m.html,
          text: m.text,
          ...(replyTo ? { reply_to: replyTo } : {}),
          headers: {
            "List-Unsubscribe": `<${oneClickUnsubscribeUrl(m.email, "updates")}>`,
            "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
          },
          tags: [{ name: "kind", value: "event-starting" }],
        }))
      ),
    });
    if (!res.ok) {
      const detail = (await res.text().catch(() => "")).slice(0, 300);
      for (const m of chunk) {
        failed.push({ email: m.email, error: detail || `HTTP ${res.status}` });
        await prisma.emailLog.deleteMany({ where: { ref: `event-starting-livdor:${eventId}:${m.email}` } }).catch(() => {});
      }
      continue;
    }
    const data = (await res.json().catch(() => ({}))) as { data?: { id?: string }[] };
    const ids = data.data ?? [];
    for (let n = 0; n < chunk.length; n++) {
      if (ids[n]?.id) sent.push(chunk[n].email);
      else {
        failed.push({ email: chunk[n].email, error: "Resend did not return an id." });
        await prisma.emailLog.deleteMany({ where: { ref: `event-starting-livdor:${eventId}:${chunk[n].email}` } }).catch(() => {});
      }
    }
  }

  return NextResponse.json({
    ok: failed.length === 0,
    from,
    link: LINK,
    subject: SUBJECT,
    recipients: people.length,
    optedOut,
    sent: sent.length,
    skipped,
    failed,
    sentAt: new Date().toLocaleString("en-GB", { timeZone: "Europe/London", hour12: false }),
  });
}
