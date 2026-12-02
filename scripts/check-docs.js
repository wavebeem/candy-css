import fs from "node:fs/promises";

function read(path) {
  return fs.readFile(new URL(path, import.meta.url), "utf-8");
}

const referencePath = "site/docs/sections/reference/description.html";
const docs = await read(`../${referencePath}`);

const css = await read("../_site/candy.css");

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
  console.error(`Not listed in ${referencePath}:\n  ${missing.join("\n  ")}`);
}
if (stale.length > 0) {
  console.error(
    `Listed in ${referencePath} but not in candy.css:\n  ${stale.join("\n  ")}`,
  );
}
const wrongDefaults = [];
for (const [, name, documentedValue] of docs.matchAll(
  /<td><code>(--candy-[\w-]+)<\/code><\/td>(?:(?!<\/tr>)[\s\S])*?<td class="candy-table-numeric"><code>([^<]*)<\/code><\/td>\s*<\/tr>/g,
)) {
  const actualValue = css.match(new RegExp(`${name}:\\s*([^;]+);`))?.[1];
  if (documentedValue !== actualValue) {
    wrongDefaults.push(
      `${name}: listed ${documentedValue}, actually ${actualValue}`,
    );
  }
}

if (wrongDefaults.length > 0) {
  console.error(
    `Wrong default values in ${referencePath}:\n  ${wrongDefaults.join("\n  ")}`,
  );
}
if (missing.length > 0 || stale.length > 0 || wrongDefaults.length > 0) {
  process.exit(1);
}
console.log(`All ${names.size} classes and custom properties are documented.`);
