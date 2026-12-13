import { siteConfig } from "@/config/site";
import { withTrailingSlash } from "@/lib/with-trailing-slash";

export function absoluteUrl(path: string): string {
	return new URL(withTrailingSlash(path), siteConfig.url).toString();
}
