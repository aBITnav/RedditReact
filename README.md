# Reddit Gallery — Subreddit Image Explorer

A responsive React web application for exploring image posts from curated photography communities or any custom subreddit in a clean lightbox viewer.

**Live Demo:** [https://abitnav.github.io/RedditReact/](https://abitnav.github.io/RedditReact/)

## Features

- **Custom Subreddit Search:** Enter any subreddit name (handles `pics`, `r/pics`, or full Reddit URLs) and switch between **Hot**, **Top**, and **New** listings.
- **Quick Preset Pills:** One-click switching across curated communities (`r/pics`, `r/earthporn`, `r/spaceporn`, `r/aww`, `r/wallpapers`, `r/Cats`, `r/OldSchoolCool`, `r/astrophotography`).
- **Interactive Lightbox Modal:** Click any gallery card to inspect the full image with keyboard navigation (`←` / `→` / `Esc`), upvote & comment stats, full-size link, and direct link to the Reddit thread.
- **Loading Skeletons & Graceful Error Handling:** Displays animated placeholder cards while loading and clear recovery actions (**Try Again** and direct Reddit link) when Reddit rate-limits or blocks cross-origin (CORS) requests.
- **Responsive Grid Layout:** Adapts cleanly across mobile, tablet, and desktop viewports with lazy-loaded thumbnails.

## Tech Stack

- **React 17** (Create React App / `react-scripts`)
- **React Bootstrap 2** & **Bootstrap 5**
- **Font Awesome** (`@fortawesome/react-fontawesome`)
- **Reddit Public JSON API** (`https://www.reddit.com/r/<subreddit>/<sort>.json?raw_json=1`)
- **GitHub Pages** (`gh-pages`)

## Project Structure

```text
public/
  index.html              # App metadata & root mount
  manifest.json           # Web app manifest branding
src/
  App.js                  # Main gallery state, fetching, error/empty/grid views
  App.css                 # Dark gallery theme, skeleton shimmer, lightbox styles
  App.test.js             # React Testing Library unit tests
  index.js                # Entry point (Bootstrap CSS + React mount)
  components/
    SubredditBar.js       # Subreddit search input, sort controls & preset pills
    GalleryCard.js        # Accessible image card with post metadata
    GallerySkeleton.js    # Loading spinner banner & skeleton grid
    LightboxModal.js      # Full-size image viewer with keyboard navigation
  utils/
    reddit.js             # Subreddit sanitization, Reddit JSON fetcher & formatters
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Run Locally

```bash
git clone https://github.com/aBITnav/RedditReact.git
cd RedditReact
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm start` | Runs the app in development mode with live reload |
| `npm test` | Runs the Jest + React Testing Library test suite |
| `npm run build` | Builds the optimized production bundle to `build/` |
| `npm run deploy` | Builds and deploys the `build/` output to GitHub Pages |

## License

This project is licensed under the [MIT License](LICENSE).
