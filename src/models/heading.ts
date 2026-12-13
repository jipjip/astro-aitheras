import type { HeadingLevel } from "./heading-level";

export interface HeadingProps {
	level: HeadingLevel;
	// Visual size, when it differs from the level.
	looksLike?: 1 | 2 | 3 | 4;
	class?: string;
}
