# Ideas — Freeform Canvas

The Ideas page is a spatial thinking tool for capturing, organizing, and connecting ideas on an infinite canvas. It's designed to mirror how ideas actually form — not in neat lists, but as a web of loosely related thoughts that cluster and evolve over time.

## Core Concepts

### Idea Cards
Pill-shaped nodes placed freely on the canvas. Each card has a name and optional notes. Cards can be dragged anywhere and are meant to represent a single concept, project idea, or thought.

### Image Cards
Rectangular nodes that display an image (via URL or file upload) with an optional label. Useful for mood boards, reference screenshots, wireframes, or any visual inspiration you want to keep near related ideas.

### Connectors
Any two nodes (idea or image) can be linked by drawing a wire between their sockets. Sockets appear on hover at the top, right, bottom, and left edges of each card. Click a wire to remove it.

Connections are more than visual — they drive the physics behavior described below.

## Physics & Behavior

The canvas uses [Matter.js](https://brm.io/matter-js/) for real-time 2D physics simulation:

- **Gravitational attraction** — Connected nodes are joined by soft spring constraints that gently pull them closer together over time. Cards will drift toward their neighbors and settle into natural clusters.
- **Drag propagation** — When you drag a card, connected cards follow along through the spring constraints, creating a tangible sense of weight and interconnection.
- **Collision** — Cards collide with each other so they cluster without overlapping.
- **Settling** — After any movement, the physics engine runs until all motion dampens below a threshold, then sleeps to save resources.
- **Image spacing** — Connections involving image nodes use a longer rest length so images don't crowd their neighbors.

### Connection-Based Sizing

Cards grow based on how many connections they have. A highly-connected idea appears visibly larger than an isolated one, making important hub nodes stand out at a glance. The scale updates in real time with a smooth animation as wires are added or removed.

| Connections | Scale |
|-------------|-------|
| 0           | 1.0x  |
| 1           | 1.12x |
| 2           | 1.24x |
| 3           | 1.36x |
| 4           | 1.48x |
| 5+          | 1.60x |

## Navigation

- **Pan** — Click and drag on empty canvas space.
- **Zoom** — Scroll wheel, or use the +/− buttons in the bottom-right corner.
- **Zoom range** — 30% to 200%.

## CRUD Operations

- **New Idea** — Click the "New Idea" button. A modal opens for name and notes. The card spawns near the center of the current viewport.
- **New Image** — Click "Add Image". Provide a URL or upload a file. An optional label can be added.
- **Edit** — Hover over any card and click the pencil icon.
- **Delete** — Open the edit modal and click the trash button. Any connections to that node are removed automatically.

## Tech Stack

- **Layout & styling** — Tailwind CSS (browser build) + DaisyUI 5, lofi theme
- **Physics** — Matter.js 0.20 (zero-gravity world, spring constraints, rectangular collision bodies)
- **No build step** — Single HTML file, all dependencies loaded from CDN
