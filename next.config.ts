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
    ];
  },
};

export default nextConfig;
