# EventForge Triad — three AI agents plan your event, and one of them argues back

**Problem in one sentence:** Planning an event means juggling schedule, budget and tasks where mistakes are easy to miss — EventForge Triad turns four inputs (event type, date, budget, guests) into a checked, costed, scheduled plan in under a minute.

**The twist:** most planners hand you a first draft. EventForge Triad's third agent, the Devil's Advocate, *rejects* flawed drafts in public — over-budget catering, a July outdoor wedding with no rain plan, a date too close for vendor tasks — and forces a revised v2 plan. The rejection log is the product, not a footnote.

Built solo by Swarnnim Agnihotri for **PromptWars x Syntax Squad** (Hack2Skill), 9 Dec 2026. Problem: "event manager ai".

- **Live app:** https://eventforge-triad.web.app
- **Repository:** https://github.com/swarnnim/eventforge-triad

## Demo

![EventForge Triad — Wedding preset, final v2 plan](screenshots/demo-wedding.png)

![EventForge Triad — landing and agent pipeline](screenshots/landing.png)

Try it: click **Wedding · 300 guests**, then **Run the Triad**. Watch the Devil's Advocate send the first draft back (monsoon risk + catering share), then approve the revised v2 plan.

## How the three agents work

1. **Mastermind** — breaks the event into workstreams and assigns every task an owner (You, Vendor, Venue, Volunteer) with a deadline relative to the event date.
2. **Workhorse** — completes each step: a minute-by-minute run-of-show for event day, a budget split (Venue, Catering, Decor, Entertainment, Logistics, Contingency) that sums *exactly* to your total, and a grouped checklist with live progress.
3. **Devil's Advocate** — audits the draft against hard constraints and sends it back with a visible rejection log (flaw, severity, fix applied): per-guest budget floors per event type, Indian monsoon months (June–September) for outdoor events, catering share vs guest count, and sub-7-day lead times. The Workhorse revises; the final plan is marked **v2 — Revised after Audit**. If the brief is mathematically infeasible (tiny budget, huge guest count), it scales the plan to a feasible guest count instead of printing fake numbers.

Plus: three one-click presets, a risk radar, working Copy Plan / Print, and an in-page **Self-tests** panel.

## Edge cases, handled visibly

| Edge case | What happens |
|---|---|
| Past date / empty inputs | Inline validation, no crash (Self-test 1) |
| Zero or negative budget/guests | Rejected with a helpful message (Self-test 2) |
| ₹50,000 budget, 1,000 guests | Devil's Advocate flags infeasibility, scales to a feasible plan, budget still sums exactly (Self-test 3) |

## Prompts Used

100% of the code was generated with Google Gemini during the event window. Every prompt is logged verbatim, with a one-line why, in [PROMPTS.md](PROMPTS.md). Prompt shape: role + constraints + output contract + three named edge cases.

## How to run

No build step, no API keys. Open `index.html` in any modern browser, or serve the folder:

```bash
npx serve .
```

## Decisions note (trade-offs under time pressure)

- **Deterministic client-side agents over a live LLM call:** the same inputs always produce the same plan, the demo can never fail on a missing API key or rate limit, and every number is auditable — the trade-off is rule-based reasoning instead of free-form generation, made visible through the rejection log.
- **Single file, zero dependencies:** one `index.html` deploys anywhere static in seconds and keeps the repo far under the 10 MB limit; the cost is a longer file, mitigated with clear sections.
- **Exact-sum budget math:** category amounts are reconciled to the rupee against the user's total (largest-remainder rounding), because a budget that doesn't add up is the exact mistake the problem calls out.
- **Security by construction:** all user input is rendered with `textContent` (zero `innerHTML` in the codebase), so event names can't inject markup.
- **Accessibility as a feature, not a patch:** labelled inputs, `aria-live` agent status, visible focus, and a self-test panel that proves the edge cases on the page itself.

## Tech

Vanilla HTML/CSS/JS, one file, no CDN, no tracking. INR formatting via `toLocaleString('en-IN')`. Deployed on Firebase Hosting (Google Cloud, free Spark plan) at https://eventforge-triad.web.app. Tests: `node tests.mjs` (zero dependencies, 7/7 checks) plus the in-page Self-tests panel (3/3).

---

*PromptWars x Syntax Squad · Hack2Skill · Built with Google Gemini · #PromptWars #Hack2skill*
