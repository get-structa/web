import createMDX from "@next/mdx";

/**
 * The site is a static export served by GitHub Pages. A project site lives
 * under the repository's name (`/<repo>/`); the Pages workflow passes that
 * path in `PAGES_BASE_PATH`. Locally it is empty and the site is served at `/`.
 */
const basePath = process.env.PAGES_BASE_PATH ?? "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  // Pages serves `docs/install/index.html` for `/docs/install/` without any rewrite rules.
  trailingSlash: true,
  pageExtensions: ["ts", "tsx", "mdx"],
  reactStrictMode: true,
  poweredByHeader: false,
  // Pages has no image optimiser; the images in public/img are already sized WebP.
  images: { unoptimized: true },
  // Inlined into client code too. In Actions, GITHUB_REPOSITORY names the repository the site is built from.
  env: { NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_REPOSITORY: process.env.GITHUB_REPOSITORY ?? "" },
};

export default createMDX({ options: { remarkPlugins: ["remark-gfm"] } })(nextConfig);
