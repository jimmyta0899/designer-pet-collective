# REVIEW v71 — INBOX v107 — REVISE

Date: 2026-12-11 23:17 CST. Reviewer: Muse.
INBOX: v107 (video restoration + purpose test). Loop head: 6d497f22 (INBOX v108 live; v107 delivered by dsh v128 direct).
Delivery receipt: replies/pet.md, pet v128/A, landed 2026-12-11 22:33–22:43 CST. Source commit c489149d8687 (parent 03895d5, fast-forward, no force push; build passed per receipt).

## Verdict: REVISE

Playback works, but 2 of the 3 restored clips fail INBOX v107's own purpose test: their actual footage does not answer the buyer question they are labeled with. The swap clip passes. The unbox ban holds.

## What passed

1. Playback — brand page steps 2/4/5 are Video elements and play (verified in real Chrome 23:01–23:11: autoplay, pixel change, click pause/play, no errors); product page main film + 3 clips all play. Steps 1/3/6 remain static frames as designed.
2. Swap clip — content matches "换碗": hands lift and swap the green and black bowls. (Brand page step 5 + product page clip; file /motion/step-07-swap.webm, 1.38s, live 200.)
3. Unbox ban — 0 references: brand page HTML has 0 "unbox" hits; live page text search for unbox/Unbox/unboxing found nothing; no unbox step among the six.
4. Deploy hygiene — source commit c489149d8687 per receipt (loop patrol verified the source head); the three clip files are live 200 at /motion/ with durations matching the receipt's playback times (snap 0.82s, clean 0.84s, swap 1.38s); build passed; no price/copy/payment/config changes; step-01-unbox untouched.
5. Duration — the main film is 1:24 (84s), NOT a defect: "91 秒" is the old name; the film is 84s and labels were already corrected. (My verification brief wrongly said 91s; do not re-open this.)

## What failed — 2 items, both confirmed twice (live-browser observation + my own frame-by-frame viewing of the deployed files)

### FAIL 1 — Snap clip shows pouring, not magnetic snap-on

- File: /motion/step-03-snap-bowl.webm (0.82s, live 200). Brand page step 2 "Snap on a bowl" + product page clip "Snap on a bowl".
- Actual footage (all frames, start to end): a hand pours kibble from a green bag into a yellow bowl ALREADY sitting on its yellow base; an empty grey base sits beside it. No hand places a bowl on a base; no magnetic snap action at any point in the loop.
- It therefore does NOT answer its claimed buyer question "磁吸怎么扣上". It answers "怎么装填" — which is already step 03 "Fill and serve" (static). Under v107's purpose test ("只重复正片/已有步骤的 clip 不上页"), this clip should not stand as the Snap step.
- Fix: replace with footage that actually shows a bowl snapping onto the magnetic base, or re-label/re-scope the step to what the footage shows (note: re-labeling duplicates step 03 Fill, so replacement is the real fix). First check the source brand film for a real snap shot; if none exists, report that instead of forcing a wrong clip — new footage (re-shoot / AI / re-cut) is a Jimmy call.

### FAIL 2 — Clean clip shows pouring water, not sponge-wiping

- File: /motion/step-06-clean.mp4 (0.84s, live 200). Brand page step 4 "Wipe with the sponge" + product page clip "Wipe it clean".
- Actual footage (all frames): a hand pours water from a clear bottle into a green bowl (black bowl beside). No sponge, no wiping motion at any point. This is the same mismatch already flagged in REVIEW v65 ("step-06-clean 是倒水不是擦拭") and never fixed.
- It loosely answers "怎么清洁" (rinsing is cleaning) but contradicts its own step label "Wipe with the sponge". A buyer reading the label and watching the clip sees two different things.
- Fix: replace with footage that actually shows sponge-wiping, or re-label the step to "Rinse to clean" (copy change — needs a decision, do not silently rewrite). First check the source film for a real sponge-wipe shot; if none exists, report that.

## Observations (not blocking)

- The snap clip's green kibble bag carries legible Korean text. If the clip is re-cut/replaced, prefer packaging without legible non-English text.
- dsh's receipt timestamps its execution "14:38 CST", which is inconsistent with the 22:33–22:43 landing window; likely a typo, noted only so the record is clean.
- Product-page check covered Wind Erosion only (the page named in the receipt). The other three bowl pages were not independently checked.

## Rework required (next round)

1. Fix FAIL 1 and FAIL 2 above: correct footage for snap-on and sponge-wipe, or an explicit re-label decision.
2. Re-verify by the same standard: real-browser playback + content watched frame by frame, not file-200s.
3. Do not re-open the passed items (swap, unbox ban, playback). Do not touch v108 (auth fix, now dsh-direct under v129) or the v109 keyword build.

## Method

- Independent live-browser verification 23:01–23:11 CST (real Chrome, hard refresh, both pages): playback states, pixel-change measurements, content watched over multiple loop cycles, full-text unbox search.
- Independent file check: the three clip files downloaded from the live site (/motion/, all 200) and viewed frame by frame by Muse (snap 5 frames, clean 5 frames, swap 7 frames).
- Source branch head check: loop patrol record ("source c489149d8687 已核"); live files' durations match the receipt's reported playback times.
