# A Reproducible Documentation Quality Audit

Documentation quality is easiest to improve when every finding can be verified by someone else. This audit pattern produces a small, actionable backlog instead of a vague statement that the docs are "outdated."

## 1. Establish the Reader Path

Start with one concrete reader goal, such as installing a command-line tool, making the first API request, or upgrading a package. Record the exact page sequence and the expected result at each step.

| Step | Evidence to capture | Failure signal |
| --- | --- | --- |
| Open the guide | Page URL and heading | Redirect, missing page, or stale title |
| Follow setup | Commands and declared prerequisites | A command fails or prerequisite is absent |
| Run the example | Exact input and expected output | Output differs or an undeclared secret is required |
| Find next action | Link and destination heading | Dead link or a circular path |

This prevents an audit from mixing personal preference with defects that block real users.

## 2. Separate Mechanical Checks from Reader Checks

Mechanical checks are cheap and broad. Reader checks are narrower but expose problems a link checker cannot see.

### Mechanical checks

- Find relative links whose targets do not exist in the repository.
- Check external links and record the HTTP status, redirect target, and date checked.
- Identify headings duplicated on the same page, which can create ambiguous anchors.
- Flag fenced code blocks with no language when the repository uses syntax highlighting or automated example extraction.

### Reader checks

- Complete the shortest documented installation on a clean environment.
- Copy each quickstart command without editing it.
- Verify that configuration names in prose match configuration names in the source or generated reference.
- Check that a new reader can tell whether an example is safe for a production environment.

Do not report a broken command without preserving the command, environment, observed output, and the relevant documentation location.

## 3. Give Each Finding a Small, Testable Shape

A useful finding contains four parts:

1. **Location:** file, heading, or stable URL.
2. **Reproduction:** the shortest steps another person can repeat.
3. **Observed result:** error message, dead destination, mismatch, or ambiguity.
4. **Proposed correction:** a bounded edit, not a redesign request.

Example:

> `docs/quickstart.md`, "Run locally": the command uses `--port 8080`, but the server reads `PORT`. Running the documented command still starts on the default port. Replace the flag with `PORT=8080 tool serve` and add the expected URL to the next step.

The proposed correction is specific enough to review in a pull request and leaves larger product decisions to maintainers.

## 4. Verify Examples in Continuous Integration

Examples decay when they are treated as prose. Where practical, move the smallest executable examples into a CI job:

- Run shell snippets in a disposable environment.
- Keep expected response bodies in fixtures.
- Use a lint rule or script to reject missing local link targets.
- Generate API snippets from the same source that produces the API specification.

Not every guide needs a full end-to-end environment. A small smoke test that proves the command name, flags, and output shape still catches many regressions.

## 5. Produce a Prioritized Handoff

Group findings by impact rather than page order:

| Priority | Meaning | Example |
| --- | --- | --- |
| Blocker | A new user cannot complete the core task | Install command references a removed package |
| High | A user can continue only by guessing or searching elsewhere | Required environment variable is not documented |
| Medium | The outcome is correct but confusing or inconsistent | Two names are used for the same configuration field |
| Low | Cosmetic or navigational improvement | Heading capitalization differs from the style guide |

For a small project, a handoff of five to ten reproducible findings is usually more valuable than a long rewrite. It gives maintainers a clear first patch and leaves a traceable baseline for the next audit.
