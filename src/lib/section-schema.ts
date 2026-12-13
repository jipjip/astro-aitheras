import { reference, type SchemaContext } from "astro:content";
import { z } from "astro/zod";
import { customSectionSchemas } from "@/custom/sections";
import type { SiteActionKey } from "@/models/site-actions";
import type { HeadingLevel } from "@/models/heading-level";
import { SECTION_BACKGROUNDS } from "@/lib/section-background";
import { heroHeadlineSection as baseHeroHeadline } from "@/models/hero-headline";
import { storySection as baseStory } from "@/models/story";
import { promisesSection as basePromises } from "@/models/promises";
import { photoListSection as basePhotoList } from "@/models/photo-list";
import { conversationSection as baseConversation } from "@/models/conversation";
import { invitationSection as baseInvitation } from "@/models/invitation";
import { highlightsSection as baseHighlights } from "@/models/highlights";

const headingLevelSchema = z.custom<HeadingLevel>(
	(value) =>
		Number.isInteger(value) && Number(value) >= 1 && Number(value) <= 6,
	"headingLevel is a whole number from 1 to 6.",
);

// Every section takes these. Left out, headingLevel is set by position (SectionRenderer.astro).
const base = {
	headingLevel: headingLevelSchema.optional(),
	kicker: z.string().optional(),
	background: z.enum(SECTION_BACKGROUNDS).optional(),
	id: z.string().optional(),
};

// site: a link from site.json. One of its actions, or email or phone (opened as mailto: or tel:).
const siteActionKeys = ["reserve"] as const satisfies readonly SiteActionKey[];
const siteTargets = [...siteActionKeys, "email", "phone"] as const;

// A link goes to one of: a site.json link (site), a page by its file name (page), or any path
// or URL (href).
const targetFields = {
	site: z.enum(siteTargets).optional(),
	page: reference("pages").optional(),
	href: z.string().optional(),
};

const hasOneTarget = (target: {
	site?: unknown;
	page?: unknown;
	href?: unknown;
}) => [target.site, target.page, target.href].filter(Boolean).length === 1;

const targetMessage = {
	message: "A link needs exactly one of site, page or href.",
};

// Where a link goes, for a card whose own title is the link text.
export const sectionTargetSchema = z
	.strictObject(targetFields)
	.refine(hasOneTarget, targetMessage);

// A button: a target plus its label.
export const sectionActionSchema = z
	.strictObject({ label: z.string(), ...targetFields })
	.refine(hasOneTarget, targetMessage);

// The enquiry form on a card under a heading and a few lines, optionally with the contact details
// beside it. The form's fields and wording are in the copy file,
// under enquiryForm.
const enquirySection = z.strictObject({
	type: z.literal("enquiry"),
	heading: z.string(),
	text: z.array(z.string()).max(3).default([]),
	// Optional: a dark box beside the form with the phone number, email, address and opening hours
	// from src/content/settings/site.json. It stays in view while the form scrolls past on wide
	// screens, and follows the form on narrow ones. phoneLabel replaces the phone number's label
	// ("Call us" in the copy file); give details: {} to keep it.
	details: z.strictObject({ phoneLabel: z.string().optional() }).optional(),
	headingLevel: base.headingLevel,
	kicker: base.kicker,
	background: base.background,
	// Buttons elsewhere can link to #enquiry, so it keeps a fixed default.
	id: z.string().default("enquiry"),
});

// Questions that open to show their answer, beside a heading and a line of text. Also given to
// search engines as an FAQ.
const faqSection = z.strictObject({
	type: z.literal("faq"),
	heading: z.string(),
	text: z.string().optional(),
	items: z
		.array(
			z.strictObject({
				question: z.string(),
				// Plain text, or basic HTML such as a link: <a href="/contact/">contact us</a>.
				answer: z.string(),
				// Shown open when the page loads.
				open: z.boolean().default(false),
			}),
		)
		.min(1),
	...base,
});

// The three newest reviews as cards, after the average rating from site.json on the dark band,
// linked to the full reviews when rating.url is set.
const reviewsSection = z.strictObject({
	type: z.literal("reviews"),
	heading: z.string().optional(),
	// The button under the reviews, shown when rating.reviewUrl is set in site.json.
	reviewLabel: z.string().default("Leave us a review"),
	...base,
});

// The newest posts from src/content/blog as a list (PostListSection). filters: links to each
// topic above the list. limit: how many, all when left out.
const postsSection = z.strictObject({
	type: z.literal("posts"),
	heading: z.string(),
	text: z.string().optional(),
	limit: z.number().int().positive().optional(),
	filters: z.boolean().default(false),
	headingLevel: base.headingLevel,
	background: base.background,
	id: base.id,
});

// Sections with a model of their own in src/models/. Their heading level is left to the
// renderer, as on every section, and their links go to a site.json link, a page or a path,
// resolved by their entries.
// One headline on one line, a handwritten line under it, and a round photo beside the text.
const heroHeadlineSection = (context: SchemaContext) =>
	baseHeroHeadline(context).extend({
		actions: z.array(sectionActionSchema).max(2).default([]),
		headingLevel: base.headingLevel,
	});

// Without the story's row of facts.
const storySection = (context: SchemaContext) =>
	baseStory(context).omit({ facts: true }).extend({
		action: sectionActionSchema.optional(),
		headingLevel: base.headingLevel,
	});

const promisesSection = basePromises.extend({
	headingLevel: base.headingLevel,
});

const photoListSection = (context: SchemaContext) =>
	basePhotoList(context).extend({ headingLevel: base.headingLevel });

const conversationSection = baseConversation.extend({
	headingLevel: base.headingLevel,
});

const invitationSection = baseInvitation.extend({
	actions: z.array(sectionActionSchema).min(1).max(2),
	headingLevel: base.headingLevel,
});

// Each item may link to a level, by its file name in src/content/services, in place of href.
// A name without a file leaves the item unlinked, with a warning in the build.
const highlightsSection = baseHighlights.extend({
	items: z
		.array(
			z
				.strictObject({
					title: z.string(),
					text: z.string(),
					label: z.string().optional(),
					service: z.string().optional(),
					href: z.string().startsWith("/").optional(),
				})
				.refine((item) => !(item.service && item.href), {
					message: "A highlight links to a service or an href, not both.",
				}),
		)
		.min(2)
		.max(6)
		.refine(
			(items) =>
				items.every((item) => item.label) || items.every((item) => !item.label),
			{ message: "Give every highlight a label, or none." },
		),
	headingLevel: base.headingLevel,
});

const themeSectionSchemas = (context: SchemaContext) =>
	[
		heroHeadlineSection(context),
		storySection(context),
		promisesSection,
		photoListSection(context),
		conversationSection,
		invitationSection,
		highlightsSection,
		enquirySection,
		faqSection,
		reviewsSection,
		postsSection,
	] as const;

// Custom sections join the same discriminated union, so an error names the wrong field.
// A function, because image() only exists inside a collection's schema.
export const sectionSchema = (context: SchemaContext) =>
	z.discriminatedUnion("type", [
		...themeSectionSchemas(context),
		...customSectionSchemas(context),
	]);

export type PageSection = z.infer<ReturnType<typeof sectionSchema>>;

export type SectionTarget = z.infer<typeof sectionTargetSchema>;

export type SectionAction = z.infer<typeof sectionActionSchema>;

// Theme sections only. The registry must cover each of these; custom sections are added beside
// them.
export type SectionType = z.infer<
	z.ZodDiscriminatedUnion<ReturnType<typeof themeSectionSchemas>>
>["type"];
