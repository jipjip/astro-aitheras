import { z } from "astro/zod";
import type { HeadingLevel } from "@/models/heading-level";
import { SECTION_BACKGROUNDS } from "@/lib/section-background";

/* The front matter of an invitation section: a closing block with a large heading, a handwritten
   line under it, a few words and a button, and beside it what happens next as a short timeline.
   The theme adds it to its own section schema with one line. */
export const invitationSection = z.strictObject({
	type: z.literal("invitation"),
	// Short: a few words, set large (3rem, up to 4.5rem from lg).
	heading: z.string(),
	// The heading's language when it is not the page's, such as "el".
	headingLang: z.string().optional(),
	// A short line under the heading in the handwriting font, such as its translation.
	handwriting: z.string().optional(),
	text: z.string().optional(),
	// Links, already resolved by the theme: the first is the main button, the second a text link.
	actions: z
		.array(z.strictObject({ label: z.string(), href: z.string() }))
		.min(1)
		.max(2),
	// Optional: what happens next, beside the text from lg: a small heading and two to six steps,
	// each with a short label (a time, a day, a number) and a line.
	timeline: z
		.strictObject({
			heading: z.string(),
			items: z
				.array(z.strictObject({ label: z.string(), text: z.string() }))
				.min(2)
				.max(6),
		})
		.optional(),
	background: z.enum(SECTION_BACKGROUNDS).default("deep"),
	// true: the block stands in from the page edges from md, with the page colour around it.
	inset: z.boolean().default(false),
	kicker: z.string().optional(),
	headingLevel: z
		.custom<HeadingLevel>(
			(value) =>
				Number.isInteger(value) && Number(value) >= 1 && Number(value) <= 6,
			"headingLevel is a whole number from 1 to 6.",
		)
		.default(2),
	id: z.string().optional(),
});

export type InvitationProps = z.input<typeof invitationSection>;
