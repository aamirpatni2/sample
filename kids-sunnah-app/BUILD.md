# Building Sunnah Saathi (Android, iOS, web) — no Mac needed

The app is one React code base. Capacitor wraps it as the Android and iOS apps.
The `android/` and `ios/` projects are in the repo; **Codemagic** builds them in the cloud (`codemagic.yaml` at the repository root).

## 1. One-time setup when the client's accounts are ready
1. **Firebase** (client's project, you are Owner)
   - Add an Android app (package `com.sunnahsaathi.app`) → download `google-services.json`.
     Add the SHA-1/SHA-256 of the upload key and of Play App Signing (Play Console → App integrity).
   - Add an iOS app (bundle `com.sunnahsaathi.app`) → download `GoogleService-Info.plist`.
     Upload the APNs key (Apple → Keys) in Firebase → Cloud Messaging.
   - Add a Web app → copy the keys into `.env` (see `.env.example`).
   - Authentication → enable Google and Apple.
   - Deploy rules and functions: see `firebase/README.md`.
2. **iOS Google sign-in**: in `ios/App/App/Info.plist` add a URL type with the
   `REVERSED_CLIENT_ID` from `GoogleService-Info.plist`.
3. **Apple** (App Store Connect): create the app, enable *Sign in with Apple* and *Push Notifications*
   for the bundle ID, create an **App Store Connect API key** (Users and Access → Integrations, Admin)
   and add it in Codemagic as "SunnahSaathi ASC".
4. **Google Play**: create the app; create a service account with release access (for Codemagic).
5. **RevenueCat**: one project, Android + iOS apps; products `monthly`, `yearly` (3-day trial),
   `lifetime`; entitlement **premium**; offering *default* with packages Monthly / Annual / Lifetime.
   Webhook → `https://<region>-<project>.cloudfunctions.net/revenuecatWebhook` with the
   Authorization header `Bearer <REVENUECAT_WEBHOOK_AUTH>`.
6. **Codemagic**: sign in with GitHub, add the repo, create the variable groups listed at the top of
   `codemagic.yaml`, upload the Android keystore as `upload_keystore`.

## 2. Every release
- Before launch set the test switch off: in `src/family.ts` `TEST_MODE` → `false`.
- Start the **android** and **ios** workflows in Codemagic. Android goes to the Play *internal test*
  track (draft), iOS to **TestFlight**.

## Local commands
- `npm run dev` — web app at http://localhost:5173 (admin panel at `/admin.html`)
- `npm run build` — builds web app + admin panel into `dist/`
- `npx cap sync` — copy the web build into the Android/iOS projects
- Test deep links: `?free` (free version), `?stop=salah&game=1` (open a game)
