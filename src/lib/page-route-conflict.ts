// A file route always wins over the catch-all, so a pages entry with the same URL is dropped.
// Astro only warns about this, so these helpers find such conflicts.

const CATCH_ALL = /\[\.\.\..*?\]/;

export interface ReservedRoute {
	value: string;
	// True for a dynamic route: it owns every path below `value`. A static route owns only itself.
	prefix: boolean;
	file: string;
}

// `rootValues` lists the paths each dynamic route at the root builds, e.g. every legal page
// for "[legal]".
export function reservedRoutes(
	files: string[],
	rootValues: Record<string, string[]>,
): ReservedRoute[] {
	return files
		.map((file) => file.replace(/^\.\//, ""))
		.filter((file) => !CATCH_ALL.test(file))
		.flatMap((file) => {
			const route = file.replace(/\.(astro|ts)$/, "").replace(/\/?index$/, "");
			const segments = route.split("/");
			const dynamic = segments.findIndex((part) => part.includes("["));

			if (dynamic === -1) return [{ value: route, prefix: false, file }];
			if (dynamic > 0) {
				return [
					{ value: segments.slice(0, dynamic).join("/"), prefix: true, file },
				];
			}

			const values = rootValues[segments[0]];
			if (!values) {
				throw new Error(
					`src/pages/${file} is a dynamic route at the root of the site. Add the paths it builds to rootValues in src/pages/[...page].astro, so a content page cannot silently collide with one.`,
				);
			}
			// A file below the root dynamic route, such as [section]/[slug], owns everything under it.
			return values.map((value) => ({
				value,
				prefix: segments.length > 1,
				file,
			}));
		})
		.filter((route) => route.value !== "");
}

export function conflictingRoute(
	path: string,
	reserved: ReservedRoute[],
): ReservedRoute | undefined {
	return reserved.find(
		(route) =>
			route.value === path ||
			(route.prefix && path.startsWith(`${route.value}/`)),
	);
}
