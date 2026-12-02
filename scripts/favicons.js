import { fileURLToPath } from "node:url";
import sharp from "sharp";

function sitePath(name) {
  return fileURLToPath(new URL(`../site/${name}`, import.meta.url));
}

const source = sitePath("favicon-16.png");

for (const size of [32, 192, 512]) {
  await sharp(source)
    .resize(size, size, { kernel: "nearest" })
    .png()
    .toFile(sitePath(`favicon-${size}.png`));
}

await sharp(source)
  .resize(176, 176, { kernel: "nearest" })
  .extend({ top: 2, bottom: 2, left: 2, right: 2, background: "#ffffff" })
  .flatten({ background: "#ffffff" })
  .png()
  .toFile(sitePath("favicon-180.png"));
