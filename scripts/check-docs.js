import fs from "node:fs";

function read(path) {
  return fs.readFileSync(new URL(path, import.meta.url), "utf-8");
}

const sectionsDir = new URL("../site/docs/sections/", import.meta.url);
const docs = fs
  .readdirSync(sectionsDir, { recursive: true })
  .filter((file) => /description(-\d+)?\.html$/.test(file))
  .map((file) => fs.readFileSync(new URL(file, sectionsDir), "utf-8"))
  .join("\n");

const css = read("../_site/candy.css");

const names = new Set(
  [
    ...css.matchAll(/\.(candy-[\w-]+)/g),
    ...css.matchAll(/(?<![\w-])(--candy-[\w-]+):/g),
  ].map((m) => m[1]),
);

const documented = new Set(
  [...docs.matchAll(/<code>(?:\.|(?=--))(-{0,2}candy-[\w-]+)<\/code>/g)].map(
    (m) => m[1],
  ),
);

const missing = [...names].filter((name) => !documented.has(name)).sort();
const stale = [...documented].filter((name) => !names.has(name)).sort();

if (missing.length > 0) {
  console.error(
    `Not documented in site/docs/sections:\n  ${missing.join("\n  ")}`,
  );
}
if (stale.length > 0) {
  console.error(`Documented but not in candy.css:\n  ${stale.join("\n  ")}`);
}
if (missing.length > 0 || stale.length > 0) {
  process.exit(1);
}
console.log(`All ${names.size} classes and custom properties are documented.`);
