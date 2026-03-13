# Brain Dump — Infinite Canvas

The Brain Dump page is a freeform spatial canvas for capturing quick thoughts, unprocessed notes, and raw ideas. Cards can be placed anywhere, dragged around, and organized freely on a large pannable surface.

## Canvas

The canvas is a 6000x6000px infinite workspace with a dot-grid background. Navigation:

- **Pan** — click and drag on empty space
- **Zoom** — scroll wheel, or use the +/− controls at the bottom center
- **Zoom range** — 30% to 200%

## Dump Cards

Cards are placed at arbitrary positions on the canvas. Each card has:

- A colored background (randomly assigned from a set of muted tones)
- A text content area with the note body
- Drag-to-reposition behavior (cards follow the cursor and snap into place)

Cards have hover-reveal action buttons:

- **Edit** (pencil icon) — opens a modal to update the card's content
- **Delete** (trash icon) — removes the card

## Creating Cards

Click the "New Card" button in the header. A modal opens for entering text content. The card spawns near the center of the current viewport.

## Physics

Cards use cursor-based dragging (no physics engine). While dragging, cards elevate with a stronger shadow and reduced opacity. Cards maintain their canvas position across pan/zoom operations.

## Data

Cards and their positions are stored as a JavaScript array in the page. There is no backend — data resets on page reload.

## Tech Stack

- Tailwind CSS (browser build) + DaisyUI 5, lofi theme
- No build step — single HTML file, all dependencies from CDN
