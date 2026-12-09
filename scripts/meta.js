import fs from "node:fs/promises";

const pkg = JSON.parse(
  await fs.readFile(new URL("../package.json", import.meta.url), "utf-8"),
);
const str = JSON.stringify;

await fs.writeFile(
  new URL("../src/_meta.scss", import.meta.url),
  `\
$version: ${str(pkg.version)};
$author: ${str(pkg.author)};
$homepage: ${str(pkg.homepage)};
$year: ${new Date().getFullYear()};
`,
);
