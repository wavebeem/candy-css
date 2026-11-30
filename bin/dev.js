import { spawn } from "node:child_process";
import process from "node:process";

const procs = [
  spawn(
    "postcss",
    ["--watch", "--no-map", "postcss/candy.post.css", "-o", "src/candy.css"],
    { stdio: "inherit" },
  ),
  spawn("eleventy-dev-server", ["--dir=src"], { stdio: "inherit" }),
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
