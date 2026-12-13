// A Markdown plugin (Sätteri, Astro's Markdown processor): a list gets the text of the heading
// above it as its accessible name, so a screen reader announces "What to bring, list, 3 items"
// and not only "list, 3 items". A list with no heading above it, and a list inside another
// list, stay as they are.

import type { SatteriProcessorOptions } from "@astrojs/markdown-satteri";

// The type of one entry in hastPlugins, so node and ctx below get Sätteri's own types.
type HastPlugin = NonNullable<SatteriProcessorOptions["hastPlugins"]>[number];

const HEADINGS = ["h1", "h2", "h3", "h4", "h5", "h6"];
const LISTS = ["ul", "ol"];

// Called once per Markdown file, so each file starts without a heading.
export const listLabelsPlugin: HastPlugin = () => {
	let heading = "";
	return {
		name: "list-labels",
		element: {
			filter: [...HEADINGS, ...LISTS],
			visit(node, ctx) {
				if (HEADINGS.includes(node.tagName)) {
					heading = ctx.textContent(node).trim();
					return;
				}
				if (!heading || node.properties?.ariaLabel) return;
				// A nested list is named by the item it is in.
				const parent = ctx.parent(node);
				if (parent?.type === "element" && parent.tagName === "li") return;
				ctx.setProperty(node, "ariaLabel", heading);
			},
		},
	};
};
