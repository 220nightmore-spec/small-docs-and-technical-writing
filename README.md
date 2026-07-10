# Small Docs Fixes and Technical Writing

I help software projects turn rough documentation into material that a new contributor or user can follow.

## Fixed-Scope Services

| Service | Deliverable | Typical scope |
| --- | --- | --- |
| Docs quality audit | Prioritized issue list with reproducible evidence | One public docs site or repository section |
| README and quickstart repair | Pull request or patch with corrected steps, links, and examples | One README or guide |
| Tutorial or migration note | Source-cited Markdown article and runnable example where applicable | 500-1,200 words |
| API example review | Testable curl, JavaScript, or Python examples plus corrections | Up to five examples |

Work is limited to public repositories or non-sensitive sample material. I do not request account access, passwords, one-time codes, payment account access, private customer data, wallet signatures, deposits, or purchases.

## Small Fixed-Price Packages

| Package | Price | Acceptance criteria |
| --- | --- | --- |
| README link and Markdown cleanup | $10 | Up to ten verified link or formatting fixes in one public document |
| Quickstart reproducibility audit | $15 | One guide checked end-to-end, with up to five reproducible findings |
| API example correction | $20 | Up to three corrected examples with expected inputs and outputs |
| Short technical tutorial | $30 | One 700-1,000 word Markdown tutorial with source links and a review-ready outline |

Larger work is quoted only after the source, expected result, and acceptance criteria are clear. A buyer can start with one small package before commissioning a broader documentation pass.

## Delivery and Payment

Before work begins, the buyer and I agree in writing on the source link, exact deliverable, acceptance criteria, price, and deadline. Delivery can be a GitHub pull request, patch, Markdown file, or short audit report.

PayPal or direct USDT payment is available after the deliverable and price are agreed in writing. USDT is supported only on Ethereum ERC20 or BSC/BEP20. Payment details are shared privately after scope confirmation; I do not use payment links, escrow contracts, wallet-connect flows, signature requests, deposits, or account access.

## Samples

- [A Reproducible Documentation Quality Audit](samples/reproducible-documentation-quality-audit.md)
- [A Verification Checklist for AI-Assisted Content](samples/ai-assisted-content-verification-checklist.md)
- [A Short-Form Video Delivery Checklist](samples/short-form-video-delivery-checklist.md)

## Contact

For a small fixed-scope task, email [220nightmore@gmail.com](mailto:220nightmore@gmail.com) with a public link or non-sensitive sample, desired output, deadline, and budget.

You can also [open a service request](https://github.com/220nightmore-spec/small-docs-and-technical-writing/issues/new?template=request-docs-work.md) with the same details.

## Reproducible Audit Tool

The repository includes a zero-dependency Markdown audit tool for public documentation work. It reports broken relative links, duplicate heading anchors, and code fences without a language identifier:

```sh
node scripts/audit-docs.mjs path/to/docs
```

Use `--json` when a structured handoff is more useful than console output.
