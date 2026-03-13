# Reader — Articles & Highlights

The Reader page is a read-it-later tool with a two-panel layout: an article inbox on the left and a rendered reading view on the right. Articles are stored as markdown and support inline highlighting.

## Article Inbox

The left panel lists saved articles, filtered by tab:

- **Unread** — new articles (shown with a dot indicator)
- **Read** — articles marked as read
- **Archived** — articles moved to the archive

Each row shows the article title, source domain, save date, and highlight count.

## Reading View

Selecting an article renders its markdown content in a clean, typographic layout with:

- Full prose styling (headings, paragraphs, lists, blockquotes, code blocks, images, embedded videos)
- Source label above the title
- Smooth scroll to top on article switch

## Highlighting

Select any text in the article body to reveal a "Highlight" tooltip button. Clicking it saves the selected text as a highlight. Highlights are rendered as yellow `<mark>` elements. Clicking a highlight prompts to remove it.

## Highlights Drawer

A slide-over panel accessible from the header's "Highlights" count button. It lists every highlight across all articles, grouped with the article title and source. Clicking a highlight opens a detail modal with options to jump to the article or remove the highlight.

## Toolbar

Above the article content:

- **Mark as Read / Unread** — toggles the article's read status
- **Archive / Unarchive** — moves the article to or from the archive
- **Highlight count** — displays how many highlights the current article has

## Data

Articles and highlights are stored as JavaScript arrays in the page. There is no backend — data resets on page reload.

## Tech Stack

- Tailwind CSS (browser build) + DaisyUI 5, lofi theme
- Markdown rendering via [marked.js](https://marked.js.org/)
- No build step — single HTML file, all dependencies from CDN
