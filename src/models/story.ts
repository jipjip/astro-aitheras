import type { ImageMetadata } from "astro";
import type { SchemaContext } from "astro:content";
import { z } from "astro/zod";
import type { HeadingLevel } from "@/models/heading-level";
import { SECTION_BACKGROUNDS } from "@/lib/section-background";

/* The front matter of a story section: a photo beside a heading and a few short paragraphs. A
   function, because image() only exists inside a collection's schema. The theme adds it to its
   own section schema with one line. */
export const storySection = ({ image }: SchemaContext) =>
	z.strictObject({
		type: z.literal("story"),
		heading: z.string(),
		// Short paragraphs. A page's long text belongs in its Markdown body.
		text: z.array(z.string()).min(1).max(4),
		// Optional: relative to the content file. Upright photos (4:5) suit the column best.
		// Without one the section is a single column: a short heading over text at reading width.
		image: image().optional(),
		// Required with a photo: it is part of the story, so it needs alt text.
		imageAlt: z.string().optional(),
		imageSide: z.enum(["left", "right"]).default("left"),
		// How the photo is cropped: upright (4:5), or wide (3:2) for a photo of several people.
		imageShape: z.enum(["upright", "wide"]).default("upright"),
		// Up to four short facts under the text, such as "Since 2012" or "Four of us".
		facts: z.array(z.string()).max(4).default([]),
		// default: the theme's h2 size. large: twice that (3.75rem, 4.5rem from lg), the heading
		// kept to 36rem without a photo.
		headingSize: z.enum(["default", "large"]).default("default"),
		// true when the next section's photo hangs up into this one (photo-list with overlap):
		// more space at the bottom from lg, so the text stays clear of it.
		overlapBelow: z.boolean().default(false),
		// Optional: a name or a short line under the text in the handwriting font, such as a
		// signature.
		signature: z.string().optional(),
		// A link, already resolved by the theme, shown as a ghost button.
		action: z.strictObject({ label: z.string(), href: z.string() }).optional(),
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
export type StoryProps = Omit<
	z.input<ReturnType<typeof storySection>>,
	"image"
> & {
	image?: ImageMetadata;
};
