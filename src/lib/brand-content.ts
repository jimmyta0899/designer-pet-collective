export const USE_STEPS: {
  n: number;
  title: string;
  body: string;
  icon: string;
}[] = [
  {
    n: 1,
    title: "Set the base",
    body: "Place the magnetic base on a flat, dry surface. It stays put while you build around it.",
    icon: "01",
  },
  {
    n: 2,
    title: "Snap on a bowl",
    body: "Choose a ceramic module and bring it close. The magnet finds its place — no tools, no fuss.",
    icon: "02",
  },
  {
    n: 3,
    title: "Fill and serve",
    body: "Add water or food, whichever the module is made for. A slow feeder paces a quick eater; a shallow plate leaves whiskers clear.",
    icon: "03",
  },
  {
    n: 4,
    title: "Wipe with the sponge",
    body: "Lift the bowl off the base and wipe it clean with the sponge. The base wipes down just as easily.",
    icon: "04",
  },
  {
    n: 5,
    title: "Swap the module",
    body: "Trade the water bowl for a slow feeder — Boulder to Wind Erosion in one move. One base, four landscapes, any order you like.",
    icon: "05",
  },
  {
    n: 6,
    title: "Store it flat",
    body: "Stack the modules and tuck the sponge away. The whole set takes up about the space of a single bowl.",
    icon: "06",
  },
];

/**
 * One still per step. Steps 1, 2, 3 and 5 are frames from the 91-second live
 * film (public/videos/rowrowland-live-landscape-91s.mp4, at 54s, 19s, 24s and
 * 21s). Step 4 uses the existing Lake rinse photo — the film has no
 * sponge-wiping shot. Step 6 uses the existing full-line flat lay — the film
 * has no storage shot. No image is invented.
 */
export const USE_STEP_IMAGES: string[] = [
  "/videos/steps/step-1.jpg",
  "/videos/steps/step-2.jpg",
  "/videos/steps/step-3.jpg",
  "/products/N005-lake.png",
  "/videos/steps/step-5.jpg",
  "/gallery/17.webp",
];

/**
 * Purpose-tested step clips (INBOX v107). Each answers a buyer question the
 * 91s film does not: index 1 = how the magnet snaps on (snap-bowl), index 3 =
 * how to clean it (clean), index 4 = can bowls be swapped (swap). The other
 * steps keep their still — unbox / add-water / slow-feed / set only repeat what
 * the film already shows. Empty string = no clip restored for that step.
 * step-01-unbox is intentionally absent everywhere (boring 3s box opening).
 */
export const USE_STEP_VIDEOS: string[] = [
  "",
  "step-03-snap-bowl",
  "",
  "step-06-clean",
  "step-07-swap",
  "",
];

export const USE_INTRO: {  eyebrow: string;
  title: string;
  body: string;
} = {
  eyebrow: "HOW IT WORKS",
  title: "One base. Four landscapes.",
  body: "A magnetic base and ceramic bowls that move with your routine. Six steps, no tools, no fixed feeding station.",
};

export const JOURNAL_POST: {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  lead: string;
  paragraphs: string[];
  pullQuote: string;
  images: string[];
} = {
  slug: "energy-island-with-lululemon",
  title: "Feel Good, Together: RowRowland at Energy Island",
  date: "2026.05",
  category: "FIELD NOTES",
  excerpt:
    "RowRowland joined lululemon at Energy Island for a pet-friendly gathering — a slow afternoon of good company, small rituals and bowls designed to be seen, not hidden.",
  lead: "Some objects are made to disappear into a room. Others ask to be part of it. At Energy Island, our landform bowls did the latter.",
  paragraphs: [
    "Energy Island is built around a simple idea: a place to move, pause and feel good. When lululemon invited RowRowland in, the brief was easy — make room for the dogs, too. Not as an afterthought, but as part of the scene.",
    "Our landform bowls were laid out with the same care as everything else at the event. Green and black modules snapped onto a shared magnetic base and sat low on the stone steps. They looked like they belonged to the landscape, which was the point.",
    "Pixel dogs in yellow, blue, purple and orange stood among the sampling trays — the same shapes that live on our packaging, suddenly out in the open. People stopped to photograph them. A small reminder that playful graphics can still be restrained.",
    "Freeze-dried salmon and pea shoots were served on small plates. The bowls weren't props; they were in use, the way they'd be at home. Watching a dog settle at a bowl in a public space changes how you think about feeding design. It's a social act, not a chore.",
    "The lululemon logo stayed exactly where it was. Good collaborations don't need to be shouted — they work when two brands share a point of view and let the room do the talking. Ours was simple: design for the life you actually live, with the animals in it.",
    "We left with the belief we came with: the best objects earn their place by being useful, then stay because they're beautiful. To everyone who stopped by — thank you. The bowls are here whenever you're ready.",
  ],
  pullQuote: "The best objects earn their place by being useful, then stay because they're beautiful.",
  images: ["/gallery/02.webp", "/gallery/03.webp", "/gallery/06.webp", "/gallery/11.webp", "/gallery/22.webp"],
};
