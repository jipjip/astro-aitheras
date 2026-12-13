import { getCollection, type CollectionEntry } from "astro:content";
import { siteConfig } from "@/config/site";
import { routeConfig } from "@/config/route";
import { actionHref } from "@/lib/action-href";
import { topicKey } from "@/lib/topic-key";
import { withTrailingSlash } from "@/lib/with-trailing-slash";

export type Service = CollectionEntry<"services">;

export async function getServices(): Promise<Service[]> {
	return (await getCollection("services")).sort(
		(a, b) => a.data.order - b.data.order,
	);
}

export function servicesPath(): string {
	return withTrailingSlash(`/${routeConfig.paths.services}`);
}

export function serviceHref(service: Service): string {
	return withTrailingSlash(`/${routeConfig.paths.services}/${service.id}`);
}

// The booking link with this service as the form's topic, when booking is a page on this site.
// A full URL to an outside booking system is used as it is. Undefined without a booking link.
export function serviceBookingHref(service: Service): string | undefined {
	const reserve = siteConfig.actions?.reserve;
	if (!reserve) return undefined;
	if (!reserve.startsWith("/")) return reserve;
	return `${actionHref(reserve)}?topic=${topicKey(service.data.title)}#enquiry`;
}
