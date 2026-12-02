import { createHash } from "node:crypto";
import fs from "node:fs";

export function assetUrl(path) {
  const file = new URL(`../${path}`, import.meta.url);
  const hash = createHash("sha256")
    .update(fs.readFileSync(file))
    .digest("hex")
    .slice(0, 8);
  const p = new URLSearchParams({ v: hash });
  return `/${path}?${p}`;
}
