// Links to other sites open in a new tab. Paths, tel: and mailto: links do not.
export function isExternal(href: string): boolean {
	return /^https?:\/\//.test(href);
}

export function externalAttrs(href: string) {
	return isExternal(href)
		? { target: "_blank", rel: "noopener noreferrer" }
		: {};
}
