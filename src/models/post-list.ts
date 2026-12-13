import { z } from "astro/zod";
import type { HeadingLevel } from "@/models/heading-level";
import { SECTION_BACKGROUNDS } from "@/lib/section-background";

/* The props of a post-list section: short posts as a list, each with its title, an optional
   meaning in handwriting, a line of text, a label and a date, and links to filter them by tag.
   The theme fills the items from its own collection, so this is not front matter: a theme
   section names only the heading, text and how many posts to show. */
export const postListItem = z.strictObject({
	title: z.string(),
	// The language of the title when it differs from the page, such as "el".
	titleLang: z.string().optional(),
	meaning: z.string().optional(),
	text: z.string(),
	href: z.string(),
	label: z.string().optional(),
	// A date as an ISO string, and how it is shown.
	date: z.string().optional(),
	dateLabel: z.string().optional(),
});

export const postListSection = z.strictObject({
	heading: z.string(),
	text: z.string().optional(),
	items: z.array(postListItem),
	// Links above the list, such as one per tag. current marks the one this page shows.
	filters: z
		.array(
			z.strictObject({
				label: z.string(),
				href: z.string(),
				current: z.boolean().default(false),
			}),
		)
		.default([]),
	filtersLabel: z.string().optional(),
	emptyText: z.string().optional(),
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

export type PostListItem = z.input<typeof postListItem>;
export type PostListProps = z.input<typeof postListSection>;
