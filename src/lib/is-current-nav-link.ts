// Whole path segments only, whatever the trailingSlash setting: /blog is current on /blog/ and
// /blog/first-post/, not on /blog-archive/.
export function isCurrentNavLink(href: string, pathname: string): boolean {
	const withSlash = (path: string) => `${path.replace(/\/+$/, "")}/`;
	const link = withSlash(href);
	const page = withSlash(pathname);

	if (link === "/") return page === "/";

	return page.startsWith(link);
}
