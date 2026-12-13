import type { ImageMetadata } from "astro";
import type { SchemaContext } from "astro:content";
import { z } from "astro/zod";
import type { HeadingLevel } from "@/models/heading-level";
import { SECTION_BACKGROUNDS } from "@/lib/section-background";

/* The front matter of a photo-list section: a round photo with the heading under it on the left,
   and a ruled list of short paragraphs on the right. A function, because image() only exists
   inside a collection's schema. The theme adds it to its own section schema with one line. */
export const photoListSection = ({ image }: SchemaContext) =>
	z.strictObject({
		type: z.literal("photo-list"),
		heading: z.string(),
		text: z.string().optional(),
		// Short paragraphs, each with an optional lead: a few words set in bold before it, in
		// place of a title.
		items: z
			.array(
				z.strictObject({
					lead: z.string().optional(),
					text: z.string(),
				}),
			)
			.min(2)
			.max(6),
		// Optional: a photo, shown round above the heading. Relative to the content file, square,
		// at least 960px. Its subject looks to the right, towards the list.
		photo: z
			.strictObject({ image: image(), alt: z.string().min(1) })
			.optional(),
		// From lg up the photo hangs 4rem into the section above, which then leaves its bottom left
		// free (story: overlapBelow). false keeps it inside this section.
		overlap: z.boolean().default(true),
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

// The input type, so fields with a default may be left out; the photo as the schema returns it.
export type PhotoListProps = Omit<
	z.input<ReturnType<typeof photoListSection>>,
	"photo"
> & {
	photo?: { image: ImageMetadata; alt: string };
	// A style per item, such as the theme's revealDelay, for a staggered reveal. The items carry
	// data-reveal.
	itemStyle?: (index: number) => string;
};
