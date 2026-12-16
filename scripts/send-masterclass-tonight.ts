/**
 * Emails everyone on the day of a live masterclass (src/lib/mail/templates/masterclass-tonight.ts).
 * Members get the Google Meet link; free accounts are told how to become a member in time.
 *   ENV_FILE=.env NEXT_PUBLIC_SITE_URL=https://www.trichollective.net npx tsx scripts/send-masterclass-tonight.ts --event <slug> --to you@example.com [--as-free | --as-member]
 *   ENV_FILE=.env NEXT_PUBLIC_SITE_URL=https://www.trichollective.net npx tsx scripts/send-masterclass-tonight.ts --event <slug> --everyone          # dry run
 *   ENV_FILE=.env NEXT_PUBLIC_SITE_URL=https://www.trichollective.net npx tsx scripts/send-masterclass-tonight.ts --event <slug> --everyone --send   # sends
 *
 * Each address is sent to at most once per event (EmailLog ref "masterclass-tonight:<eventId>:<email>").
 * --note "..." adds a paragraph after the summary, e.g. that the session replaces another.
 * Free accounts who have left the "updates" list are skipped.
 */
import { config } from "dotenv";
config({ path: process.env.ENV_FILE || ".env.local" });

const args = process.argv.slice(2);
const arg = (name: string) => (args.indexOf(name) >= 0 ? args[args.indexOf(name) + 1] : null);
const to = arg("--to");
const slug = arg("--event");
const everyone = args.includes("--everyone");
const send = args.includes("--send");
const note = arg("--note");
// A second send for the same event (e.g. a same-day reminder after an earlier announcement) needs its own --campaign.
const campaign = arg("--campaign");

async function main() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (!siteUrl) throw new Error("Set NEXT_PUBLIC_SITE_URL so links point at the live site, not localhost.");
  if (!slug) throw new Error("Pass --event <slug>.");
  const { prisma } = await import("../src/lib/prisma");
  const { deliver, deliverOnce } = await import("../src/lib/mail/send");
  const { masterclassTonightEmail } = await import("../src/lib/mail/templates/masterclass-tonight");
  const { activeMemberRecipients, everyoneRecipients } = await import("../src/lib/member-recipients");

  const event = await prisma.event.findUnique({ where: { slug } });
  if (!event || !event.published) throw new Error(`No published event with slug ${slug}.`);
  if (event.online && !event.joinUrl) throw new Error("The event has no Google Meet link yet.");
  console.log(`${event.title} — ${event.startsAt.toISOString()} — ${event.joinUrl}`);

  const members = new Set((await activeMemberRecipients()).map((m) => m.email.toLowerCase()));

  if (to) {
    const email = to.toLowerCase();
    const user = await prisma.user.findUnique({ where: { email }, select: { name: true } });
    const member = args.includes("--as-free") ? false : args.includes("--as-member") ? true : members.has(email);
    const mail = masterclassTonightEmail({ name: user?.name ?? null, event, member, siteUrl, note });
    const ok = await deliver(to, `[Preview] ${mail.subject}`, mail.content, { tag: "masterclass-tonight-preview" });
    console.log(ok ? `Sent the ${member ? "member" : "free account"} preview to ${to}` : `Not sent to ${to}`);
    return;
  }

  if (everyone) {
    const recipients = await everyoneRecipients();
    const memberCount = recipients.filter((r) => members.has(r.email.toLowerCase())).length;
    console.log(`${recipients.length} accounts in good standing: ${memberCount} members, ${recipients.length - memberCount} free`);
    if (!send) {
      console.log("Dry run. Add --send to send.");
      return;
    }
    const paced = !!process.env.AUTH_RESEND_KEY;
    let sent = 0;
    for (const r of recipients) {
      const member = members.has(r.email.toLowerCase());
      const mail = masterclassTonightEmail({ name: r.name, event, member, siteUrl, note });
      const ref = `masterclass-tonight:${event.id}${campaign ? `:${campaign}` : ""}:${r.email.toLowerCase()}`;
      // Members get the link as part of their membership; the free version is marketing, so it honours the updates list.
      const opts = member ? { tag: "masterclass-tonight-member" } : { list: "updates" as const, tag: "masterclass-tonight-free" };
      if (await deliverOnce(ref, r.email, mail.subject, mail.content, opts)) sent++;
      else console.log(`  skipped ${r.email} (already sent, left the list, or sending failed)`);
      if (paced) await new Promise((done) => setTimeout(done, 250));
    }
    console.log(`Sent ${sent} of ${recipients.length}`);
    return;
  }

  console.log("Usage: --event <slug> (--to someone@example.com [--as-free | --as-member] | --everyone [--send])");
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => setTimeout(() => process.exit(), 500));
