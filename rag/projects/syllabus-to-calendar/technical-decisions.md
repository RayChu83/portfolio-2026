# Syllabus to Calendar: Technical Decisions

> Guideline: Why each major choice was made, so the chatbot can answer "why X instead of Y?".

## Decision: Fixed pipeline instead of an AI agent

- **Choice:** Extract text first, have an LLM return structured JSON, then call the Google Calendar API directly.
- **Alternatives considered:** An AI agent handling the whole flow, using Google's MCP.
- **Reasoning:** A full agent was overkill for automating calendar entry and wasted tokens.
- **Trade-offs:**
- **Constraints:**
- **Would I choose it again?**
