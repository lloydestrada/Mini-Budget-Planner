# My Budget Planner

A private, mobile-first budget PWA built for one primary user. It uses Firebase Authentication and user-scoped Cloud Firestore data, including Firestore's persistent web cache for offline use.

## Stack

- Next.js 16 App Router, React 19, TypeScript, Tailwind CSS
- Firebase Authentication and Cloud Firestore
- Custom service worker and Next.js web manifest
- Vercel-ready deployment

## Local setup

1. Install Node.js 20.19 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and fill in the Firebase web configuration values.
4. Run `npm run dev` and open `http://localhost:3000`.

Never add a service-account key or Firebase Admin credentials to this frontend. `.env.local` is ignored by Git.

## Firebase Console setup

1. Create a project at [Firebase Console](https://console.firebase.google.com/).
2. Open **Project settings → General → Your apps**, register a Web app, and copy its configuration values into `.env.local`:
   - `apiKey` → `NEXT_PUBLIC_FIREBASE_API_KEY`
   - `authDomain` → `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
   - `projectId` → `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
   - `storageBucket` → `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
   - `messagingSenderId` → `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
   - `appId` → `NEXT_PUBLIC_FIREBASE_APP_ID`
3. Open **Authentication → Sign-in method** and enable **Email/Password**.
4. Open **Authentication → Users → Add user** and create the primary user's email/password account. There is intentionally no public registration screen.
5. Open **Firestore Database → Create database**, choose Production mode, and select a nearby region.
6. In **Firestore Database → Rules**, paste `firestore.rules` and publish it.

To deploy rules with the Firebase CLI instead, install/login to the CLI, associate this directory with the project, then run `firebase deploy --only firestore:rules`. If the CLI asks for configuration, select the existing Firestore project and point the rules file to `firestore.rules`.

## Data and security

Financial data is stored below `users/{userId}` in `transactions`, `budgets`, `categories`, and `settings`. The supplied Firestore rules require authentication and restrict reads/writes to the matching user ID. Transactions and budgets also validate their important fields.

Firestore's persistent multi-tab local cache displays previously loaded data without internet and queues local writes. When connectivity returns, the Firebase SDK sends pending writes automatically. The status badge reports browser connectivity; browser APIs cannot reliably prove the exact moment every Firestore write has reached the server.

## Commands

```bash
npm run dev
npm run lint
npm run build
npm start
```

## Vercel deployment

1. Import the Git repository into Vercel.
2. Add all six `NEXT_PUBLIC_FIREBASE_*` variables from `.env.example` in **Project settings → Environment Variables**.
3. Deploy using the default Next.js settings.
4. Add the Vercel production domain in **Firebase Authentication → Settings → Authorized domains**.
5. Keep Firestore rules deployed separately through Firebase Console or Firebase CLI.

## Installing on iPhone

1. Deploy the app over HTTPS and open it in Safari.
2. Tap **Share → Add to Home Screen → Add**.
3. Open the installed app once online and visit the pages needed offline so the app shell and Firestore records can be cached.

The temporary violet peso icon is at `public/icons/icon.svg`. Replace it with final 192×192 and 512×512 PNG icons and update `app/manifest.ts` plus the Apple icon metadata for the best iOS appearance.

## Offline and restore behavior

The service worker caches only the app shell and same-origin static assets; it deliberately does not cache Firebase API responses. Firestore owns encrypted-transport cloud reads, its local cache, and pending-write synchronization. A first-ever visit still requires internet. On another device, install/open the app, sign in with the same account, and Firestore restores cloud data into that device's cache.
