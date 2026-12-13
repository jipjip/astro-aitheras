import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join, relative } from "node:path";

const CONFIG_RELATIVE = "../../src/lib/checks.ts";
const CONFIG_LABEL = "src/config/checks.ts";
const CONFIG_PATH = fileURLToPath(new URL(CONFIG_RELATIVE, import.meta.url));

let showAccepted = true;

// Reads the resolved config.
export async function loadChecksConfig() {
	const module = await import(CONFIG_PATH);
	showAccepted = module.checks.showAccepted;
	return module.checks;
}

const CONTENT_PATH = fileURLToPath(
	new URL("../../src/content", import.meta.url),
);
const READABLE = /\.(md|mdx|json|ya?ml)$/;

let contentFiles;

async function loadContent() {
	if (contentFiles) return contentFiles;
	contentFiles = [];

	const walk = async (dir) => {
		for (const entry of await readdir(dir, { withFileTypes: true })) {
			const full = join(dir, entry.name);
			if (entry.isDirectory()) await walk(full);
			else if (READABLE.test(entry.name)) {
				contentFiles.push({
					path: `src/content/${relative(CONTENT_PATH, full)}`,
					text: await readFile(full, "utf8"),
				});
			}
		}
	};

	await walk(CONTENT_PATH);
	return contentFiles;
}

// Finds which content file holds the defect.
export async function writtenIn(needle) {
	if (!needle) return "";
	const matches = (await loadContent())
		.filter((file) => file.text.includes(needle))
		.map((file) => file.path);

	if (matches.length === 0)
		return " Not found in src/content, so it comes from a component, a config file or a layout.";
	return ` Written in ${matches.slice(0, 3).join(", ")}${matches.length > 3 ? ", and others" : ""}.`;
}

// Splits findings into accepted (see src/config/checks.ts) and outstanding, and prints both.
// An outstanding error stops the build. Accepted exceptions print unless showAccepted is false.
export function report({ name, group, findings, unit, total }) {
	const { severity, exceptions } = group;

	if (severity === "off") {
		console.log(`${name} is off in ${CONFIG_LABEL}.`);
		return;
	}

	const accepted = [];
	const outstanding = [];

	for (const finding of findings) {
		const match = exceptions.find((exception) => finding.matches(exception));
		if (match) accepted.push({ finding, reason: match.reason });
		else outstanding.push(finding);
	}

	if (showAccepted) {
		for (const { finding, reason } of accepted) {
			console.log(`  accepted: ${finding.message}\n            ${reason}`);
		}
	}

	if (outstanding.length > 0) {
		const verb = severity === "warn" ? "reported" : "failed";
		const log = severity === "warn" ? console.log : console.error;
		log(`\n${name} ${verb}, ${outstanding.length} ${unit}:\n`);
		for (const finding of outstanding) log(`  ${finding.message}`);
		log("");
		if (severity === "error") process.exit(1);
		return;
	}

	const suffix = accepted.length > 0 ? `, ${accepted.length} accepted` : "";
	console.log(`${name} passed, ${total}${suffix}.`);
}
