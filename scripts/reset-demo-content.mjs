#!/usr/bin/env node
// Deletes the demo reviews, levels (the services collection) and notes (the blog collection),
// resets src/content/settings/site.json to placeholders, and empties the contact form's topics,
// which name the demo levels. In src/content/pages/ it removes only the lines that point at the
// deleted levels: the highlights' service links. The rest of the pages, the favicon and the
// photos stay; change those by hand. It also keeps the _template.md files.
//
// Run once, right after `npm install`:
//   npm run reset-demo

import {
	existsSync,
	readdirSync,
	readFileSync,
	rmSync,
	writeFileSync,
} from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(fileURLToPath(import.meta.url), "../..");
const removed = [];

/**
 * Deletes every markdown file in a content collection. With imageFrontmatterKey,
 * also deletes the image named in that frontmatter field.
 */
function deleteCollection(collectionDir, imageFrontmatterKey) {
	const dir = path.join(root, "src/content", collectionDir);
	if (!existsSync(dir)) return;

	for (const file of readdirSync(dir)) {
		if (!file.endsWith(".md")) continue;
		// A leading underscore marks an example file (e.g. _template.md). Keep it.
		if (file.startsWith("_")) continue;
		const filePath = path.join(dir, file);

		if (imageFrontmatterKey) {
			const contents = readFileSync(filePath, "utf-8");
			const match = contents.match(
				new RegExp(`^${imageFrontmatterKey}:\\s*"(.+)"`, "m"),
			);
			if (match) {
				const imagePath = path.resolve(dir, match[1]);
				if (existsSync(imagePath)) {
					rmSync(imagePath);
					removed.push(path.relative(root, imagePath));
				}
			}
		}

		rmSync(filePath);
		removed.push(path.relative(root, filePath));
	}
}

deleteCollection("reviews");
deleteCollection("services");
deleteCollection("blog");

/* The pages keep their text, without the links to the deleted levels: a highlights item's
   service, or an action block that names one. Lines are removed, not rewritten, so the comments
   in the frontmatter stay. */
const pagesDir = path.join(root, "src/content/pages");
for (const file of readdirSync(pagesDir)) {
	if (!file.endsWith(".md") || file.startsWith("_")) continue;
	const pagePath = path.join(pagesDir, file);
	const lines = readFileSync(pagePath, "utf-8").split("\n");
	const kept = [];
	for (let index = 0; index < lines.length; index++) {
		const line = lines[index];
		const indent = line.match(/^\s*/)[0].length;
		// An action block whose children name a service: drop it with its children.
		if (/^\s+action:\s*$/.test(line)) {
			let end = index + 1;
			while (
				end < lines.length &&
				lines[end].trim() !== "" &&
				lines[end].match(/^\s*/)[0].length > indent
			)
				end++;
			if (
				lines.slice(index + 1, end).some((child) => /^\s+service:/.test(child))
			) {
				index = end - 1;
				continue;
			}
		}
		if (/^\s+service:\s*\S/.test(line)) continue;
		kept.push(line);
	}
	if (kept.length !== lines.length) {
		writeFileSync(pagePath, kept.join("\n"));
		removed.push(
			`${path.relative(root, pagePath)} (links to the demo levels removed)`,
		);
	}
}

/* Only site.json is reset. src/config/site.ts (locale, region, hour cycle, business type)
   is left alone. The next steps below point at it. */

const sitePath = path.join(root, "src/content/settings/site.json");
const siteTemplate = `{
  "$schema": "./site.schema.json",
  "name": "Your Name",
  "footerTagline": "Your one-line tagline goes here.",
  "description": "A short description of what you offer, two or three sentences is plenty.",
  "url": "https://example.com",
  "phone": "+00 000 000 0000",
  "email": "hello@example.com",
  "nav": [
    { "label": "Home", "href": "/" },
    { "label": "Levels", "href": "/levels" },
    { "label": "Notes", "href": "/notes" },
    { "label": "About me", "href": "/about" },
    { "label": "Contact", "href": "/contact" }
  ],
  "footerLinks": [],
  "address": {
    "street": "",
    "city": "Your Town",
    "region": "",
    "postalCode": "",
    "country": "US",
    "directions": "Online, or in Your Town. I send you the address when we plan your first session."
  },
  "hours": [
    {
      "times": [
        {
          "days": ["mon", "tue", "wed", "thu", "fri"],
          "opens": "09:00",
          "closes": "17:00"
        }
      ],
      "note": "By appointment."
    }
  ],
  "actions": { "reserve": "/contact" },
  "social": {
    "instagram": "https://instagram.com"
  },
  "ogImage": "/og-image.jpg",
  "ogImageAlt": "You, at work, in a photo that says who you are."
}
`;
writeFileSync(sitePath, siteTemplate);
removed.push(`${path.relative(root, sitePath)} (reset to placeholders)`);

/* The form's topics are the demo levels' titles. Emptied, the topic field is hidden until
   the list is filled again with your own. Only that list is replaced, so the rest of
   the file keeps its layout and still passes the format check. */
const copyPath = path.join(root, "src/content/copy/en.json");
const copyText = readFileSync(copyPath, "utf-8");
const emptied = copyText.replace(
	/"topicOptions":\s*\[[^\]]*\]/,
	'"topicOptions": []',
);
if (
	emptied === copyText &&
	JSON.parse(copyText).enquiryForm?.topicOptions?.length
) {
	throw new Error(`Could not empty enquiryForm.topicOptions in ${copyPath}.`);
}
JSON.parse(emptied);
writeFileSync(copyPath, emptied);
removed.push(
	`${path.relative(root, copyPath)} (enquiryForm.topicOptions emptied)`,
);

console.log("Demo content removed:\n");
removed.forEach((file) => console.log(`  - ${file}`));
console.log("\nNext steps:");
console.log(
	"  1. Fill in src/content/settings/site.json with your own details. Leave the street empty",
	"to show only your town.",
);
console.log("  2. Set businessType and hourCycle in src/config/site.ts.");
console.log(
	"  3. Add your own levels (or services), notes and reviews in src/content/, and the",
	"titles of the levels to enquiryForm.topicOptions in src/content/copy/en.json. Then link",
	"them from the highlights on the homepage and the levels page again.",
);
console.log(
	"  4. Replace the photos, the favicon and the social image. See the README's",
	'"Making it your own" section.',
);
