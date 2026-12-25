# Syllabus to Calendar: Architecture

> Guideline: How the system fits together. Reasons for choices belong in technical-decisions.md.

## System overview

Syllabus text is extracted from the PDF, preprocessed, and sent to an LLM that returns deadlines as structured JSON. Events are then created through the Google Calendar API.

## Frontend

Next.js with TypeScript.

The project stack also includes Supabase and LangChain.

## Backend


## Database design


## Authentication

## APIs

## External integrations

- LLM: parses syllabus text into structured deadlines
- Google Calendar API: creates calendar events

## Data flow

1. A student uploads a PDF syllabus.
2. Text is extracted and preprocessed.
3. The LLM returns deadlines as JSON.
4. POST requests create events in the student's Google Calendar.

## Infrastructure
