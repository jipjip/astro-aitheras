// The codes for days and months: one list each, and the types follow from them. Visitors see
// names in the site's language (dayName and monthName in src/lib/hours.ts).
export const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;
export type Day = (typeof DAYS)[number];

export const MONTHS = [
	"jan",
	"feb",
	"mar",
	"apr",
	"may",
	"jun",
	"jul",
	"aug",
	"sep",
	"oct",
	"nov",
	"dec",
] as const;
export type Month = (typeof MONTHS)[number];

export interface HoursTime {
	days: Day[];
	// 24-hour times. A closing time earlier than the opening time runs past midnight, and
	// 00:00 to 24:00 is open all day.
	opens: string;
	closes: string;
}

// One schedule: the whole business, or one part of it such as Office or Phone line.
export interface HoursService {
	name?: string;
	times: HoursTime[];
	note?: string;
	// First and last month, both included. ["nov", "mar"] runs over the new year. Left out,
	// the schedule applies all year.
	months?: [Month, Month];
}

// Consecutive days with the same times, as people read them.
export interface HoursRow {
	from: Day;
	to: Day;
	opens: string;
	closes: string;
}
