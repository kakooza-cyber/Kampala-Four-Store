# Kampala Four Store

Official mobile-first Android APK distribution storefront for the **Kampala Four** Connect Four strategy game.

## Features

- **Automatic GitHub Releases Sync**: Fetches published releases from `kakooza-cyber/Kampala-Four-` via server-side API with ISR caching (`180s`) and manual refresh (`/api/releases?refresh=1`).
- **Real APK Metadata**: Automatically displays the latest version tag, release date, APK file size, update notes, and direct `.apk` download link—or a clear status message when no APK release exists yet.
- **Mobile-First Android Design**: Built with solid colors (zero gradients), large touch targets, swipeable game previews, an interactive Android sideloading checklist, and GitHub Issues support integration.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment (Vercel)

1. Push this repository to GitHub.
2. Import the project in Vercel (Next.js preset is detected automatically).
3. Optionally set `GITHUB_TOKEN` in Vercel Environment Variables to raise GitHub API rate limits.
4. Deploy with `npm run build`.
