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
  async redirects() {
    return legacy.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
