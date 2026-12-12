import fs from "node:fs/promises";
import path from "node:path";
import { parseHTML } from "linkedom";
import * as prettier from "prettier";
import Prism from "prismjs";
import * as sass from "sass";

function highlightPlugin($config) {
  $config.addTransform("highlight", function (content) {
    if (!this.page.outputPath?.endsWith(".html")) {
      return content;
    }
    const { document } = parseHTML(content);
    for (const pre of document.querySelectorAll("pre")) {
      const [, language] =
        [...pre.classList]
          .find((name) => name.startsWith("language-"))
          ?.match(/^language-(.*)/) ?? [];
      if (!language) {
        continue;
      }
      const grammar = Prism.languages[language];
      if (!grammar) {
        throw new Error(
          `Unknown Prism language "${language}" in ${this.page.inputPath}`,
        );
      }
      pre.innerHTML = Prism.highlight(pre.textContent, grammar, language);
    }
    return document.toString();
  });
}

function candyCSSPlugin($config) {
  $config.addWatchTarget("src/");
  $config.on("eleventy.before", async ({ directories }) => {
    const { css } = await sass.compileAsync("src/candy.scss");
    await fs.mkdir(directories.output, { recursive: true });
    await fs.writeFile(
      path.join(directories.output, "candy.css"),
      await prettier.format(css, { parser: "css" }),
    );
  });
}

export default function configureEleventy($config) {
  $config.addPlugin(highlightPlugin);
  $config.addPlugin(candyCSSPlugin);
  $config.ignores.add("site/docs/sections/**");
  $config.addWatchTarget("site/docs/sections/");
  $config.addPassthroughCopy("site/css");
  $config.addPassthroughCopy("site/candy-v0.3.0.css");
  $config.addPassthroughCopy("site/*.png");
  $config.addPassthroughCopy("site/fonts");
  $config.addPassthroughCopy("site/_headers");
  $config.addPassthroughCopy("site/_redirects");
  return {
    dir: {
      input: "site",
    },
  };
}
