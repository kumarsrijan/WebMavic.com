/** Old site routes → new homes, so existing links and search rankings survive. */
const legacy = [
  ["/web-design", "/services#websites"],
  ["/web-development", "/services#websites"],
  ["/app-development", "/services#products"],
  ["/graphic-design", "/services#brand"],
  ["/copywriting", "/services"],
  ["/seo", "/services"],
  ["/team", "/about#team"],
  ["/faq", "/contact#faq"],
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Dev gets its own cache so `next build` never corrupts a running dev server.
  distDir: process.env.NODE_ENV === "production" ? ".next" : ".next-dev",
  // Static export for Cloudflare; `next dev` stays a normal dev server.
  ...(process.env.NODE_ENV === "production" ? { output: "export" } : {}),
  images: { unoptimized: true },
};

export default nextConfig;
