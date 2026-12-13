import { z } from "astro/zod";

/* The props of neighbour-links: links to the item before and after this one at the foot of its
   page, such as the level below and above, or an older and a newer post. */
const neighbour = z.strictObject({
	// What the link does, such as "One level up".
	direction: z.string(),
	title: z.string(),
	titleLang: z.string().optional(),
	href: z.string(),
});

export const neighbourLinks = z.strictObject({
	// The name of the links for screen readers.
	label: z.string(),
	previous: neighbour.optional(),
	next: neighbour.optional(),
});

export type NeighbourLinksProps = z.input<typeof neighbourLinks>;
