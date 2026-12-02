import fs from "node:fs";

const dir = new URL("sections/", import.meta.url);

function readOptional(url) {
  return fs.existsSync(url)
    ? fs.readFileSync(url, "utf-8").replaceAll("\r\n", "\n").trim()
    : "";
}

export function loadSections() {
  const order = JSON.parse(fs.readFileSync(new URL("order.json", dir)));
  const folders = fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
  const unlisted = folders.filter((name) => !order.includes(name));
  const missing = order.filter((name) => !folders.includes(name));
  if (unlisted.length > 0 || missing.length > 0) {
    throw new Error(
      `site/docs/sections/order.json is out of sync. Not listed: [${unlisted.join(", ")}]. No folder: [${missing.join(", ")}].`,
    );
  }
  return order.map((name) => {
    const folder = new URL(`${name}/`, dir);
    const description = readOptional(new URL("description.html", folder));
    const example = readOptional(new URL("example.html", folder));
    const snippet = readOptional(new URL("snippet.css", folder));
    const [heading, title] = description.match(/<h2>([\s\S]*?)<\/h2>/);
    return {
      id: name,
      title,
      description: description.replace(heading, ""),
      example,
      snippet,
    };
  });
}
