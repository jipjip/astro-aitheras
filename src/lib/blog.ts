import { getCollection, type CollectionEntry } from "astro:content";
import { routeConfig } from "@/config/route";
import { siteConfig } from "@/config/site";
import { localeTag } from "@/lib/locale-tag";
import { withTrailingSlash } from "@/lib/with-trailing-slash";

export type Post = CollectionEntry<"blog">;

// Published posts, newest first: no drafts, nothing dated after today's build.
export async function getPosts(): Promise<Post[]> {
	const now = new Date();
	const posts = await getCollection(
		"blog",
		(post) => !post.data.draft && post.data.publishDate <= now,
	);
	return posts.sort(
		(a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf(),
	);
}

export function blogPath(): string {
	return withTrailingSlash(`/${routeConfig.paths.blog}`);
}

export function postHref(post: Post): string {
	return withTrailingSlash(`/${routeConfig.paths.blog}/${post.id}`);
}

// "Everyday Greek" becomes "everyday-greek". Letters of any language are kept.
export function tagSlug(tag: string): string {
	return tag
		.toLowerCase()
		.normalize("NFKD")
		.replace(/\p{M}/gu, "")
		.replace(/[^\p{L}\p{N}]+/gu, "-")
		.replace(/^-|-$/g, "");
}

export function tagHref(tag: string): string {
	return withTrailingSlash(`/${routeConfig.paths.blog}/tags/${tagSlug(tag)}`);
}

// Every tag once, as first written, by how many posts have it, then by name.
export function allTags(posts: Post[]): string[] {
	const counts = new Map<string, { tag: string; count: number }>();
	for (const tag of posts.flatMap((post) => post.data.tags)) {
		const slug = tagSlug(tag);
		const known = counts.get(slug);
		counts.set(slug, {
			tag: known?.tag ?? tag,
			count: (known?.count ?? 0) + 1,
		});
	}
	return [...counts.values()]
		.sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag))
		.map(({ tag }) => tag);
}

export function formatPostDate(date: Date): string {
	return date.toLocaleDateString(
		localeTag(siteConfig.locale, siteConfig.region),
		{
			year: "numeric",
			month: "long",
			day: "numeric",
			timeZone: "UTC",
		},
	);
}
