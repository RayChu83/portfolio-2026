# Challenges and Failures

> Guideline: Mistakes, setbacks, unsuccessful projects, and difficult decisions, with how the owner recovered. Use STAR for each.

### Experience: Missing a migration deadline

- **Situation:** An account manager ID migration was due by end of day, but the IDs were inconsistent free text.
- **Task:** Complete the migration with correct relationships.
- **Action:** Told the team lead about the problem and proposed a normalization step.
- **Result:** The deadline was moved, and the migration added relational integrity.

### Experience: Fixing a Gmail race condition

- **Situation:** About 1 in 10 paid-opportunity emails were never labeled.
- **Task:** Find the cause.
- **Action:** Read back-end logs, and traced it to a lag in Gmail search. Included a buffer delay with retry.
- **Result:** The affected emails were resolved.