import fs from "node:fs/promises";
import { parseHTML } from "linkedom";

async function read(path) {
  return await fs.readFile(new URL(path, import.meta.url), "utf-8");
}

const candyName = /(\.|--)candy-[\w-]+/g;

const html = String.raw;

const referencePath = "site/docs/sections/reference/description.html";
const { document } = parseHTML(
  html`<!doctype html>
    <html>
      <body>
        ${await read(`../${referencePath}`)}
      </body>
    </html>`,
);
const mentioned = new Set(document.body.textContent.match(candyName));

const css = await read("../_site/candy.css");
const names = new Set(css.match(candyName));

const missing = [...names].filter((name) => !mentioned.has(name)).toSorted();
const stale = [...mentioned].filter((name) => !names.has(name)).toSorted();

if (missing.length > 0) {
  console.error(`Not in ${referencePath}:\n  ${missing.join("\n  ")}`);
}
if (stale.length > 0) {
  console.error(
    `In ${referencePath} but not in candy.css:\n  ${stale.join("\n  ")}`,
  );
}
if (missing.length > 0 || stale.length > 0) {
  process.exit(1);
}
console.log(`All ${names.size} classes and custom properties are documented.`);
