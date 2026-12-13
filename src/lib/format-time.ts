// A 12-hour clock drops ":00" ("6 PM"). On a 24-hour clock "24:00" stays 24:00, not 00:00.
export function formatTime(time: string, locale: string): string {
	const [hours, minutes] = time.split(":").map(Number);
	const twelveHour =
		new Intl.DateTimeFormat(locale, { hour: "numeric" }).resolvedOptions()
			.hour12 === true;
	const formatter = new Intl.DateTimeFormat(locale, {
		hour: "numeric",
		minute: twelveHour && minutes === 0 ? undefined : "2-digit",
		timeZone: "UTC",
	});
	const reference = new Date(Date.UTC(2000, 0, 1, hours % 24, minutes));
	if (hours !== 24 || twelveHour) return formatter.format(reference);
	return formatter
		.formatToParts(reference)
		.map((part) => (part.type === "hour" ? "24" : part.value))
		.join("");
}
