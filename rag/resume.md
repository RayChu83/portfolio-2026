# Résumé

> Guideline: A plain-text copy of the current résumé. Keep it in sync with the PDF. Detail lives in the folders above.

## Header

- **Name:** Ray Chu
- **Contact:** chu.ray1219@gmail.com, linkedin.com/in/RayChu83, github.com/RayChu83, raychu.info

## Education

- **Hunter College (New York, NY):** B.A. in Computer Science, Minor in Math (Aug. 2025 - Present)
  - 1 of 41 Computer Science Scholars representing Class of 2028
  - Relevant Coursework: Data Structures and Algorithms, Software Analysis and Design, Discrete Structures, Intro to Computer Science

## Experience

### Incoming Software Engineer Intern, Amazon (Summer 2027)

- Location: Seattle, WA

### Software Engineer Intern, Blitz, Backed by Antler S26 (Mar. 2026 - Sep. 2026)

- Location: New York, NY
- Led front-end migration for payouts platform to Next.js, rebuilding 100+ pages while maintaining 99.9% uptime by building a strangler-fig proxy connection allowing incremental feature rollout.
- Built an internal Automated Code Review CI pipeline which decreased code review times by 2 days by connecting an LLM agent that reviews pull requests as their opened, summarizes them and comments suggested changes.
- Developed a LLM-driven email classification layer that identified 8% more possible payout opportunities across 70 user connected gmail’s which replaced a deterministic keyword-regex email scorer.
- Created an OTP-based identity verification flow for guest payout claimants, supporting over $50K in payouts for over 2,000+ recipients.

### Quality Assurance Analyst Intern, Department of Youth and Community Development (Jun. 2025 - Aug. 2025)

- Location: New York, NY
- Conducted 25 software performance and accessibility tests on a internal CRM platform migration, detailing bugs on Microsoft Azure DevOps for software engineers to resolve before launch.
- Assessed 30+ web pages across 3 browsers and devices that simulated core user workflows to meet Web Content Accessibility Guidelines (WCAG) standards.

### Software Engineer Intern, Unlevered (Jul. 2024 - Jan. 2025)

- Location: New York, NY
- Decreased AI-token consumption by 3% by implementing prompt caching layer for existing summarized financial filings stored which also reduced summary fetching from 30s to 200ms.
- Reduced load of financial filing summaries by 60% through decoupling a large single prompt to multiple chunks based on filing sections which cut context window usage by 70%.
- Eliminated 700ms of fetch latency by implementing client-side caching for already fetched financial data which reduced redundant API calls by 13% across page navigation.

## Projects

### Syllabus to Calendar (Next.js, TypeScript, Supabase, LangChain)

- Built an application used by 45 students which automates manual calendar entry for students by using an LLM to parse uploaded PDF syllabi which extract student deadlines that sync to their Google Calendar.
- Cut AI parsing costs by 20–30% by preprocessing raw PDF-extracted text before sending it to the LLM, directly reducing input tokens on every uncached request.

### Founders Club @ Hunter College (Next.js, TypeScript, Supabase)

- Spearheaded the end-to-end development of a website for a 50 student organization which displayed upcoming events and registration for a total of 7 hosted events.

## Skills

- **Languages:** JavaScript, TypeScript, Python, C++, HTML, CSS
- **Frameworks:** React.js, Next.js, Redux, MobX, TailwindCSS, Material UI, Framer Motion, GSAP
- **Developer Tools:** MongoDB, DynamoDB, Firebase, Supabase, RESTful APIs
- **Libraries:** AWS, Azure, Docker, Doppler, GitHub, Figma, Adobe Photoshop
