/**
 * One-off replay email for the 16 December 2026 LIVDOR masterclass.
 * The send already went out (EmailLog ref "event-replay-livdor:<eventId>:<email>"),
 * so running this again skips anyone who has it.
 *
 *   ENV_FILE=.env NEXT_PUBLIC_SITE_URL=https://www.trichollective.net npx tsx scripts/send-livdor-replay.ts --event laser-led-and-dose --to you@example.com
 *   ... --event <slug> --everyone                 # dry run: counts active members
 *   ... --event <slug> --everyone --send          # sends, skipping anyone already logged
 *
 * Active members only (paid, complimentary, a business seat, or paying in Stripe).
 * Anyone who has left the "updates" list is skipped.
 */
import { config } from "dotenv";
config({ path: process.env.ENV_FILE || ".env.local" });

const args = process.argv.slice(2);
const arg = (name: string) => (args.indexOf(name) >= 0 ? args[args.indexOf(name) + 1] : null);
const to = arg("--to");
const slug = arg("--event");
const everyone = args.includes("--everyone");
const send = args.includes("--send");

const SUBJECT = "Missed the LIVDOR masterclass? The replay is live on Trichollective TV";
const FROM = "Trichollective <hello@trichollective.net>";
const BODY = [
  "Clients are asking about red light and laser caps every week. Now you can give them clear, specification-led answers.",
  'The full recording of our sponsored masterclass with LIVDOR, "Laser, LED and dose: understanding the specifications", with Adam Bond and Karley Weir is now live in the member library.',
  "In under an hour, you'll get a clear breakdown of wavelength, diode power, session dosing, and how to separate genuine light therapy devices from marketing hype, plus the live Q&A from fellow practitioners.",
  "Watch it at your own pace, straight from Trichollective TV.",
].join("\n\n");

async function main() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (!siteUrl) throw new Error("Set NEXT_PUBLIC_SITE_URL so links point at the live site, not localhost.");
  if (!slug) throw new Error("Pass --event <slug>.");

  const { prisma } = await import("../src/lib/prisma");
  const { sendEmail } = await import("../src/lib/email");
  const { renderEmail } = await import("../src/lib/mail/layout");
  const { wantsList, unsubscribeUrl, oneClickUnsubscribeUrl } = await import("../src/lib/mail/send");
  const { activeMemberRecipients } = await import("../src/lib/member-recipients");
  const { parseRecordingUrl } = await import("../src/lib/video-embed");

  const event = await prisma.event.findUnique({
    where: { slug },
    select: { id: true, published: true, title: true, recordingUrl: true },
  });
  if (!event?.published) throw new Error(`No published event with slug ${slug}.`);
  if (!event.recordingUrl || !parseRecordingUrl(event.recordingUrl)) {
    throw new Error("That masterclass does not have a recording yet.");
  }
  const link = `${siteUrl}/events/${slug}`;

  const mail = (email: string) =>
    renderEmail({
      preheader: "The full recording of our sponsored masterclass with LIVDOR is now live in the member library.",
      image: "gathering",
      heading: "Cut through the noise on laser and LED.",
      body: BODY,
      cta: { label: "Watch the masterclass now", href: link },
      signoff: "Trichollective",
      reason: "Sponsored by LIVDOR. Included free with your Trichollective membership.",
      unsubscribeUrl: unsubscribeUrl(email, "updates"),
    });

  if (to) {
    const rendered = mail(to);
    const res = await sendEmail({
      to,
      subject: SUBJECT,
      html: rendered.html,
      text: rendered.text,
      unsubscribeUrl: oneClickUnsubscribeUrl(to, "updates"),
      tag: "event-replay-preview",
    });
    console.log(res.ok && !res.skipped ? `Sent the preview to ${to}` : `Not sent to ${to}`);
    return;
  }

  if (!everyone) {
    console.log("Usage: --event <slug> (--to someone@example.com | --everyone [--send])");
    return;
  }

  const recipients = await activeMemberRecipients();
  const wanted = [];
  let optedOut = 0;
  for (const r of recipients) {
    const email = r.email.toLowerCase();
    if (!email.includes("@") || email.endsWith(".local")) continue;
    if (!(await wantsList(email, "updates"))) {
      optedOut++;
      continue;
    }
    wanted.push(email);
  }
  console.log(`${wanted.length} active members still on the updates list (${optedOut} opted out).`);
  if (!send) {
    console.log("Dry run. Add --send to send. Anyone already sent this replay is skipped.");
    return;
  }

  const key = process.env.AUTH_RESEND_KEY;
  const from = process.env.AUTH_EMAIL_FROM;
  if (!key || !from) throw new Error("AUTH_RESEND_KEY and AUTH_EMAIL_FROM must be set.");
  if (from !== FROM) throw new Error(`From address must be ${FROM}.`);
  const replyTo = process.env.EMAIL_REPLY_TO || undefined;
  const pending: { email: string; html: string; text: string }[] = [];
  let skipped = 0;
  for (const email of wanted) {
    const ref = `event-replay-livdor:${event.id}:${email}`;
    try {
      await prisma.emailLog.create({ data: { ref, to: email } });
    } catch {
      skipped++;
      continue;
    }
    const rendered = mail(email);
    pending.push({ email, html: rendered.html, text: rendered.text });
  }

  let sent = 0;
  const failed: string[] = [];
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
      const detail = (await res.text().catch(() => "")).slice(0, 200);
      for (const m of chunk) {
        failed.push(m.email);
        await prisma.emailLog.deleteMany({ where: { ref: `event-replay-livdor:${event.id}:${m.email}` } }).catch(() => {});
      }
      console.log(`Batch failed: ${detail}`);
      continue;
    }
    const data = (await res.json().catch(() => ({}))) as { data?: { id?: string }[] };
    const ids = data.data ?? [];
    for (let n = 0; n < chunk.length; n++) {
      if (ids[n]?.id) sent++;
      else {
        failed.push(chunk[n].email);
        await prisma.emailLog.deleteMany({ where: { ref: `event-replay-livdor:${event.id}:${chunk[n].email}` } }).catch(() => {});
      }
    }
  }
  console.log(`Sent ${sent}. Skipped ${skipped}. Failed ${failed.length}.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => setTimeout(() => process.exit(), 500));
