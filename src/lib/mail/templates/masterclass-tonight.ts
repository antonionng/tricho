import type { EmailContent } from "../layout";
import { eventDay, eventTime, firstNameOf, type EmailEvent } from "./members";

/**
 * The email for an upcoming live masterclass ("tonight" on the day, "on Wednesday" before it), sent by hand by scripts/send-masterclass-tonight.ts.
 * Members get the Google Meet link. Free accounts are told the session is for members and how to
 * join in time for it, and never see the link.
 */

type Email = { subject: string; content: EmailContent };

export function masterclassTonightEmail(p: {
  name: string | null;
  event: EmailEvent;
  member: boolean;
  siteUrl: string;
  /** An extra paragraph after the summary, e.g. that this session replaces another. */
  note?: string | null;
  /** Defaults to now; decides between "tonight" and "on Wednesday". */
  now?: Date;
}): Email {
  const e = p.event;
  const tz = e.timezone ?? "Europe/London";
  const ymd = (d: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: tz }).format(d);
  const isToday = ymd(e.startsAt) === ymd(p.now ?? new Date());
  const weekday = new Intl.DateTimeFormat("en-GB", { weekday: "long", timeZone: tz }).format(e.startsAt);
  const hour = new Intl.DateTimeFormat("en-GB", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: tz })
    .format(e.startsAt)
    .replace(":00", "")
    .replace(" ", "");
  // "tonight" / "on Wednesday", "Tonight's" / "Wednesday's"
  const day = isToday ? "tonight" : `on ${weekday}`;
  const Days = isToday ? "Tonight's" : `${weekday}'s`;
  const days = isToday ? "tonight's" : Days;
  const Day = isToday ? "Tonight" : weekday;
  const note = p.note ? [p.note] : [];
  const bare = e.title.replace(/^Masterclass:\s*/i, "");
  // "Laser, LED and dose" reads as "on laser, LED and dose" mid-sentence; acronyms keep their capitals.
  const topic = /^[A-Z][a-z]/.test(bare) ? bare[0].toLowerCase() + bare.slice(1) : bare;
  const time = eventTime(e.startsAt, e.endsAt, e.timezone);
  const membersPage = `${p.siteUrl}/members/events/${e.slug}`;

  if (p.member) {
    return {
      subject: `${Day} at ${hour}: ${bare}`,
      content: {
        preheader: `Your Google Meet link for ${days} masterclass is inside.`,
        eyebrow: `${Days} masterclass`,
        image: "gathering",
        heading: `${Days} masterclass on ${topic} starts at ${hour}, and your link is below.`,
        body: [
          `Hello ${firstNameOf(p.name)},`,
          e.summary,
          ...note,
          `It is free for members and you don't need to have booked, so just use the Google Meet link below a few minutes before ${hour}.`,
          `If you can't make it${isToday ? " tonight" : ""}, the recording will be in the members' area afterwards.`,
        ].join("\n\n"),
        facts: [
          ["Date", eventDay(e.startsAt, e.timezone)],
          ["Time", time],
          ...(e.joinUrl ? ([["Join on Google Meet", e.joinUrl]] as [string, string][]) : []),
        ],
        cta: e.joinUrl ? { label: "Join on Google Meet", href: e.joinUrl } : { label: "View the event", href: membersPage },
        secondary: { label: "View the event in the members' area", href: membersPage },
        reason: "You receive this because you are a Trichollective member, and the monthly masterclass is part of your membership.",
      },
    };
  }

  return {
    subject: `${Day} at ${hour}: ${bare}, live for members`,
    content: {
      preheader: `Become a member ${isToday ? "today" : "now"} and you can join ${days} masterclass live.`,
      eyebrow: `${Days} masterclass`,
      image: "gathering",
      heading: `${Days} live masterclass on ${topic} is for members, and you can still join in time.`,
      body: [
        `Hello ${firstNameOf(p.name)},`,
        e.summary,
        ...note,
        `The monthly masterclass is part of Trichollective membership, so you will need a paid membership to take part ${day}. Community membership is enough, and it also gives you every past masterclass recording on Trichollective TV.`,
        `## How to join before ${hour} ${day}`,
        [
          `- Go to ${p.siteUrl}/pricing and choose Community or Professional membership.`,
          "- Pay with the same email address you use for your free account, so your account upgrades straight away.",
          `- Open the masterclass in the members' area at ${membersPage} and press "I'm going" to see the Google Meet link.`,
        ].join("\n"),
        `Please do this before ${hour}, because the joining link can't be shown once the session has started. If anything gets in the way, reply to this email and we will help you get in.`,
      ].join("\n\n"),
      facts: [
        ["Date", eventDay(e.startsAt, e.timezone)],
        ["Time", time],
        ["Where", "Online, on Google Meet"],
      ],
      cta: { label: "Become a member", href: `${p.siteUrl}/pricing` },
      secondary: { label: `Read about ${days} masterclass`, href: `${p.siteUrl}/events/${e.slug}` },
      reason: "You receive this because you have a free Trichollective account.",
    },
  };
}
