import type { NextConfig } from "next";

// Custom domain (thecomplexion.com) served from the site root.
// basePath defaults to "" so internal URLs resolve at "/". Set BASE_PATH to
// override (e.g. a project-pages sub-path) without editing code.
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
