/**
 * Builds the PRP Pure partner page as a draft, from what their team sent on 14 December 2026
 * and from prppure.com. Safe to run more than once: it finds the page by its slug and rewrites it.
 *
 *   npx tsx scripts/prp-pure-partner-page.ts                      # local database, page stays hidden
 *   npx tsx scripts/prp-pure-partner-page.ts --publish            # local preview: shows the page
 *   ENV_FILE=.env npx tsx scripts/prp-pure-partner-page.ts --prod # production, page stays hidden
 *
 * The page is never published in production by this script. It opens when PRP Pure sign and pay
 * (activatePaidOffer), which finds it by the account email they sign with. If they sign with an
 * email other than OWNER_EMAIL, change ownerEmail on this page to match before they pay.
 * Images are committed under public/partners/prp-pure.
 */
import { config } from "dotenv";
config({ path: process.env.ENV_FILE || ".env.local" });

const args = process.argv.slice(2);
const publish = args.includes("--publish");
const prod = args.includes("--prod");

const SLUG = "prp-pure";
const OWNER_EMAIL = "info@prppure.com";
const IMG = "/partners/prp-pure";

const page = {
  name: "PRP Pure",
  tier: "premium",
  kind: "brand",
  category: "Education and training",
  isFounding: true,
  website: "https://prppure.com",
  contactEmail: OWNER_EMAIL,
  publicEmail: "info@prppure.com",
  publicPhone: "0203 576 5310",
  accentColor: "#E00000",
  logoUrl: `${IMG}/logo.png`,
  coverUrl: `${IMG}/prp-kit.jpg`,
  tagline: "PRP Pure trains hair and scalp professionals to offer PRP in their own clinic, and supplies the UK-made kits and centrifuge they need.",
  blurb:
    "PRP Pure is a family-run UK business that teaches platelet-rich plasma (PRP) techniques and supplies UK-made PRP and PRF kits and clinical centrifuges to practitioners across the UK and Ireland.",
  story: [
    "PRP Pure is a family-run business that teaches platelet-rich plasma (PRP) techniques and supplies the kits, tubes and centrifuges that practitioners need to offer them. The team has more than 30 years of combined experience in PRP and works with clinics across the UK and Ireland.",
    "PRP uses a small sample of the client's own blood, which is spun in a centrifuge to concentrate the platelets and then injected into the treatment area. Practitioners use it on the scalp for hair restoration, and on the face, neck and hands.",
    "Training is taught one to one or in a group at your own clinic, on a date you choose, so you learn in the room you will treat in. Every course comes with a certificate, marketing materials and lifetime support from the team.",
    "The same team runs Shop Aesthetics, which stocks professional products and clinic consumables for hair restoration, mesotherapy, microneedling and skin treatments.",
    "PRP Pure is a founding Premium partner of Trichollective, and works with us to bring PRP training and supplies closer to hair and scalp professionals.",
  ].join("\n\n"),
  highlights: [
    { value: "30", label: "years of combined experience in PRP" },
    { value: "6", label: "single-use sets in every box of PRP kits" },
    { value: "3", label: "years of warranty on the centrifuge" },
    { value: "5.0", label: "rating on Google from practitioners they have trained" },
  ],
  offerings: [
    {
      title: "PRP training at your clinic",
      body: "A half-day course, one to one or in a group, covering the scalp, face, neck and hands. It includes a certificate, marketing materials and lifetime support. You need to be proficient in phlebotomy.",
    },
    {
      title: "PRP training with a centrifuge and kits",
      body: "The same half-day course with a centrifuge and PRP kits included, so that you can start treating clients in the same week.",
    },
    {
      title: "PRP Kit",
      body: "A UK-made, CE-marked Class II medical device. Each box holds six single-use sets: a 10 ml tube with sodium citrate anticoagulant, a phlebotomy set, needles and syringes. It contains no activators and no separation gel.",
    },
    {
      title: "PRF Kit",
      body: "The only PRF kit manufactured in the UK, with MHRA-registered tubes. Each box holds four single-use sets for preparing platelet-rich fibrin.",
    },
    {
      title: "Desktop centrifuge",
      body: "A six-nest centrifuge with a speed range of 300 to 4,500 RPM and gentle acceleration and braking to protect the sample. It weighs 5.2 kg and has a three-year warranty.",
    },
    {
      title: "Advanced courses in Harley Street",
      body: "Monthly group courses on live models for experienced practitioners: PRP Bio-Filler, joints and tendons, and intimate area rejuvenation. Each course has its own entry requirements.",
    },
    {
      title: "Shop Aesthetics",
      body: "Professional products and clinic consumables for hair restoration, mesotherapy, microneedling, chemical peels, polynucleotides and post-treatment care.",
    },
  ],
  sections: [
    {
      eyebrow: "Training",
      title: "You learn PRP for the scalp in your own clinic, in half a day.",
      body: "PRP Pure brings the training to you, on a date you choose, one to one or with your team. You practise the blood draw, the spin and the injection on a model, in the room you will treat in. You need to be proficient in phlebotomy before the course.",
      steps: [
        "The background: the history of PRP and how it is used.",
        "Safety: how to achieve safe, effective outcomes and how to handle complications.",
        "Insurance and compliance: advice on insurance and legal matters.",
        "Protocols: hair restoration, and face and neck rejuvenation.",
        "Extraction and preparation: handling, extraction and dosage.",
        "Injection technique for the scalp, face and neck.",
      ],
      ctaLabel: "See the training packages",
      ctaUrl: "https://prppure.com/pages/prp-training",
    },
    {
      eyebrow: "Kits and centrifuge",
      title: "Every PRP kit is made in the UK and arrives ready to use.",
      body: "Each kit is a one-stage closed system with its tubes, phlebotomy set, needles and syringes in one box, and the centrifuge comes from the same supplier. Kits and tubes are sold to qualified professionals only.",
      steps: [
        "Draw: a small blood sample is collected into a sterile PRP Pure tube, which contains anticoagulant to protect the sample.",
        "Spin: the six-nest centrifuge separates the sample with gentle acceleration and braking, leaving the plasma above the red cells.",
        "Treat: the plasma is drawn off and injected into the treatment area.",
      ],
      ctaLabel: "See the PRP Kit",
      ctaUrl: "https://prppure.com/pages/prp-kit",
    },
    {
      eyebrow: "Why practitioners choose PRP Pure",
      title: "The support continues for as long as you offer PRP.",
      body: "PRP Pure is a family business, and the people who train you are the people you speak to afterwards.",
      steps: [
        "Lifetime support: the team answers your questions about protocols long after your course.",
        "Marketing materials: you receive posters, client leaflets and before-and-after photographs for your clinic.",
        "Supplies when you need them: you order kits and tubes online from the same team.",
        "A route to advanced work: monthly courses in Harley Street cover Bio-Filler, joints and tendons, and intimate area rejuvenation.",
        "A 5.0 rating on Google from the practitioners they have trained.",
      ],
      ctaLabel: "Meet the trainers",
      ctaUrl: "https://prppure.com/pages/about-us",
    },
    {
      eyebrow: "How to book",
      title: "You choose the date, and PRP Pure comes to you.",
      body: "Training at your clinic has no fixed calendar: you agree a date with the team. The advanced courses run every month in Harley Street, London, and the dates are published on the PRP Pure website. Trichollective members save 10% on PRP and microneedling training.",
      steps: ["Call the team on 0203 576 5310.", "Email info@prppure.com.", "Members find their code under member perks."],
      ctaLabel: "Contact PRP Pure",
      ctaUrl: "https://prppure.com/pages/contact",
    },
  ],
  ctaLabel: "Book PRP training",
  ctaUrl: "https://prppure.com/pages/prp-training",
  // Shown to members only. Saphron asked for the Shop Aesthetics discount on 14 Dec; confirm the code works there.
  perk: "Save 10% on all PRP and microneedling training with PRP Pure, and 10% at Shop Aesthetics (shopaesthetics.co.uk), with the code Tricho10. Quote the code when you book your training, or enter it at the checkout.",
};

const photos = [
  { file: "prp-kit", caption: "The PRP Kit, with six single-use sets in each box." },
  { file: "centrifuge", caption: "The PRP Pure desktop centrifuge, with six nests and a three-year warranty." },
  { file: "training-in-clinic", caption: "Hands-on training in clinic, with a live model." },
  { file: "live-demonstration", caption: "A live demonstration in front of an audience." },
  { file: "group-training-day", caption: "A group training day." },
  { file: "joints-and-tendons-course", caption: "An advanced course on PRP for joints and tendons." },
  { file: "knee-anatomy", caption: "Teaching the anatomy of the knee on the joints and tendons course." },
  { file: "delegates-with-kits", caption: "Practitioners with their PRP Pure kits after a training day." },
  { file: "group-course", caption: "Trainers and delegates at a group course." },
];

/** What the offer hands to the page when it is paid; only used for anything still empty then. */
const prefill = {
  story: page.story,
  offerings: page.offerings,
  highlights: page.highlights,
  ctaLabel: page.ctaLabel,
  ctaUrl: page.ctaUrl,
  socials: { instagram: "https://www.instagram.com/prppure/" },
};

async function main() {
  const url = process.env.DATABASE_URL || "";
  const local = /@(localhost|127\.0\.0\.1)[:/]/.test(url);
  if (!local && !prod) throw new Error("DATABASE_URL is not local. Pass --prod to write to production.");
  if (!local && publish) throw new Error("This script never publishes in production. The page opens when PRP Pure pay.");

  const { prisma } = await import("../src/lib/prisma");
  const existing = await prisma.partner.findUnique({ where: { slug: SLUG } });
  if (existing?.published && !local) throw new Error("The page is already live. Edit it in the Studio instead.");

  const partner = existing
    ? await prisma.partner.update({ where: { id: existing.id }, data: { ...page, ...(local ? { published: publish } : {}) } })
    : await prisma.partner.create({ data: { ...page, slug: SLUG, ownerEmail: OWNER_EMAIL, published: local && publish } });

  // Only the photographs we commit ourselves are replaced; anything the brand uploads later is kept.
  await prisma.profilePhoto.deleteMany({ where: { partnerId: partner.id, fileId: null } });
  await prisma.profilePhoto.createMany({
    data: photos.map((p, i) => ({ partnerId: partner.id, url: `${IMG}/${p.file}.jpg`, caption: p.caption, sortOrder: i })),
  });

  const offers = await prisma.partnerOffer.updateMany({ where: { email: OWNER_EMAIL, businessName: "PRP Pure" }, data: { pagePrefill: prefill } });

  console.log(`${existing ? "Updated" : "Created"} /partners/${SLUG} (${local ? "local" : "PRODUCTION"}), published: ${partner.published}, photos: ${photos.length}, offers prefilled: ${offers.count}`);
  await prisma.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
