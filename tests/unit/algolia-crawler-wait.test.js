const test = require("node:test");
const assert = require("node:assert/strict");

const {
  crawlRunStartedAfter,
  resolveCrawlStartedAfterMs,
} = require("../../scripts/lib/algolia-crawler-control");

// The crawl of 2026-12-17: requested just before Algolia started it, and
// finished well before anyone would have launched `crawler:wait`.
const REQUESTED_AT = "2026-12-17T20:49:55.000Z";
const FINISHED_RUN = {
  crawlStartedAt: "2026-12-17T20:49:57.214Z",
  crawlCompletedAt: "2026-12-17T20:50:46.585Z",
  status: "available",
};

test("a run that started before the wait launched is still the awaited run", () => {
  const waitLaunchedMs = Date.parse("2026-12-17T20:49:59.000Z");
  // The old anchor (the wait's own start time) could never match this run.
  assert.equal(crawlRunStartedAfter(FINISHED_RUN, waitLaunchedMs), false);

  const startedAfterMs = resolveCrawlStartedAfterMs({ since: REQUESTED_AT });
  assert.equal(crawlRunStartedAfter(FINISHED_RUN, startedAfterMs), true);
});

test("--since tolerates a local clock running ahead of Algolia's", () => {
  const aheadBy90s = new Date(Date.parse(FINISHED_RUN.crawlStartedAt) + 90 * 1000).toISOString();
  const startedAfterMs = resolveCrawlStartedAfterMs({ since: aheadBy90s });
  assert.equal(crawlRunStartedAfter(FINISHED_RUN, startedAfterMs), true);
});

test("--since still rejects a crawl from well before the request", () => {
  const previousRun = { crawlStartedAt: "2026-12-17T19:30:00.000Z", status: "available" };
  const startedAfterMs = resolveCrawlStartedAfterMs({ since: REQUESTED_AT });
  assert.equal(crawlRunStartedAfter(previousRun, startedAfterMs), false);
});

test("without --since a crawl from the last few minutes is accepted", () => {
  const nowMs = Date.parse("2026-12-17T20:59:43.000Z");
  const startedAfterMs = resolveCrawlStartedAfterMs({ nowMs });
  assert.equal(crawlRunStartedAfter(FINISHED_RUN, startedAfterMs), true);
});

test("an unparseable --since is an error, not a silent match-everything", () => {
  assert.throws(() => resolveCrawlStartedAfterMs({ since: "yesterday" }), /Invalid --since/);
});

test("a run without a start time never matches", () => {
  const startedAfterMs = resolveCrawlStartedAfterMs({ since: REQUESTED_AT });
  assert.equal(crawlRunStartedAfter({ status: "pending" }, startedAfterMs), false);
  assert.equal(crawlRunStartedAfter(undefined, startedAfterMs), false);
});
