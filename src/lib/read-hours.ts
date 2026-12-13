import type { Day, HoursService, Month } from "@/models/hours";
import { DAYS, MONTHS } from "@/models/hours";

/* Checks the hours from a settings file and returns them typed. TypeScript reads JSON strings
   as plain strings, so the input is typed loosely and every value is checked here. A mistake
   stops the build with the file, the place and what to write instead. */
export interface RawHoursService {
	name?: string;
	times: { days: string[]; opens: string; closes: string }[];
	note?: string;
	months?: string[];
}

const TIME = /^([01][0-9]|2[0-3]):[0-5][0-9]$/;

function isDay(value: string): value is Day {
	return (DAYS as readonly string[]).includes(value);
}

function isMonth(value: string): value is Month {
	return (MONTHS as readonly string[]).includes(value);
}

export function readHours(
	raw: RawHoursService[] | undefined,
	file: string,
): HoursService[] | undefined {
	if (raw === undefined) return undefined;

	function fail(path: string, problem: string): never {
		throw new Error(`${file}: ${path} ${problem}`);
	}

	return raw.map((service, index) => {
		const where = `hours[${index}]${service.name ? ` ("${service.name}")` : ""}`;

		// The old format: one entry per day.
		if ("day" in service || !Array.isArray(service.times)) {
			fail(
				where,
				'uses the old format with one entry per day ("day": "Monday"). Hours are now ' +
					'schedules of day codes: [{ "times": [{ "days": ["mon", "tue", "wed", "thu", ' +
					'"fri"], "opens": "08:00", "closes": "17:00" }] }]. Leave closed days out; ' +
					'"00:00" to "24:00" is open all day. UPGRADING.md shows the full change.',
			);
		}

		const seen = new Set<Day>();
		const times = service.times.map((time, row) => {
			const at = `${where}.times[${row}]`;
			if (time.days.length === 0) {
				fail(`${at}.days`, "is empty. List at least one day.");
			}
			const days = time.days.map((day) => {
				if (!isDay(day)) {
					fail(
						`${at}.days`,
						`has "${day}". Use ${DAYS.map((d) => `"${d}"`).join(", ")}.`,
					);
				}
				if (seen.has(day)) {
					fail(
						`${at}.days`,
						`has "${day}" again. Each day appears once per schedule.`,
					);
				}
				seen.add(day);
				return day;
			});
			if (!TIME.test(time.opens)) {
				fail(
					`${at}.opens`,
					`is "${time.opens}". Use a 24-hour time such as "18:00".`,
				);
			}
			if (!TIME.test(time.closes) && time.closes !== "24:00") {
				fail(
					`${at}.closes`,
					`is "${time.closes}". Use a 24-hour time such as "23:00", or "24:00" for midnight.`,
				);
			}
			if (time.opens === time.closes) {
				fail(
					at,
					`opens and closes at ${time.opens}. For all day, use "00:00" to "24:00".`,
				);
			}
			return { days, opens: time.opens, closes: time.closes };
		});

		let months: [Month, Month] | undefined;
		if (service.months !== undefined) {
			const [from, to] = service.months;
			if (service.months.length !== 2 || !isMonth(from) || !isMonth(to)) {
				fail(
					`${where}.months`,
					`is ${JSON.stringify(service.months)}. Use the first and last month, such as ["apr", "oct"].`,
				);
			}
			months = [from as Month, to as Month];
		}

		return { name: service.name, times, note: service.note, months };
	});
}
