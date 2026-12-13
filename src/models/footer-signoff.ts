export interface FooterSignoffLink {
	label: string;
	href: string;
}

/* The props of the sign-off footer. Everything arrives resolved: the theme turns its site
   settings, nav, legal pages and copy into labels and hrefs before they reach it. */
export interface FooterSignoffProps {
	// The closing words, set large, such as "Talk soon." or a phrase in another language.
	signoff: string;
	// The sign-off's language when it is not the page's, such as "el".
	signoffLang?: string;
	// A short line under the sign-off in the handwriting font, such as its translation.
	handwriting?: string;
	name: string;
	// One short line under the name.
	tagline?: string;
	// Contact links, each already a mailto:, tel: or other link, in the order given.
	contact?: FooterSignoffLink[];
	// The address as one formatted line, under the contact links.
	address?: string;
	// The bottom row: the site's pages first, then, pushed to the right, social links, legal
	// pages and the copyright line. External links open in a new tab.
	nav: FooterSignoffLink[];
	social?: FooterSignoffLink[];
	legal?: FooterSignoffLink[];
	// Small print under the bottom row, such as a licence number.
	notes?: string[];
	// overlay: the dark overlay colours. page: the page's own background and text.
	tone?: "overlay" | "page";
	labels: {
		// The bottom row's name for screen readers, such as "Footer".
		nav: string;
		opensInNewTab: string;
	};
}
