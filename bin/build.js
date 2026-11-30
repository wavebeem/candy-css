import { spawnSync } from "node:child_process";

let $_ = spawnSync(
  "postcss",
  ["--no-map", "src/candy.post.css", "-o", "site/candy.css"],
  { stdio: "inherit" },
);
if ($_.error) {
  throw $_.error;
}
