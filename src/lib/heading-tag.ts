import type { HeadingLevel } from "@/models/heading-level";

export type HeadingTag = `h${HeadingLevel}`;

// The level of the titles inside a section: one below its heading, or the section's own level
// when it shows no heading, so the outline never skips a level.
export function childHeadingLevel(
	level: HeadingLevel,
	hasHeading = true,
): HeadingLevel {
	return hasHeading ? (Math.min(level + 1, 6) as HeadingLevel) : level;
}

export function headingTag(level: HeadingLevel): HeadingTag {
	return `h${level}`;
}
