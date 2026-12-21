# Parroquia La Vid (`parro`)

Website and companion mobile app for **Parroquia La Vid** ([la-vid.org](https://la-vid.org/)).

## What's in this repository

- **Website (Hugo + Tailwind CSS v4)** — Static site built with [Hugo](https://gohugo.io/), [Tailwind CSS v4](https://tailwindcss.com/), and the custom theme in `themes/parroquia/`, deployed to GitHub Pages.
- **Mobile app (Expo / React Native + NativeWind)** — Companion app in `mobile-app/` that displays parish news (*Noticias*) and weekly readings (*Toma y lee*), with optional Firebase push notifications.
- **Automation scripts (`scripts/`)** — Helpers for fetching external artifacts, detecting newly published content, sending push notifications, and updating the mobile app's bundled content snapshot.
- **CI/CD (`.github/workflows/`)** — GitHub Actions workflows for building/deploying the site and building the Android APK and iOS Simulator archive.

## Project structure

```text
.
├── archetypes/             # Hugo content templates
├── content/                # Site pages, noticias, toma-y-lee, actividades, sacramentos, home/sidebar/footer modules
├── layouts/                # Site-level Hugo layout overrides and shortcodes
├── mobile-app/             # Expo / React Native app (Android & iOS Simulator, styled with NativeWind)
├── scripts/                # Artifact fetching, notification detection/sending, content bundling
├── static/                 # Static assets (images, favicons, CNAME)
├── themes/parroquia/       # Custom Hugo theme (templates, Tailwind input CSS, compiled CSS)
├── .github/workflows/
│   ├── hugo.yaml           # Builds Tailwind + Hugo, deploys site, sends notifications, refreshes app content bundle
│   └── build-mobile.yaml   # Builds Android APK and iOS Simulator archive
└── hugo.toml               # Hugo configuration and main menu
```

## Website (Hugo)

### Local development

Prerequisites: [Hugo Extended](https://gohugo.io/installation/) (CI uses `0.146.2`) and Node.js.

```sh
# Install Tailwind CSS CLI dependencies
npm install

# Watch CSS changes during development (run alongside `hugo server`)
npm run watch:css
hugo server -D

# Production build (compiles CSS + builds Hugo into ./public)
npm run build
```

### Deployment & automation

Every push to `main` runs [`.github/workflows/hugo.yaml`](.github/workflows/hugo.yaml):

1. Fetches external artifacts (`scripts/fetch_artifacts.py`) if configured.
2. Installs CSS dependencies and compiles Tailwind (`npm ci && npm run build:css`).
3. Builds the site with `hugo --minify` and deploys `./public` to GitHub Pages.
4. Detects new content since the `last-notified` tag and sends Firebase push notifications (`scripts/detect_new_content.py`, `scripts/send_notifications.py`).
5. Updates `mobile-app/src/data/initialContent.{js,json}` from the built JSON feeds and triggers a mobile build when content changes.

## Mobile app (`mobile-app/`)

Built with Expo (`~52.0.0`), React Native (`0.76.0`), and NativeWind (`^4.2.7` with Tailwind CSS v3).

### Local development

```sh
cd mobile-app
npm install
npm start          # Start Expo dev server
```

### CI builds

[`.github/workflows/build-mobile.yaml`](.github/workflows/build-mobile.yaml) runs on pushes to `main` affecting `mobile-app/` and can also be triggered manually (`workflow_dispatch`) with:

- `platform`: `all`, `android`, or `ios` (default: `all`).
- `branch`: branch or ref to check out and build (default: **`main`**). Mobile apps are built from `main` by default; pass another branch to test feature branches.

Release publishing:

- **Android**: uploads the `parroquia-app-android` workflow artifact. Publishes `parroquia-la-vid.apk` to the `latest-build` GitHub Release **only when building `main`**.
- **iOS**: uploads `parroquia-app-ios-simulator` (Simulator `.app` archive, not a signed iPhone IPA). Publishes to `latest-build` **only when building `main`**. See [`mobile-app/README.md`](mobile-app/README.md) for details.

## Required GitHub Secrets

| Secret | Used by | Purpose |
| --- | --- | --- |
| `MY_GITHUB_TOKEN` | `hugo.yaml` | Optional token for `scripts/fetch_artifacts.py` |
| `FIREBASE_SERVICE_ACCOUNT_KEY` | `hugo.yaml` | Sends Firebase Cloud Messaging notifications |
| `GOOGLE_SERVICES_JSON` | `build-mobile.yaml` | Firebase configuration for Android builds |
| `GOOGLE_SERVICE_INFO_PLIST` | `build-mobile.yaml` | Firebase configuration for iOS Simulator builds |
