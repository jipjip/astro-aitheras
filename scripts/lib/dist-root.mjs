import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

/* With an adapter, the site is in dist/client and the server bundle in dist/server. Every
   check gets the site root from here. */

const DIST = fileURLToPath(new URL("../../dist", import.meta.url));
const CLIENT = join(DIST, "client");

export const distRoot = existsSync(join(CLIENT, "index.html")) ? CLIENT : DIST;
