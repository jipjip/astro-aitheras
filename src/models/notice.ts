export interface Notice {
	text: string;
	link?: { label: string; href: string };
	// The last day the notice shows, as YYYY-MM-DD.
	until?: string;
}
