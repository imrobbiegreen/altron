# Bills — Payment Tracker

The Bills page provides a visual overview of monthly bills and recurring subscriptions, designed to make it easy to see what's due, what's been paid, and how much you're spending.

## Bills Section

### Bill Stack

A stacked bar visualization where each bill is a horizontal block. Block height is proportional to the bill amount — larger bills take up more visual space. Unpaid bills render as solid dark blocks; paid bills become dashed outlines at reduced opacity.

Bills are sorted with unpaid items first (by amount descending), so the most urgent, most expensive bills are visually prominent.

### Details List

A sortable list view of all bills ordered by due date. Each row shows:
- Payee name
- Due date (day of month)
- Amount
- Paid/unpaid status with icon

Clicking any bill (in the stack or the list) opens a detail modal.

### Bill Modal

- Displays payee, amount, due date, and payment status
- Payment link field with an "Open" button to go directly to the provider's payment page
- Toggle button to mark a bill as paid or unpaid (auto-stamps the paid date)

### Header Totals

The top bar shows two figures:
- **Monthly Total** — sum of all bill amounts
- **Remaining** — sum of unpaid bills only

## Subscriptions Section

A grid of compact cards for recurring monthly subscriptions, displayed below the bills.

### Card Layout

Each card shows:
- **Name** on the left, vertically centered
- **Amount** on the right with `/mo` suffix, vertically centered
- **Day of month** in a black badge in the top-right corner (e.g. "3rd", "14th")

### Sorting

A dropdown filter sorts the subscription grid by:
- Amount (high to low)
- Amount (low to high)
- Date (1st to 31st)
- Date (31st to 1st)

Cards flow left-to-right, row by row, in a responsive grid (2–5 columns depending on viewport width).

### Monthly Total

Displayed next to the sort control, showing the combined cost of all subscriptions as `$XXX.XX/mo`.

## Data

Bills and subscriptions are stored as JavaScript arrays in the page. There is no backend — data resets on page reload.

## Tech Stack

- Tailwind CSS (browser build) + DaisyUI 5, lofi theme
- No build step — single HTML file, all dependencies from CDN
