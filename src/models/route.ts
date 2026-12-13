export interface RouteConfig {
	// Used by Astro routing and by every link the site builds.
	trailingSlash: "always" | "never";
	// The URL path of each section you can rename. Letters, digits and hyphens only.
	paths: Record<string, string>;
}
