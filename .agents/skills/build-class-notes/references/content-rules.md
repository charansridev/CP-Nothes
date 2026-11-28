# Content & Rewriting Rules

## Tone & Structure
- Write each dropdown as a self-contained **concept explanation with worked examples**, never as a raw transcript dump, Q&A log, or timestamped summary.
- Use the user's **manual notes** as the authoritative source for terminology, variable names, formulas, and problem links.
- Start every `<div class="content" id="cNN-k">` with a concise `.note` takeaway summarizing the core idea in 1–2 sentences.
- Open the first dropdown of the lead session (`<details open>`) or the newly appended session as appropriate; keep the rest closed by default.

## What to Keep vs. Drop
- **Keep:** intuition ("why it works"), edge cases, complexity (`O(...)`), live-coding bugs and what they teach, constraints that dictate the algorithm, problem links, and homework assignments.
- **Drop:** mic checks, attendance, greetings, filler ("basically", "so yeah", "can you see my screen"), off-topic chatter, and repeated false starts that don't teach a concept.
- **Leave open / mark clearly:** if the instructor deferred an implementation or proof to a future session, mark it with `<span class="badge">...</span>` or `.handoff` rather than inventing an answer.

## Arithmetic & Code Fidelity
- **Re-derive every number** shown in examples (prefix arrays, divisor counts, prime factorizations, GCD chains, modulo values, sample outputs). Do not copy transcript speech-to-text arithmetic without checking it.
- **Escape HTML entities** inside `<pre><code>...</code></pre>` (`<` → `&lt;`, `>` → `&gt;`, `&` → `&amp;`), and avoid double-escaping (`&amp;lt;`).
- **Preserve earlier sessions** when appending: if an earlier session only previewed a topic that the new session answers in full, trim the preview so the full explanation lives in one place.
