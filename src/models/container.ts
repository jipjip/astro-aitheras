export interface ContainerProps {
	columns?: 1 | 2 | 3 | 4;
	// "default" is the content width (--container-content), for most sections. "wide"
	// (--container-wide) is for sections a photo carries, the header and the footer.
	width?: "default" | "wide";
	class?: string;
}
