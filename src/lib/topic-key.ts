// A topic as it appears in a link: lower case, dashes for spaces and punctuation.
// "Feeling confident" becomes "feeling-confident". Used to preselect the topic in the
// enquiry form, e.g. /contact/?topic=feeling-confident#enquiry.
export function topicKey(value: string): string {
	return value
		.toLowerCase()
		.replace(/[^\p{L}\p{N}]+/gu, "-")
		.replace(/^-|-$/g, "");
}
