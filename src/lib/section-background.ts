import type { SectionBackground } from "@/models/section";

export const sectionBackgroundClasses: Record<SectionBackground, string> = {
	default: "bg-background text-foreground",
	surface: "bg-surface text-foreground",
	deep: "bg-primary-deep text-foreground",
	// The primary band: the theme turns the roles around in .band-primary (tokens.md, Bands).
	primary: "band-primary bg-background text-foreground",
};

// A border in the section's own colour, such as the ring around a photo that hangs into the
// next section. Inside the primary band the roles are turned around, so background is the band.
export const sectionBorderClasses: Record<SectionBackground, string> = {
	default: "border-background",
	surface: "border-surface",
	deep: "border-primary-deep",
	primary: "border-background",
};

// The backgrounds from src/models/section.ts. The record above has to name every one.
export const SECTION_BACKGROUNDS = Object.keys(sectionBackgroundClasses) as [
	SectionBackground,
	...SectionBackground[],
];
