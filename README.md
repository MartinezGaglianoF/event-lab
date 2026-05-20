# EventLab

A tiny product-analytics playground for learning the **clone → branch → change → test → push → merge** workflow with Claude Code.

You fire mock events on one page and see them show up as charts and metrics on another. That's it — the point isn't the app, it's giving you something realistic to change.

## Quickstart

```bash
git clone https://github.com/MartinezGaglianoF/event-lab.git
cd event-lab
npm install
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)**. Click around `/track`, then check `/dashboard`.

Requires Node 20+.

## What's in here

```
event-lab/
├── app/
│   ├── layout.tsx         shared nav + page chrome
│   ├── page.tsx           landing page
│   ├── track/page.tsx     interactive page: buttons that fire events
│   └── dashboard/page.tsx dashboard: metrics + charts
├── components/
│   ├── EventButton.tsx
│   ├── MetricCard.tsx
│   ├── EventsByTypeChart.tsx
│   ├── EventsOverTimeChart.tsx
│   └── RecentEventsTable.tsx
└── lib/
    └── events.ts          event types + trackEvent / getEvents / clearEvents
```

Events are stored in your browser's `localStorage`, so there's no backend, no database, no signup. Refreshing the page keeps your events; clicking "Reset events" on `/track` clears them.

## Git glossary


| Term                  | What it means                                                                   |
| --------------------- | ------------------------------------------------------------------------------- |
| **repo**              | A folder of code tracked by git (this project)                                  |
| **clone**             | Download a copy of a repo to your laptop                                        |
| **branch**            | A parallel line of changes — yours doesn't affect anyone else's until you merge |
| **commit**            | A saved snapshot of your changes with a message                                 |
| **push**              | Upload your branch + commits to GitHub                                          |
| **PR** (pull request) | A proposal on GitHub to merge your branch into `main`                           |
| **main**              | The "real" version of the code. We're treating this as "prod"                   |


The full loop:

```
git checkout -b my-change          # create a branch
# edit some files
git status                          # see what changed
git add .                           # stage your changes
git commit -m "describe it"         # snapshot them
git push -u origin my-change        # upload your branch
# open PR on GitHub, get reviewed, merge to main
git checkout main && git pull       # sync your local copy with "prod"
```

## Change Menu

Pick **one** and ask Claude to help you scope and implement it. Each one mirrors a real client request.

> **Workflow tip:** Don't ask Claude to write code right away. Ask it to *read the relevant files and propose an approach first*. Discuss. Then ask it to implement. You'll learn way more.

### Tier 1 — full feature additions (30–40 min)

1. **Add full support for a new event type, end-to-end.** Pick something like "user added a payment method", "user shared content", or "user invited a teammate". You'll need to: define the event type in `lib/events.ts` with typed properties (e.g., `{ method: "card" | "paypal" }`), add a button on `/track` to fire it, verify it shows up on the dashboard. *Touches 3+ files.*
2. **Add a "Revenue over time" line chart.** Sums `purchase.total` per day. Make a new component (e.g., `components/RevenueOverTimeChart.tsx`) and wire it into `app/dashboard/page.tsx`. *Touches 2 files; requires reading event properties.*
3. **Add a date range filter to the dashboard.** Buttons: "Last 24h / 7d / 30d / All". All metric cards and charts respond to the selected range. *Touches 1–2 files; introduces React state.*

### Tier 2 — cross-cutting features (45–60 min)

1. **Add session tracking.** Generate a UUID on first visit, persist it in localStorage, attach it to every event. Add a "Unique sessions" metric and a "Sessions over time" chart.
2. **Add a conversion funnel visualization.** Compute and show: `product_view → add_to_cart → purchase` with drop-off percentages between stages.
3. **Add CSV export of events.** Button on dashboard → downloads a CSV. You'll need to decide how to handle nested properties (flatten? JSON-stringify?).

### Tier 3 — refactors & integrations (60+ min, consider pairing)

1. **Add i18n (English + Spanish) with `next-intl`.** Move every UI string into translation files, add a language switcher in the nav.
2. **Migrate event storage from localStorage to a Next.js API route.** Create `app/api/events/route.ts` (GET + POST), refactor `lib/events.ts` to call it. Everything becomes async.
3. **Add event validation with Zod.** Define a schema per event type. Reject invalid events with a clear error message.
4. **Add dark mode with persistence.** Sun/moon toggle in the nav. Use Tailwind's `dark:` variants. Persist the choice in localStorage. Apply on initial load (watch for "flash of wrong theme").

## Tips for working with Claude Code

- **Be specific about files.** "Read `lib/events.ts` and tell me how events are typed" is better than "how does this work?".
- **Scope before coding.** Ask "what files would you change?" before "write the code". This is where engineering judgment lives.
- **Test in the browser after every change.** Does the button appear? Does the dashboard update? Are there errors in the terminal where `npm run dev` is running?
- **When something breaks, share the error.** Copy the exact error message back to Claude. Don't guess.
- `**git diff` is your friend.** Before you commit, look at what changed. If you don't understand a change, ask Claude.

## Tech stack

- Next.js 16 + React 19 (App Router)
- TypeScript
- Tailwind CSS v4
- Recharts (for the charts)
- localStorage (for storage — no backend)

