import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob, type Loader } from "astro/loaders";
import { sectionSchema } from "@/lib/section-schema";

// Files starting with an underscore, like _template.md, are examples and are never published.
const pattern = ["**/*.md", "!**/_*.md"];

/* Lets a content folder be empty. Drops the glob loader's "No files found" warning, clears
   entries cached from an earlier build, and registers the empty collection so getCollection
   does not warn that it does not exist. */

function keepsEmptyCollections(loader: Loader): Loader {
	return {
		name: loader.name,
		load: async (context) => {
			let folderIsEmpty = false;
			const logger = new Proxy(context.logger, {
				get(target, property, receiver) {
					if (property === "warn") {
						return (message: string) => {
							if (message.startsWith("No files found")) folderIsEmpty = true;
							else target.warn(message);
						};
					}
					const value = Reflect.get(target, property, receiver);
					return typeof value === "function" ? value.bind(target) : value;
				},
			});
			await loader.load({ ...context, logger });
			if (folderIsEmpty) context.store.clear();
			if (context.store.keys().length === 0) {
				context.store.set({ id: "__empty", data: {} });
				context.store.delete("__empty");
			}
		},
	};
}

const reviews = defineCollection({
	loader: keepsEmptyCollections(
		glob({ pattern, base: "./src/content/reviews" }),
	),
	schema: z.strictObject({
		reviewerName: z.string(),
		location: z.string(),
		// What they came for, e.g. "A2 to B1".
		context: z.string().optional(),
		quote: z.string(),
		rating: z.number().int().min(1).max(5),
		date: z.coerce.date(),
		source: z.string().optional(),
		// A line under the review where rules ask for one, e.g. "A friend of the owner".
		disclosure: z.string().optional(),
	}),
});

// What you offer, such as the levels you teach. Each gets its own page, listed on the levels
// page (routeConfig.paths.services) and linked from the homepage.
const services = defineCollection({
	loader: keepsEmptyCollections(
		glob({ pattern, base: "./src/content/services" }),
	),
	schema: ({ image }) =>
		z.strictObject({
			// The title, e.g. "Holding a conversation".
			title: z.string(),
			// The order on the levels page and in the links at the foot, lowest first.
			order: z.number().default(0),
			// One line, for search results.
			summary: z.string(),
			// Optional: a short label set large as the page's headline, such as a level ("A2 to
			// B1"), with the title in handwriting under it. Without it the title is the headline.
			label: z.string().optional(),
			// Optional. Its usual name, for search engines: "A1 to A2".
			serviceName: z.string().optional(),
			// A sentence or two, in the page's header.
			feeling: z.string(),
			// Optional. A square photo (relative to this file), round beside the header's text.
			photo: z
				.strictObject({ image: image(), alt: z.string().min(1) })
				.optional(),
			// The page below the header and the Markdown text: any sections, in any order, as on
			// the pages in src/content/pages.
			sections: z.array(sectionSchema({ image })).default([]),
			metaTitle: z.string().optional(),
		}),
});

const legal = defineCollection({
	loader: keepsEmptyCollections(glob({ pattern, base: "./src/content/legal" })),
	schema: z.strictObject({
		// Also the link text in the footer.
		title: z.string(),
		// The order of the links in the footer, lowest first.
		order: z.number().default(0),
		// A warning box above the text, e.g. that the text is still a placeholder.
		disclaimer: z.string().optional(),
		metaTitle: z.string().optional(),
		metaDescription: z.string().optional(),
	}),
});

// Short posts, at the path set in routeConfig.paths.blog: a word, a saying, a point of grammar.
const blog = defineCollection({
	loader: keepsEmptyCollections(glob({ pattern, base: "./src/content/blog" })),
	schema: ({ image }) =>
		z.strictObject({
			// The headline, set large: the word or saying itself.
			title: z.string(),
			// Optional. The title's language when it is not the page's, such as "el".
			titleLang: z.string().optional(),
			// Optional. What the title means, in handwriting under it.
			meaning: z.string().optional(),
			// A sentence or two: in the list of posts, the post's header and search results.
			description: z.string(),
			// A future date keeps the post out of the site until a build on or after that date.
			publishDate: z.coerce.date(),
			dateModified: z.coerce.date().optional(),
			// The first tag also labels the post in the list.
			tags: z.array(z.string()).default([]),
			// Optional. A square photo (relative to this file), round beside the header's text.
			photo: z
				.strictObject({ image: image(), alt: z.string().min(1) })
				.optional(),
			draft: z.boolean().default(false),
			metaTitle: z.string().optional(),
		}),
});

const pages = defineCollection({
	loader: keepsEmptyCollections(glob({ pattern, base: "./src/content/pages" })),
	schema: ({ image }) =>
		z.strictObject({
			title: z.string().optional(),
			// Pages made in code only (src/layouts/SimplePage.astro): a button back to the homepage.
			homeLinkLabel: z.string().optional(),
			metaTitle: z.string().optional(),
			metaDescription: z.string().optional(),
			// Keeps the page out of search results and the sitemap: thank-you pages, the 404.
			noindex: z.boolean().default(false),
			sections: z.array(sectionSchema({ image })).default([]),
		}),
});

export const collections = {
	reviews,
	services,
	legal,
	blog,
	pages,
};
