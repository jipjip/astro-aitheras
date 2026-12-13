export interface FaqItem {
	question: string;
	// May contain basic HTML, such as <strong>, <a> or <ul>, rendered as-is (FaqList.astro).
	// Only put trusted content here.
	answer: string;
	open?: boolean;
}
