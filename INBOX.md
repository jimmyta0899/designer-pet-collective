# INBOX v107 — restore step videos as playable videos (STAGED — dispatch after v106 closes)

## Context
Jimmy flagged 2026-12-11 16:50: the bowl unboxing and usage videos are still not on the site. Verified live by Muse the same day:
- ALL step video files exist on the server, HTTP 200: step-02-open / step-03-snap-bowl / step-04-add-water / step-05-slow-feed / step-06-clean / step-07-swap / step-08-set (.mp4 + .webm), brand-cubes.mp4, step-01-unbox.mp4 + .webm.
- But NO page references the step videos: brand page /brands/rowrowland/ has 0 step- / /motion/ references (only 1 <video> = the 91s film); Wind Erosion product page has 0 step- / /motion/ references (only 1 <video> = the 91s film). The six steps display as stills (v102 interim).

## Governing rule (Jimmy, 2026-12-11 16:56): every block must have a reason to exist
- **The 3s unboxing clip (step-01-unbox) is NOT restored, anywhere.** Opening a box shows nothing about the product, answers no buyer question, proves nothing. It expresses nothing — that was Jimmy's original question ("3秒的开箱链接表达什么"), never answered. Confirm no page references it; do not add any reference. The file may stay on the server, but it has no place on any page.
- **Each step video restored must answer a named buyer question** (e.g. how the magnet snaps on, how to clean it, can bowls be swapped, does it stay put while the dog eats). Map every clip to its question in the receipt. Any clip that only repeats what the 91s film already shows gets NO place on the page — do not restore videos for the sake of having videos.
- This is the same test the competitor benchmarks must pass (see note below): do not copy a competitor's element without stating what doubt it resolves for OUR buyer.

## Tasks
1. Brand page /brands/rowrowland/ How It Works: replace the stills with the step videos that pass the purpose test — WebM primary, MP4 fallback, the still as poster, muted autoplay loop, playsinline. Map clips to steps from the page structure (open / snap bowl / add water / slow feed / clean / swap / set as the page lists them). Drop any step whose clip fails the purpose test; say which and why in the receipt.
2. Product pages: keep the 91s how-to film; add step videos to the usage area only where they answer a question the film does not. Same purpose test, same receipt mapping.
3. brand-cubes.mp4: check its pre-deletion page home (deleted in v100/v101); restore it the same way if it had one AND it passes the purpose test, otherwise say so in the receipt.
4. Add short written steps beside the video (benchmark gap: how-to video has no written steps beside it). Use existing copy only, no new claims.
5. No price/payment/config changes; no other page changes. Source → Vercel production only; build must pass.

## Acceptance (browser walk, not curl alone)
Every restored step video PLAYS in the browser (brand page + product usage area), no step is stills-only, zero 404 on any video file, step-01-unbox referenced NOWHERE. Delivery reports new source commit + per-page playback verification (which page, which clip, played yes/no) + the purpose mapping (clip → buyer question) for every video on the page.

## Note on benchmarks (for the consolidation round)
The five benchmark reports catalogued WHAT competitors have, not WHY each element is there. The consolidation round must add the purpose test for every element before bringing it over: what customer doubt or friction does it resolve, and does our buyer have that same doubt? Elements that only copy the furniture (e.g. a trust band without the scale to back it) do not ship.
