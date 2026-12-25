# Unlevered: Contributions

> Guideline: What the owner personally built or changed. Always separate individual work from team work.

## Contribution: Documents view

- **Context:** Users need the original filing next to its AI summary.
- **Why it was needed:** The side-by-side reference is central to the product.
- **What I owned:** Step-by-step plan, Figma mockups, front-end code and REST API integration.
- **Larger initiative:** AI financial research platform.
- **Technologies:** React.js, Figma, REST APIs
- **Outcome:** Side-by-side view of filings and AI summaries.

## Contribution: Self-hosted SEC filings

- **Context:** Displaying filings directly from the SEC website was blocked by Cross-Origin Resource Sharing rules.
- **Why it was needed:** Without the original filing the product did not work.
- **What I owned:** Proposed hosting filings on S3 with LRU cache eviction.
- **Larger initiative:** AI financial research platform.
- **Technologies:** AWS S3
- **Outcome:** Filings display on the platform, at the cost of extra storage.

## Contribution: Summary caching

- **Context:** Each request for a filing summary could call the LLM again.
- **Why it was needed:** Token use per analysis was too high.
- **What I owned:** Added a cache so a filing summarized once is reused for later requests.
- **Larger initiative:** 
- **Technologies:** MongoDB
- **Outcome:** Repeat requests are served from the cache.

## Contribution: Chunked summarization

- **Context:** One large prompt summarized a whole filing.
- **Why it was needed:** Summaries used too many tokens.
- **What I owned:** Split the prompt into separate calls based on filing sections.
- **Larger initiative:** 
- **Technologies:** LLM
- **Outcome:** Section-by-section summaries.

## Contribution: Client-side API caching

- **Context:** Already fetched financial data was requested again on navigation.
- **Why it was needed:** To cut latency and redundant API calls.
- **What I owned:** Implemented client-side caching in React.
- **Larger initiative:** 
- **Technologies:** React.js
- **Outcome:** Fewer back-end calls across page navigation.
