import type { NextConfig } from "next";

// GitHub Pages project repo (jimmyta0899/designer-pet-collective).
// basePath keeps internal URLs consistent under /designer-pet-collective/.
const basePath = process.env.BASE_PATH ?? "/designer-pet-collective";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
