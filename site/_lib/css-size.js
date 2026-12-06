import fs from "node:fs/promises";
import { promisify } from "node:util";
import { brotliCompress } from "node:zlib";

function kB(n) {
  return `${(n / 1000).toFixed(1)} kB`;
}

export async function getCssSize() {
  const css = await fs.readFile(
    new URL("../../_site/candy.css", import.meta.url),
  );
  const compressed = await promisify(brotliCompress)(css);
  return { raw: kB(css.length), brotli: kB(compressed.length) };
}
