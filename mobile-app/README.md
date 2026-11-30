# SUDU FARMS mobile app

Cross-platform Expo / React Native app for Android and iOS.

## Current MVP
- Home, Baskets, Farm and Account tabs
- Mini, Home and Family basket selection
- 7-day, 10-day and daily frequency selector
- Proposed preview prices and basket quantities
- WhatsApp enquiry handoff
- Future farm visit concepts
- Clear pilot-stage disclosures; no fake stock or payment processing

## Run locally
Requires Node.js 22.13+ and npm.

```bash
cd mobile-app
npm install
npx expo start
```

Scan the QR code with Expo Go on a compatible device, or run `npm run android` / `npm run ios` with the required development environment.

## Build for stores
1. Create an Expo account and configure EAS: `npx eas-cli login` then `npx eas-cli build:configure`.
2. Confirm the final legal business owner, support contact, privacy policy, data collection disclosures, final brand artwork and production prices.
3. Set verified store listing metadata and screenshots.
4. Build Android and iOS production binaries with EAS Build.
5. Submit using EAS Submit or the Google Play Console / App Store Connect.

Store accounts and approvals are controlled by Google and Apple. This repository does not contain signing keys, store credentials, payment keys or a live backend.

## Important release blockers
- Bundle identifier `in.sudufarms.app` must be checked for availability and ownership.
- Privacy policy and support URL must be published before store review.
- Confirm trademark and legal entity ownership before store listings.
- Confirm actual supply, delivery coverage and prices before enabling checkout.
- Add backend authentication, order management, stock and payment integration only after the operating model is ready.

SDK: Expo 58. See https://expo.dev/sdk/58
