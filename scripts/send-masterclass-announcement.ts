/**
 * Announces an upcoming masterclass to every account, inviting them to sign up
 * (src/lib/mail/templates/releases.ts, masterclassAnnouncement). For the email on the
 * day itself, with the joining link, use scripts/send-masterclass-tonight.ts instead.
 *
 *   ENV_FILE=.env NEXT_PUBLIC_SITE_URL=https://www.trichollective.net npx tsx scripts/send-masterclass-announcement.ts --event <slug> --to you@example.com
 *   ... --event <slug> --everyone                                    # dry run: counts recipients
 *   ... --event <slug> --everyone --send                             # sends now
 *   ... --event <slug> --everyone --send --at 2026-12-01T09:00:00Z   # queues it at Resend for that moment
 *   ... --cancel <log file>                                          # cancels a queued send and frees the addresses
 *
 * Each address is sent to at most once per event (EmailLog ref "masterclass-announce:<eventId>:<email>").
 * Anyone who has left the "updates" list is skipped. A queued send writes the Resend ids to a log file
 * (--log, default output/masterclass-announce-<slug>.json) so it can be cancelled before it goes.
 */
import { config } from "dotenv";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
config({ path: process.env.ENV_FILE || ".env.local" });

const args = process.argv.slice(2);
const arg = (name: string) => (args.indexOf(name) >= 0 ? args[args.indexOf(name) + 1] : null);
const to = arg("--to");
const slug = arg("--event");
const everyone = args.includes("--everyone");
const send = args.includes("--send");
const at = arg("--at");
const cancel = arg("--cancel");

async function main() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (!siteUrl) throw new Error("Set NEXT_PUBLIC_SITE_URL so links point at the live site, not localhost.");
  const { prisma } = await import("../src/lib/prisma");

  if (cancel) {
    const key = process.env.AUTH_RESEND_KEY;
    if (!key) throw new Error("AUTH_RESEND_KEY is not set.");
    const log = JSON.parse(readFileSync(cancel, "utf8")) as { eventId: string; sent: { email: string; id: string }[] };
    let done = 0;
    for (const s of log.sent) {
      const res = await fetch(`https://api.resend.com/emails/${s.id}/cancel`, { method: "POST", headers: { Authorization: `Bearer ${key}` } });
      if (res.ok) {
        done++;
        await prisma.emailLog.deleteMany({ where: { ref: `masterclass-announce:${log.eventId}:${s.email}` } });
      } else console.log(`  could not cancel ${s.email}: ${res.status}`);
      await new Promise((r) => setTimeout(r, 250));
    }
    console.log(`Cancelled ${done} of ${log.sent.length}`);
    return;
  }

  if (!slug) throw new Error("Pass --event <slug>.");
  if (at && !(Date.parse(at) > Date.now())) throw new Error("--at must be a moment in the future, e.g. 2026-12-01T09:00:00Z.");
  const { sendEmail } = await import("../src/lib/email");
  const { renderEmail } = await import("../src/lib/mail/layout");
  const { wantsList, unsubscribeUrl, oneClickUnsubscribeUrl } = await import("../src/lib/mail/send");
  const { masterclassAnnouncement } = await import("../src/lib/mail/templates/releases");
  const { firstNameOf } = await import("../src/lib/mail/templates/members");
  const { everyoneRecipients } = await import("../src/lib/member-recipients");

  const event = await prisma.event.findUnique({ where: { slug }, include: { sponsor: { select: { name: true } } } });
  if (!event || !event.published) throw new Error(`No published event with slug ${slug}.`);
  if (event.kind !== "masterclass") throw new Error("That event is not a masterclass.");
  if (event.startsAt.getTime() <= Date.now()) throw new Error("That masterclass has already started.");
  console.log(`${event.title} — ${event.startsAt.toISOString()}${at ? ` — queued for ${at}` : ""}`);

  // The announcement already opens with "Sponsored by ...", so a summary that starts the same way is not repeated.
  const summary = event.sponsor ? event.summary.replace(/^Sponsored by [^.]+\.\s*/i, "") : event.summary;
  const a = masterclassAnnouncement({ ...event, summary, sponsorName: event.sponsor?.name ?? null });
  const mail = (name: string | null, email: string) => {
    const content = {
      preheader: a.preheader,
      eyebrow: a.eyebrow,
      image: a.image,
      heading: a.heading,
      body: [
        `Hello ${firstNameOf(name)},`,
        a.body,
        "Members can reserve a place on the event page and add it to their calendar from there. If you are not a member yet, you can join or buy a guest ticket from the same page.",
      ].join("\n\n"),
      cta: { label: a.cta.label, href: `${siteUrl}${a.cta.href}` },
      facts: a.facts,
      reason: "You receive this because you have a Trichollective account and asked to hear about new masterclasses and events.",
      unsubscribeUrl: unsubscribeUrl(email, "updates"),
    };
    return { subject: a.subject, ...renderEmail(content) };
  };

  if (to) {
    const user = await prisma.user.findUnique({ where: { email: to.toLowerCase() }, select: { name: true } });
    const m = mail(user?.name ?? null, to);
    const res = await sendEmail({ to, subject: `[Preview] ${m.subject}`, html: m.html, text: m.text, tag: "masterclass-announce-preview" });
    console.log(res.ok && !res.skipped ? `Sent the preview to ${to}` : `Not sent to ${to}`);
    return;
  }

  if (everyone) {
    const recipients = await everyoneRecipients();
    console.log(`${recipients.length} accounts in good standing`);
    if (!send) {
      console.log("Dry run. Add --send to send.");
      return;
    }
    const logPath = arg("--log") || path.join("output", `masterclass-announce-${slug}.json`);
    mkdirSync(path.dirname(logPath), { recursive: true });
    const sent: { email: string; id: string }[] = [];
    let skipped = 0;
    for (const r of recipients) {
      const email = r.email.toLowerCase();
      if (!(await wantsList(email, "updates"))) {
        skipped++;
        continue;
      }
      const ref = `masterclass-announce:${event.id}:${email}`;
      try {
        await prisma.emailLog.create({ data: { ref, to: email } });
      } catch {
        skipped++; // already sent or queued
        continue;
      }
      try {
        const m = mail(r.name, email);
        const res = await sendEmail({
          to: email,
          subject: m.subject,
          html: m.html,
          text: m.text,
          unsubscribeUrl: oneClickUnsubscribeUrl(email, "updates"),
          tag: "masterclass-announce",
          ...(at ? { scheduledAt: at } : {}),
        });
        if (!res.ok || res.skipped || !res.id) throw new Error("not accepted");
        sent.push({ email, id: res.id });
      } catch (err) {
        await prisma.emailLog.deleteMany({ where: { ref } }).catch(() => {});
        console.log(`  failed for ${email}: ${err instanceof Error ? err.message : err}`);
      }
      writeFileSync(logPath, JSON.stringify({ eventId: event.id, slug, at, sent }, null, 2));
      await new Promise((done) => setTimeout(done, 300));
    }
    console.log(`${at ? "Queued" : "Sent"} ${sent.length} of ${recipients.length} (${skipped} skipped). Ids saved to ${logPath}`);
    return;
  }

  console.log("Usage: --event <slug> (--to someone@example.com | --everyone [--send [--at <ISO time>]]) | --cancel <log file>");
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => setTimeout(() => process.exit(), 500));
