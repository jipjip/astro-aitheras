export interface Address {
	street: string;
	city: string;
	region: string;
	postalCode: string;
	country: string;
	// One line on how to find the place: a landmark, the nearest stop, where to park.
	directions?: string;
}
