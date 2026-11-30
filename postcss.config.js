import fs from "node:fs";
import postcssCustomFunctions from "@csstools/postcss-custom-functions";
import postcssMixins from "@csstools/postcss-mixins";
import postcssImport from "postcss-import";

const pkg = JSON.parse(fs.readFileSync("./package.json", "utf-8"));
const date = new Date();

/** @type {import("postcss").Plugin} */
const bannerPlugin = {
  postcssPlugin: "banner",
  OnceExit(root, { Comment }) {
    const year = date.getFullYear();
    const text = `!
 * @license MIT
 * candy.css v${pkg.version}
 * Copyright ${year} ${pkg.author}
 * ${pkg.homepage}
`;
    root.prepend(new Comment({ text, raws: { left: "" } }));
  },
};

/** @type {import("postcss").Plugin} */
const strictCheckPlugin = {
  postcssPlugin: "strict-check",
  AtRule(atRule) {
    if (
      atRule.name === "apply" ||
      atRule.name === "mixin" ||
      atRule.name === "function"
    ) {
      throw atRule.error(`Unexpanded @${atRule.name} rule survived build!`);
    }
  },
};

/** @type {import("postcss-load-config").Config} */
const config = {
  plugins: [
    postcssImport(),
    postcssMixins({ preserve: false }),
    postcssCustomFunctions({ preserve: false }),
    bannerPlugin,
    strictCheckPlugin,
  ],
};

export default config;
