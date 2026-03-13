// Seed data extracted from the original prototype HTML files.
// Inserted on first launch; user can clear via sidebar button.

function seedIfNeeded(db) {
  const seeded = db.prepare("SELECT value FROM settings WHERE key = 'seeded'").get();
  if (seeded) return;

  const txn = db.transaction(() => {
    seedTasks(db);
    seedBills(db);
    seedSubscriptions(db);
    seedTransactions(db);
    seedBraindump(db);
    seedProjects(db);
    seedIdeas(db);
    seedLeisure(db);
    seedArticles(db);
    db.prepare("INSERT INTO settings (key, value) VALUES ('seeded', '1')").run();
  });

  txn();
}

function seedTasks(db) {
  const stmt = db.prepare(`INSERT INTO tasks (name, bucket, status, due_month, due_day, email, notes, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`);
  const tasks = [
    ['Finalize Q2 budget proposal', 'Acme Corp', 'To Do', 'MAR', '31', '', 'Need sign-off from finance team before submitting.', 0],
    ['Design system audit', 'Globex Inc', 'To Do', 'APR', '03', '', '', 1],
    ['Client onboarding deck', 'Wayne Ent', 'To Do', 'APR', '07', '', 'Template is in the shared drive.', 2],
    ['API integration spec review', 'Stark Industries', 'To Do', 'APR', '10', '', '', 3],
    ['Waiting on legal review for NDA', 'Acme Corp', 'Waiting', 'MAR', '28', 'https://mail.google.com/thread/abc123', 'Sent to legal on 3/20. Follow up if no response by 3/27.', 4],
    ['Vendor pricing comparison', 'Initech', 'Waiting', 'APR', '05', '', 'Waiting for updated quotes from 2 vendors.', 5],
    ['Stakeholder feedback on wireframes', 'Globex Inc', 'Waiting', 'APR', '02', '', '', 6],
    ['Office relocation logistics', 'Umbrella Co', 'Paused', 'MAY', '15', '', 'On hold until lease negotiations complete.', 7],
    ['Rebrand microsite draft', 'Wayne Ent', 'Paused', 'APR', '20', '', 'Paused pending new brand guidelines.', 8],
    ['Ship analytics dashboard v1', 'Stark Industries', 'Done', 'MAR', '15', '', 'Launched on time. Monitoring for bugs.', 9],
    ['Quarterly town hall slides', 'Acme Corp', 'Done', 'MAR', '12', '', '', 10],
    ['Expense report submission', 'Initech', 'Done', 'MAR', '18', '', 'Approved and reimbursed.', 11],
  ];
  tasks.forEach(t => stmt.run(...t));
}

function seedBills(db) {
  const stmt = db.prepare(`INSERT INTO bills (payee, amount, due_day, link, paid, paid_on) VALUES (?, ?, ?, ?, ?, ?)`);
  const bills = [
    ['Mortgage', 2150, 1, 'https://example.com/mortgage', 1, '2026-03-01'],
    ['AT&T', 85, 5, 'https://example.com/att', 0, null],
    ['Electric', 140, 12, 'https://example.com/electric', 0, null],
    ['Utilities', 95, 15, 'https://example.com/utilities', 1, '2026-03-14'],
    ['T-Mobile', 170, 18, 'https://example.com/tmobile', 0, null],
    ['Progressive', 210, 22, 'https://example.com/progressive', 0, null],
  ];
  bills.forEach(b => stmt.run(...b));
}

function seedSubscriptions(db) {
  const stmt = db.prepare(`INSERT INTO subscriptions (name, amount, day_of_month) VALUES (?, ?, ?)`);
  const subs = [
    ['Netflix', 15.49, 3], ['Spotify', 10.99, 7], ['iCloud+', 2.99, 1],
    ['ChatGPT Plus', 20.00, 14], ['YouTube Premium', 13.99, 22], ['GitHub Copilot', 10.00, 10],
    ['Adobe CC', 54.99, 18], ['Notion', 8.00, 5], ['1Password', 4.99, 28], ['Disney+', 7.99, 12],
  ];
  subs.forEach(s => stmt.run(...s));
}

function seedTransactions(db) {
  const stmt = db.prepare(`INSERT INTO transactions (name, amount, date) VALUES (?, ?, ?)`);
  const txs = [
    ['Morning coffee', 5.50, '2026-03-12'], ['Grocery run', 67.23, '2026-03-12'], ['Gas station', 48.00, '2026-03-12'],
    ['Lunch with team', 18.75, '2026-03-11'], ['Amazon order', 34.99, '2026-03-11'], ['Parking meter', 3.00, '2026-03-11'], ['Dry cleaning', 22.00, '2026-03-11'],
    ['Coffee beans', 16.50, '2026-03-10'], ['Uber ride', 12.40, '2026-03-10'], ['Pharmacy', 8.99, '2026-03-10'],
    ['Movie tickets', 28.00, '2026-03-09'], ['Popcorn & drinks', 14.50, '2026-03-09'],
    ['Hardware store', 45.67, '2026-03-08'], ['Takeout dinner', 32.10, '2026-03-08'],
    ['Dog food', 54.99, '2026-03-07'], ['Vet visit copay', 35.00, '2026-03-07'],
    ['Bookstore', 19.95, '2026-03-06'], ['Smoothie', 8.50, '2026-03-06'],
    ['Online course', 29.99, '2026-03-05'], ['Lunch burrito', 11.25, '2026-03-05'],
    ['Target run', 73.42, '2026-03-04'], ['Coffee', 5.50, '2026-03-04'],
    ['Haircut', 40.00, '2026-03-03'], ['Spotify merch', 24.99, '2026-03-03'],
    ["Farmer's market", 31.00, '2026-03-02'], ['Wine', 18.00, '2026-03-02'],
    ['Brunch', 26.50, '2026-03-01'], ['Rideshare', 9.80, '2026-03-01'],
    ['Plant nursery', 22.00, '2026-02-28'], ['Dinner out', 55.00, '2026-02-27'],
  ];
  txs.forEach(t => stmt.run(...t));
}

function seedBraindump(db) {
  const noteStmt = db.prepare(`INSERT INTO braindump_notes (type, color, x, y, title, body, url, caption, link_url, link_title, description, youtube_url, headline_text) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
  const itemStmt = db.prepare(`INSERT INTO braindump_checklist_items (note_id, text, done, sort_order) VALUES (?, ?, ?, ?)`);

  // Text note
  let info = noteStmt.run('text', 'amber', 180, 120, 'App architecture thoughts', 'Consider moving to a micro-frontend approach. Each team owns a slice of the UI. Shared design system via npm package.', null, null, null, null, null, null, null);

  // Checklist
  info = noteStmt.run('checklist', 'pink', 520, 100, 'Weekend errands', null, null, null, null, null, null, null, null);
  let noteId = Number(info.lastInsertRowid);
  [['Groceries', 1], ['Pick up dry cleaning', 0], ['Return library books', 0], ['Oil change', 1]].forEach(([text, done], i) => {
    itemStmt.run(noteId, text, done, i);
  });

  // Text note 2
  noteStmt.run('text', 'blue', 200, 400, 'Book recommendation', 'Someone at lunch mentioned "Designing Data-Intensive Applications" by Martin Kleppmann. Supposed to be great for understanding distributed systems.', null, null, null, null, null, null, null);

  // Image
  noteStmt.run('image', 'green', 850, 120, null, null, 'https://picsum.photos/seed/whiteboard/400/300', 'Whiteboard sketch from standup', null, null, null, null, null);

  // Link
  noteStmt.run('link', 'purple', 540, 380, null, null, null, null, 'https://every-layout.dev', 'Every Layout', 'Relearn CSS layout — composable, resilient patterns.', null, null);

  // YouTube
  noteStmt.run('youtube', 'amber', 880, 420, null, null, null, null, null, null, null, 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', null);

  // Headlines
  noteStmt.run('headline', null, 140, 50, null, null, null, null, null, null, null, null, 'Work Stuff');
  noteStmt.run('headline', null, 140, 330, null, null, null, null, null, null, null, null, 'Personal');

  // Checklist 2
  info = noteStmt.run('checklist', 'green', 530, 560, 'Blog post outline', null, null, null, null, null, null, null, null);
  noteId = Number(info.lastInsertRowid);
  [['Intro hook', 1], ['Problem statement', 1], ['Solution walkthrough', 0], ['Code examples', 0], ['Conclusion + CTA', 0]].forEach(([text, done], i) => {
    itemStmt.run(noteId, text, done, i);
  });

  // Link 2
  noteStmt.run('link', 'blue', 180, 560, null, null, null, null, 'https://github.com/features/copilot', 'GitHub Copilot', 'AI pair programming tool — try it on the side project?', null, null);
}

function seedProjects(db) {
  const projStmt = db.prepare(`INSERT INTO projects (name, description, canvas_text) VALUES (?, ?, ?)`);
  const todoStmt = db.prepare(`INSERT INTO project_todos (project_id, task, status, sort_order) VALUES (?, ?, ?, ?)`);
  const imgStmt = db.prepare(`INSERT INTO project_images (project_id, url, sort_order) VALUES (?, ?, ?)`);
  const vidStmt = db.prepare(`INSERT INTO project_videos (project_id, url, sort_order) VALUES (?, ?, ?)`);
  const linkStmt = db.prepare(`INSERT INTO project_links (project_id, label, url, sort_order) VALUES (?, ?, ?, ?)`);

  // Project 1: Weather Station
  let info = projStmt.run('Weather Station', 'Raspberry Pi weather station with a web dashboard',
    'This project is a custom weather station built on a Raspberry Pi 4. It reads temperature, humidity, barometric pressure, and wind speed from a BME280 sensor and an anemometer. Data is stored in a local SQLite database and visualized through a lightweight web dashboard built with Flask and Chart.js.\n\nThe goal is to have a self-hosted, always-on weather monitor for the backyard that I can check from my phone. Eventually I want to add air quality (PM2.5) and a camera module for timelapse sky captures.');
  let pid = Number(info.lastInsertRowid);
  [['Wire up BME280 sensor to Pi GPIO', 'done'], ['Set up SQLite schema for readings', 'done'], ['Build Flask API endpoints', 'in-progress'], ['Design dashboard layout in Chart.js', 'in-progress'], ['Add wind speed sensor (anemometer)', 'todo'], ['Deploy on local network with Nginx', 'todo']].forEach(([task, status], i) => todoStmt.run(pid, task, status, i));
  ['https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=500&h=350&fit=crop', 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&h=350&fit=crop'].forEach((url, i) => imgStmt.run(pid, url, i));
  vidStmt.run(pid, 'https://www.youtube.com/embed/Pz4e1-MVpFE', 0);
  [['BME280 Datasheet', 'https://www.bosch-sensortec.com/products/environmental-sensors/humidity-sensors-bme280/'], ['Flask Quickstart', 'https://flask.palletsprojects.com/en/3.0.x/quickstart/'], ['Chart.js Docs', 'https://www.chartjs.org/docs/latest/']].forEach(([label, url], i) => linkStmt.run(pid, label, url, i));

  // Project 2: Recipe Scraper
  info = projStmt.run('Recipe Scraper', 'CLI tool that extracts recipes from any URL into markdown',
    "Tired of scrolling through 2000 words of life story before getting to a recipe. This is a Python CLI tool that takes any recipe URL and extracts the structured data (ingredients, steps, cook time) using JSON-LD, Microdata, and fallback heuristics.\n\nOutputs clean markdown files. The plan is to eventually pipe these into a personal recipe book site generated with Astro.");
  pid = Number(info.lastInsertRowid);
  [['Parse JSON-LD recipe schema', 'done'], ['Fallback to Microdata extraction', 'done'], ['Markdown output formatter', 'done'], ['Handle paginated recipe sites', 'in-progress'], ['Add nutritional info extraction', 'todo']].forEach(([task, status], i) => todoStmt.run(pid, task, status, i));
  ['https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=500&h=350&fit=crop', 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=350&fit=crop'].forEach((url, i) => imgStmt.run(pid, url, i));
  vidStmt.run(pid, 'https://www.youtube.com/embed/K2QBdEWfPgM', 0);
  [['Schema.org Recipe', 'https://schema.org/Recipe'], ['Astro Framework', 'https://astro.build/']].forEach(([label, url], i) => linkStmt.run(pid, label, url, i));

  // Project 3: Altron
  info = projStmt.run('Altron', 'This dashboard — a hub for managing life and work',
    "The meta-project. A personal operating system dashboard that consolidates work tasks, bills, leisure tracking, reading, project management, ideas, and brain dumps into a single clean interface.\n\nBuilt as a static HTML prototype with DaisyUI and Tailwind. No backend yet — the idea is to nail the UX first and then decide on persistence (maybe Supabase, maybe local-first with CRDTs).");
  pid = Number(info.lastInsertRowid);
  [['Work Tasks page with kanban columns', 'done'], ['Bills page with stack visualization', 'done'], ['Leisure page with streaming-style layout', 'done'], ['Reader page with markdown articles', 'done'], ['Personal Projects page (this one!)', 'in-progress'], ['Ideas page', 'todo'], ['Brain Dump page', 'todo']].forEach(([task, status], i) => todoStmt.run(pid, task, status, i));
  ['https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=350&fit=crop', 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=350&fit=crop'].forEach((url, i) => imgStmt.run(pid, url, i));
  [['DaisyUI Components', 'https://daisyui.com/components/'], ['Tailwind CSS', 'https://tailwindcss.com/'], ['Supabase', 'https://supabase.com/']].forEach(([label, url], i) => linkStmt.run(pid, label, url, i));

  // Project 4: Vinyl Tracker
  info = projStmt.run('Vinyl Tracker', 'App to catalog and rate my record collection',
    "I've been collecting vinyl for a few years and Discogs is fine but I want something more personal. This is a web app where I can catalog records, rate them, add listening notes, and track what I paid vs current value.\n\nThinking React + Supabase for this. Maybe integrate with the Discogs API for auto-populating album metadata and cover art.");
  pid = Number(info.lastInsertRowid);
  [['Design data model (albums, ratings, notes)', 'done'], ['Supabase project setup', 'done'], ['Discogs API integration for metadata', 'in-progress'], ['Album grid view with cover art', 'todo'], ['Detail page with rating and notes', 'todo']].forEach(([task, status], i) => todoStmt.run(pid, task, status, i));
  ['https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?w=500&h=350&fit=crop', 'https://images.unsplash.com/photo-1539375665275-f9de415ef9ac?w=500&h=350&fit=crop'].forEach((url, i) => imgStmt.run(pid, url, i));
  vidStmt.run(pid, 'https://www.youtube.com/embed/SxdOUGdseq4', 0);
  [['Discogs API', 'https://www.discogs.com/developers'], ['React Docs', 'https://react.dev/']].forEach(([label, url], i) => linkStmt.run(pid, label, url, i));
}

function seedIdeas(db) {
  const ideaStmt = db.prepare(`INSERT INTO ideas (name, notes, x, y) VALUES (?, ?, ?, ?)`);
  const imgStmt = db.prepare(`INSERT INTO idea_images (url, label, x, y, width) VALUES (?, ?, ?, ?, ?)`);
  const connStmt = db.prepare(`INSERT OR IGNORE INTO idea_connections (from_id, from_side, to_id, to_side) VALUES (?, ?, ?, ?)`);

  const ideas = [
    ['Habit tracker with streaks', 'Like GitHub contribution graph but for daily habits.', 200, 160],
    ['Neighborhood tool library', 'App to share power tools with neighbors.', 520, 100],
    ['Font pairing generator', 'AI-assisted font pairing suggestions with live preview.', 380, 340],
    ['Meal prep planner', 'Weekly meal planner that generates a grocery list.', 120, 450],
    ['Local event aggregator', 'Scrape local venues into a single feed.', 700, 280],
    ['Bookmark manager', 'Save URLs with auto-generated screenshots and summaries.', 550, 500],
    ['CLI pomodoro timer', 'Terminal-based pomodoro with desktop notifications.', 900, 150],
    ['Spotify playlist archiver', 'Snapshot playlists weekly to preserve songs.', 850, 420],
    ['Personal API', 'Single API that exposes data from all personal projects.', 180, 680],
    ['Home dashboard', 'Wall-mounted display: weather, calendar, bus times.', 650, 650],
  ];
  const ideaIds = [];
  ideas.forEach(([name, notes, x, y]) => {
    const info = ideaStmt.run(name, notes, x, y);
    ideaIds.push(Number(info.lastInsertRowid));
  });

  const imgs = [
    ['https://picsum.photos/seed/coding/300/200', 'Coding setup inspo', 1050, 200, 200],
    ['https://picsum.photos/seed/uxdesign/300/200', 'UX wireframe ref', 450, 620, 200],
  ];
  const imgIds = [];
  imgs.forEach(([url, label, x, y, width]) => {
    const info = imgStmt.run(url, label, x, y, width);
    imgIds.push(Number(info.lastInsertRowid));
  });

  // Connections reference original prototype IDs 1-12 (ideas 1-10, images 11-12)
  // Map to new DB IDs
  const allNodeIds = [...ideaIds, ...imgIds];
  const idMap = {};
  for (let i = 0; i < 12; i++) {
    idMap[i + 1] = allNodeIds[i];
  }

  const conns = [
    [1, 'right', 3, 'left'],
    [4, 'right', 3, 'bottom'],
    [9, 'top', 4, 'bottom'],
    [7, 'bottom', 5, 'top'],
    [11, 'left', 7, 'right'],
    [12, 'top', 6, 'bottom'],
  ];
  conns.forEach(([from, fromSide, to, toSide]) => {
    connStmt.run(idMap[from], fromSide, idMap[to], toSide);
  });
}

function seedLeisure(db) {
  const stmt = db.prepare(`INSERT INTO leisure_items (type, name, cover, link, notes, interest) VALUES (?, ?, ?, ?, ?, ?)`);
  const items = [
    ['movie', 'Dune: Part Two', 'https://image.tmdb.org/t/p/w400/8b8R8l88Qje9dn9OE8PY05Nez7C.jpg', 'https://www.imdb.com/title/tt15239678/', 'Sequel to Dune. Heard the visuals are incredible.', 5],
    ['movie', 'The Brutalist', 'https://image.tmdb.org/t/p/w400/zp5AEgWMFMmaBHiMfBxgiHOjIkv.jpg', 'https://www.imdb.com/title/tt22263560/', 'Adrien Brody. Architecture drama. 3.5 hours.', 4],
    ['movie', 'Past Lives', 'https://image.tmdb.org/t/p/w400/k3waqVXSnvCDWnHGQ0FcnWrGcSn.jpg', 'https://www.imdb.com/title/tt13238346/', 'A24 romance. Very well reviewed.', 3],
    ['show', 'Severance', 'https://image.tmdb.org/t/p/w400/pEAlFBME5EXEyCZ9kaJnspjMsAp.jpg', 'https://tv.apple.com/show/severance', 'Season 2 just dropped. Need to catch up.', 5],
    ['show', 'Shogun', 'https://image.tmdb.org/t/p/w400/7O4iVfOMQmdCSxhOg1WnzG1AgYT.jpg', 'https://www.imdb.com/title/tt2788316/', 'Historical epic. Everyone raving about it.', 4],
    ['show', 'The Bear', 'https://image.tmdb.org/t/p/w400/sHFlxaVRzOlEazIBqvIxmQGFBBH.jpg', 'https://www.imdb.com/title/tt14452776/', 'Kitchen drama. Stressful but good.', 3],
    ['show', 'Fallout', 'https://image.tmdb.org/t/p/w400/AnsSKR4SPG3UmOZnfEkEaIxQBGw.jpg', 'https://www.imdb.com/title/tt12637874/', 'Post-apocalyptic. Based on the games.', 4],
    ['book', 'Project Hail Mary', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1597695864i/54493401.jpg', 'https://www.goodreads.com/book/show/54493401', "Andy Weir sci-fi. Heard it's amazing.", 5],
    ['book', 'Tomorrow, and Tomorrow, and Tomorrow', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1651838581i/58784475.jpg', 'https://www.goodreads.com/book/show/58784475', 'About game developers. Beautifully written.', 4],
    ['book', 'The Three-Body Problem', 'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1415428227i/20518872.jpg', 'https://www.goodreads.com/book/show/20518872', 'Hard sci-fi. Chinese literature.', 3],
    ['game', 'Elden Ring', 'https://image.api.playstation.com/vulcan/ap/rnd/202110/2000/aGhopp3MHppi7kooGE2Dtt8C.jpg', 'https://store.steampowered.com/app/1245620', 'FromSoftware open-world RPG. Massive.', 5],
    ['game', "Baldur's Gate 3", 'https://image.api.playstation.com/vulcan/ap/rnd/202302/2321/3098481c9164bb5f33069b37e49fba1a572ceab7f5765204.jpg', 'https://store.steampowered.com/app/1086940', 'D&D RPG. Apparently outstanding.', 4],
    ['game', 'Hades II', 'https://image.api.playstation.com/vulcan/ap/rnd/202407/0218/0a0bdab41090c1085b1c4b54a77634f40add426bac195bed.jpg', 'https://store.steampowered.com/app/1145350', 'Roguelike sequel. Early access.', 3],
    ['youtube', 'The Art of Code', 'https://img.youtube.com/vi/6avJHaC3C2U/maxresdefault.jpg', 'https://www.youtube.com/watch?v=6avJHaC3C2U', 'Dylan Beattie. Creative coding talk — quines, fractals, rockstar.', 5],
    ['youtube', "Designing for the Web's Next Layer", 'https://img.youtube.com/vi/K2QBdEWfPgM/maxresdefault.jpg', 'https://www.youtube.com/watch?v=K2QBdEWfPgM', 'Great talk on spatial computing and web design.', 4],
    ['youtube', 'The Genius Behind F1 Aerodynamics', 'https://img.youtube.com/vi/MljngrXNmwY/maxresdefault.jpg', 'https://www.youtube.com/watch?v=MljngrXNmwY', 'Engineering Explained. Deep dive into downforce.', 4],
    ['youtube', 'How One Line of Code Almost Destroyed the Internet', 'https://img.youtube.com/vi/y73hyMP1v-o/maxresdefault.jpg', 'https://www.youtube.com/watch?v=y73hyMP1v-o', 'Fireship. Left-pad incident breakdown.', 3],
    ['youtube', 'Why Cities Are Broke', 'https://img.youtube.com/vi/7IsMeKl-Sv0/maxresdefault.jpg', 'https://www.youtube.com/watch?v=7IsMeKl-Sv0', 'Not Just Bikes. Urban planning and fiscal sustainability.', 5],
  ];
  items.forEach(i => stmt.run(...i));
}

function seedArticles(db) {
  const artStmt = db.prepare(`INSERT INTO articles (title, source, saved_at, status, content) VALUES (?, ?, ?, ?, ?)`);
  const hlStmt = db.prepare(`INSERT INTO highlights (article_id, text) VALUES (?, ?)`);

  const articles = [
    {
      title: 'The Case for Boring Technology',
      source: 'boringtechnology.club',
      saved_at: '2026-03-09',
      status: 'unread',
      highlights: [],
      content: `# The Case for Boring Technology

The point of this document is to help us think about technology choices. We want to make good choices, and we want to understand the tradeoffs.

## The Innovation Tokens Model

Let's say every company gets about three innovation tokens. You can spend these on doing something interesting — adopting a new database, using a new programming language, deploying a novel service architecture.

> "Boring" should not be conflated with "bad." There is a boring way to do almost everything, and that boring way is usually the best.

The way you use your innovation tokens matters a lot. If you choose to write your Ruby application on Postgres, and deploy it on AWS, those are all **boring choices**. You haven't spent any innovation tokens. You can now go do something genuinely novel.

![Server room infrastructure](https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop)

### Why This Matters

- Every new technology has a cost of understanding
- Operational knowledge is expensive and hard-won
- Integration points multiply complexity
- Most business problems don't require cutting-edge solutions

## The Decision Framework

Before adopting any new technology, ask:

1. **What problem does this solve?** Be specific and concrete.
2. **What are the operational costs?** Who will maintain it at 3am?
3. **Is there a boring alternative?** Usually there is, and it's fine.

The most successful engineering teams are the ones who understand that technology choice is not about what's *interesting* — it's about what's *appropriate*.

Here's a great talk by Dan McKinley on this very topic:

<iframe src="https://www.youtube.com/embed/Pz4e1-MVpFE" allowfullscreen></iframe>

## Conclusion

Pick the technology that lets you focus on your actual business problems. Pick the technology that your team already knows. Pick the technology that has a decade of production hardening. In other words: **pick boring technology**.

![Simple whiteboard architecture sketch](https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&h=400&fit=crop)`
    },
    {
      title: 'How to Build a Second Brain',
      source: 'fortelabs.com',
      saved_at: '2026-03-08',
      status: 'unread',
      highlights: [],
      content: `# How to Build a Second Brain

A Second Brain is a personal knowledge management system. It's a methodology for saving and systematically reminding us of the ideas, inspirations, insights, and connections we've gained through our experience.

![Organized notebook and desk setup](https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&h=400&fit=crop)

## The CODE Method

The system follows four steps:

1. **Capture** — Keep what resonates
2. **Organize** — Save for actionability
3. **Distill** — Find the essence
4. **Express** — Show your work

### Capture

Not everything is worth saving. You should only capture things that are:

- **Inspiring** — ideas that genuinely excite you
- **Useful** — information you'll need for current projects
- **Personal** — things connected to your own experience
- **Surprising** — things that challenge your existing understanding

> Your notes are not just a record of what you've consumed. They are a living, breathing representation of your thinking.

### Organize with PARA

PARA stands for:

- **Projects** — Short-term efforts with a deadline
- **Areas** — Long-term responsibilities
- **Resources** — Topics of ongoing interest
- **Archives** — Inactive items from the other categories

This is not a filing system. It's an action-oriented system. Everything is organized by *when* you'll use it, not *what* it is.

Tiago Forte explains the full methodology here:

<iframe src="https://www.youtube.com/embed/K-ssUVyfn5g" allowfullscreen></iframe>

## Progressive Summarization

The key technique is progressive summarization — distilling notes in layers over time:

1. Original full note
2. **Bold** the key passages
3. ==Highlight== the best of the bold
4. Write an executive summary
5. Remix into your own original work

Each layer makes the note more compressed and more useful. You never lose the original — you just add layers of distillation on top.

![Layers of notes and summaries](https://images.unsplash.com/photo-1456324504439-367cee3b3c32?w=800&h=400&fit=crop)

## Why It Works

The average person consumes **11 hours of media per day**. Without a system, almost all of that is lost. A Second Brain gives you a way to:

- Build on past thinking instead of starting from scratch
- Find connections between disparate ideas
- Create a body of work that compounds over time
- Free your mind from trying to remember everything`
    },
    {
      title: 'The Grug Brained Developer',
      source: 'grugbrain.dev',
      saved_at: '2026-03-07',
      status: 'read',
      highlights: ['complexity very very bad', 'say no to complexity', 'grug brain not big enough'],
      content: `# The Grug Brained Developer

A layman's guide to thinking the grug way.

![Caveman drawing on wall](https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&h=400&fit=crop)

## Introduction

grug brain developer not so smart, but grug brain developer program many long year and learn mass mass things from mass mass mass fail.

grug brain developer try collect all learning into one spot, help other grug brain developer avoid mass mass fail.

## Complexity

> complexity very very bad

given choice between complexity or one diff less diff line code, grug take mass less line code almost every mass time.

complexity is spirit world demon that enter codebase through well-meaning but ultimately unneeded abstraction.

### The Big Observation

grug note mass programming articles say "oh just add abstraction" or "if you just use pattern X" — but grug notice mass mass complexity come from too much abstraction, not too little.

**say no to complexity.** this is number one grug brain developer skill. more say no, more good code be.

### Testing

grug love test. test is friend. test tell grug when grug make mass diff mistake. grug brain not big enough to mass hold diff everything in head, so test do holding for grug.

But grug also know: too many test is also bad. test that test implementation detail, not behavior — that is bad test. when grug refactor, bad test break even though behavior same. grug mass mass mass not like.

## Tools

grug use simple tool:

- text editor (good one)
- terminal
- version control (git)
- maybe container thing
- simple deploy

grug not need mass mass kubernetes yaml file. grug deploy simple way, grug sleep at night.

Watch a talk about simplicity in software:

<iframe src="https://www.youtube.com/embed/SxdOUGdseq4" allowfullscreen></iframe>

## Conclusion

grug say: keep it simple. you not mass mass smart. none of us mass mass smart. write simple code, write good test, go mass home and mass mass enjoy mass life.`
    },
    {
      title: 'Taste is Eating Silicon Valley',
      source: 'are.na',
      saved_at: '2026-03-05',
      status: 'read',
      highlights: ['Taste is the new moat', 'the ability to choose well is the ultimate skill'],
      content: `# Taste is Eating Silicon Valley

For decades, Silicon Valley has operated under a simple premise: **technology wins**. Build the fastest algorithm, scale the biggest infrastructure, optimize the deepest funnel — and you win.

But something has shifted.

![Minimal design workspace](https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=400&fit=crop)

## The Taste Premium

In a world where AI can generate anything, the ability to *choose well* is the ultimate skill. Taste — the ability to discern quality, to curate, to know what to leave out — has become the scarcest resource in technology.

> The best products are not the ones with the most features. They're the ones where someone had the courage to say no.

Consider the difference between:

- A product that does everything adequately
- A product that does one thing beautifully

Users are choosing the latter. Every time.

### Why Now?

Several forces are converging:

1. **AI commoditizes execution.** When anyone can build anything, *what* you build matters more than *how*.
2. **Attention is maxed out.** People physically cannot process more information. Curation becomes more valuable than creation.
3. **Design literacy is rising.** Users have been trained by the best — Apple, Linear, Arc — to expect exceptional craft.

![Clean product design on a screen](https://images.unsplash.com/photo-1545235617-9465d2a55698?w=800&h=400&fit=crop)

## What Taste Looks Like in Practice

Taste is not about aesthetics alone. It's about:

- **Knowing your audience** deeply enough to anticipate needs
- **Editing ruthlessly** — removing good things to make room for great things
- **Sweating the details** that most people won't consciously notice but will *feel*
- **Having a point of view** and being willing to alienate some users to delight others

## The Implication

The next wave of great companies will be built by people who can taste the difference. Not just engineers. Not just designers. People with **judgment**.

The tools are free. The APIs are open. The infrastructure is cheap. What's expensive is knowing what to build and how it should feel.

**Taste is the new moat.**`
    },
    {
      title: 'Write Code Every Day',
      source: 'johnresig.com',
      saved_at: '2026-02-28',
      status: 'archived',
      highlights: ['side projects are easily the things that suffer the most'],
      content: `# Write Code Every Day

Last fall I was in a bit of a funk. I had many projects I wanted to work on but wasn't making progress on any of them.

![Laptop with code on screen at night](https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=400&fit=crop)

## The Problem

**side projects are easily the things that suffer the most.** When you have a full-time job, side projects get squeezed into evenings and weekends. And those times are exactly when you're least motivated.

I'd work in long bursts — a full weekend here, an evening there — but then go days or weeks without touching the code.

## The Rules

I set some rules for myself:

1. I must write code every day. I can write docs, or blog posts, or other things — but it must be in addition to code.
2. It must be useful code. No refactoring, no code formatting. It has to be meaningful.
3. It must be done before midnight.
4. It must be open source, on GitHub.

## What Happened

The change was dramatic. Within a few weeks:

- My side projects started making real progress
- I got better at breaking work into small chunks
- I learned to context-switch more efficiently
- I stopped over-planning and started doing
- I became less precious about perfect code

The streak lasted **170 days**. During that time, I shipped more side project code than I had in the entire previous year.

John Resig's talk on productivity and open source:

<iframe src="https://www.youtube.com/embed/KlIVLHvPkkk" allowfullscreen></iframe>

### The Key Insight

The most important thing wasn't the volume of code. It was the **consistency**. When you code every day, the startup cost disappears. You remember where you left off. The code is fresh in your mind. You can make meaningful progress in 30 minutes because you're not spending 20 of those minutes figuring out what you were doing.

![GitHub contribution graph](https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=800&h=400&fit=crop)

## A Warning

This approach isn't for everyone, and it's not sustainable forever. Burnout is real. But as a technique for pushing through a creative block or building momentum on a stalled project, it's remarkably effective.`
    },
  ];

  articles.forEach(a => {
    const info = artStmt.run(a.title, a.source, a.saved_at, a.status, a.content);
    const articleId = Number(info.lastInsertRowid);
    a.highlights.forEach(text => hlStmt.run(articleId, text));
  });
}

module.exports = { seedIfNeeded };
