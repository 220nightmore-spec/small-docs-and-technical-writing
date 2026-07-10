import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

import { auditDocumentation } from "../scripts/audit-docs.mjs";

function createFixture(files) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "docs-audit-"));
  for (const [name, content] of Object.entries(files)) {
    const target = path.join(directory, name);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content, "utf8");
  }
  return directory;
}

test("reports broken relative links, duplicate headings, and untyped code fences", () => {
  const directory = createFixture({
    "README.md": ["# Guide", "[Missing](docs/missing.md)", "## Setup", "## Setup", "```", "echo hello", "```"].join("\n"),
  });

  const result = auditDocumentation(directory);

  assert.deepEqual(
    result.findings.map((finding) => [finding.type, finding.file, finding.line]),
    [
      ["broken-relative-link", "README.md", 2],
      ["duplicate-heading", "README.md", 4],
      ["untyped-code-fence", "README.md", 5],
    ],
  );
});

test("accepts existing relative links and ignores external links", () => {
  const directory = createFixture({
    "README.md": ["# Guide", "[Existing](docs/guide.md)", "[Website](https://example.com/docs)", "```js", "console.log('ok');", "```"].join("\n"),
    "docs/guide.md": "# Details\n",
  });

  const result = auditDocumentation(directory);

  assert.equal(result.files.length, 2);
  assert.deepEqual(result.findings, []);
});

test("runs the command-line interface on Windows-compatible paths", () => {
  const directory = createFixture({ "README.md": "# Guide\n" });
  const scriptPath = fileURLToPath(new URL("../scripts/audit-docs.mjs", import.meta.url));
  const output = execFileSync(process.execPath, [scriptPath, directory, "--json"], { encoding: "utf8" });

  assert.deepEqual(JSON.parse(output).findings, []);
});
