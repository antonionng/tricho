/**
 * The Trichollective 12 Days of Christmas: one gift a day from Saturday 12 to
 * Wednesday 23 December 2026.
 *
 * Door n opens at midnight UK time on (12 December + n - 1). Brand doors carry an
 * offer a partner has agreed in writing; every other door is something from
 * Trichollective itself. To add a brand that says yes later, replace one of the
 * doors marked `reserved` with a `brand` door. Never name a brand here before they
 * have agreed: this file ships in the page source.
 */

export type AdventBrand = {
  name: string;
  /** Their logo. Shown on a light chip, so a dark-on-light file reads best. */
  logoUrl?: string;
  /** Set to "dark" when the logo is pale and needs a dark chip behind it. */
  logoOn?: "light" | "dark";
  /** The brand colour, "#rrggbb", used behind the open door. */
  accent: string;
  website: string;
  instagram?: string;
  /** A Trichollective partner page, if they have one. */
  partnerSlug?: string;
};

/** One offer behind a door. The code is only ever shown after a claim. */
export type AdventOffer = {
  title: string;
  detail: string;
  /** A product photograph, as a path under /public or an https link. */
  image?: { src: string; alt: string };
  code?: string;
  /** How to use this offer's code. Shown with the code, after a claim. */
  how?: string;
  /** A private link from the brand that applies the offer. Shown with the code, after a claim. */
  claimUrl?: string;
  /** The words on that link, when it is a shop rather than a private claim link. */
  claimLabel?: string;
};

export type AdventDoor = {
  /** The door number, 1 to 12. */
  day: number;
  /** "brand": a partner's offer. "charity": a cause we support. "trichollective": from us. */
  kind: "brand" | "charity" | "trichollective";
  /** Kept free for a brand still deciding; shows the Trichollective content until it is swapped. */
  reserved?: boolean;
  /** The short line on the open door, e.g. "30% off". */
  headline: string;
  title: string;
  body: string;
  brand?: AdventBrand;
  /** The offers behind the door when there is more than one, each with its own picture and code. */
  offers?: AdventOffer[];
  /** The code to quote. Only shown to people who are signed in. */
  code?: string;
  /** How to use the code. */
  redeem?: string;
  terms?: string;
  cta: { label: string; href: string };
};

export const ADVENT_NAME = "12 Days of Christmas";
/** The first door opens on this day (UK time). */
export const ADVENT_START = "2026-12-12";
export const ADVENT_DAYS = 12;

// Logos are linked from their own sites until they send us copies.
const SECRET_HAIR: AdventBrand = {
  name: "Secret Hair Solutions",
  logoUrl: "https://ul2.secrethairshop.com/LOGO-Secret.png",
  accent: "#29382F",
  website: "https://secrethairshop.com",
};

const PRP_PURE: AdventBrand = {
  name: "PRP Pure",
  logoUrl: "https://prppure.com/cdn/shop/t/10/assets/prp-logo-vector.svg",
  logoOn: "dark",
  accent: "#3A0D0D",
  website: "https://prppure.com",
  instagram: "prppure",
};

const KIERA: AdventBrand = {
  name: "Kiera SI",
  logoUrl: "/partners/kiera/logo.png",
  accent: "#1A1A1A",
  website: "https://kierasi.com",
};

const PASSION4HAIR: AdventBrand = {
  name: "Passion4hair",
  logoUrl: "/partners/passion4hair/logo.png",
  accent: "#3B2A63",
  website: "https://www.passion4hair.com",
};

// Scalp Solutions is the UK distributor; Peter Tobolski asked on 3 December 2026 for the door to be a Mediceuticals activation.
const MEDICEUTICALS: AdventBrand = {
  name: "Mediceuticals",
  logoUrl: "/partners/mediceuticals/logo.png",
  accent: "#283371",
  website: "https://scalpsolutions.uk.com",
  instagram: "mediceuticalsuk",
};

const LITTLE_LADY_LOCKS: AdventBrand = {
  name: "Little Lady Locks",
  accent: "#D4007A",
  website: "https://www.littleladylocks.com",
  instagram: "littleladylocks",
  logoUrl: "/partners/little-lady-locks/logo-roundel.jpg",
  partnerSlug: "little-lady-locks",
};

const EASYDRY: AdventBrand = {
  name: "Easydry",
  logoUrl: "/partners/easydry/logo.svg",
  logoOn: "dark",
  accent: "#685BC7",
  website: "https://www.easydry.com",
  instagram: "loveeasydry",
};

export const ADVENT_DOORS: AdventDoor[] = [
  {
    day: 1,
    kind: "trichollective",
    headline: "Welcome",
    title: "Twelve days of gifts for the people who look after hair and scalps.",
    body: "Every morning until 23 December, a new door opens with an offer from a brand we trust, something to learn or a little help for the year ahead. Come back each day, because every door has something different behind it.",
    cta: { label: "Read Trichozette", href: "/trichozette" },
  },
  {
    day: 2,
    kind: "brand",
    headline: "30% off",
    title: "Save 30% on hair toppers and wigs, with a free hair care kit.",
    body: "Secret Hair Solutions is giving our community 30% off all NORDISK Volume Tops, hair toppers and wigs on your next order. Every order also comes with a complimentary hair care kit, including a Nordic bio brush.",
    brand: SECRET_HAIR,
    code: "CHRISTMAS-30",
    redeem: "Enter the code at checkout on the Secret Hair Solutions website.",
    terms: "Valid on your next order, up to and including 20 January 2027.",
    cta: { label: "Shop Secret Hair Solutions", href: "https://secrethairshop.com" },
  },
  {
    day: 3,
    kind: "charity",
    headline: "Give",
    title: "Help Little Lady Locks give a child their hair back this Christmas.",
    body: "Little Lady Locks provides free hair systems, wigs and confidence classes to children under 18 who have lost their hair. This Christmas their Dear Santa appeal aims to help 200 children, and because they receive no government funding, every donation, ponytail and shared post goes straight into the next fitting.",
    brand: LITTLE_LADY_LOCKS,
    // Appeal link sent by Ashley Higgins on 3 December 2026.
    cta: { label: "Donate to the Dear Santa appeal", href: "https://www.justgiving.com/campaign/help-little-lady-locks" },
  },
  {
    day: 4,
    kind: "brand",
    headline: "10% off training",
    title: "Save 10% on PRP or microneedling training with PRP Pure.",
    body: "PRP Pure trains practitioners in platelet-rich plasma and microneedling, and supplies UK-made PRP kits and centrifuges. Quote the code when you contact them to book and the discount comes off your course.",
    brand: PRP_PURE,
    code: "Tricho10",
    redeem: "Contact PRP Pure directly and quote the code when you book.",
    terms: "Applies to PRP or microneedling training booked directly with PRP Pure.",
    cta: { label: "Visit PRP Pure", href: "https://prppure.com" },
  },
  {
    day: 5,
    kind: "brand",
    headline: "Free gifts with Malibu C",
    title: "Buy a Malibu C scalp favourite from Passion4hair and receive a free gift with it.",
    body: "Passion4hair, the UK home of Malibu C and EMME brushes, has two gifts for our community. Choose the Scalp Scrub or the Head Lab Intro Kit, or claim both.",
    brand: PASSION4HAIR,
    offers: [
      {
        title: "A free 6 oz Scalp Scrub with the 16 oz",
        detail: "Buy a 16 oz Malibu C Scalp Scrub for £26 + VAT and receive a free 6 oz Malibu C Scalp Scrub.",
        image: { src: "/partners/passion4hair/scalp-scrub-16oz.jpg", alt: "Malibu C Head Lab Scalp Scrub, 16 oz" },
        code: "TRICHO-SCRUB",
        how: "Add one 16 oz Scalp Scrub and one 6 oz Scalp Scrub to your basket, then enter the code at checkout to make the 6 oz scrub free.",
      },
      {
        title: "Two free EMME brushes with the Head Lab Intro Kit",
        detail: "Buy a Malibu C Head Lab Intro Kit for £99 + VAT and receive two free EMME Nordic Blue brushes: one Oval and one Blue Styler.",
        image: { src: "/partners/passion4hair/head-lab-kit.jpg", alt: "Malibu C Head Lab Kit with scope, shampoo, reconstructor and Crystal Gel" },
        code: "TRICHO-HEADLAB",
        how: "Sign in, open the private Head Lab claim link below and add one Head Lab Kit. The two brushes are added free and the code is applied for you.",
        claimUrl: "https://passion4hair.com/products/malibu-c-head-lab-kit?freegifts_code=tricho-headlab",
      },
    ],
    // Codes, instructions and terms as sent by Declan at Passion4hair on 30 November 2026.
    redeem: "Sign in to your Passion4hair trade account before adding items. New customers can apply for a trade account at passion4hair.com.",
    terms: "Available to approved Passion4hair trade customers while stocks last, from 16 December 2026 to 20 January 2027 inclusive. One free scrub or one pair of brushes per qualifying order, and one offer per order. Prices exclude VAT.",
    cta: { label: "Shop Passion4hair", href: "https://www.passion4hair.com" },
  },
  {
    day: 6,
    kind: "brand",
    headline: "Extra 15% off",
    title: "Take an extra 15% off Mediceuticals trade prices before Christmas.",
    body: "Mediceuticals is the professional scalp and hair care range used in salons and trichology clinics, supplied in the UK by Scalp Solutions. Order through Scalp Solutions and the extra discount comes off trade prices across the whole Mediceuticals range, for new and existing clients. They close over Christmas, so order early if you want stock before the break.",
    brand: MEDICEUTICALS,
    code: "TrichoX2026",
    redeem: "Call Scalp Solutions on 0161 727 7072 or email info@scalpsolutions.uk.com and quote the code when you order.",
    // As sent by Heidi Weir at Scalp Solutions on 2 December 2026.
    terms: "Available to new and existing clients. Orders must be paid in full on or before 31 January 2027. Cannot be used with any other offer.",
    cta: { label: "Order Mediceuticals", href: "https://scalpsolutions.uk.com" },
  },
  {
    day: 7,
    kind: "brand",
    headline: "2 months free",
    title: "Let Kiera SI answer the phone while you are with a client.",
    body: "Kiera SI is a super intelligence front desk for salons and clinics. It answers calls, books appointments, sends payment links and reminders, and remembers every client conversation. Sign up for a year and Trichollective members get two months free, with setup done for you.",
    brand: KIERA,
    redeem: "Email ag@experrt.com and say you came from the Trichollective 12 Days of Christmas. Two months free saves £198 on Essential (£99 a month) or £298 on Growth (£149 a month).",
    terms: "Two months free when you sign up for a year. Setup of your services, team and booking page is included.",
    cta: { label: "Explore Kiera SI", href: "https://kierasi.com" },
  },
  {
    day: 8,
    kind: "trichollective",
    headline: "Top tips",
    title: "Give your clients Karley's five top tips for healthy hair and scalp, ready to print.",
    body: "These are the tips Karley shares in her trichology follow-ups, from caring for the scalp and the gut microbiome to sleep, stress and tracking progress month to month. Print the sheet for your front desk or send it after an appointment, and ask each client to write down their one change for the week.",
    // Karley's own sheet, sent 4 December 2026, set in the Trichollective style.
    cta: { label: "Download Karley's top tips", href: "/downloads/karleys-top-tips.pdf" },
  },
  {
    day: 9,
    kind: "trichollective",
    reserved: true,
    headline: "Share",
    title: "Give clients a free guide they can read at home over Christmas.",
    body: "Our guides explain shedding, scalp care and when to see someone in language you can hand straight to a client. Send one after an appointment so they remember what you talked about.",
    cta: { label: "Browse the guides", href: "/guides" },
  },
  {
    day: 10,
    kind: "brand",
    headline: "15% off",
    title: "Save 15% on Easydry's professional, single-use towels for hair and scalp care.",
    body: "Easydry towels are soft, gentle and, Easydry says, three times more absorbent than cotton, so every client can have a fresh towel with no laundry detergent residue. They come in a range of sizes for scalp treatments, hair loss services and hair system maintenance. Easydry is a Certified B Corporation, and its towels are FSC-certified and certified compostable.",
    brand: EASYDRY,
    // Offer, codes, links and terms as sent by Emma Reilly at Easydry on 15 December 2026.
    offers: [
      {
        title: "15% off in the UK",
        detail: "Save 15% on your first order from the Easydry UK shop.",
        code: "TRICHO26UK",
        how: "Enter the code at checkout in the Easydry UK shop.",
        claimUrl: "https://www.easydry.com/gb/?utm_source=trichollective&utm_medium=referral&utm_campaign=advent_calendar_2026",
        claimLabel: "Shop Easydry UK",
      },
      {
        title: "15% off in Ireland",
        detail: "Save 15% on your first order from the Easydry Ireland shop.",
        code: "TRICHO26",
        how: "Enter the code at checkout in the Easydry Ireland shop.",
        claimUrl: "https://www.easydry.com/ie/?utm_source=trichollective&utm_medium=referral&utm_campaign=advent_calendar_2026",
        claimLabel: "Shop Easydry Ireland",
      },
    ],
    terms: "First orders only, on full-priced products. Valid up to and including 20 January 2027. Cannot be combined with other discounts.",
    cta: { label: "Explore Easydry", href: "https://www.easydry.com/?utm_source=trichollective&utm_medium=referral&utm_campaign=advent_calendar_2026" },
  },
  {
    day: 11,
    kind: "trichollective",
    headline: "2027",
    title: "Save your place at Trichollective UK on 26 April 2027.",
    body: "A day at Whittlebury Hall with salon professionals, trichologists and medical practitioners. Come with a question you have been wanting to ask, or a conversation you would love to have with someone outside your own area of work.",
    cta: { label: "Get your ticket", href: "/events/trichollective-uk-2027" },
  },
  {
    day: 12,
    kind: "trichollective",
    headline: "Thank you",
    title: "Thank you for everything you have done for your clients this year.",
    body: "Whether you sat with someone through their first appointment about hair loss or simply listened when they needed it, it mattered. Have a lovely Christmas, and we will see you in 2027.\n\nKarley x",
    cta: { label: "See what's on in 2027", href: "/events" },
  },
];

export function adventDoor(day: number) {
  return ADVENT_DOORS.find((d) => d.day === day);
}
