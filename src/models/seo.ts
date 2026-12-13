export interface SeoConfig {
	// "allow" lets AI crawlers read the site, "block" asks them not to in robots.txt.
	// Crawlers may ignore it.
	aiCrawlers: "allow" | "block";
}
