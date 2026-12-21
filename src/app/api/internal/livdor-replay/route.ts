/**
 * One-off send for the 16 December 2026 LIVDOR masterclass replay.
 * Production-only, gated by REPLAY_SEND_TOKEN. Remove after the send.
 */
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { activeMemberRecipients, everyoneRecipients } from "@/lib/member-recipients";
import { renderEmail } from "@/lib/mail/layout";
import { oneClickUnsubscribeUrl, unsubscribeUrl, wantsList } from "@/lib/mail/send";
import { sendEmail } from "@/lib/email";
import { parseRecordingUrl } from "@/lib/video-embed";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

const SLUG = "laser-led-and-dose";
const FROM = "Trichollective <hello@trichollective.net>";
const SUBJECT = "Missed the LIVDOR masterclass? The replay is live on Trichollective TV";
const LINK = "https://www.trichollective.net/events/laser-led-and-dose";
const TEST_TO = "ag@experrt.com";
const LOG_PREFIX = "event-replay-livdor";

const BODY = [
  "Clients are asking about red light and laser caps every week. Now you can give them clear, specification-led answers.",
  'The full recording of our sponsored masterclass with LIVDOR, "Laser, LED and dose: understanding the specifications", with Adam Bond and Karley Weir is now live in the member library.',
  "In under an hour, you'll get a clear breakdown of wavelength, diode power, session dosing, and how to separate genuine light therapy devices from marketing hype, plus the live Q&A from fellow practitioners.",
  "Watch it at your own pace, straight from Trichollective TV.",
].join("\n\n");

function mailFor(email: string) {
  return renderEmail({
    preheader: "The full recording of our sponsored masterclass with LIVDOR is now live in the member library.",
    image: "gathering",
    heading: "Cut through the noise on laser and LED.",
    body: BODY,
    cta: { label: "Watch the masterclass now", href: LINK },
    signoff: "Trichollective",
    reason: "Sponsored by LIVDOR. Included free with your Trichollective membership.",
    unsubscribeUrl: unsubscribeUrl(email, "updates"),
  });
}

function authorised(req: Request) {
  const token = process.env.REPLAY_SEND_TOKEN;
  return !!token && req.headers.get("x-send-token") === token;
}

function logRef(eventId: string, email: string) {
  return `${LOG_PREFIX}:${eventId}:${email}`;
}

async function audience() {
  const event = await prisma.event.findUnique({
    where: { slug: SLUG },
    select: { id: true, published: true, recordingUrl: true, title: true },
  });
  if (!event?.published) throw new Error("That masterclass is not published.");
  if (!event.recordingUrl || !parseRecordingUrl(event.recordingUrl)) throw new Error("That masterclass does not have a recording yet.");

  const [all, everyone] = await Promise.all([activeMemberRecipients(), everyoneRecipients()]);
  const active = new Set(all.map((r) => r.email.toLowerCase()));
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
  const noMembership = everyone.filter((r) => !active.has(r.email.toLowerCase())).length;
  return {
    eventId: event.id,
    title: event.title,
    recordingPresent: true,
    people,
    optedOut,
    activeMembers: all.length,
    accountsInGoodStanding: everyone.length,
    noCurrentMembership: noMembership,
  };
}

export async function POST(req: Request) {
  if (!authorised(req)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const url = new URL(req.url);
  const mode = url.searchParams.get("mode") ?? "count";
  const from = process.env.AUTH_EMAIL_FROM ?? null;
  if (!process.env.AUTH_RESEND_KEY || !from) {
    return NextResponse.json({ error: "Email is not configured on this deployment." }, { status: 500 });
  }
  if (from !== FROM) {
    return NextResponse.json({ error: "From address is not the approved Trichollective sender.", from }, { status: 500 });
  }

  if (mode === "test") {
    const { html, text } = mailFor(TEST_TO);
    const res = await sendEmail({
      to: TEST_TO,
      subject: SUBJECT,
      html,
      text,
      unsubscribeUrl: oneClickUnsubscribeUrl(TEST_TO, "updates"),
      tag: "event-replay-preview",
    });
    const event = await prisma.event.findUnique({ where: { slug: SLUG }, select: { id: true } });
    if (res.ok && !res.skipped && event) {
      await prisma.emailLog.create({ data: { ref: logRef(event.id, TEST_TO), to: TEST_TO } }).catch(() => {});
    }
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

  const stats = await audience();

  if (mode === "count") {
    return NextResponse.json({
      mode: "count",
      from,
      link: LINK,
      subject: SUBJECT,
      recordingPresent: stats.recordingPresent,
      title: stats.title,
      activeMembers: stats.activeMembers,
      recipients: stats.people.length,
      optedOut: stats.optedOut,
      accountsInGoodStanding: stats.accountsInGoodStanding,
      noCurrentMembership: stats.noCurrentMembership,
      includesTest: stats.people.some((p) => p.email === TEST_TO),
    });
  }

  if (mode !== "send") return NextResponse.json({ error: "Unknown mode." }, { status: 400 });

  const skipTest = url.searchParams.get("includeTest") !== "1";
  const key = process.env.AUTH_RESEND_KEY;
  const replyTo = process.env.EMAIL_REPLY_TO || undefined;
  const pending: { email: string; html: string; text: string }[] = [];
  let skipped = 0;
  let skippedTest = 0;

  for (const person of stats.people) {
    if (skipTest && person.email === TEST_TO) {
      skipped++;
      skippedTest++;
      continue;
    }
    const ref = logRef(stats.eventId, person.email);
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
          tags: [{ name: "kind", value: "event-replay" }],
        }))
      ),
    });
    if (!res.ok) {
      const detail = (await res.text().catch(() => "")).slice(0, 300);
      for (const m of chunk) {
        failed.push({ email: m.email, error: detail || `HTTP ${res.status}` });
        await prisma.emailLog.deleteMany({ where: { ref: logRef(stats.eventId, m.email) } }).catch(() => {});
      }
      continue;
    }
    const data = (await res.json().catch(() => ({}))) as { data?: { id?: string }[] };
    const ids = data.data ?? [];
    for (let n = 0; n < chunk.length; n++) {
      if (ids[n]?.id) sent.push(chunk[n].email);
      else {
        failed.push({ email: chunk[n].email, error: "Resend did not return an id." });
        await prisma.emailLog.deleteMany({ where: { ref: logRef(stats.eventId, chunk[n].email) } }).catch(() => {});
      }
    }
  }

  return NextResponse.json({
    ok: failed.length === 0,
    from,
    link: LINK,
    subject: SUBJECT,
    activeMembers: stats.activeMembers,
    recipients: stats.people.length,
    optedOut: stats.optedOut,
    noCurrentMembership: stats.noCurrentMembership,
    sent: sent.length,
    skipped,
    skippedTest,
    failed,
    sentAt: new Date().toLocaleString("en-GB", { timeZone: "Europe/London", hour12: false }),
  });
}
