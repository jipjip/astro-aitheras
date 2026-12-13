import type { HeadingLevel } from "./heading-level";
import type { FaqItem } from "@/models/faq-item";

export interface FaqListProps {
	items: FaqItem[];
	// The heading level of each question, one below the section's heading.
	questionLevel: HeadingLevel;
}
