import process from "node:process";
import { spawn } from "node:child_process";
import fs from "node:fs";
import pkg from "../package.json" with { type: "json" };

const date = new Date();

fs.writeFileSync(
  "sass/_meta.scss",
  `\
// Generated file
$version: "${pkg.version}";
$year: ${date.getFullYear()};
$author: "Sage Fennel Mock <sage@wavebeem.com>";
`,
);

const procs = [
  spawn(
    "sass",
    ["--watch", "sass/candy.scss:src/candy.css", "--no-source-map"],
    {
      stdio: "inherit",
    },
  ),
  spawn("eleventy-dev-server", ["--dir=src"], {
    stdio: "inherit",
  }),
];

function cleanup() {
  for (const p of procs) {
    p.kill();
  }
}

process.on("SIGINT", cleanup);
process.on("SIGTERM", cleanup);

for (const p of procs) {
  p.on("exit", (code) => {
    cleanup();
    process.exit(code ?? 0);
  });
}
