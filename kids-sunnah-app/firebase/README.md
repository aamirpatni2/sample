# Firebase (server side)

- `firestore.rules` — who can read/write what. Enforces: parent-only access, max 4 children,
  `premium` writable only by the server, admin-only statistics.
- `functions/` — Cloud Functions:
  - `revenuecatWebhook` — store purchases (RevenueCat) set `premium` on the family.
  - `sendPush` — admin panel sends a notification to all users (topic `all`).
  - `setAdminRole` — owner adds/removes admins (owner / editor / viewer).
  - `dailyStats` (02:00 PKT) and `refreshStats` — statistics for the admin panel.
- `tests/rules.test.mjs` — security rule tests (16 cases).

## Setup (once the client's Firebase project exists)
1. `npm i -g firebase-tools` then `firebase login`
2. `firebase use --add <project-id>`
3. Enable Authentication → Google and Apple sign-in.
4. `cd functions && npm i && cd ..`
5. `firebase functions:secrets:set REVENUECAT_WEBHOOK_AUTH`
6. `firebase deploy --only firestore,functions`
7. Make the first owner: in Firestore create `admins/<owner uid>` = `{ role: "owner" }`.
8. Copy the web app keys into `../.env` (see `../.env.example`).

## Run the rule tests
`firebase emulators:exec --only firestore --project demo-ss "node tests/rules.test.mjs"`
(needs `@firebase/rules-unit-testing` and `firebase` installed)
