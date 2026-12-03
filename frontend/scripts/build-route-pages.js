const { copyFileSync } = require("node:fs");
const path = require("node:path");

const buildDir = path.resolve(process.env.BUILD_PATH || "build");
const indexPage = path.join(buildDir, "index.html");

// Match the public routes in src/index.js so Render can serve direct links.
const routes = ["signup", "login", "about", "product", "pricing", "support"];

for (const route of routes) {
  copyFileSync(indexPage, path.join(buildDir, `${route}.html`));
}
