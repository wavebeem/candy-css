import fs from "node:fs/promises";

const dir = new URL("sections/", import.meta.url);

const helperLanguages = {
  css: "css",
  html: "markup",
  js: "js",
  mjs: "js",
};

async function readOptional(url) {
  try {
    const text = await fs.readFile(url, "utf-8");
    return text.replaceAll("\r\n", "\n").trim();
  } catch (error) {
    if (error.code === "ENOENT") {
      return "";
    }
    throw error;
  }
}

async function loadHelpers(folder) {
  const helpersDir = new URL("helpers/", folder);
  let names;
  try {
    names = await fs.readdir(helpersDir);
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }
    throw error;
  }
  return Promise.all(
    names.toSorted().map(async (name) => {
      const fileExtension = name.split(".").at(-1);
      const language = helperLanguages[fileExtension];
      if (!language) {
        throw new Error(
          `Unknown helper file type: ${helpersDir.pathname}${name}`,
        );
      }
      const code = await readOptional(new URL(name, helpersDir));
      return { name, language, code };
    }),
  );
}

export async function loadSections() {
  const groups = JSON.parse(
    await fs.readFile(new URL("sections.json", dir), "utf-8"),
  );
  const sections = groups.flat();
  const order = sections.map((section) => section.id);
  const groupStarts = new Set(groups.map((group) => group[0].id));
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const folders = entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
  const unlisted = folders.filter((name) => !order.includes(name));
  const missing = order.filter((name) => !folders.includes(name));
  if (unlisted.length > 0 || missing.length > 0) {
    throw new Error(
      `site/docs/sections/sections.json is out of sync. Not listed: [${unlisted.join(", ")}]. No folder: [${missing.join(", ")}].`,
    );
  }
  return Promise.all(
    sections.map(async ({ id, title }) => {
      const folder = new URL(`${id}/`, dir);
      const [description, example, helpers] = await Promise.all([
        readOptional(new URL("description.html", folder)),
        readOptional(new URL("example.html", folder)),
        loadHelpers(folder),
      ]);
      return {
        id,
        title,
        groupStart: groupStarts.has(id) && id !== order[0],
        description,
        helpers,
        example,
      };
    }),
  );
}
