// Keeps a leading "+" and digits only. A tel: URI may not contain spaces (RFC 3966).
// Used for tel:, sms: and the LocalBusiness schema.
export function telHref(phone: string): string {
	return phone.replace(/(?!^\+)[^\d]/g, "");
}
