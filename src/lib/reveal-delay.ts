import { motionConfig } from "@/config/motion";

// perRow restarts the count on each grid row. Uses a custom property because the reveal
// script clears an inline transition-delay.
export function revealDelay(index: number, perRow = Infinity): string {
	return `--reveal-delay: ${(index % perRow) * motionConfig.revealStagger}ms`;
}
