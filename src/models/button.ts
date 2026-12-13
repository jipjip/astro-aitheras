export interface ButtonProps {
	href?: string;
	type?: "button" | "submit";
	variant?: "primary" | "ghost";
	// "sm" for tight places such as a header; "md" everywhere else.
	size?: "md" | "sm";
	disabled?: boolean;
	// For layout only, such as w-full. Padding and type come from size and the theme.
	class?: string;
}
