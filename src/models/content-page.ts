import type { CollectionEntry } from "astro:content";

export interface ContentPageProps {
	page: CollectionEntry<"pages">;
}
