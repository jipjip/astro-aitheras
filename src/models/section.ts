export type SectionBackground = "default" | "surface" | "deep" | "primary";

export interface SectionProps {
	background?: SectionBackground;
	id?: string;
	// Optional: extra classes for the section, such as overflow-x-clip.
	class?: string;
}
