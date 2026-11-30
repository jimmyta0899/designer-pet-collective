// Generates neutral 4:5 editorial placeholder SVGs — NO invented photo credit.
// Per red-line §11.1: replace with brand-authorised originals + log in IMAGE-PROVENANCE.csv.
const fs = require("fs");
const path = require("path");

const out = path.join(__dirname, "..", "public", "products");
fs.mkdirSync(out, { recursive: true });

const items = [
  ["wind-erosion", "Wind Erosion", "LANDFORM SERIES", "#E4C93C", "bowl"],
  ["giant-rock", "Giant Rock", "LANDFORM SERIES", "#8FA3B8", "bowl"],
  ["volcano", "Volcano", "LANDFORM SERIES", "#7C9A3F", "bowl"],
  ["lake", "Lake", "LANDFORM SERIES", "#9B8EC4", "plate"],
  ["magnetic-set", "Combo Set", "LANDFORM SERIES", "#E3DACB", "bowl"],
  ["felt-sponge", "RRL Sponge", "CARE", "#F3EEE6", "flat"],
  ["crystal-collar", "Crystal Collar", "CRYSTAL COLLECTION", "#B9975B", "collar"],
  ["crystal-harness", "Crystal Harness", "CRYSTAL COLLECTION", "#B9975B", "collar"],
  ["striped-sweater", "Striped Sweater", "KNITWEAR", "#E3DACB", "garment"],
  ["dog-hoodie", "Dog Hoodie", "KNITWEAR", "#8FA3B8", "garment"],
  ["cinque-terre", "Cinque Terre", "CINQUE TERRE", "#2E6BE6", "collar"],
  ["cat-vest", "Cat Vest", "KNITWEAR", "#F3EEE6", "garment"],
  ["matching-tee", "Matching Tee", "MATCHING SET", "#F7F3EC", "garment"],
];

const shape = (kind, c) => {
  if (kind === "bowl")
    return `<ellipse cx="400" cy="470" rx="210" ry="52" fill="${c}" opacity="0.25"/>
      <path d="M190 430 Q190 560 400 560 Q610 560 610 430 Z" fill="${c}"/>
      <ellipse cx="400" cy="430" rx="210" ry="46" fill="${c}" opacity="0.55"/>`;
  if (kind === "plate")
    return `<ellipse cx="400" cy="480" rx="245" ry="86" fill="${c}" opacity="0.3"/>
      <ellipse cx="400" cy="470" rx="215" ry="70" fill="${c}"/>
      <path d="M250 470 q150 -40 300 0" stroke="#FFFEFA" stroke-width="6" fill="none" opacity="0.5"/>`;
  if (kind === "collar")
    return `<circle cx="400" cy="450" r="150" fill="none" stroke="${c}" stroke-width="34"/>
      <circle cx="400" cy="450" r="150" fill="none" stroke="#FFFEFA" stroke-width="2" opacity="0.6"/>
      <circle cx="400" cy="300" r="12" fill="#F3EEE6"/>`;
  if (kind === "garment")
    return `<path d="M300 330 L500 330 L560 400 L520 450 L490 420 L490 570 L310 570 L310 420 L280 450 L240 400 Z" fill="${c}"/>
      <path d="M330 330 Q400 380 470 330" stroke="#FFFEFA" stroke-width="5" fill="none" opacity="0.5"/>`;
  return `<rect x="290" y="400" width="220" height="140" rx="4" fill="${c}"/>
      <text x="400" y="480" font-family="Georgia,serif" font-size="52" fill="#1C1A17" text-anchor="middle" opacity="0.5">RRL</text>`;
};

for (const [id, name, label, color, kind] of items) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000">
  <rect width="800" height="1000" fill="#FFFEFA"/>
  <rect x="0" y="0" width="800" height="8" fill="${color}"/>
  <text x="56" y="92" font-family="Arial,sans-serif" font-size="18" letter-spacing="5" fill="#6E675C">${label}</text>
  ${shape(kind, color)}
  <text x="56" y="880" font-family="Georgia,serif" font-size="62" fill="#1C1A17">${name}</text>
  <text x="56" y="930" font-family="Arial,sans-serif" font-size="15" letter-spacing="3" fill="#6E675C">THE COLLECTED · DESIGNER PET</text>
</svg>`;
  fs.writeFileSync(path.join(out, `${id}.svg`), svg);
}
console.log(`Generated ${items.length} product placeholders in ${out}`);
