// Links for the action buttons: a full URL (e.g. a booking system) or a path on this site.
// A button without a link is hidden.
export interface SiteActions {
	reserve?: string;
}

export type SiteActionKey = keyof SiteActions;
