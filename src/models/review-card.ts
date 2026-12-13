import type { CollectionEntry } from "astro:content";

export interface ReviewCardProps {
	review: CollectionEntry<"reviews">;
}
