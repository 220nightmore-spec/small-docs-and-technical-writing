# A Verification Checklist for AI-Assisted Content

AI can accelerate research, outlining, rewriting, and asset production. It does not remove the editor's responsibility for accuracy, ownership, or delivery quality. A useful review process therefore checks the finished work against observable evidence instead of asking whether the output merely sounds convincing.

This checklist is designed for articles, social posts, tutorials, and mixed-media content created with AI assistance. It can be adapted to a one-person workflow or used as an editorial acceptance checklist.

## 1. Define the Intended Result

Write down the content's audience, purpose, format, and required action before reviewing individual sentences.

For example:

- Audience: developers evaluating a new tool.
- Purpose: help the reader complete one reproducible setup.
- Format: an 800-word tutorial with screenshots.
- Required action: run a documented command and verify its output.

Without this definition, a reviewer can spend time polishing material that does not solve the requested problem. A technically correct article may still fail if it targets the wrong reader or omits the action the reader needs to perform.

## 2. Build a Claim Inventory

Highlight statements that a reader could reasonably challenge. Common examples include:

- Product features and limitations.
- Prices, availability, or compatibility.
- Performance and security claims.
- Version-specific commands.
- Statistics, dates, and quotations.
- Statements about licenses or ownership.

For each claim, record a primary source, the date it was checked, and the exact evidence that supports it. A search-result snippet is a discovery aid, not final evidence. Prefer official documentation, source code, release notes, standards, or a reproducible local test.

If a claim cannot be verified, remove it, narrow it, or label it explicitly as an inference. Do not hide uncertainty behind confident wording.

## 3. Reproduce Technical Instructions

Run every command, script, and configuration example in a clean environment that matches the stated prerequisites. Capture the tool version, operating system, input, output, and any required setup that was not obvious from the draft.

A useful reproduction record answers five questions:

1. What environment was used?
2. What exact input was provided?
3. What output was expected?
4. What output was observed?
5. What cleanup was required?

Check failure paths as well as the happy path. If a missing environment variable produces an unclear error, document the prerequisite or add a validation step. If a command creates files or paid resources, state that before the reader runs it.

## 4. Remove Unsupported Specificity

AI-generated drafts often add plausible details that were never supplied. Look for exact numbers, named integrations, legal conclusions, timelines, and promises that are not present in the source material.

Replace unsupported specificity with verified facts. For example, change an unverified statement such as "setup takes two minutes" to a concrete sequence of steps, or measure the setup time under stated conditions before publishing the estimate.

The goal is not to make every sentence cautious. The goal is to make confidence proportional to evidence.

## 5. Check Asset Rights and Provenance

Create an inventory for images, video, music, fonts, screenshots, and datasets. Record whether each asset is original, licensed, public domain, supplied by the client, or generated for the project.

Confirm that the intended use is allowed. A public URL does not grant reuse rights. A generated asset can also create problems if it imitates a protected character, logo, or living artist's distinctive work. Remove assets with unclear ownership instead of assuming they are safe.

For screenshots, remove credentials, private messages, account identifiers, customer data, and unrelated browser content. Use sample data when possible.

## 6. Review Structure Before Style

Check that the content has a clear sequence and that each section earns its place. For a tutorial, the reader should see prerequisites before commands and verification before optional extensions. For a short post, the first screen should state the concrete subject rather than spend space describing the content itself.

Remove repeated conclusions, generic introductions, and transitions that do not add information. Then edit for sentence clarity, terminology consistency, and tone.

This order matters. Polishing a paragraph before deciding whether it belongs in the document wastes review time and makes deletion harder.

## 7. Inspect the Final Format

Review the exported artifact, not only the source file.

For web content, check headings, links, code formatting, alt text, and mobile layout. For documents, inspect page breaks, tables, headers, and generated PDFs. For video, verify resolution, frame rate, audio, caption timing, and the first and final frames.

Open every deliverable on a second viewer or device when practical. A file that renders correctly in the editing application may still fail after export or upload.

## 8. Record the Decision

Finish with a short acceptance record:

- Scope reviewed.
- Tests performed.
- Sources checked.
- Known limitations.
- Final file or commit identifier.
- Reviewer and review date.

This record makes later corrections faster and prevents a polished draft from being mistaken for a verified deliverable. AI assistance can shorten production time, but evidence remains the standard for publication.

