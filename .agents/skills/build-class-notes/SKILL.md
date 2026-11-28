---
name: build-class-notes
description: >-
  Turn competitive-programming class material — Google Meet / TranscripTonic transcripts plus
  the user's manual session notes — into one dark, fully offline, single-file HTML notes page
  where every concept is a native <details> dropdown. Use when the user attaches or names
  transcript .txt files, pastes their class notes, or asks for a class-notes / lecture-notes
  website they can open locally. Also use to append a new session to an existing notes page, or
  to rewrite transcript bullets as explained concepts with worked examples.
---

# Build class notes page

## Overview

Convert raw class recordings into a personal study site: one local HTML file, hardcoded notes, no uploads, no backend, no JavaScript. Each concept becomes an expandable dropdown written as an explanation with worked examples — never as a transcript dump.

## Inputs to collect

The user normally supplies two things, often in the same message:

- **Manual notes** — their own condensed session notes with the authoritative terminology, formulas, and problem links. Treat these as the source of truth for names and notation.
- **Transcript files** — usually `C:\Users\<you>\Downloads\TranscripTonic\Google Meet transcript-….txt`, sometimes also mirrored into a `.qoder/tmp/…/attachments/…` path.

If neither is present, ask for the session's manual notes plus the transcript paths. Do not write a notes page from a lecture you were not given.

## Workflow

1. **Ingest every source completely.** See [references/transcripts.md](./references/transcripts.md) for the file format, the size limits that break `read_file`, and how to dedupe double-saved transcripts. Partial reading is the most common failure — the technical material is usually in the last third.
2. **Plan dropdowns by concept, not by file or timestamp.** Group all sources under topic headings. Expect roughly 8–15 dropdowns per session.
3. **Create the page** from [assets/template.html](./assets/template.html) into the project root as `index.html`. The template carries the full dark palette, the accordion CSS, and the offline guarantees. Do not rewrite that CSS.
4. **Write the content** using the snippets in [assets/section-anatomy.html](./assets/section-anatomy.html), applying [references/content-rules.md](./references/content-rules.md). Open the first dropdown by default (`<details open>`).
5. **Re-derive every number** shown in an example before publishing it (divisor counts, factorization chains, GCD chains, sample answers). Recompute, do not trust the transcript's arithmetic.
6. **Validate.** Run `node .agents/skills/build-class-notes/scripts/check_page.mjs index.html` — it checks tag balance, leftover placeholders, JS/remote-asset leaks, and double-escaped entities. Fix until it passes.
7. **Verify in the browser.** Open the `file:///` URL, load console messages (must be empty), and expand at least one new dropdown to confirm rendering. Where a screenshot is unavailable, use the accessibility snapshot or evaluate DOM state.
8. **Report** the file path, the list of dropdowns, and any content deliberately left open because the class did not finish it.

## Appending a later session

When the page already exists: read it first, then add a new `<section class="session">` block after the existing `</section>` — its own date line, `<h2>`, subtitle, and a nested `<div class="notes">`. Preserve earlier content untouched, and trim any earlier section that only previewed what the new session now fully answers, so the answer appears exactly once. If the page has the session sidebar, update it too — see below.

## Session navigation

Pages may carry a right-hand session rail. It is pure CSS; keep it that way.

- **Layout:** `.layout` is a grid `minmax(0,1fr) var(--rail-w)`. The `<aside class="sidenav">` comes before `<main>` in the DOM so it is early in tab order; `grid-column: 2` on the aside and `grid-column: 1` on `main` keep it visually on the right.
- **Per-session hue:** `--sNN` in `:root`, `#session-NN { --accent: var(--sNN) }`, and `.pill-NN, .nav-NN { --hue: var(--sNN) }`.
- **Targets:** every dropdown's inner `<div class="content">` gets `id="cNN-k"`. Nav links point at those, never at the `<details>` — fragment navigation to a node inside a closed `<details>` opens it, while targeting the `<details>` itself does not.
- **Scroll spy:** `view-timeline-name: --sNN` on each section, `timeline-scope` on `body` (not on `.layout`, or the mobile drawer cannot see the names), `view-timeline-inset: 25% 75%` to collapse the scrollport to a probe line, and `animation-range: cover -36px cover calc(100% + 36px)` — the `±36px` absorbs the `72px` inter-session margin. Do not use `contain`: it never activates for a section shorter than the viewport. Keep `animation-fill-mode: none`.
- **Narrow screens (≤1180px):** the rail hides, the pills move into the topbar (`.pills--bar`), and a `:target` drawer (`#session-menu`, opened by `.navfab-open`, dismissed via the scrim to `#nav-closed`) holds the concept tree. Both anchors are `position: fixed` so targeting them never scrolls the page, and picking any link moves the hash off `#session-menu`, closing the drawer automatically. A `<details>` drawer cannot do this without JS.
- **When adding a session:** add `id="session-NN"`, id its content divs, add a `--sNN` hue, a pill and a `<details class="nav-group nav-NN">` to both the rail and the drawer, a `view-timeline-name` plus the two scroll-spy selector lists, and update the `.sidenav-meta` / `.nav-foot` counts.

## Page conventions

- **Dark palette, CSS custom properties:** background `#07090d`, surface `#10131a`, border `#29313f`, text `#f2f5fa`, muted `#9aa5b6`, violet accent `#a78bfa`, blue `#60a5fa`, green `#34d399`. Purple radial glows over the base; no light mode.
- **Components:** `.note` takeaway, `.example`, `.why`, `.formula`, `.table-wrap > table`, `pre > code`, `.links > .link-block`, `.badge` for `HOMEWORK` / `in progress`.
- **Native accordions only** — `<details>`/`<summary>` with the marker hidden and a rotating `+`. Zero JavaScript, so the page works with scripting disabled.
- **Responsive** at `1180px`: rail → topbar pills + concept drawer. At `680px`: tighten padding. At `560px`: drop the brand wordmark.
- **Escape** `<`, `>`, `&` inside code blocks as `&lt;`, `&gt;`, `&amp;`.

## Notes-page boundaries

Keep it local and hardcoded: no analytics, no uploads, no transcript storage, no build step, no `README`. The user's privacy requirement — transcripts never leave the machine — is part of the spec, not an optimization.

## Resources

- [assets/template.html](./assets/template.html) — start every page from this; contains the complete stylesheet and layout shell.
- [assets/section-anatomy.html](./assets/section-anatomy.html) — copy-paste markup for dropdowns, examples, tables, session dividers.
- [references/content-rules.md](./references/content-rules.md) — how to rewrite transcript material; what to drop; fidelity rules.
- [references/transcripts.md](./references/transcripts.md) — parsing TranscripTonic exports, chunked reads, dedupe, subagent use.
- [scripts/check_page.mjs](./scripts/check_page.mjs) — static validator; run before telling the user the page is done.
