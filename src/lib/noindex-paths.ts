import { readdirSync, readFileSync } from "node:fs";
import { routeConfig } from "../config/route.ts";

const pagesFolder = new URL("../content/pages/", import.meta.url);

// Reads the files directly, because the sitemap runs outside the content collections.
// A page named after a route key lives at that route's path.
export function noindexPaths(): string[] {
	return readdirSync(pagesFolder)
		.filter((file) => file.endsWith(".md"))
		.filter((file) =>
			/^noindex:\s*true\s*$/m.test(
				readFileSync(new URL(file, pagesFolder), "utf8"),
			),
		)
		.map((file) => {
			const id = file.replace(/\.md$/, "");
			const path = (routeConfig.paths as Record<string, string>)[id] ?? id;
			return `/${path.replace(/^\/|\/$/g, "")}/`;
		});
}
