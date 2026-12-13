import type { SiteConfig, SiteSettings } from "@/models/site";
import { siteContent } from "@/lib/site-content";

/* Business details (name, phone, address and so on) are in src/content/settings/site.json.
   This file holds only the settings with a fixed list of choices. */

export const siteSettings: SiteSettings = {
	// Two-letter language code, e.g. "en". Used for the html lang attribute.
	locale: "en",
	// Optional two-letter country code, e.g. "US". Added to locale for Open Graph (en_US).
	region: "US",
	// "h23" for 18:30, "h12" for 6:30 PM. Remove the line to use the language default
	// (6:30 PM for English).
	hourCycle: "h12",
	// schema.org type for search engines, e.g. "LocalBusiness" or "HealthAndBeautyBusiness".
	// Suggestions in src/models/business-type.ts.
	businessType: "LocalBusiness",
};

export const siteConfig: SiteConfig = { ...siteContent, ...siteSettings };
