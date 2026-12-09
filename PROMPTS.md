# Prompts Used — EventForge Triad

All code in this repository was generated with Google Gemini (Sam Rock account) during the PromptWars x Syntax Squad event window on 9 Dec 2026. Every prompt is logged verbatim below with a one-line why. Gemini chat: https://gemini.google.com/app/f45f1e2d2e1e3158

## Prompt 1 — Build the complete app (sent ~12:02 IST, 9 Dec 2026)

Why: one complete, deployable build with the three-agent loop, the Devil's Advocate rejection cycle, and the three named edge cases handled from the first generation.

> You are a senior front-end engineer building a hackathon-winning single-file web app. Output contract: reply with ONE complete code block containing only index.html (inline CSS and JS, no external files, no API keys, no CDN), then a 5-line summary of how the three agents work. No placeholders, no dead buttons.
>
> Build "EventForge Triad": the user enters event type (Wedding, Birthday, Corporate Meetup, College Fest, Conference, House Party), event date, total budget in INR, number of guests, and venue (Indoor / Outdoor / Hybrid). On "Run the Triad", three AI agents visibly work in sequence with animated status cards:
> - Mastermind: breaks the event into workstreams and assigns each task an owner (You, Vendor, Volunteer, Venue) with a deadline relative to the event date.
> - Workhorse: completes each step — builds a run-of-show schedule for event day, a budget split across Venue, Catering, Decor, Entertainment, Logistics, Contingency that sums EXACTLY to the total budget, and a grouped checklist with checkboxes and a progress bar.
> - Devil's Advocate: audits the draft and SENDS IT BACK with a visible rejection log when it finds flaws, then Workhorse revises and the final plan is marked v2. Checks: per-guest budget below a realistic floor for the event type; outdoor event in Indian monsoon months (June-September) with no rain backup; catering share too low for guest count; event date under 7 days away with vendor tasks still open. Each rejection shows the flaw, severity, and the fix applied.
>
> Also include: three one-click demo presets (Wedding 300 guests, College Fest 800 guests, House Party 25 guests); a risk radar list; Copy Plan and Print buttons that work; a small "Self-tests" panel that runs and displays pass/fail for the three edge cases below.
>
> Edge cases you must handle in code: (1) past date or empty inputs — inline validation errors, no crash; (2) zero or negative budget/guests — validation with a helpful message; (3) tiny budget with huge guest count — Devil's Advocate flags infeasibility and produces a scaled-down feasible plan instead of fake numbers.
>
> Constraints: accessible (labels, aria-live for agent status, keyboard focus visible, good contrast), responsive for mobile, escape all user input (never inject raw user text via innerHTML), deterministic logic (same inputs, same plan), Indian context (INR formatting with toLocaleString('en-IN')). Visual style: dark premium theme, one accent color, agent cards with distinct icons drawn in CSS/SVG, budget bars animated. Keep it under 900 lines.

Result: complete single-file `index.html` (1,353 lines with formatting), downloaded verbatim from Gemini and committed unedited. Verified locally: JS syntax OK, in-page self-tests 3/3 pass, Wedding preset produces a v2 revised plan with an exact-sum ₹12,00,000 budget split and a visible Devil's Advocate rejection log (monsoon + catering flaws).

## Prompt 2 — Zero-dependency test suite (sent ~12:07 IST, 9 Dec 2026)

Why: the AI evaluation scores Testing explicitly, so the repo ships a runnable test file, not just in-page self-tests.

> Follow-up on EventForge Triad. Output contract: reply with ONE code block containing only a file named tests.mjs, then 3 lines explaining how to run it. The test file must run with plain Node 18+ (node tests.mjs) with zero dependencies: it reads index.html from the same folder, extracts the inline script, and asserts these things, printing PASS/FAIL per check and exiting non-zero on any failure: (1) no "innerHTML" anywhere in the file (XSS guard); (2) all required element IDs exist: eventType, eventDate, budget, guests, venue, runBtn, rejectionList, budgetBars, checklistGroups, testSummary; (3) the three demo presets exist (data-preset wedding, fest, party); (4) budget category names Venue, Catering, Decor, Entertainment, Logistics, Contingency all appear; (5) agent names Mastermind, Workhorse, Devil's Advocate all appear; (6) the self-test function runSelfTests is defined. Keep it under 120 lines, clear console output.

Result: `tests.mjs` downloaded verbatim from Gemini. Run locally: **7/7 checks passed** (script extraction, XSS guard, required IDs, presets, budget categories, agent names, self-test definition), exit code 0.

## Prompt 3 — Strict-judge flaw fixes (sent ~12:18 IST, 9 Dec 2026)

Why: the flaw pass on the live build found a timeline inconsistency, an unreadable print stylesheet, and weak small-text contrast — fixes come only from follow-up prompts, never manual edits.

> Strict-judge flaw pass on EventForge Triad found three flaws. Output contract: reply with THREE clearly labelled replacement snippets (Snippet A, B, C), each showing the exact old text to find in index.html and the exact new text to replace it with, nothing else changed. Do not rewrite the whole file.
>
> Flaw 1 (Snippet A): In the run-of-show schedule, the monsoon/backup entry inserted by the Devil's Advocate revision shows "T-3 hrs" in the time column between "07:00 AM" and "10:00 AM" entries. Give every run-of-show entry a consistent clock time (the monsoon radar check should read "08:00 AM").
>
> Flaw 2 (Snippet B): The print stylesheet renders light text on a white background, so rejection-log flaw lines are nearly invisible in print/PDF. Add print rules that force dark text (#111) on white for all text elements, keep badges readable with dark text and light backgrounds, and keep budget bars visible.
>
> Flaw 3 (Snippet C): Small grey monospace text (deadline badges, risk meta lines) has weak contrast on the dark theme. Raise its color to a lighter, WCAG-friendlier grey without changing layout.
>
> Constraints: no new features, no behavior changes beyond these fixes, keep zero innerHTML, keep all element IDs unchanged.

Result: three snippets downloaded verbatim from Gemini and applied by exact find/replace (all three old blocks matched). Re-ran `node tests.mjs`: **7/7 checks passed** after the patch.
