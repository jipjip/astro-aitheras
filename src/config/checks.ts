import type { ChecksConfig } from "@/models/checks";

/* The checks that run with the build.

   severity: "error" stops the build, "warn" reports and continues, "off" skips the check.
   exceptions: failures to accept, each with a reason. The rest of the check still runs.
   A group left out runs at "error" with no exceptions. */

export const checksConfig: ChecksConfig = {
	// false hides the list of accepted exceptions. The summary still counts them.
	showAccepted: true,
	headings: {
		severity: "error",
		exceptions: [],
	},
	templates: {
		severity: "error",
		exceptions: [
			// {
			// 	field: "author",
			// 	template: "src/content/reviews/_template.md",
			// 	reason: "Points at an entry added later in the project.",
			// },
		],
	},
};
