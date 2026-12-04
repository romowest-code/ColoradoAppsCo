# Short-form video playbook (learned building C-Money videos — apply to AI for the Rest of Us)

Brand: "AI for the Rest of Us" with Mike — real tasks done with AI, plain English, no hype, for
non-technical people. Site: https://ai-rest-of-us.app. Long-form walkthroughs live on YouTube; short
clips drive people to them. Read this repo's docs for current series, tone and past posts before
writing anything. Never invent results, prices, or tool features — test it yourself or quote the
tool's own page.

## Rules
- Nothing posts until Mike approves it. Send him the mp4 + caption + post time first.
- Report to Mike's dashboard (see global CLAUDE.md): brand "AI for the Rest of Us", clip report at
  render, approval and each Postproxy post; activity events for opened / blocked on Mike / closed.
- Never print secrets. Blur anything private in screen recordings: emails, account names, API keys,
  chat history in sidebars, addresses, order/payment details, other people's names — check
  transition frames too.
- Don't use other companies' logos as graphics; naming tools in text and showing their real UI
  while demoing is fine. No movie/TV/copyrighted footage or music.
- Disclose any sponsorship or affiliate link. Be honest about what didn't work (e.g. "the store's
  site blocked the AI, so I switched to Instacart") — that's part of the brand.

## Format that works (Shorts ~20–45s, 1080x1920)
1. First frame = the topic in BIG bold text, centered, in a brand-color bubble ("AI DID MY GROCERY
   SHOPPING", "FREE AI IN 3 STEPS"), held ~2–3s then faded. Most people watch muted — the first
   frame must say what the video is about without sound.
2. Hook within 3s (viewers leave at ~3s): the result or the surprise first ("$70, zero aisles"),
   then how. Motion on screen from frame one.
3. Middle: the real screen — the prompt being typed, the AI answering, the result. Short burned-in
   captions (2–5 words) timed to the words. Zoom/crop into the part that matters; phone screens
   should fill the frame.
4. End card: "Full walkthrough on YouTube / ai-rest-of-us.app".

Script shape: everyday task → what I asked the AI (the actual prompt) → what happened (including
what broke) → result → where to watch the full video. One task per Short.

## Content mix
- One real everyday task done with AI (shopping, meal planning, a letter, a budget, fixing a
  computer problem). The more normal the task, the better.
- "Get it in 3 steps" setup Shorts for a free tool.
- Copy-paste prompts: show the exact prompt on screen; put it in the caption/description too.
- Cut 3–5 Shorts from every long YouTube walkthrough (best moment, the fail, the result, the setup).
- Opinion/explainer for LinkedIn (longer text post, numbered list, a question at the end) and a short
  X thread with the hook in the first post.

Captions: every caption states the outcome (time saved, money saved, task done) with a concrete
result — only real numbers from Mike's own test (e.g. "about $70, ~10 minutes"). If there's no
number, ask, or state the outcome without one. Plain English, 3–5 hashtags, include
#AIfortheRestofUs; YouTube Shorts add #Shorts and link the full video.

## Voice
- Long-form and demos: Mike's real voice is best (authentic, no credits). Trim dead air before the
  first word, burn in captions from whisper word timings.
- If using the ElevenLabs clone for Shorts: generate the WHOLE script in ONE TTS request, never
  sentence-by-sentence (separately generated sentences each end like a full stop and sound robotic
  when spliced). Then get word timings with whisper (whisper-cli -ml 1 -sow) and cut to the words.
- Clone settings: stability 0.5, similarity_boost 0.85, style 0.25, use_speaker_boost true,
  speed 1.05. Write for the ear (commas and "..." make pauses); don't make it read big numbers —
  put them on screen. Listen to / whisper-check every take.
- Post-process either voice: cut the breath before the first and after the last word; turn leftover
  breaths down ~12 dB (don't delete all); highpass 70Hz, small presence boost (~3.2kHz +2.5dB),
  gentle compression; normalize to about -14 LUFS with a limiter.
- Clone quality depends on its source recording: 2–3 min clean audio for an Instant clone; longer
  only helps a Professional clone (Creator plan, 30+ min).

## Posting (Postproxy)
- Upload: upload_create → curl the file to upload_url → use the returned URL in media.
- Shorts go to YouTube + TikTok + Instagram (reel) + Facebook (page_id, reel).
- X: no https links in the post body — X-only post with links in a thread reply.
- LinkedIn: longer professional text post, link in the body, video optional.
- These accounts are shared with C-Money (C-Money posts ~6:00–8:00am and evenings MT). Check the
  Postproxy schedule first and keep AI for the Rest of Us at its own slot (~11:30am MT) so brands
  don't collide.
- After approval, schedule live (not drafts — TikTok drafts drop captions and are rate-limited).

## Workflow
1. Propose 3–5 days of topics (title, first-frame text, script or clip timestamps, caption) and get
   Mike's OK.
2. Build: voice/real audio → whisper timings → cut screen clips → blur check → first-frame title
   → captions → end card.
3. Check frames for blur/typos, then send the mp4s + captions to Mike's phone.
4. On approval: schedule, report post IDs to the dashboard, close the activity item.
5. Back up scripts/configs somewhere durable (scratchpad gets wiped).

The video engine itself (Remotion, render scripts, design rules) is documented in
`~/Movies/SaveMoneyVideo/ENGINE-PROMPT.md`.
