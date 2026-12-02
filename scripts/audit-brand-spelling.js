#!/usr/bin/env node

/*
  Brand spelling audit.

  The brand is spelled `FastNEAR` (post-acquisition, December 2026; FastNEAR is
  a SVRN company). This audit fails on the legacy mixed-case spelling in every
  user-facing source and generated surface, in every locale, so it cannot creep
  back in.

  What it does NOT touch (none of these match the case-sensitive pattern):
    - code identifiers such as `FastnearDirectOperation` (lowercase "n")
    - env-var names such as `FASTNEAR_API_KEY` and `FASTNEAR_AI_DISCOVERY`
    - lowercase URLs, domains, CSS classes, storage keys and translate ids

  Sources inspected:
    - docs/**, i18n/ru/** (prose, theme JSON, translation policy)
    - src/** (components, utils, theme, data — including vendored page models)
    - scripts/** (generators write the AI surfaces and structured data)
    - static/ru/**, static/internationalization/**, static/openapi/** (committed generated surfaces)
    - tests/**, docusaurus.config.js, sidebars.js

  Exempt:
    - i18n/ru/glossary.yml keeps the legacy spelling on its `preserve:` list so the
      i18n audit never flags it as an unexpected English word.

  Exits 0 if clean, 1 if any hits are found. Optional `--json` emits findings as
  structured JSON. `--quiet` suppresses the clean-run banner.

  Run:
      yarn audit:brand

  See the "Brand wording" rule in CLAUDE.md.
*/

const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");

// Built from parts so this file never matches itself.
const LEGACY_SPELLING = ["Fast", "Near"].join("");
const CANONICAL_SPELLING = "FastNEAR";

const TEXT_EXTENSIONS = new Set([
  ".md",
  ".mdx",
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
  ".ts",
  ".tsx",
  ".json",
  ".yml",
  ".yaml",
  ".css",
  ".txt",
  ".html",
]);

const SCAN_DIRS = [
  "docs",
  "i18n/ru",
  "src",
  "scripts",
  "static/ru",
  "static/internationalization",
  "static/openapi",
  "tests",
];

const SCAN_FILES = ["docusaurus.config.js", "sidebars.js"];

const ALWAYS_EXCLUDE = [
  // The i18n audit allowlist intentionally keeps the legacy spelling.
  /^i18n\/ru\/glossary\.yml$/,
];

function shouldExcludeFile(relPath) {
  return ALWAYS_EXCLUDE.some((re) => re.test(relPath));
}

function walkDir(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name.startsWith(".")) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkDir(full, acc);
    } else if (TEXT_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
      acc.push(full);
    }
  }
  return acc;
}

// Source files as git sees them: tracked plus untracked-but-not-ignored, so a new
// page is caught before it is added, while gitignored build artifacts (EN Markdown
// mirrors, generatedFastnearMobileSidebarItems.json, …) left over from a local build
// are not. Returns null when git is unavailable.
function listGitSourceFiles() {
  try {
    const output = execFileSync(
      "git",
      ["ls-files", "-z", "--cached", "--others", "--exclude-standard", "--", ...SCAN_DIRS, ...SCAN_FILES],
      { cwd: ROOT, encoding: "utf8", maxBuffer: 64 * 1024 * 1024, stdio: ["ignore", "pipe", "ignore"] }
    );
    return output
      .split("\0")
      .filter(Boolean)
      .filter((rel) => TEXT_EXTENSIONS.has(path.extname(rel).toLowerCase()))
      .map((rel) => path.join(ROOT, rel))
      .filter((abs) => fs.existsSync(abs));
  } catch {
    return null;
  }
}

function enumerateTargets() {
  let files = listGitSourceFiles();

  if (!files) {
    files = [];
    for (const rel of SCAN_DIRS) {
      const abs = path.join(ROOT, rel);
      if (fs.existsSync(abs)) {
        walkDir(abs, files);
      }
    }
    for (const rel of SCAN_FILES) {
      const abs = path.join(ROOT, rel);
      if (fs.existsSync(abs)) {
        files.push(abs);
      }
    }
  }

  return files.filter((abs) => !shouldExcludeFile(path.relative(ROOT, abs).split(path.sep).join("/")));
}

function trimSnippet(line, column) {
  const trimmed = line.trim();
  if (trimmed.length <= 140) return trimmed;
  const offset = line.length - line.trimStart().length;
  const idx = Math.max(0, column - offset);
  const start = Math.max(0, idx - 50);
  const end = Math.min(trimmed.length, idx + LEGACY_SPELLING.length + 70);
  return `${start > 0 ? "…" : ""}${trimmed.slice(start, end)}${end < trimmed.length ? "…" : ""}`;
}

function scanFile(absPath) {
  const relPath = path.relative(ROOT, absPath).split(path.sep).join("/");
  const source = fs.readFileSync(absPath, "utf8");
  if (!source.includes(LEGACY_SPELLING)) return [];

  const findings = [];
  source.split("\n").forEach((line, idx) => {
    const column = line.indexOf(LEGACY_SPELLING);
    if (column >= 0) {
      findings.push({ file: relPath, line: idx + 1, snippet: trimSnippet(line, column) });
    }
  });
  return findings;
}

function main() {
  const argv = process.argv.slice(2);
  const asJson = argv.includes("--json");
  const quiet = argv.includes("--quiet");

  const targets = enumerateTargets();
  const findings = targets.flatMap(scanFile);

  if (asJson) {
    process.stdout.write(
      `${JSON.stringify({ findings, count: findings.length, filesScanned: targets.length }, null, 2)}\n`
    );
    process.exitCode = findings.length === 0 ? 0 : 1;
    return;
  }

  if (findings.length === 0) {
    if (!quiet) {
      console.log(`✓ Brand spelling audit clean (${targets.length} files scanned).`);
    }
    return;
  }

  console.log(
    `✗ Brand spelling audit: ${findings.length} line(s) use "${LEGACY_SPELLING}"; write "${CANONICAL_SPELLING}". Files scanned: ${targets.length}.\n`
  );
  for (const f of findings) {
    console.log(`  ${f.file}:${f.line}: ${f.snippet}`);
  }
  console.log(
    `\nGenerated files (static/ru/**, static/openapi/**, src/data/generated*) are fixed at their source, then regenerated.`
  );
  console.log(`See the "Brand wording" rule in CLAUDE.md.`);
  // exitCode (not process.exit) so large piped output is fully flushed first.
  process.exitCode = 1;
}

main();
