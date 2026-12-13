import type { HeadingLevel } from "./heading-level";

export interface SectionHeaderProps {
	kicker?: string;
	heading?: string;
	level: HeadingLevel;
	looksLike?: 1 | 2 | 3 | 4;
	centered?: boolean;
	class?: string;
}
