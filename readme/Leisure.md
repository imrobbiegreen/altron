# Leisure — Entertainment Tracker

The Leisure page is a visual catalog for tracking movies, shows, books, games, YouTube videos, and other entertainment. Items are displayed as cover-art cards grouped by category in a streaming-service style layout.

## Categories

Items are grouped into horizontal, scrollable rows by type:

- **Movies** — poster-ratio cards
- **Shows** — poster-ratio cards
- **Books** — poster-ratio cards
- **Games** — poster-ratio cards
- **YouTube** — 16:9 ratio thumbnail cards
- **Other** — poster-ratio cards

Within each row, items are sorted by interest level (highest first).

## Card Layout

Each card shows the cover image only. Cards have a hover lift animation with shadow. If the cover image fails to load, a fallback placeholder displays the category label.

## Detail Modal

Clicking a card opens a side-by-side detail modal:

- **Left** — full cover image
- **Right** — type badge, title, interest dots (1–5 filled circles), notes, and action buttons

Action buttons:
- **Open Link** — navigates to the item's external URL (IMDb, Goodreads, Steam, YouTube, etc.)
- **Edit** — opens the edit form pre-filled with the item's data
- **Delete** — removes the item after confirmation

## Add / Edit Form

A modal form with fields for:

- Type (dropdown)
- Name
- Cover photo URL
- External link
- Notes
- Interest level (1–5 range slider with labels from "Meh" to "Must-have")

## Data

Items are stored as a JavaScript array in the page. There is no backend — data resets on page reload.

## Tech Stack

- Tailwind CSS (browser build) + DaisyUI 5, lofi theme
- No build step — single HTML file, all dependencies from CDN
