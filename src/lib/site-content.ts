import type { SiteContent } from "@/models/site";
import { readHours, type RawHoursService } from "@/lib/read-hours";
import content from "@/content/settings/site.json";

/* Loads and checks src/content/settings/site.json. The hours are checked by readHours. */
type RawSiteContent = Omit<SiteContent, "hours"> & {
	hours?: RawHoursService[];
};

const FILE = "src/content/settings/site.json";

function fail(path: string, problem: string): never {
	throw new Error(`${FILE}: ${path} ${problem}`);
}

const raw: RawSiteContent = content;

if (
	raw.notice?.until !== undefined &&
	(!/^\d{4}-\d{2}-\d{2}$/.test(raw.notice.until) ||
		Number.isNaN(Date.parse(raw.notice.until)))
) {
	fail(
		"notice.until",
		`is "${raw.notice.until}". Use a date such as "2027-01-14".`,
	);
}

if (raw.geo) {
	const { latitude, longitude } = raw.geo;
	if (Math.abs(latitude) > 90) {
		fail("geo.latitude", `is ${latitude}. Use a number from -90 to 90.`);
	}
	if (Math.abs(longitude) > 180) {
		fail("geo.longitude", `is ${longitude}. Use a number from -180 to 180.`);
	}
}

// SITE_URL (on the host or in .env) overrides url in site.json.
const siteUrl = process.env.SITE_URL || raw.url;
if (!/^https?:\/\/[^/\s]+/.test(siteUrl)) {
	const problem = `is "${siteUrl}". Use a full address such as "https://example.com".`;
	if (process.env.SITE_URL)
		throw new Error(`The SITE_URL environment variable ${problem}`);
	fail("url", problem);
}

export const siteContent: SiteContent = {
	...raw,
	url: siteUrl.replace(/\/+$/, ""),
	hours: readHours(raw.hours, FILE),
};
