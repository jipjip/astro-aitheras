// @ts-check
// First, so .env is loaded before the settings below are read.
import "./src/lib/load-env.ts";
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import robotsTxt from "@itsmatteomanf/astro-robots-txt";
import icon from "astro-icon";
import { siteConfig } from "./src/config/site.ts";
import { routeConfig } from "./src/config/route.ts";
import { seoConfig } from "./src/config/seo.ts";
import { noindexPaths } from "./src/lib/noindex-paths.ts";
import { motionConfig } from "./src/config/motion.ts";
import { satteri } from "@astrojs/markdown-satteri";
import { listLabelsPlugin } from "./src/lib/list-labels-plugin.ts";

const hiddenPaths = noindexPaths();

// The motion level (src/config/motion.ts) decides what is shipped: at "none" no motion CSS, at
// "css" and "none" no motion scripts. The imports @motion-style (shared), @motion-style/...
// (a component's own) and @motion-script/... point at the real files or at empty stand-ins.
/** @param {string} path */
const fromRoot = (path) => fileURLToPath(new URL(path, import.meta.url));
const motionAliases = [
	{
		find: /^@motion-style\/(.*)$/,
		replacement:
			motionConfig.level === "none"
				? fromRoot("./src/styles/motion-none.css")
				: `${fromRoot("./src/styles/motion/")}$1`,
	},
	{
		find: /^@motion-style$/,
		replacement: fromRoot(
			motionConfig.level === "none"
				? "./src/styles/motion-none.css"
				: "./src/styles/motion.css",
		),
	},
	{
		find: /^@motion-script\/(.*)$/,
		replacement:
			motionConfig.level === "full"
				? `${fromRoot("./src/lib/motion/")}$1`
				: fromRoot("./src/lib/motion/off.ts"),
	},
];

// The site is fully static and needs no adapter. Only the Resend form provider needs a server:
// see src/lib/resend-contact-endpoint.example.ts.
// https://astro.build/config
export default defineConfig({
	site: siteConfig.url,
	trailingSlash: routeConfig.trailingSlash,
	integrations: [
		sitemap({
			filter: (page) => {
				const path = new URL(page).pathname;
				return !hiddenPaths.includes(path.endsWith("/") ? path : `${path}/`);
			},
		}),
		robotsTxt({
			policy:
				seoConfig.aiCrawlers === "block"
					? [
							{ userAgent: "GPTBot", disallow: "/" },
							{ userAgent: "Google-Extended", disallow: "/" },
							{ userAgent: "ClaudeBot", disallow: "/" },
							{ userAgent: "*", allow: "/" },
						]
					: [{ userAgent: "*", allow: "/" }],
		}),
		icon(),
	],
	vite: {
		plugins: [tailwindcss()],
		resolve: { alias: motionAliases },
	},
	// Lists in Markdown content are named after the heading above them (screen readers).
	markdown: {
		processor: satteri({ hastPlugins: [listLabelsPlugin] }),
	},
	build: {
		inlineStylesheets: "always",
	},
	// Photos are AVIF with a WebP fallback (src/components/ui/Photo.astro). AVIF needs a lower
	// quality number for the same look. Higher effort means smaller files but slower builds.
	image: {
		service: {
			entrypoint: "astro/assets/services/sharp",
			config: {
				webp: { quality: 70 },
				avif: { quality: 50, effort: 3 },
			},
		},
	},
});
