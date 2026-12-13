import type { RouteConfig } from "@/models/route";

export const routeConfig: RouteConfig = {
	// "always" or "never". Changing it after launch changes every URL, so choose before launch.
	trailingSlash: "always",
	// Sections of the site built by their own route, by name and URL path. Rename the path to
	// change the URL, e.g. services: "how-we-help" builds /how-we-help/ and its pages.
	paths: {
		services: "levels",
		blog: "notes",
	},
};
