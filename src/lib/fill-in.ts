// Fills {name} placeholders in copy, e.g. "{name} handles this". An unknown placeholder
// is left as it is, so a typo shows on the page rather than vanishing.
export function fillIn(
	template: string,
	values: Record<string, string | number>,
): string {
	return template.replace(/\{(\w+)\}/g, (match, key: string) =>
		key in values ? String(values[key]) : match,
	);
}
