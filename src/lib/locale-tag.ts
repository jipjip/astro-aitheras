export function localeTag(locale: string, region?: string): string {
	return region ? `${locale}-${region}` : locale;
}
