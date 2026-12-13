import { readdir, readFile, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join, relative } from "node:path";
import { loadChecksConfig, report } from "./lib/checks.mjs";

/* Checks that every active reference in a _template.md points at an entry that exists.
   A copy of a template with a broken reference stops the build.
   Reference fields are read from src/content.config.ts. */

const CONTENT = fileURLToPath(new URL("../src/content", import.meta.url));
const CONFIG = fileURLToPath(
	new URL("../src/content.config.ts", import.meta.url),
);

const TEMPLATE = /(^|\/)_[^/]*\.md$/;

async function* walk(dir) {
	let entries;
	try {
		entries = await readdir(dir, { withFileTypes: true });
	} catch {
		return;
	}
	for (const entry of entries) {
		const full = join(dir, entry.name);
		if (entry.isDirectory()) yield* walk(full);
		else if (entry.name.endsWith(".md")) yield full;
	}
}

// Both shapes the schema uses: an array of references, and a single one.
function referenceFields(source) {
	const fields = new Map();
	for (const [, field, collection] of source.matchAll(
		/(\w+):\s*z\.array\(reference\("(\w+)"\)\)/g,
	)) {
		fields.set(field, collection);
	}
	for (const [, field, collection] of source.matchAll(
		/(\w+):\s*reference\("(\w+)"\)/g,
	)) {
		if (!fields.has(field)) fields.set(field, collection);
	}
	return fields;
}

// Front matter lines that are not YAML comments. Commented-out references are allowed.
function activeFrontMatter(text) {
	const match = text.match(/^---\n([\s\S]*?)\n---/);
	if (!match) return [];
	return match[1]
		.split("\n")
		.map((line, index) => ({ line, number: index + 2 }))
		.filter(({ line }) => line.trim() !== "" && !line.trim().startsWith("#"));
}

const slugsIn = (line) =>
	[...line.matchAll(/"([^"]+)"|'([^']+)'/g)].map(
		(match) => match[1] ?? match[2],
	);

async function exists(path) {
	try {
		await stat(path);
		return true;
	} catch {
		return false;
	}
}

const config = await loadChecksConfig();

if (config.templates.severity === "off") {
	report({
		name: "Template check",
		group: config.templates,
		findings: [],
		unit: "finding(s)",
		total: "",
	});
	process.exit(0);
}

const fields = referenceFields(await readFile(CONFIG, "utf8"));
const findings = [];
let checked = 0;

for await (const file of walk(CONTENT)) {
	const path = `src/content/${relative(CONTENT, file)}`;
	if (!TEMPLATE.test(path)) continue;
	checked += 1;

	const text = await readFile(file, "utf8");
	for (const { line, number } of activeFrontMatter(text)) {
		const field = line.match(/^\s*([\w-]+)\s*:/)?.[1];
		const collection = field && fields.get(field);
		if (!collection) continue;

		for (const slug of slugsIn(line)) {
			if (await exists(join(CONTENT, collection, `${slug}.md`))) continue;
			findings.push({
				message:
					`${path}:${number}: "${field}" points at "${slug}" in the ${collection} collection, and no such entry exists. ` +
					`Copying this template would stop the build. Comment the line out, or point it at a real entry.`,
				matches: (exception) =>
					exception.field === field &&
					(!exception.template || exception.template === path),
			});
		}
	}
}

report({
	name: "Template check",
	group: config.templates,
	findings,
	unit: "finding(s)",
	total: `${checked} template(s) and ${fields.size} reference field(s)`,
});
