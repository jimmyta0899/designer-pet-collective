import type { NextConfig } from "next";

// Custom domain (thecomplexion.com) served from the site root.
// basePath defaults to "" so internal URLs resolve at "/". Set BASE_PATH to
// override (e.g. a project-pages sub-path) without editing code.
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  async redirects() {
    // The $44.99 "Magnetic Combo Set" was never a real SKU at that price.
    // Retire the URL and send any old link to the bowls collection.
    return [
      {
        source: "/products/landform-magnetic-bowl-set",
        destination: "/collections/designer-dog-bowls",
        permanent: true,
      },
      {
        source: "/products/landform-magnetic-bowl-set/",
        destination: "/collections/designer-dog-bowls",
        permanent: true,
      },
      // v100: the $7.99 Landform Cleaning Sponge is retired; the felt sponge is
      // the only sponge in the line. Old links land on it permanently.
      {
        source: "/products/landform-cleaning-sponge",
        destination: "/products/rrl-wool-felt-sponge",
        permanent: true,
      },
      {
        source: "/products/landform-cleaning-sponge/",
        destination: "/products/rrl-wool-felt-sponge",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
