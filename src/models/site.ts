import type { NavLink } from "./nav";
import type { Address } from "./address";
import type { HoursService } from "./hours";
import type { Rating } from "./rating";
import type { SocialLinks } from "./social-links";
import type { SiteActions } from "./site-actions";
import type { BusinessType } from "./business-type";
import type { Award } from "./award";
import type { Notice } from "./notice";

// Edited in src/content/settings/site.json. A CMS can edit it too.
export interface SiteContent {
	name: string;
	// Shown under the business name in the footer only. The homepage headline is the hero
	// heading in src/content/pages/home.md.
	footerTagline: string;
	description: string;
	url: string;
	phone: string;
	email: string;
	nav: NavLink[];
	// Extra footer links after the quick links, such as a prices page.
	footerLinks?: NavLink[];
	address: Address;
	// The exact spot, for search engines. Not shown on the page.
	geo?: { latitude: number; longitude: number };
	hours?: HoursService[];
	priceRange?: string;
	rating?: Rating;
	awards?: Award[];
	// Your licence or registration, in one line, if your work needs one. Shown at the foot of
	// every page and in the structured data.
	licence?: string;
	// Lines you must or want to show on every page, e.g. what you do not offer. Shown at
	// the foot of every page, each as its own line.
	disclosures?: string[];
	actions?: SiteActions;
	notice?: Notice;
	social: SocialLinks;
	ogImage: string;
	ogImageAlt: string;
}

// Edited in src/config/site.ts.
export interface SiteSettings {
	locale: string;
	region?: string;
	// "h23" shows 18:30, "h12" shows 6:30 PM. Left out, the locale's default applies.
	hourCycle?: "h12" | "h23";
	businessType?: BusinessType;
}

export type SiteConfig = SiteContent & SiteSettings;
