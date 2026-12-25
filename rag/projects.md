# Ray Chu: Personal Projects

## Syllabus to Calendar (https://syllabustocalendar.com/)

Built with Next.js, TypeScript, Supabase and LangChain. Students enter course deadlines into calendars by hand, so this app extracts deadlines and final exam dates from uploaded PDF syllabi and syncs them to Google Calendar. Used by 45 students.

- Pipeline: extract and preprocess the PDF text, have an LLM return structured JSON, then create events with direct Google Calendar API requests
- Why not an AI agent (with Google's MCP): it was overkill for a narrow task and would have wasted tokens
- The pipeline is 3x faster than the originally planned agent approach
- Preprocessing the text cut AI parsing costs by 20-30%

## Founders Club website (https://hunterfounders.vercel.app/)

Ray was Technical Lead of Hunter College's Founders Club (November 2025 - May 2026), a 50-student organization that helps students grow as entrepreneurs.

- Built the website end to end with Next.js, TypeScript and Supabase, hosted on Vercel
- The site lists past and upcoming events with links out to RSVP
- Helped set up, attend and market 7 events, including coordinating social media marketing for some
