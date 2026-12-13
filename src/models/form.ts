// The service that delivers a submitted form. Formspree, FormSubmit and Netlify work on a
// static site. Resend needs the server route src/pages/api/contact.ts to keep its API key secret.
// "custom" sends a multipart POST to customEndpoint. With "none" the submit button stays disabled.
export type FormProvider =
	"none" | "formspree" | "formsubmit" | "netlify" | "resend" | "custom";

export interface FormConfig {
	provider: FormProvider;
	formspreeId?: string;
	// Full URL of your endpoint, used when provider is "custom". It must accept a multipart POST.
	// A 2xx status counts as success; anything else is a failure.
	customEndpoint?: string;
}
