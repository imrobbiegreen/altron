# Work Tasks — Kanban Board

The Work Tasks page is a kanban-style board for managing work across clients. Cards can be dragged between columns to update status or reassigned between clients, depending on the active view.

## Views

### By Status (default)

Four vertical columns representing the task lifecycle:

- **To Do** — Tasks not yet started
- **Waiting** — Blocked on someone else (legal review, vendor response, etc.)
- **Paused** — Intentionally on hold
- **Done** — Completed tasks (rendered at reduced opacity with strikethrough)

Dragging a card from one column to another changes its status.

### By Client

Each client/bucket becomes a horizontal row. Cards flow left-to-right and wrap. Dragging a card between rows reassigns it to a different client.

A segmented toggle in the header switches between the two views.

## Card Anatomy

Each card shows:

- **Client ribbon** — top-left, identifies the client/bucket
- **Status ribbon** — top-right, shows current status
- **Task name** — the main label
- **Due date** — calendar icon with month and day

## Drag and Drop

- Native HTML5 drag-and-drop with visual feedback
- Dragged card fades and scales down at the source
- Target column highlights with a dashed border
- A drop indicator line shows the exact insertion point
- Cards can be reordered within the same column

## Task Modal

Clicking any card opens a detail modal with:

- Task name, client, and status
- Due date displayed as a calendar icon
- Email/thread link field with an "Open" button
- Notes textarea

## Data

Tasks are stored as a JavaScript array in the page. There is no backend — data resets on page reload.

## Tech Stack

- Tailwind CSS (browser build) + DaisyUI 5, lofi theme
- No build step — single HTML file, all dependencies from CDN
