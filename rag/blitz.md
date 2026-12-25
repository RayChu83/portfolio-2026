# Blitz: Software Engineer Intern (March 2026 - September 2026)

Blitz, in New York, NY and backed by Antler (S26), is a payment platform that helps 1099 contractors get paid faster without chasing invoices. Technologies: Next.js, React Native, Expo, GitHub Actions, Claude, Jev (decision model), Gmail API, DigitalOcean.

## Next.js front-end migration (Ray led)

The legacy payouts platform was built for creators only. Ray rebuilt 100+ pages in Next.js behind a strangler-fig proxy, which allowed incremental rollout, while maintaining 99.9% uptime through to full launch. Long-time users found rolled-out parts confusing, so Ray reviewed their feedback and kept screens close to the old platform while improving the interface. At full launch users said it felt new with the same feel. The platform now serves any type of payee, and payments grew 5x, mostly from non-creator payments (team result).

## Role-based access control (team, Ray helped build)

A unified front-end gives creators, small businesses, contractors and internal admins each a tailored interface.

## iOS app (Ray owned all of it)

The legacy iOS app was native, built in Xcode by a founder, and needed replacing quickly. A separate rebuild was not viable in the time, so Ray used a React Native WebView wrapper built with Expo, which is faster to develop and test and leaves room for cross-platform support. The founder was skeptical, so Ray explained that Expo uses Xcode for iOS builds and showed a preview on the founder's phone. The app was deployed in 3 days with no transaction loss for existing users. This earned Ray wider scope in back-end work and database migrations.

## Automated code review pipeline (Ray)

Only one person reviewed code, turnaround was slow, and a ticket for agent reviews had been set aside. Ray took it on although the role was front-end: studied existing CI jobs, wrote a design doc and added a GitHub Actions job where an LLM agent summarizes pull requests and suggests changes. The manager wanted idempotency while Ray preferred reviewing every commit; after discussing it, Ray proposed reviewing only pull requests opened as ready for review. Review turnaround fell by 2 days, and the agent caught security vulnerabilities before manager review.

## Email classification layer (Ray)

An AI agent negotiates paid opportunities in business inboxes. A keyword and regex scorer mistook product ads for paid opportunities, wasting AI tokens. Ray replaced it with a lightweight classification layer using Jev, a decision model, placed in front of the agent. Regression testing on past emails showed 8% more paid opportunities identified, across 70 users' connected Gmail accounts.

Gmail race condition: about 1 in 10 paid-opportunity emails never got their label. Classification was correct, but the Gmail API labeling call failed because Gmail's search index lags briefly. Ray traced it in back-end logs and added a processing delay and retry, which resolved the affected emails.

## Account manager ID migration (Ray)

IDs in the legacy database were free-form text (names, IDs, emails, phone numbers), and the new database needed a real foreign key. The task was due by end of day, so Ray told the team lead about the problem and proposed a normalization step, and the deadline was moved. Ray connected to both databases, matched each manager to a user by name, email or phone number, and ran the migration as a CI/CD release job after local testing and dry runs.

## OTP verification (Ray)

Ray created one-time-passcode identity verification for guest payout claimants, supporting over $50K in payouts for 2,000+ recipients.
