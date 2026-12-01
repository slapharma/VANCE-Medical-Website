/**
 * Single source of truth for the product pipeline.
 *
 * The same two programmes appear on the home page (components/sections/Products)
 * and the HCP page (app/healthcare-professionals/page), and their slugs are also
 * the deep-link targets for the HCP enquiry form's topic select. Previously the
 * copy lived in a typed array on the home page and again as hand-written JSX on
 * the HCP page, so any wording change had to be made twice or the two pages
 * would disagree.
 *
 * Presentation deliberately stays with each page — the two cards are styled
 * differently on purpose. Only the content lives here.
 *
 * NOTE: no `server-only` import. This module is pulled into the client form as
 * well as the server action.
 */

/** Topics offered by the HCP enquiry form's select. */
export const ENQUIRY_TOPICS = [
  { value: "general", label: "General clinical question" },
  { value: "epa-ibd", label: "EPA medical food — Inflammatory bowel disease" },
  { value: "butyrate-ibs", label: "Butyrate capsule — Irritable bowel syndrome" },
  { value: "pipeline", label: "Pipeline / future products" },
] as const;

export type EnquiryTopic = (typeof ENQUIRY_TOPICS)[number]["value"];

/** Narrowing guard for untrusted input (form payloads, URL query values). */
export function isEnquiryTopic(value: string): value is EnquiryTopic {
  return ENQUIRY_TOPICS.some((t) => t.value === value);
}

export function enquiryTopicLabel(value: EnquiryTopic): string {
  // Non-null is safe: `value` is constrained to the tuple's own values.
  return ENQUIRY_TOPICS.find((t) => t.value === value)!.label;
}

export type Programme = {
  number: 1 | 2;
  /**
   * Deep-link target for the HCP form's topic select. Typed as a subset of
   * EnquiryTopic so a pipeline card can never link to a topic the form does
   * not offer — previously these slugs were written out by hand in three
   * places and could drift apart silently.
   */
  topic: Extract<EnquiryTopic, "epa-ibd" | "butyrate-ibs">;
  status: "Coming Soon" | "In Development";
  indication: string;
  body: string;
  bullets: string[];
};

export const programmes: Programme[] = [
  {
    number: 1,
    topic: "epa-ibd",
    status: "Coming Soon",
    indication: "Inflammatory Bowel Disease",
    body:
      "A medical food providing a clinically relevant dose of a highly purified active ingredient, formulated for the dietary management of inflammatory bowel disease (IBD) under medical supervision.",
    bullets: [
      "Highly purified formulation",
      "Designed for daily, long-term use",
      "For use under medical supervision",
    ],
  },
  {
    number: 2,
    topic: "butyrate-ibs",
    status: "In Development",
    indication: "Irritable Bowel Syndrome",
    body:
      "A forthcoming medical food designed to deliver a key gut-health compound with a well-established role in gastrointestinal function, developed for the dietary management of irritable bowel syndrome (IBS).",
    bullets: [
      "Targeted at IBS dietary management",
      "Convenient oral capsule format",
      "For use under medical supervision",
    ],
  },
];

/** Status → pretitle modifier class (defined in app/globals.css). */
export function programmeStatusClass(status: Programme["status"]): string {
  return status === "Coming Soon"
    ? "programme-pretitle-status-soon"
    : "programme-pretitle-status-dev";
}
