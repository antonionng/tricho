import type { ResourceKind } from "@/content/resources";

/**
 * Slides and worksheets from the masterclasses, for members. The PDFs themselves are never committed,
 * because this repository is public: each one is a private StoredFile row with the id given here, added
 * with scripts/store-masterclass-files.ts. A file only appears on the Resources page once it is stored.
 */
export interface MasterclassFile {
  slug: string;
  /** The StoredFile id. */
  fileId: string;
  title: string;
  kind: ResourceKind | "slides";
  summary: string;
  pages: number;
  /** The download's file name, without the extension. */
  filename: string;
}

export interface MasterclassFileGroup {
  title: string;
  /** The members' event page, where the recording is. */
  eventSlug: string;
  files: MasterclassFile[];
}

export const masterclassFileGroups: MasterclassFileGroup[] = [
  {
    title: "Pricing and presenting scalp services",
    eventSlug: "masterclass-pricing-scalp-services",
    files: [
      {
        slug: "costs-and-pricing-worksheet",
        fileId: "resource_costs_and_pricing_worksheet",
        title: "Costs and Pricing Worksheet",
        kind: "template",
        summary: "Work out what one appointment costs you, and check that your price covers your overheads, your pay and your profit goal.",
        pages: 1,
        filename: "Trichollective_Costs_and_Pricing_Worksheet",
      },
      {
        slug: "8-week-product-cycle-planner",
        fileId: "resource_8_week_product_cycle_planner",
        title: "8-Week Product Cycle Planner",
        kind: "template",
        summary: "Plan which products a client uses on each day of an eight-week routine, and send them home with a copy.",
        pages: 1,
        filename: "Trichollective_8_Week_Product_Cycle_Planner",
      },
      {
        slug: "build-your-trichology-business-slides",
        fileId: "resource_build_your_trichology_business_slides",
        title: "Build Your Trichology Business slides",
        kind: "slides",
        summary: "Every slide from the December masterclass, including the one-page business plan and the business growth curve.",
        pages: 26,
        filename: "Trichollective_Build_Your_Trichology_Business",
      },
    ],
  },
  {
    title: "Shedding after illness, stress and childbirth",
    eventSlug: "masterclass-shedding-after-illness-stress-childbirth",
    files: [
      {
        slug: "blood-test-record",
        fileId: "resource_blood_test_record",
        title: "Blood Test Record",
        kind: "record",
        summary: "Record a client's blood results beside reference ranges, and mark the ones that need a conversation with their GP.",
        pages: 1,
        filename: "Trichollective_Blood_Test_Record",
      },
      {
        slug: "shedding-masterclass-slides",
        fileId: "resource_shedding_masterclass_slides",
        title: "Shedding Masterclass slides",
        kind: "slides",
        summary: "Every slide from the November masterclass, covering eleven common triggers of telogen effluvium, assessment and recovery.",
        pages: 16,
        filename: "Trichollective_Shedding_Masterclass",
      },
    ],
  },
];

export const masterclassFiles = masterclassFileGroups.flatMap((g) => g.files);

export function masterclassFileBySlug(slug: string) {
  return masterclassFiles.find((f) => f.slug === slug);
}
