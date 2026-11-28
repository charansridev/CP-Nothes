# Reading & Parsing TranscripTonic Transcripts

## File Format & Common Paths
- Google Meet / TranscripTonic exports are plain `.txt` files, typically located in `C:\Users\<user>\Downloads\TranscripTonic\Google Meet transcript-….txt` or attached under `.qoder/tmp/…/attachments/…`.
- Lines usually contain speaker names, timestamps, and speech-to-text captions.

## Complete Ingestion
- **Read the entire file.** Transcripts often exceed single-read line or byte limits (`800` lines / `46 KB`). Use `read_file` with `StartLine`/`EndLine` chunks until EOF, or delegate chunked reading to a `research` subagent.
- **Never stop early:** the core algorithms, complexity proofs, and homework problems are almost always in the final third of the session.

## Deduplication
- If the user provides multiple transcript files (e.g. a re-saved export or a `.qoder/tmp` mirror of a `Downloads\TranscripTonic` file), compare timestamps and content before merging so the same lecture segment is not processed twice.
- When speech-to-text mangles technical terms (e.g., "time complexity of O of n log n", "lower bound", "sieve of Eratosthenes"), normalize them against the user's manual notes.
