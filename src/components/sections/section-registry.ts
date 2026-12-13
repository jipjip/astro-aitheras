import type { SectionType } from "@/lib/section-schema";
import HeroHeadlineEntry from "@/components/sections/HeroHeadlineEntry.astro";
import StoryEntry from "@/components/sections/StoryEntry.astro";
import PromisesEntry from "@/components/sections/PromisesEntry.astro";
import PhotoListEntry from "@/components/sections/PhotoListEntry.astro";
import ConversationEntry from "@/components/sections/ConversationEntry.astro";
import InvitationEntry from "@/components/sections/InvitationEntry.astro";
import HighlightsEntry from "@/components/sections/HighlightsEntry.astro";
import EnquirySection from "@/components/sections/EnquirySection.astro";
import FaqSection from "@/components/sections/FaqSection.astro";
import ReviewsSection from "@/components/sections/ReviewsSection.astro";
import PostsEntry from "@/components/sections/PostsEntry.astro";
import { customSectionRegistry } from "@/custom/sections";

// `satisfies` keeps each component's own type while failing the build if a member of
// SectionType has no entry here.
const themeSectionRegistry = {
	"hero-headline": HeroHeadlineEntry,
	story: StoryEntry,
	promises: PromisesEntry,
	"photo-list": PhotoListEntry,
	conversation: ConversationEntry,
	invitation: InvitationEntry,
	highlights: HighlightsEntry,
	enquiry: EnquirySection,
	faq: FaqSection,
	reviews: ReviewsSection,
	posts: PostsEntry,
} satisfies Record<SectionType, unknown>;

// Custom entries go first, so a custom type cannot replace a theme type with the same name.
export const sectionRegistry: Record<string, unknown> = {
	...customSectionRegistry,
	...themeSectionRegistry,
};

// Sections with a heading but no heading field, which take it from elsewhere. The renderer
// counts them when it picks the h1.
export const headingFromElsewhere: readonly string[] = [];
