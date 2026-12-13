import type { ImageMetadata } from "astro";
import type { SchemaContext } from "astro:content";
import { z } from "astro/zod";
import type { HeadingLevel } from "@/models/heading-level";

/* The front matter of a hero-headline section: one big headline at the top, always on one line,
   a handwritten line under it, and the text and buttons at the bottom beside a round photo that
   hangs into the next section. A function, because image() only exists inside a collection's
   schema. The theme adds it to its own section schema with one line. */
export const heroHeadlineSection = ({ image }: SchemaContext) =>
	z.strictObject({
		type: z.literal("hero-headline"),
		// One line, sized to fill the width: a word or a short phrase. The longer it is, the
		// smaller it is set.
		heading: z.string().max(40),
		// The heading's language when it is not the page's, such as "el", so screen readers say
		// it right.
		headingLang: z.string().optional(),
		// Optional: the heading in full for screen readers and search engines, when the visible one
		// is a short label such as a level ("A2 to B1: Feeling confident").
		accessibleHeading: z.string().optional(),
		// A short line under the heading in the handwriting font, such as its translation.
		handwriting: z.string().optional(),
		text: z.string().optional(),
		// Links, already resolved by the theme: up to two. The first is a button, the second a
		// text link beside it.
		actions: z
			.array(z.strictObject({ label: z.string(), href: z.string() }))
			.max(2)
			.default([]),
		// Optional: a photo of the person, shown round. Relative to the content file, square, at
		// least 960px, the face in the middle. From a wide container it hangs over the hero's
		// bottom edge into the next section, which then leaves its top right free.
		photo: z
			.strictObject({ image: image(), alt: z.string().min(1) })
			.optional(),
		// full: a tall opening for a home or landing page. compact: no minimum height and a
		// heading up to 9rem, for pages lower in the site.
		size: z.enum(["full", "compact"]).default("full"),
		headingLevel: z
			.custom<HeadingLevel>(
				(value) =>
					Number.isInteger(value) && Number(value) >= 1 && Number(value) <= 6,
				"headingLevel is a whole number from 1 to 6.",
			)
			.default(1),
		id: z.string().optional(),
	});

// The input type, so fields with a default may be left out; the photo as the schema returns it.
export type HeroHeadlineProps = Omit<
	z.input<ReturnType<typeof heroHeadlineSection>>,
	"photo"
> & { photo?: { image: ImageMetadata; alt: string } };
