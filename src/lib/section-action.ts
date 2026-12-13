import { getEntry } from "astro:content";
import { siteConfig } from "@/config/site";
import { actionHref } from "@/lib/action-href";
import { withTrailingSlash } from "@/lib/with-trailing-slash";
import { telHref } from "@/lib/tel-href";
import type { SectionAction, SectionTarget } from "@/lib/section-schema";

// Undefined when the site.json link is empty, so the button is left out. A missing page
// fails the build here, because Astro only logs a broken reference.
export async function sectionActionHref(
	action: SectionTarget,
): Promise<string | undefined> {
	if (action.site === "email") return `mailto:${siteConfig.email}`;
	if (action.site === "phone") return `tel:${telHref(siteConfig.phone)}`;
	if (action.site) {
		const link = siteConfig.actions?.[action.site];
		return link ? actionHref(link) : undefined;
	}
	if (action.page) {
		if (!(await getEntry(action.page))) {
			throw new Error(
				`A section action points at src/content/pages/${action.page.id}.md, which does not exist.`,
			);
		}
		return action.page.id === "home"
			? "/"
			: withTrailingSlash(`/${action.page.id}`);
	}
	return action.href ? actionHref(action.href) : undefined;
}

export interface ResolvedAction {
	href: string;
	label: string;
}

// Leaves out a button whose site.json link is empty.
export async function resolveActions(
	actions: SectionAction[],
): Promise<ResolvedAction[]> {
	const resolved = await Promise.all(
		actions.map(async (action) => ({
			href: await sectionActionHref(action),
			label: action.label,
		})),
	);
	return resolved.filter(
		(action): action is ResolvedAction => action.href !== undefined,
	);
}
