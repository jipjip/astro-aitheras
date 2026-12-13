// How the page moves. Visitors who ask their system for reduced motion see none of it.

// "full": every effect, with a small script starting those CSS cannot start alone.
// "css": no script for motion; effects run only where the browser supports them in CSS,
// elsewhere the end state shows. "none": no motion, everything in its end state.
export type MotionLevel = "full" | "css" | "none";

export const motionConfig: {
	level: MotionLevel;
	revealStagger: number;
	wordStagger: number;
	revealScriptTimeout: number;
} = {
	level: "full",
	// Between items that fade in one after another (cards, list items), in ms.
	revealStagger: 150,
	// Between the words of a section heading as it fades in, in ms.
	wordStagger: 40,
	// If the reveal script has not started after this many ms, CSS shows everything waiting to
	// fade in.
	revealScriptTimeout: 3000,
};
