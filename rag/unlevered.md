# Unlevered: Software Engineer Intern (July 2024 - January 2025)

Unlevered, in New York, NY, is an AI-powered financial research platform that analyzes SEC filings, investor relations reports and transcripts, with document summaries, filing comparisons and semantic search. Ray was on the front-end team (1-10 employees). Technologies: React.js, Flask, AWS S3, MongoDB, Figma, REST APIs.

## Documents view (Ray owned)

A side-by-side view of each original filing and its AI summary. Ray wrote the step-by-step plan, made the Figma mockups, built the front end and integrated the back-end REST APIs.

## Self-hosted SEC filings (Ray proposed)

Cross-Origin Resource Sharing (CORS) rules blocked displaying filings from the SEC website. Ray proposed hosting them on S3 with LRU cache eviction, at the cost of extra storage, and later found this is standard practice at similar companies.

## Performance and AI cost

- Summary cache (Ray): finished summaries are stored in MongoDB and reused, cutting repeat fetches from 30s to 200ms and AI token use by 3%
- Chunked summarization: Ray split one large prompt into calls by filing section; summary time fell 60% and context window usage 70% (team result)
- Client-side caching (Ray): removed 700ms of fetch latency and cut redundant API calls by 13%

## Teamwork and feedback

- Ray was new to production codebases, shared a step-by-step plan, gave status updates through the day and stayed open to feedback, which earned the manager's trust
- Received a return offer to work part time during school
- Swapnil Patil, Software Developer: "Ray brought a collaborative and proactive approach to our team. He was always eager to learn, open to feedback, and quick to share ideas that enhanced our project outcomes. His ability to balance innovation with practical implementation was invaluable, particularly in the fast-paced environment we were working in."
