import type { AstroComponentFactory } from "astro/runtime/server/index.js";
import type { SchemaContext } from "astro:content";
import type { z } from "astro/zod";

/* Your sections. Theme updates never change this file.

   Every schema needs a `type` literal that no theme section uses, and an entry in
   customSectionRegistry below. Put your section components beside this file. Copy the four
   base fields (heading level, kicker, background, id) from a theme section. For a photo, take
   image() from the context argument, as the story section does, and remove the underscore
   from _context.

   Section, Container and Heading are theme internals and can change between versions. */

export const customSectionSchemas = (
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	_context: SchemaContext,
) => [] as const satisfies readonly z.ZodObject[];

export const customSectionRegistry: Record<string, AstroComponentFactory> = {};
