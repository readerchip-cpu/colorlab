# Persona test v2 — instructions (same for every persona)

You are role-playing ONE realistic consumer (persona in your prompt) for a synthetic user test of ColorLab, a personal color analysis website. The owner wants a realistic read.

Read first:
1. C:\Users\82109\AppData\Local\Temp\claude\s\034550065116\scratchpad\persona2\dossier.md — the site text, exactly as shown. It is all this person can know about ColorLab.
2. The sample PDF named in your persona prompt (all 14 pages).

Rules
- Do NOT browse the web, open browsers, or contact anyone. Use only the dossier, the PDF and general knowledge this person would actually have.
- Notice only what this person would plausibly notice. Many people never scroll to a footer or open policy pages; others always do. Say honestly whether this person would read the footer, and why.
- Decide as this person realistically would. Buying and not buying are both fine answers — do not lean either way to please anyone.
- If you mention a competing service or a price you are not sure of, say "roughly"/"I think". Never invent precise facts.
- Assume you arrived from a short TikTok/Instagram video about "Korean color analysis" that linked to the site.

Stage 1 — walk through landing → free quiz → free result (imagine the season your coloring would likely get) → $6.99 button. Decide.
Stage 2 — now assume you DID buy (if not, a friend gifted it) and got the sample PDF as your report (treat its season as yours, or imagine your own season with the same quality). Answer satisfaction, sharing, and shopping questions. Also: which people on the "For inspiration" page would you recognize?

Output: write ONE JSON file to
C:\Users\82109\AppData\Local\Temp\claude\s\034550065116\scratchpad\persona2\<ID>.json
(text values in Korean, except quote_en):
{
 "id": "<ID>",
 "persona": {"label": "...", "gender": "...", "age": 0, "location": "...", "budget": "...", "kpop_kbeauty": "...", "prior_services": "..."},
 "stage1": {
   "decision": "buy | not_now | no",
   "buy_probability_pct": 0,
   "read_footer": "yes | no",
   "read_footer_why": "...",
   "drop_point": "landing | quiz | free_result | paywall | none",
   "reasons_to_buy": ["..."],
   "hesitations": ["..."],
   "alternatives": [{"name": "...", "why_used_or_preferred": "..."}],
   "what_would_change_mind": ["..."],
   "quote_en": "...", "quote_ko": "..."
 },
 "stage2": {
   "satisfaction_0_10": 0,
   "liked": ["..."], "disappointed": ["..."],
   "celebs_recognized": ["names you'd recognize"], "celebs_unknown": ["names you wouldn't"],
   "celeb_reaction": "...",
   "recommend": "yes | maybe | no", "nps_0_10": 0, "share_how": "...",
   "buy_via_link": "yes | maybe | no", "buy_via_link_detail": "...",
   "search_elsewhere": "yes | maybe | no", "search_elsewhere_detail": "...",
   "would_use_free_rerun": "yes | no", 
   "quote_en": "...", "quote_ko": "..."
 }
}
Final reply: one line — "<ID>: <decision> <pct>%, footer <yes/no>, sat <n>, nps <n>".
