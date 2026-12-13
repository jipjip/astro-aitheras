export interface Rating {
	value: number;
	count: number;
	// Where all your reviews are, such as your Google Business Profile.
	url?: string;
	// Where a client writes a new review, such as your Google review link.
	reviewUrl?: string;
}
