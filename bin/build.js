import { spawnSync } from "node:child_process";

let $_ = spawnSync(
  "postcss",
  ["--no-map", "postcss/candy.post.css", "-o", "src/candy.css"],
  { stdio: "inherit" },
);
if ($_.error) {
  throw $_.error;
}
