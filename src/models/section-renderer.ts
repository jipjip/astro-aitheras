import type { AstroComponentFactory } from "astro/runtime/server/index.js";
import type { PageSection } from "@/lib/section-schema";

export interface SectionRendererProps {
	sections: PageSection[];
	// The page's Markdown body, for a custom section that shows it.
	Content: AstroComponentFactory;
	// True when the page already has its h1, as a service page's header does: every section
	// heading then starts at h2.
	hasH1?: boolean;
}
