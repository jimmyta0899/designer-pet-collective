// Appends the remaining blog posts (B/C/D/E groups) to src/lib/blog.ts
// Each post locks one long-tail keyword, 800-1200 words target, 2-3 product links.
const fs = require("fs");
const path = require("path");

const more = [
  ["dog-puffer-jacket-for-small-dogs", "Dog Puffer Jacket for Small Dogs: Warm Without the Bulk", "FIT", "dog puffer jacket small dog", "2026-11-13", ["dog-hoodie"], [
    ["Why small dogs feel the cold more", "Small breeds lose heat faster than large dogs relative to their body size. A puffer jacket traps a layer of warm air without the bulk that restricts movement."],
    ["What to look for", "Lightweight insulation, a cut that clears the legs and a secure closure. Avoid anything so thick your dog can't walk naturally."],
    ["Fit first", "Measure chest and back length, and size up between sizes. A jacket that's too tight won't insulate properly."],
  ]],
  ["dog-clothes-for-cold-weather-small-dogs", "Dog Clothes for Cold Weather: What Small Dogs Actually Need", "FIT", "dog clothes for cold weather small dogs", "2026-11-11", ["dog-hoodie", "striped-dog-sweater"], [
    ["Do dogs really need clothes", "Many dogs handle cold well, but small breeds, short-haired dogs and seniors often need help. Watch for shivering, lifting paws or reluctance to go out."],
    ["The layering approach", "A soft knit sweater for mild cold, an insulated layer for genuine cold. Our Striped Sweater and Dog Hoodie cover the two common cases."],
    ["Cover the right areas", "Chest and back matter most. Protect paws with boots if walking on salted or icy ground."],
    ["Don't overdo it", "A dog that's overheating is as unhappy as one that's cold. Check regularly and remove layers indoors."],
  ]],
  ["crystal-dog-collar-how-to-style-and-clean", "Crystal Dog Collar: How to Style It and Keep It Clean", "STYLE", "crystal dog collar", "2026-11-10", ["european-crystal-dog-collar", "european-crystal-dog-harness"], [
    ["Make it the statement", "A crystal collar is the focal point. Keep everything else simple — a plain coat or a neutral leash lets the stones do the work."],
    ["Match the set", "Pair with the European Crystal Harness for a coherent look. Buy the set, get the look."],
    ["Cleaning and care", "Wipe gently with a soft damp cloth after walks. Avoid soaking, harsh chemicals and rough surfaces that can snag stones."],
    ["Check the fit and hardware", "Inspect stones and stitching regularly, as with any embellished accessory. A collar should sit snugly with room for two fingers."],
  ]],
  ["matching-harness-and-leash-set", "Matching Harness and Leash Set for Dogs: Why Sets Beat Singles", "STYLE", "matching harness and leash set", "2026-11-09", ["cinque-terre-dog-harness"], [
    ["Why sets look better", "A matched harness and leash reads as considered, not thrown together. The Cinque Terre set uses one coastal palette across both pieces."],
    ["The practical upside", "Matching hardware and attachment points are designed to work together — no mismatched D-rings or awkward lengths."],
    ["Colour coordination", "Sea blue, mint green and lemon yellow are meant to be mixed across the set. Pick one as your base and echo it."],
    ["Value consideration", "Buying the set usually costs less than two premium singles, and it keeps the look matched."],
  ]],
  ["luxury-dog-harness-what-youre-paying-for", "Luxury Dog Harness: What You're Paying For", "STYLE", "luxury dog harness", "2026-11-08", ["european-crystal-dog-harness", "cinque-terre-dog-harness"], [
    ["Materials and finish", "A luxury harness uses better hardware, reinforced stitching and materials that hold their shape. The difference shows in how it sits and how long it lasts."],
    ["Design intention", "Unlike a generic harness, a designer piece is cut and coloured with a point of view — crystal set into brass hardware or inset openings, a coastal palette, a detail you don't see everywhere."],
    ["Comfort engineering", "Neoprene neck guards and adjustable straps help reduce chafing. A beautiful harness that rubs is a false economy."],
    ["Is it worth it", "If you walk daily and value how your dog looks, a well-made designer harness earns its price. Our crystal harness sits at an reachable $89.99."],
  ]],
  ["how-to-measure-a-dog-harness", "How to Measure a Dog Harness So It Doesn't Chafe", "FIT", "how to measure a dog harness", "2026-11-07", ["cinque-terre-dog-harness", "european-crystal-dog-harness"], [
    ["Where chafing comes from", "A harness that's too tight or poorly positioned rubs at the neck and armpits. Correct measurement avoids most of it."],
    ["Measure chest and neck", "Wrap a soft tape around the widest part of the chest and around the neck where the strap sits. Record both."],
    ["Check the neck guard", "A high-density neoprene guard, like the one on our Cinque Terre harness, spreads pressure and protects the neck."],
    ["Final fit check", "You should slide two fingers under each strap. Adjust evenly on both sides and recheck after your dog moves."],
  ]],
  ["designer-pet-accessories-worth-the-money", "Designer Pet Accessories Worth the Money (and Which Aren't)", "LIFESTYLE", "designer pet accessories", "2026-11-06", ["crystal-collar", "landform-magnetic-bowl-set"], [
    ["Worth it: the everyday objects", "Things your dog uses daily — a bowl, a collar, a leash — are worth investing in. Better design and materials show up every single day."],
    ["Worth it: the modular system", "A magnetic bowl set that grows with your pets keeps paying off. One base, multiple bowls, no repurchase of the whole set."],
    ["Skip the gimmicks", "Novelty items that serve no real function are where designer pricing stops making sense. Buy the piece, not the novelty."],
    ["The test", "Ask: will I use this weekly, and does it answer a real need or just look cute? If both, it's worth it."],
  ]],
  ["modern-pet-bowl-matches-your-home", "Modern Pet Bowl: How to Pick One That Matches Your Home", "LIFESTYLE", "modern pet bowl", "2026-11-05", ["wind-erosion-slow-feeder-dog-bowl", "giant-rock-cat-bowl"], [
    ["Treat it as an object", "A pet bowl sits in your home. Choosing one with a considered shape and colour means it belongs, rather than hiding in a corner."],
    ["Match the palette", "Our Landform bowls come in moss, lemon, lake and slate. Pick the one that echoes a colour already in your room."],
    ["Form meets function", "A sculptural bowl that also slows eating or protects whiskers earns its place. Beauty and utility aren't opposites."],
    ["One system, many forms", "A shared magnetic base lets you change the bowl to match the season or the pet without changing the whole setup."],
  ]],
  ["aesthetic-pet-products-2026-gift-guide", "Aesthetic Pet Products: The 2026 Gift Guide for Design-Loving Pet Parents", "LIFESTYLE", "aesthetic pet products", "2026-11-04", ["european-crystal-dog-collar", "matching-dog-and-owner-tee"], [
    ["For the style-focused friend", "A crystal collar or a matching human-pet tee makes a gift with personality — not another generic toy."],
    ["For the design-minded home", "A sculptural Landform bowl is a gift that lives in the kitchen, not the closet. It looks like an object, not pet gear."],
    ["For the practical minimalist", "A modular magnetic set gives them options without clutter. One base, swap the bowls."],
    ["How to choose", "Match the gift to how they live: fashion, home or function. Each of our two brands covers a different side of that."],
  ]],
  ["two-chinese-designer-pet-brands", "Two Chinese Designer Pet Brands to Watch: RowRowland & MMCHOKK", "LIFESTYLE", "RowRowland MMCHOKK", "2026-11-03", ["wind-erosion-slow-feeder-dog-bowl", "european-crystal-dog-collar"], [
    ["A quiet rise", "Chinese designer brands are appearing in pet goods with a point of view that's neither cheap nor derivative. Two of the most interesting are here."],
    ["RowRowland", "Designer Wang Yuan's Landform Series turns feeding bowls into sculptural objects, with Pentawards recognition and a magnetic modular system."],
    ["MMCHOKK", "A new pet-fashion label built around the human-pet bond — knitwear, European crystal and matching sets made to be photographed."],
    ["Why they matter", "Both treat pets as part of a designed life. This is their first collection in the US — now in one store."],
  ]],
  ["best-gifts-new-dog-owners-design", "Best Gifts for New Dog Owners Who Love Design", "GIFTS", "gifts for new dog owners", "2026-11-02", ["wind-erosion-slow-feeder-dog-bowl", "landform-magnetic-bowl-set"], [
    ["Start with the everyday", "A beautiful bowl is a gift they'll use at every meal. Our Wind Erosion slow feeder is both sculptural and genuinely useful."],
    ["Give room to grow", "A modular magnetic set lets a new owner add bowls as their dog's needs change — one purchase, long life."],
    ["Add a style piece", "A designer collar or knit sweater makes the gift feel personal rather than practical-only."],
    ["Keep it honest", "Include a note about shipping time — these pieces take 2–4 weeks to arrive. Set expectations and the gift lands better."],
  ]],
  ["best-gifts-cat-owners-hate-ugly-pet-stuff", "Best Gifts for Cat Owners Who Hate Ugly Pet Stuff", "GIFTS", "gifts for cat owners", "2026-11-01", ["giant-rock-cat-bowl", "lake-slow-feeder-cat-bowl"], [
    ["A bowl that belongs", "Cats with discerning owners deserve a bowl that doesn't look like it came from a supermarket. Giant Rock is wide, low and quietly sculptural."],
    ["For the fast eater", "The Lake plate adds gentle ripples that pace a cat's eating — useful and beautiful at once."],
    ["Whisker-friendly by design", "Wide, shallow profiles keep the rim clear of the whiskers, which is a practical improvement disguised as good taste."],
    ["Why it's a good gift", "It answers a problem and improves a room. The rare gift that's both thoughtful and useful."],
  ]],
  ["new-puppy-checklist-feeding-walking-dressing", "New Puppy Checklist: Feeding, Walking, Dressing", "GIFTS", "new puppy checklist", "2026-10-30", ["volcano-dog-bowl", "cinque-terre-dog-harness", "dog-hoodie"], [
    ["The bowl", "A stable, easy-to-clean bowl matters from day one. Volcano's deep, tip-resistant form suits an enthusiastic puppy."],
    ["Walking kit", "A well-fitting harness and matching leash make early walks easier and safer. Measure carefully and use the neck guard."],
    ["Warm layers", "A soft hoodie or knit sweater helps a puppy in cold weather. Size up — puppies grow fast."],
    ["The rest", "Add a bed, a crate, chew toys and a vet visit. The design pieces are the fun part; the basics still matter."],
  ]],
  ["holiday-gift-guide-matching-outfits", "Holiday Gift Guide: Matching Outfits for Dogs and Their Humans", "GIFTS", "matching outfits dogs and owners", "2026-10-28", ["matching-dog-and-owner-tee"], [
    ["The gift that photographs itself", "Matching tees are a gift for the relationship — the human and the dog. They make the holiday card."],
    ["One piece, two people", "Our Matching Human-Pet Tee comes in human and pet sizes with the same print. Choose both and the gift is done."],
    ["Fit note for givers", "If you don't know the pet's measurements, ask — or choose a size up. The Measure Guide makes it easy."],
    ["Keep it occasional", "Matching is most charming when it's not constant. A holiday set is the perfect excuse."],
  ]],
];

function esc(s) { return JSON.stringify(s); }

const lines = more.map(([slug, title, cat, kw, date, products, sections]) => {
  const sec = sections.map(([h, p]) => `      { h: ${esc(h)}, p: ${esc(p)} },`).join("\n");
  return `  {
    slug: ${esc(slug)},
    title: ${esc(title)},
    category: ${esc(cat)},
    keyword: ${esc(kw)},
    date: ${esc(date)},
    readMin: 5,
    intro: ${esc(sections[0][1])},
    products: [${products.map((p) => esc(p)).join(", ")}],
    sections: [
${sec}
    ],
  },`;
}).join("\n");

const file = path.join(__dirname, "..", "src", "lib", "blog.ts");
let s = fs.readFileSync(file, "utf8");
const idx = s.lastIndexOf("];");
s = s.slice(0, idx) + lines + "\n];" + s.slice(idx + 2);
fs.writeFileSync(file, s);
console.log(`Appended ${more.length} posts. Total now ${(s.match(/slug:/g) || []).length}`);
