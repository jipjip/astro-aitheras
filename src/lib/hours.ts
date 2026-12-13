import {
	DAYS,
	MONTHS,
	type Day,
	type HoursRow,
	type HoursService,
	type Month,
} from "@/models/hours";

const MINUTES_PER_DAY = 24 * 60;

// 1 January 2024 was a Monday, so day n of the week is that date plus n.
export function dayName(day: Day, locale: string): string {
	const reference = new Date(Date.UTC(2024, 0, 1 + DAYS.indexOf(day)));
	return new Intl.DateTimeFormat(locale, {
		weekday: "long",
		timeZone: "UTC",
	}).format(reference);
}

export function monthName(month: Month, locale: string): string {
	return new Intl.DateTimeFormat(locale, {
		month: "long",
		timeZone: "UTC",
	}).format(new Date(Date.UTC(2024, MONTHS.indexOf(month), 1)));
}

export function isAllDay(opens: string, closes: string): boolean {
	return opens === "00:00" && closes === "24:00";
}

export function rows(service: HoursService): HoursRow[] {
	const byDay = new Map(
		service.times.flatMap((time) =>
			time.days.map((day) => [day, { opens: time.opens, closes: time.closes }]),
		),
	);
	const result: HoursRow[] = [];
	for (const day of DAYS) {
		const times = byDay.get(day);
		const last = result.at(-1);
		const follows = last && DAYS.indexOf(day) === DAYS.indexOf(last.to) + 1;
		if (!times) continue;
		if (
			last &&
			follows &&
			last.opens === times.opens &&
			last.closes === times.closes
		) {
			last.to = day;
		} else {
			result.push({ from: day, to: day, ...times });
		}
	}
	return result;
}

export function closedDays(services: HoursService[]): Day[] {
	const open = new Set(
		services.flatMap((service) => service.times.flatMap((time) => time.days)),
	);
	return DAYS.filter((day) => !open.has(day));
}

function minutes(time: string): number {
	const [hours, mins] = time.split(":").map(Number);
	return hours * 60 + mins;
}

function clock(total: number): string {
	const wrapped = total % MINUTES_PER_DAY;
	const hours = String(Math.floor(wrapped / 60)).padStart(2, "0");
	const mins = String(wrapped % 60).padStart(2, "0");
	return `${hours}:${mins}`;
}

function isoDate(date: Date): string {
	return date.toISOString().slice(0, 10);
}

// The season that runs now or comes next, and the one after it, as dates.
function seasons(
	[from, to]: [Month, Month],
	today: Date,
): { validFrom: string; validThrough: string }[] {
	const first = MONTHS.indexOf(from);
	const last = MONTHS.indexOf(to);
	const result = [];
	for (let year = today.getUTCFullYear() - 1; result.length < 2; year++) {
		const endYear = last < first ? year + 1 : year;
		// Day 0 of the next month is the last day of this one.
		const end = new Date(Date.UTC(endYear, last + 1, 0));
		if (end < today) continue;
		result.push({
			validFrom: isoDate(new Date(Date.UTC(year, first, 1))),
			validThrough: isoDate(end),
		});
	}
	return result;
}

/* Schedules with the same months are merged into one set of opening hours per day. A
   schedule with months gets dates for this season and the next, worked out at build time.
   Day names stay in English, as schema.org expects. */
export function openingHoursSpecification(
	services: HoursService[],
	today = new Date(),
) {
	const groups = new Map<string, HoursService[]>();
	for (const service of services) {
		const key = service.months?.join("-") ?? "";
		groups.set(key, [...(groups.get(key) ?? []), service]);
	}
	return [...groups.values()].flatMap((group) => {
		const specs = mergedHours(group);
		const months = group[0].months;
		if (!months) return specs;
		return seasons(months, today).flatMap((season) =>
			specs.map((spec) => ({ ...spec, ...season })),
		);
	});
}

function mergedHours(services: HoursService[]) {
	const perDay = new Map<Day, [number, number][]>();
	for (const service of services) {
		for (const time of service.times) {
			const start = minutes(time.opens);
			let end = minutes(time.closes);
			if (end <= start) end += MINUTES_PER_DAY;
			for (const day of time.days) {
				perDay.set(day, [...(perDay.get(day) ?? []), [start, end]]);
			}
		}
	}

	const specs = new Map<
		string,
		{ opens: string; closes: string; days: Day[] }
	>();
	for (const day of DAYS) {
		const intervals = (perDay.get(day) ?? []).sort((a, b) => a[0] - b[0]);
		const merged: [number, number][] = [];
		for (const [start, end] of intervals) {
			const last = merged.at(-1);
			if (last && start <= last[1]) last[1] = Math.max(last[1], end);
			else merged.push([start, end]);
		}
		for (const [start, end] of merged) {
			const opens = clock(start);
			const closes = end === MINUTES_PER_DAY ? "23:59" : clock(end);
			const key = `${opens}-${closes}`;
			const spec = specs.get(key) ?? { opens, closes, days: [] };
			spec.days.push(day);
			specs.set(key, spec);
		}
	}

	return [...specs.values()].map(({ opens, closes, days }) => ({
		"@type": "OpeningHoursSpecification",
		// schema.org expects English day names, whatever the site's language.
		dayOfWeek: days.map((day) => dayName(day, "en-US")),
		opens,
		closes,
	}));
}
