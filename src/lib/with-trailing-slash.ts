import { routeConfig } from "@/config/route";

export function withTrailingSlash(path: string): string {
	if (!path.startsWith("/") || path === "/") return path;

	const suffixIndex = path.search(/[?#]/);
	const pathname = suffixIndex === -1 ? path : path.slice(0, suffixIndex);
	const suffix = suffixIndex === -1 ? "" : path.slice(suffixIndex);

	const lastSegment = pathname.split("/").pop() ?? "";
	if (lastSegment.includes(".")) return path;

	const normalized =
		routeConfig.trailingSlash === "always"
			? pathname.endsWith("/")
				? pathname
				: `${pathname}/`
			: pathname.replace(/\/+$/, "");

	return normalized + suffix;
}
