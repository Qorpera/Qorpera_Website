import { spawnSync } from "node:child_process";

const args = process.argv.slice(2);

if (args.length === 0) {
  console.error("Usage: node scripts/run-python.mjs <script.py> [...args]");
  process.exit(2);
}

const candidates =
  process.platform === "win32"
    ? [
        { command: "py", args: ["-3", ...args] },
        { command: "python", args },
        { command: "python3", args },
      ]
    : [
        { command: "python3", args },
        { command: "python", args },
      ];

let lastFailure = "";

for (const candidate of candidates) {
  const result = spawnSync(candidate.command, candidate.args, {
    stdio: "inherit",
  });

  if (result.error?.code === "ENOENT") {
    lastFailure = `${candidate.command} was not found`;
    continue;
  }

  if (result.error) {
    lastFailure = result.error.message;
    continue;
  }

  process.exit(result.status ?? 0);
}

console.error(`No Python 3 command was available. Last failure: ${lastFailure}`);
process.exit(1);
