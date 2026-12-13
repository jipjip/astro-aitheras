import { z } from "astro/zod";
import type { HeadingLevel } from "@/models/heading-level";

/* The front matter of a conversation section: a few lines of a real exchange, each with its
   speaker and an optional translation, beside a heading and a line that set the scene. The
   theme adds it to its own section schema with one line. */
export const conversationSection = z.strictObject({
	type: z.literal("conversation"),
	heading: z.string(),
	// Who is talking and when, such as "Five minutes into a lesson with Sam".
	text: z.string().optional(),
	// The language the lines are in when it is not the page's, such as "el", so screen readers
	// say them right. A line can set its own.
	lang: z.string().optional(),
	lines: z
		.array(
			z.strictObject({
				speaker: z.string(),
				text: z.string(),
				lang: z.string().optional(),
				// Optional: the line in the page's language, set small and in italics under it.
				translation: z.string().optional(),
			}),
		)
		.min(2)
		.max(8),
	// overlay: the dark overlay colours. page: the page's own background and text.
	tone: z.enum(["overlay", "page"]).default("overlay"),
	// true: the band stands in from the page edges from md, as a block on the page.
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

export type ConversationProps = z.input<typeof conversationSection> & {
	// A style per line, such as the theme's revealDelay, for a staggered reveal. The lines carry
	// data-reveal.
	itemStyle?: (index: number) => string;
};
