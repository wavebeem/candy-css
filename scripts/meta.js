import fs from "node:fs";

const pkg = JSON.parse(
  fs.readFileSync(new URL("../package.json", import.meta.url), "utf-8"),
);
const str = JSON.stringify;

fs.writeFileSync(
  new URL("../src/_meta.scss", import.meta.url),
  `$version: ${str(pkg.version)};
$author: ${str(pkg.author)};
$homepage: ${str(pkg.homepage)};
$year: ${new Date().getFullYear()};
`,
);
