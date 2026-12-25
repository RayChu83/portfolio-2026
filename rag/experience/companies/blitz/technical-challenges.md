# Blitz: Technical Challenges

> Guideline: Hard engineering problems at this company and how the owner reasoned through them.

## Challenge: Gmail labeling race condition

- **Problem:** About 1 in 10 paid-opportunity emails never received their label. Classification was correct, but the Gmail API labeling call failed.
- **Constraints:** Gmail's search index lags briefly, so searching for a new thread sometimes returned nothing.
- **Alternatives considered:**
- **Solution implemented:** Traced the failure in back-end logs, after which I added a processing delay and a retry layer. The affected emails were resolved.
- **Lessons learned:**

## Challenge: Normalizing account manager IDs

- **Problem:** IDs were stored as free-form text that referenced managers by name, ID, email or phone number.
- **Constraints:** The task was due by end of day, and data lived in separate legacy and migrated databases.
- **Alternatives considered:**
- **Solution implemented:** Connected to both databases, matched each manager to a user by name, email or phone number, and created a foreign key relationship. Ran as a release job in CI/CD after dry runs.
- **Lessons learned:**

## Challenge: Shipping the iOS app quickly

- **Problem:** The iOS app was on the legacy platform and needed replacing as soon as possible.
- **Constraints:** Limited time.
- **Alternatives considered:** Rebuilding a separate iOS platform was not viable in the time available. The earlier approach was native iOS in Xcode.
- **Solution implemented:** A React Native WebView wrapper built with Expo, which allows faster development and testing and leaves room for cross-platform support.
- **Lessons learned:**
