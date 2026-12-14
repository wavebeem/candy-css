import fs from "node:fs/promises";

const helpers = new URL("../docs/sections/theming/helpers/", import.meta.url);

const themes = ["cotton-candy", "pro"];

export const data = {
  permalink: "/examples/themes.css",
  eleventyExcludeFromCollections: true,
};

function selector(value) {
  return `.candy-root:has(#x-theme [value="${value}"]:checked)`;
}

export default async function () {
  const css = await Promise.all(
    themes.map(async (name) => {
      const code = await fs.readFile(new URL(`${name}.css`, helpers), "utf-8");
      return code.replaceAll(".candy-root {", `${selector(name)} {`);
    }),
  );
  return `\
${selector("light")} {
  color-scheme: light;
}

${selector("dark")} {
  color-scheme: dark;
}

${css.join("\n")}`;
}
