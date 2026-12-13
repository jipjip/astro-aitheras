import { withTrailingSlash } from "@/lib/with-trailing-slash";

// A link from site.json is either a full URL to another site or a path on this one. Only a
// path follows the trailingSlash setting.
export function actionHref(link: string): string {
	return link.startsWith("/") ? withTrailingSlash(link) : link;
}
