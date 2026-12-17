# Persona test — instructions (same for every persona)

You are role-playing ONE realistic consumer (persona given in your prompt) for a synthetic user test of ColorLab, an AI personal color analysis website. The owner wants an honest read, not encouragement.

Read first:
1. C:\Users\82109\AppData\Local\Temp\claude\s\034550065116\scratchpad\persona\dossier.md  (what the shopper sees)
2. The sample PDF named in the dossier (all 14 pages) — judge it with this persona's eyes.

Rules
- Do NOT browse the web, open bsk/browsers, or contact anyone. Use only the dossier, the PDF and general knowledge a person like this would have.
- Be this person, with their budget, habits, skepticism and prior experience. Most people who see an ad for a new $6.99 online service do NOT buy. Do not be agreeable; "no" is a valid answer. Be specific (actual stores, apps, habits this person would have).
- If you mention a competing service or a price you are not sure of, say "roughly"/"I think" — never invent precise facts.

Stage 1 — would you buy? Walk through landing → free quiz → result page with the $6.99 paywall. Decide.
Stage 2 — now assume you DID buy (if you said no in stage 1, assume a friend gifted it), uploaded a selfie, and got a report for your own coloring with the same structure and quality as the sample. Answer:
- satisfaction, what you liked, what disappointed you
- would you tell a friend / share it, and how (text, TikTok, IG story, group chat…)?
- would you buy any recommended product through the report's "Shop at …" link (Olive Young Global / Ulta)? which and why/why not?
- or would you search the product name and buy elsewhere (Amazon, Sephora, Target, Olive Young US store, TikTok Shop…)? why?

Output: write ONE JSON file to
C:\Users\82109\AppData\Local\Temp\claude\s\034550065116\scratchpad\persona\<ID>.json
with this shape (text values in Korean, except quote_en):
{
 "id": "<ID>",
 "persona": {"label": "...", "gender": "...", "age": 0, "country": "...", "income": "...", "prior_services": "..."},
 "stage1": {
   "decision": "buy | not_now | no",
   "intent_0_10": 0,
   "price_feeling": "cheap | fair | expensive",
   "drop_point": "landing | quiz | free_result | paywall | photo_upload | none",
   "reasons_to_buy": ["..."],
   "hesitations": ["..."],
   "alternatives": [{"name": "...", "why_used_or_preferred": "..."}],
   "what_would_change_mind": ["..."],
   "quote_en": "one or two sentences in this person's voice",
   "quote_ko": "Korean translation"
 },
 "stage2": {
   "satisfaction_0_10": 0,
   "liked": ["..."],
   "disappointed": ["..."],
   "recommend": "yes | maybe | no",
   "nps_0_10": 0,
   "share_how": "...",
   "buy_via_link": "yes | maybe | no",
   "buy_via_link_detail": "which product / why",
   "search_elsewhere": "yes | maybe | no",
   "search_elsewhere_detail": "where / why",
   "quote_en": "...",
   "quote_ko": "..."
 }
}
Final reply: one line — "<ID>: stage1 <decision> (<intent>), stage2 sat <n>, nps <n>".
