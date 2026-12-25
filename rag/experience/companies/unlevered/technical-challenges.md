# Unlevered: Technical Challenges

> Guideline: Hard engineering problems at this company and how the owner reasoned through them.

## Challenge: SEC filings blocked by CORS

- **Problem:** Filings could not be displayed directly from the SEC website.
- **Constraints:** Users needed the original filing beside the AI summary.
- **Alternatives considered:**
- **Solution implemented:** Proposed self-hosting filings on S3 with LRU cache eviction.
- **Lessons learned:** Later found this is standard practice at similar companies.

## Challenge: High token use in filing summaries

- **Problem:** Each analysis of a filing used too many tokens.
- **Constraints:**
- **Alternatives considered:**
- **Solution implemented:** Cached finished summaries, then split filings by section into separate AI calls.
- **Lessons learned:**
