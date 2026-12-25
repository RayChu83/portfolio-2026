# Blitz: Contributions

> Guideline: What the owner personally built or changed. Always separate individual work from team work.

## Contribution: Front-end migration to Next.js

- **Context:** The payouts platform ran on a legacy version built originally for creators.
- **Why it was needed:** To move to a platform that can handle any type of payee.
- **What I owned:** Led the front-end migration, rebuilding 100+ pages behind a strangler-fig proxy.
- **Larger initiative:** Platform migration beyond creator payments.
- **Technologies:** Next.js
- **Outcome:** Incremental feature rollout, then full launch of the migrated platform.

## Contribution: Unified role-based access control

- **Context:** The platform was originally just for creators.
- **Why it was needed:** Creators, small businesses, contractors and internal admins each need their own interface.
- **What I owned:** Helped build the unified front-end role-based access control.
- **Larger initiative:** Platform migration beyond creator payments.
- **Outcome:** Each user type sees a tailored version of the platform.

## Contribution: iOS app

- **Context:** The iOS app was still on the legacy platform.
- **Why it was needed:** A new mobile version was needed quickly.
- **What I owned:** The entire iOS development, using a React Native WebView wrapper around the web app.
- **Larger initiative:** Platform migration.
- **Technologies:** React Native, Expo
- **Outcome:** Deployed in 3 days.

## Contribution: Automated code review pipeline

- **Context:** Only one person reviewed code, and a ticket for agent reviews had been set aside.
- **Why it was needed:** Code review turnaround was slow.
- **What I owned:** Took on the ticket, outside the front-end scope: design doc and GitHub Actions job.
- **Larger initiative:** 
- **Technologies:** GitHub Actions, Claude
- **Outcome:** An LLM agent reviews pull requests as they are opened, summarizes them and comments suggested changes.

## Contribution: Email classification layer

- **Context:** A deterministic keyword and regex scorer misclassified product ads as paid opportunities.
- **Why it was needed:** Misclassified emails wasted AI tokens in the negotiation agent.
- **What I owned:** Added a lightweight classification layer in front of the agent.
- **Larger initiative:** AI agent that negotiates paid opportunities in business inboxes.
- **Technologies:** Jev (decision model)
- **Outcome:** Paid opportunities are labeled before they reach the agent.

## Contribution: Account manager ID migration

- **Context:** Account manager IDs were free-form text (names, IDs, emails, phone numbers) in the legacy database.
- **Why it was needed:** The new database needed a real foreign key relationship.
- **What I owned:** Wrote the normalization and migration scripts, with dry runs and local testing.
- **Larger initiative:** Database migration.
- **Technologies:** CI/CD release job
- **Outcome:** Account managers are linked to users with relational integrity.
