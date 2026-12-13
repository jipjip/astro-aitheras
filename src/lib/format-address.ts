import type { Address } from "@/models/address";

export function formatAddress(address: Address): string {
	const line = [address.street, address.city, address.region]
		.filter(Boolean)
		.join(", ");
	return [line, address.postalCode].filter(Boolean).join(" ");
}
