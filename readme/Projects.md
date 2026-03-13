# Personal Projects — Folder Canvas

The Projects page manages side projects using a folder metaphor. Each project is a visual folder card that opens into a freeform canvas for notes, tasks, media, and links.

## Folder List View

Projects are displayed as stacked folder cards in a vertical list. Each card shows the project name and a short description. Cards animate in with a staggered slide-up entrance. Clicking a folder opens the project canvas.

## Project Canvas

Inside a project, content is arranged in a two-column layout:

### Left Column

- **Text block** — a freeform text area for project notes and descriptions. Click to edit.
- **Images** — displayed as side-by-side cards with cover-fit images. Multiple images wrap into rows.
- **Videos** — embedded YouTube iframes at 16:9 aspect ratio.
- **Links** — compact pill-shaped cards with an external link icon and label.

### Right Column

- **Tasks** — a checklist of to-dos. Each task shows a checkbox, task name, and status badge (Todo / In Progress / Done). Click the checkbox or status badge to cycle through states. Click the task name to edit.

### Content Toolbar

A toolbar above the canvas provides buttons to add new blocks: Text, Task, Image, Video, and Link. Each opens a modal form.

All blocks have a hover-reveal delete button in the top-right corner.

## Project CRUD

- **New Project** — opens a modal for name and description
- **Edit** — updates the project's name and description
- **Delete** — removes the project after confirmation
- **Back** — returns to the folder list with a fade transition

## Data

Projects and their canvas content are stored as a JavaScript array in the page. There is no backend — data resets on page reload.

## Tech Stack

- Tailwind CSS (browser build) + DaisyUI 5, lofi theme
- No build step — single HTML file, all dependencies from CDN
