import type { GenericCopy } from "@/models/generic-copy";
import copy from "@/content/copy/en.json";

/* The wording is in JSON, so it can be edited without opening code. copy.schema.json describes
   each key, and an editor flags a missing or misspelled one. */

export const genericCopy: GenericCopy = copy;
