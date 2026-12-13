// This file is not active. It is outside src/pages/, so the site stays fully static.
// Formspree, FormSubmit and Netlify Forms do not need it.
//
// To use Resend as your form provider:
//   1. Copy this file to src/pages/api/contact.ts.
//   2. Add an adapter for your host: `npx astro add netlify` (or vercel, cloudflare).
//   3. Set formConfig.provider to "resend" in src/config/form.ts.
//   4. Set RESEND_API_KEY (and optionally RESEND_FROM_EMAIL). See .env.example.
// See "Step 7: Connecting the enquiry form" in README.md.

// Runs on the server at request time, because it uses the Resend API key.
export const prerender = false;

import type { APIRoute } from "astro";
import { siteConfig } from "@/config/site";
import { withTrailingSlash } from "@/lib/with-trailing-slash";

interface ContactPayload {
	name?: string;
	email?: string;
	phone?: string;
	for?: string;
	topic?: string;
	message?: string;
	// Hidden honeypot field (see honeypotFieldName in EnquiryForm.astro). Only bots fill it in.
	_gotcha?: string;
}

const REQUIRED_FIELDS: (keyof ContactPayload)[] = [
	"name",
	"email",
	"phone",
	"for",
];

function jsonResponse(body: Record<string, unknown>, status: number) {
	return new Response(JSON.stringify(body), {
		status,
		headers: { "Content-Type": "application/json" },
	});
}

export const POST: APIRoute = async ({ request, redirect }) => {
	// The form sends JSON and expects JSON back. Without JavaScript the browser sends a normal
	// form POST, which needs a redirect to a page instead.
	const contentType = request.headers.get("content-type") ?? "";
	const isNativeSubmit = !contentType.includes("application/json");

	const apiKey = import.meta.env.RESEND_API_KEY;
	if (!apiKey) {
		// Log the missing key on the server only. Do not tell the browser which setting is missing.
		console.error(
			"RESEND_API_KEY is not set. See README for how to configure it.",
		);
		if (isNativeSubmit)
			return redirect(withTrailingSlash("/thank-you-error"), 303);
		return jsonResponse(
			{ success: false, error: "Form is not configured yet." },
			500,
		);
	}

	let payload: ContactPayload;
	try {
		if (isNativeSubmit) {
			const formData = await request.formData();
			payload = Object.fromEntries(formData.entries()) as ContactPayload;
		} else {
			payload = await request.json();
		}
	} catch {
		if (isNativeSubmit)
			return redirect(withTrailingSlash("/thank-you-error"), 303);
		return jsonResponse(
			{ success: false, error: "Invalid request body." },
			400,
		);
	}

	if (payload._gotcha?.trim()) {
		// A bot filled the hidden field. Report success but send no email.
		if (isNativeSubmit) return redirect(withTrailingSlash("/thank-you"), 303);
		return jsonResponse({ success: true }, 200);
	}

	const missingField = REQUIRED_FIELDS.find((field) => !payload[field]?.trim());
	if (missingField) {
		if (isNativeSubmit)
			return redirect(withTrailingSlash("/thank-you-error"), 303);
		return jsonResponse(
			{ success: false, error: `Missing required field: ${missingField}.` },
			400,
		);
	}

	const fromAddress =
		import.meta.env.RESEND_FROM_EMAIL ?? "onboarding@resend.dev";

	const emailBody = [
		`New enquiry from ${payload.name}`,
		"",
		`For: ${payload.for}`,
		payload.topic ? `Topic: ${payload.topic}` : null,
		`Phone: ${payload.phone}`,
		`Email: ${payload.email}`,
		payload.message ? `Message: ${payload.message}` : null,
	]
		.filter((line) => line !== null)
		.join("\n");

	const resendResponse = await fetch("https://api.resend.com/emails", {
		method: "POST",
		headers: {
			Authorization: `Bearer ${apiKey}`,
			"Content-Type": "application/json",
		},
		body: JSON.stringify({
			from: fromAddress,
			to: siteConfig.email,
			reply_to: payload.email,
			subject: `New enquiry from ${payload.name}`,
			text: emailBody,
		}),
	});

	if (!resendResponse.ok) {
		const errorDetail = await resendResponse.text();
		console.error("Resend API error:", resendResponse.status, errorDetail);
		if (isNativeSubmit)
			return redirect(withTrailingSlash("/thank-you-error"), 303);
		return jsonResponse(
			{
				success: false,
				error: "Could not send your message. Please call us instead.",
			},
			502,
		);
	}

	if (isNativeSubmit) return redirect(withTrailingSlash("/thank-you"), 303);
	return jsonResponse({ success: true }, 200);
};
