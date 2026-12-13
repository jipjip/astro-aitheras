import { formatAddress } from "@/lib/format-address";
import type { Address } from "@/models/address";

// Opens the address in Google Maps. A plain link, so nothing loads or tracks until it is clicked.
export function mapsHref(name: string, address: Address): string {
	return `https://www.google.com/maps/search/?api=1&query=${mapsQuery(name, address)}`;
}

// Needs no API key. Load it only after a visitor asks for it, see ArrivalMap.astro.
export function mapsEmbedSrc(name: string, address: Address): string {
	return `https://maps.google.com/maps?q=${mapsQuery(name, address)}&output=embed`;
}

function mapsQuery(name: string, address: Address): string {
	return encodeURIComponent(
		[name, formatAddress(address), address.country].filter(Boolean).join(", "),
	);
}
