export interface SimplePageProps {
	// The file name in src/content/pages/, without .md.
	page: string;
	// Adds the "Questions? Call us." line with the phone number below the text.
	callPrompt?: boolean;
}
