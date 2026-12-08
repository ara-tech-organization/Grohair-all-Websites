// GitHub Pages has no server-side routing: a deep link like /about-us returns
// its 404 page. Serving a copy of index.html as 404.html hands the URL back to
// React Router, so deep links and refreshes work.
import { copyFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const dist = resolve(process.cwd(), "dist");
const index = resolve(dist, "index.html");

if (!existsSync(index)) {
  console.error("spa-fallback: dist/index.html not found — run the build first.");
  process.exit(1);
}

copyFileSync(index, resolve(dist, "404.html"));
console.log("spa-fallback: wrote dist/404.html");
