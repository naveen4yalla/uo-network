# 🌐 UO Network

A modern social network web app — a clean, real-feeling feed with profiles,
posting, threads, and direct messages, with a light decentralized/web3 flavor.
Built with React, TypeScript, and Tailwind CSS.

Runs entirely in **demo mode** with rich mock data — no backend, no wallet, and
no configuration required.

## Screenshots

| Home feed | Profile |
| --- | --- |
| ![Home](docs/screenshots/home.png) | ![Profile](docs/screenshots/profile.png) |

| Explore | Messages |
| --- | --- |
| ![Explore](docs/screenshots/explore.png) | ![Messages](docs/screenshots/messages.png) |

| Post thread | Mobile |
| --- | --- |
| ![Thread](docs/screenshots/thread.png) | ![Mobile](docs/screenshots/home-mobile.png) |

## Features

- **Three-column app shell** — nav rail, center feed, and a trends / who-to-follow sidebar
- **Feed** — posts with like, comment, repost, and share; optimistic like/repost toggles
- **Compose** — create a post with a character counter; new posts prepend to the feed
- **Threads** — expandable comment threads with the ability to reply
- **Profiles** — banner, avatar, bio, follower/following counts, and tabbed content
- **Explore** — trending topics and user search
- **Messages** — a direct-message list and conversation view
- **Web3 flavor** — a cosmetic "Connect Wallet" demo state with an ENS-style name
- Polished light/dark UI, fully responsive down to a mobile bottom-tab layout

## Tech stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router
- lucide-react (icons)

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build
```

Everything runs client-side with mock data — no environment variables needed.

## License

MIT
