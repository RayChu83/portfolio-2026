# Syllabus to Calendar: Implementation

> Guideline: How the main features actually work.

## Core features

- Syllabus parsing: extracts deadlines from uploaded PDF syllabi
- Calendar sync: adds the deadlines to Google Calendar

## Implementation details

Raw PDF text is extracted and preprocessed before the LLM call, which reduces input tokens. The LLM returns structured JSON, and events are created with direct Calendar API requests.

## Algorithms and data structures

## Security considerations

## Testing strategy
