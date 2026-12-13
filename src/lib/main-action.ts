import { siteConfig } from "@/config/site";
import { actionHref } from "@/lib/action-href";
import type { SiteActionKey } from "@/models/site-actions";

export interface MainAction {
	key: SiteActionKey;
	href: string;
}

// The one button in the header, the phone menu and the footer. Undefined when reserve is not
// set; the phone number beside it stays.
export function mainAction(): MainAction | undefined {
	const { reserve } = siteConfig.actions ?? {};
	if (reserve) return { key: "reserve", href: actionHref(reserve) };
	return undefined;
}
