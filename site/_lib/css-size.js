import fs from "node:fs/promises";
import { brotliCompress } from "./zlib.js";

function kB(n) {
  return `${(n / 1000).toFixed(1)} kB`;
}

export async function getCssSize() {
  const css = await fs.readFile(
    new URL("../../_site/candy.css", import.meta.url),
  );
  const compressed = await brotliCompress(css);
  return {
    raw: kB(css.length),
    brotli: kB(compressed.length),
  };
}
