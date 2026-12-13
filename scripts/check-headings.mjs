import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { loadChecksConfig, report, writtenIn } from "./lib/checks.mjs";
import { distRoot } from "./lib/dist-root.mjs";

const DIST = distRoot;

async function* walk(dir) {
	let entries;
	try {
		entries = await readdir(dir, { withFileTypes: true });
	} catch {
		return;
	}
	for (const entry of entries) {
		const full = join(dir, entry.name);
		if (entry.isDirectory()) {
			yield* walk(full);
		} else if (entry.name.endsWith(".html")) {
			yield full;
		}
	}
}

// Keeps the text too, so a finding can name the content file the heading came from.
function headings(html) {
	const body = html.slice(html.indexOf("<body"));
	return [...body.matchAll(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi)].map(
		(match) => ({
			level: Number(match[1]),
			text: match[2]
				.replace(/<[^>]*>/g, "")
				.replace(/&amp;/g, "&")
				.replace(/\s+/g, " ")
				.trim(),
		}),
	);
}

const findings = [];
let pages = 0;

for await (const file of walk(DIST)) {
	pages += 1;
	const rel = relative(DIST, file);
	const outline = headings(await readFile(file, "utf8"));
	const h1Count = outline.filter((heading) => heading.level === 1).length;
	const matches = (exception) => exception.page === rel;

	if (h1Count !== 1) {
		findings.push({
			message: `${rel}: ${h1Count} h1 elements, expected exactly 1.`,
			matches,
		});
	}

	for (const [index, heading] of outline.entries()) {
		if (index === 0) continue;
		const previous = outline[index - 1];
		if (heading.level > previous.level + 1) {
			findings.push({
				message:
					`${rel}: h${previous.level} followed by h${heading.level} at "${heading.text}", ` +
					`level skipped.${await writtenIn(heading.text)}`,
				matches,
			});
		}
	}
}

if (pages === 0) {
	console.error("No built pages found. Run a build before this check.");
	process.exit(1);
}

const config = await loadChecksConfig();
report({
	name: "Heading outline check",
	group: config.headings,
	findings,
	unit: "problem(s)",
	total: `${pages} page(s)`,
});
