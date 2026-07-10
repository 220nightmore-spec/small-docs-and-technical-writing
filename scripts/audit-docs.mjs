#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { pathToFileURL } from "node:url";

const IGNORED_DIRECTORIES = new Set([".git", "node_modules"]);

function isExternalTarget(target) {
  return /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(target);
}

function cleanLinkTarget(target) {
  return target.replace(/^<|>$/g, "").split(/[?#]/, 1)[0];
}

function slugifyHeading(heading) {
  return heading
    .toLowerCase()
    .replace(/[`*_~]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function collectMarkdownFiles(directory) {
  const files = [];

  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!IGNORED_DIRECTORIES.has(entry.name)) {
        files.push(...collectMarkdownFiles(path.join(directory, entry.name)));
      }
      continue;
    }

    if (entry.isFile() && entry.name.toLowerCase().endsWith(".md")) {
      files.push(path.join(directory, entry.name));
    }
  }

  return files.sort();
}

function analyzeMarkdownFile(filePath, rootDirectory) {
  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
  const findings = [];
  const headingLines = new Map();
  const relativeFile = path.relative(rootDirectory, filePath).split(path.sep).join("/");
  let insideCodeFence = false;

  for (const [index, line] of lines.entries()) {
    const lineNumber = index + 1;
    const headingMatch = line.match(/^#{1,6}\s+(.+?)(?:\s+#+)?\s*$/);
    if (headingMatch) {
      const slug = slugifyHeading(headingMatch[1]);
      if (slug) {
        if (headingLines.has(slug)) {
          findings.push({
            type: "duplicate-heading",
            file: relativeFile,
            line: lineNumber,
            message: `Duplicate heading anchor "${slug}"; first used on line ${headingLines.get(slug)}.`,
          });
        } else {
          headingLines.set(slug, lineNumber);
        }
      }
    }

    if (line.startsWith("```")) {
      if (!insideCodeFence && /^```\s*$/.test(line)) {
        findings.push({
          type: "untyped-code-fence",
          file: relativeFile,
          line: lineNumber,
          message: "Code fence has no language identifier.",
        });
      }
      insideCodeFence = !insideCodeFence;
    }

    const linkPattern = /!?\[[^\]]*\]\((<[^>]+>|[^\s)]+)(?:\s+[^)]*)?\)/g;
    for (const match of line.matchAll(linkPattern)) {
      const target = cleanLinkTarget(match[1]);
      if (!target || isExternalTarget(target)) {
        continue;
      }

      const resolvedPath = path.resolve(path.dirname(filePath), target);
      if (!fs.existsSync(resolvedPath)) {
        findings.push({
          type: "broken-relative-link",
          file: relativeFile,
          line: lineNumber,
          message: `Relative link target does not exist: ${target}`,
        });
      }
    }
  }

  return findings;
}

export function auditDocumentation(rootDirectory) {
  const resolvedRoot = path.resolve(rootDirectory);
  if (!fs.existsSync(resolvedRoot) || !fs.statSync(resolvedRoot).isDirectory()) {
    throw new Error(`Documentation directory does not exist: ${resolvedRoot}`);
  }

  const files = collectMarkdownFiles(resolvedRoot);
  const findings = files.flatMap((filePath) => analyzeMarkdownFile(filePath, resolvedRoot));
  return { files, findings };
}

function formatTextReport(result) {
  const summary = `Scanned ${result.files.length} Markdown file(s); found ${result.findings.length} issue(s).`;
  if (result.findings.length === 0) {
    return summary;
  }

  return [summary, ...result.findings.map((finding) => `${finding.file}:${finding.line} ${finding.type} - ${finding.message}`)].join("\n");
}

function runCli() {
  const argumentsList = process.argv.slice(2);
  const jsonOutput = argumentsList.includes("--json");
  const directory = argumentsList.find((argument) => argument !== "--json");

  if (!directory) {
    console.error("Usage: node scripts/audit-docs.mjs <directory> [--json]");
    process.exitCode = 2;
    return;
  }

  const result = auditDocumentation(directory);
  console.log(jsonOutput ? JSON.stringify(result, null, 2) : formatTextReport(result));
  process.exitCode = result.findings.length > 0 ? 1 : 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runCli();
}
