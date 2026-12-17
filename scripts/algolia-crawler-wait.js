#!/usr/bin/env node

const {
  printCrawlerWait,
  waitForCrawlerTaskByArgs,
} = require("./lib/algolia-crawler-control");

function parseFlag(argv, flag) {
  for (let index = 0; index < argv.length; index += 1) {
    if (argv[index] === flag) {
      return argv[index + 1] || "";
    }
  }

  return "";
}

async function run() {
  const argv = process.argv.slice(2);
  const taskId = parseFlag(argv, "--task");
  if (!taskId) {
    throw new Error("Missing required argument: --task <taskId> [--since <requestedAt>]");
  }

  // `--since` is the "Requested at" time crawler:start prints.
  const since = parseFlag(argv, "--since") || undefined;
  const waitResult = await waitForCrawlerTaskByArgs(taskId, { since });
  printCrawlerWait(waitResult);
}

run().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
