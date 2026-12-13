import type { FormConfig } from "@/models/form";

export const formConfig: FormConfig = {
	// How the enquiry form submits. "none" keeps the submit button disabled until you pick one.
	// One of "none" | "formspree" | "formsubmit" | "netlify" | "resend" | "custom".
	// See the README's "Connecting the enquiry form" step for what each one needs.
	provider: "none",
	// Only read when provider is "formspree": your form's ID from formspree.io.
	// formspreeId: "your-form-id",
	// Only read when provider is "custom": your own endpoint's full URL.
	// customEndpoint: "https://example.com/api/contact",
};
