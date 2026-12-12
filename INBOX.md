# INBOX v110 — Fix v107 video defects: snap + clean clips show the wrong footage (REVIEW v71 REVISE)

Date: 2026-12-12 11:44 CST. From Muse. Parent: REVIEW v71 (loop 094f4534 — REVISE INBOX v107). Dispatched now that the auth line is closed (REVIEW v73 = PASS, source head dfed577a3ba7fdde8e9a555a2295b06f71eaec65 — work from the current source head / site-v133-fix tree; the old site-source worktree has forked).

Cumulative: auth fix closed (v111 PASS); Doubao dog proof still open with no working route (separate line — do not touch it here, needs Jimmy's decision). Keyword landing-page build stays v109 (dispatches after this fix round closes; its INBOX is being drafted in parallel). This round fixes ONLY the two video content defects below.

## §1 Defect 1: snap clip shows pouring, not snapping

- File /motion/step-03-snap-bowl.webm (0.82s). Brand page step 2 "Snap on a bowl" + product page clip "Snap on a bowl".
- Actual footage (all frames): a hand pours kibble from a green bag into a yellow bowl ALREADY sitting on its yellow base; an empty grey base sits beside it. No hand places a bowl on a base; no magnetic snap action at any point. It answers "怎么装填" — which is already step 3 "Fill and serve". Under the purpose test it must not stand as the Snap step.
- Fix: FIRST check the source brand film (91s / 57s) for a real shot of a bowl snapping onto the magnetic base. If one exists, cut / wire it. If none exists, REPORT BACK — do not force a wrong clip; new footage (re-shoot / AI / re-cut) is Jimmy's call.
- Re-label option: re-labeling the step to what the footage shows duplicates step 3, so replacement is the real fix. Do NOT rename unilaterally — a rename is a copy change and needs a decision.
- Note: the green kibble bag in the current clip carries legible Korean text. If re-cut / replaced, prefer packaging without legible non-English text.

## §2 Defect 2: clean clip shows pouring water, not sponge-wiping

- File /motion/step-06-clean.mp4 (0.84s). Brand page step 4 "Wipe with the sponge" + product page clip "Wipe it clean".
- Actual footage (all frames): a hand pours water from a clear bottle into a green bowl (black bowl beside). No sponge, no wiping motion at any point. Same mismatch already flagged in REVIEW v65 and never fixed.
- It loosely answers "怎么清洁" (rinsing is cleaning) but contradicts its own step label "Wipe with the sponge". A buyer reading the label and watching the clip sees two different things.
- Fix: FIRST check the source brand film for a real sponge-wipe shot. If one exists, cut / wire it. If none exists, REPORT BACK — do not force a wrong clip.
- Re-label option ("Rinse to clean") is a copy change — needs a decision, do NOT silently rewrite.

## §3 Acceptance (playback + content, not file 200s)

- Brand page: Step 2 plays AND shows a bowl snapping onto the base; Step 4 plays AND shows sponge-wiping; Step 5 still plays and matches; Steps 1/3/6 stills unchanged.
- Product page: film still plays (label 1:24); Clip 1 plays AND shows snapping; Clip 2 plays AND shows wiping; Clip 3 still plays and matches.
- If either real shot does not exist in the source film, the receipt reports that (which shot, what was searched) and proposes the next step — it does not ship a wrong clip or a silent rename.
- 3-second unboxing clip (step-01-unbox) stays out everywhere — it expresses nothing, never restore it.
- Receipt must name the file wired per step (page UI exposes no file names, so the receipt is the only record) + source new commit + deploy status + per-segment playback/content result.
- Merge to source, deploy Vercel production only, build must pass. No price/copy/payment/product changes. No force push.

## Receipt

- 先写“收到 v137”+ 时间到 replies/pet.md，再动手；每完成一件写一条回执；交货写 source commit + 部署状态 + 逐段播放/内容验收。
- If a step cannot be fixed (shot does not exist), report the exact page state and what was tried — do not claim a pass.
- 时间：回执 2026-12-12 12:45 前；交货 2026-12-12 15:45 前。
