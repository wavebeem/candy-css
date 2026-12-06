import fs from "node:fs/promises";
import path from "node:path";
import * as sass from "sass";

export default function configureEleventy($config) {
  $config.ignores.add("site/docs/sections/**");
  $config.addWatchTarget("site/docs/sections/");
  $config.addWatchTarget("src/");
  $config.addPassthroughCopy("site/css");
  $config.addPassthroughCopy("site/candy-v0.3.0.css");
  $config.addPassthroughCopy("site/*.png");
  $config.addPassthroughCopy("site/fonts");
  $config.addPassthroughCopy("site/_headers");
  $config.addPassthroughCopy("site/_redirects");
  $config.on("eleventy.before", async ({ directories }) => {
    const { css } = await sass.compileAsync("src/candy.scss");
    await fs.mkdir(directories.output, { recursive: true });
    await fs.writeFile(path.join(directories.output, "candy.css"), `${css}\n`);
  });
  return {
    dir: {
      input: "site",
    },
  };
}
