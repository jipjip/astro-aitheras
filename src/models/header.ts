export interface HeaderLink {
	label: string;
	href: string;
}

/* The props of the header. Everything arrives resolved: the theme turns its site settings, nav
   and copy into labels and hrefs before they reach it. */
export interface HeaderProps {
	// The business name, beside the logo (the logo slot).
	name: string;
	nav: HeaderLink[];
	// The main action: a button beside the nav and first in the menu on phones.
	action?: HeaderLink;
	// The phone number as its label and a tel: link. Without an action it takes the button's place
	// beside the nav; on phones it is always in the menu, labelled with labels.call.
	phone?: HeaderLink;
	// A quiet link at the foot of the menu on phones, such as a client login.
	menuLink?: HeaderLink;
	// The wording, from the theme's copy file.
	labels: {
		nav: string;
		mobileNav: string;
		menu: string;
		openMenu: string;
		closeMenu: string;
		menuActions: string;
		call: string;
	};
}
