// Instructions:
//
//    $ npm add -D wawoff2
//
//    $ node font-to-woff2.mjs "fonts/*"
//
import fs from "node:fs/promises";
import { compress } from "wawoff2";

for await (const input of fs.glob(process.argv.slice(2))) {
  const match = input.match(/^(.*)\.(ttf|otf)$/i);
  if (!match) continue;
  const output = `${match[1]}.woff2`;
  const font = await fs.readFile(input);
  const woff2 = await compress(font);
  await fs.writeFile(output, woff2);
}
