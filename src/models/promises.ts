import { z } from "astro/zod";
import type { HeadingLevel } from "@/models/heading-level";
import { SECTION_BACKGROUNDS } from "@/lib/section-background";

/* The front matter of a promises section: two to four short promises side by side, each with a
   line of the primary colour above it. The theme adds it to its own section schema with one
   line. */
export const promisesSection = z.strictObject({
	type: z.literal("promises"),
	heading: z.string(),
	text: z.string().optional(),
	items: z
		.array(z.strictObject({ title: z.string(), text: z.string() }))
		.min(2)
		.max(4),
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

export type PromisesProps = z.input<typeof promisesSection> & {
	// A style per item, such as the theme's revealDelay, for a staggered reveal. The items carry
	// data-reveal.
	itemStyle?: (index: number) => string;
};
