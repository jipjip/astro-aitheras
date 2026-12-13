import type {
	CheckGroup,
	ChecksConfig,
	ResolvedChecksConfig,
} from "@/models/checks";
// A relative path: the check scripts run this file in plain Node, which knows no path aliases.
import { checksConfig } from "../config/checks.ts";

// A group left out of the config runs at "error" with no exceptions.
function group<T>(configured: CheckGroup<T> | undefined): CheckGroup<T> {
	return configured ?? { severity: "error", exceptions: [] };
}

function resolve(config: ChecksConfig): ResolvedChecksConfig {
	return {
		contrast: group(config.contrast),
		headings: group(config.headings),
		links: group(config.links),
		templates: group(config.templates),
		routes: group(config.routes),
		showAccepted: config.showAccepted ?? true,
	};
}

export const checks = resolve(checksConfig);
