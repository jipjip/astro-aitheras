// For JSON-LD, which needs plain text: search engines do not render HTML there.
export function stripHtml(html: string): string {
	return html
		.replace(/<[^>]+>/g, " ")
		.replace(/\s+/g, " ")
		.trim();
}
