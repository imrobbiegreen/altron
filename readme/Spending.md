# Spending — Daily Transaction Tracker

The Spending page displays a 14-day timeline of daily transactions in a column-per-day layout, making it easy to see spending patterns at a glance.

## Day Columns

Each day is a vertical card showing:

- **Date badge** — month abbreviation and day number in a compact black square
- **Day name** — full weekday name in bold uppercase
- **Transaction rows** — each row has the item name on the left and amount on the right
- **Daily total** — sum of all transactions for that day, shown at the bottom

The 14 most recent days are displayed left-to-right, with today on the far left. The layout scrolls horizontally.

## Adding Transactions

Each day column has an inline "Add" trigger at the bottom of the transaction list. Clicking it expands into an inline form with:

- Name text input
- Amount number input

Press **Enter** on the amount field to save (or **Tab** from name to amount, then Enter). Press **Escape** to cancel. Blurring the amount field also saves.

## Header Stats

The top bar shows two summary figures:

- **This Week** — total spending for the last 7 days
- **Daily Avg** — average spending per day (only counting days that had transactions)

## Data

Transactions are stored as a JavaScript array in the page. There is no backend — data resets on page reload.

## Tech Stack

- Tailwind CSS (browser build) + DaisyUI 5, lofi theme
- No build step — single HTML file, all dependencies from CDN
