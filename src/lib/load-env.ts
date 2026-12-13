// Reads .env into process.env while the Astro config loads, so SITE_URL in .env reaches what
// the config builds (the sitemap, robots.txt, a feed) as well as the pages. astro.config.mjs
// imports this file first.
// Variables already set on the host keep their value. Without a .env file nothing happens.
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

const envFile = fileURLToPath(new URL("../../.env", import.meta.url));
if (existsSync(envFile)) process.loadEnvFile(envFile);
