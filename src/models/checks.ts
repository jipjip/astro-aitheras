export type CheckSeverity = "error" | "warn" | "off";

// Printed with the exception when the check runs.
interface Exception {
	reason: string;
}

export interface ContrastException extends Exception {
	// Role names, e.g. "primary/surface". Or "undefined-token", for a --palette- value that the
	// CSS reads but nothing defines.
	pair: string;
	// Limits an "undefined-token" exception to one token. Left out, it covers every token.
	token?: string;
}

export interface HeadingException extends Exception {
	// Built page path, e.g. "about/index.html".
	page: string;
}

export interface LinkException extends Exception {
	// The path exactly as it appears in the HTML, e.g. "/members/".
	href: string;
}

export interface TemplateException extends Exception {
	// The front matter field with the reference, e.g. "author".
	field: string;
	// Limits the exception to one template, e.g. "src/content/team/_template.md". Left out, it
	// covers every template.
	template?: string;
}

export interface RouteException extends Exception {
	// The path two routes both use, without slashes, e.g. "about".
	path: string;
}

export interface CheckGroup<T> {
	severity: CheckSeverity;
	exceptions: T[];
}

// A group left out runs at "error" with no exceptions.
export interface ChecksConfig {
	contrast?: CheckGroup<ContrastException>;
	headings?: CheckGroup<HeadingException>;
	links?: CheckGroup<LinkException>;
	templates?: CheckGroup<TemplateException>;
	routes?: CheckGroup<RouteException>;
	// Lists each accepted exception with its reason. Left out, true.
	showAccepted?: boolean;
}

// Import this from @/lib/checks, not the raw config.
export type ResolvedChecksConfig = Required<ChecksConfig>;
