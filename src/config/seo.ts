import type { SeoConfig } from "@/models/seo";

export const seoConfig: SeoConfig = {
	// "allow" or "block". "block" adds robots.txt rules asking GPTBot, Google-Extended and
	// ClaudeBot to stay out. robots.txt is a request, not a hard block.
	aiCrawlers: "block",
};
