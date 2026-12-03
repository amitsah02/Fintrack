const { copyFileSync } = require("node:fs");
const path = require("node:path");

const buildDir = path.resolve(process.env.BUILD_PATH || "build");
const indexPage = path.join(buildDir, "index.html");

// Match the dashboard routes in src/components/Dashboard.js.
const routes = ["orders", "holdings", "positions", "funds", "apps"];

for (const route of routes) {
  copyFileSync(indexPage, path.join(buildDir, `${route}.html`));
}
