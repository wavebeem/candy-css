import fs from "node:fs";

function read(path) {
  return fs.readFileSync(new URL(path, import.meta.url), "utf-8");
}

const css = read("../site/candy.css");
const docs = read("../site/docs/index.html");

const names = new Set(
  [
    ...css.matchAll(/\.(candy-[\w-]+)/g),
    ...css.matchAll(/(?<![\w-])(--candy-[\w-]+):/g),
  ].map((m) => m[1]),
);

const missing = [...names]
  .filter((name) => !new RegExp(`(?<![\\w-])${name}(?![\\w-])`).test(docs))
  .sort();

if (missing.length > 0) {
  console.error(`Not in site/docs/index.html:\n  ${missing.join("\n  ")}`);
  process.exit(1);
}
console.log(`All ${names.size} classes and custom properties are documented.`);
