import { z } from "astro/zod";
import type { HeadingLevel } from "@/models/heading-level";
import { SECTION_BACKGROUNDS } from "@/lib/section-background";

/* The front matter of a highlights section: a heading beside a short numbered list, such as the
   few things a business does most. Each item may link to a page. The theme adds it to its own
   section schema with one line. */
export const highlightsSection = z.strictObject({
	type: z.literal("highlights"),
	heading: z.string(),
	// Optional: a short quote set large and in italics before the text, such as the thing you hear
	// most.
	quote: z.string().optional(),
	text: z.string().optional(),
	// beside: the heading beside the list from lg. stacked: the heading, quote and text above the
	// list, which then runs the full width with larger titles.
	layout: z.enum(["beside", "stacked"]).default("beside"),
	items: z
		.array(
			z.strictObject({
				title: z.string(),
				text: z.string(),
				// Optional: a short label in place of the item's number, such as a level ("A1") or a
				// year. Give every item one, or none.
				label: z.string().optional(),
				// Optional: a link, already resolved by the theme, on the title.
				href: z.string().optional(),
			}),
		)
		.min(2)
		.max(6)
		.refine(
			(items) =>
				items.every((item) => item.label) || items.every((item) => !item.label),
			{ message: "Give every highlight a label, or none." },
		),
	kicker: z.string().optional(),
	headingLevel: z
		.custom<HeadingLevel>(
			(value) =>
				Number.isInteger(value) && Number(value) >= 1 && Number(value) <= 6,
			"headingLevel is a whole number from 1 to 6.",
		)
		.default(2),
	background: z.enum(SECTION_BACKGROUNDS).default("default"),
	id: z.string().optional(),
});

export type HighlightsProps = z.input<typeof highlightsSection>;
