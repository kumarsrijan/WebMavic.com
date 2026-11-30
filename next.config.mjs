/** Old site routes → new homes, so existing links and search rankings survive. */
const legacy = [
  ["/web-design", "/services#web-design"],
  ["/web-development", "/services#web-development"],
  ["/app-development", "/services#app-development"],
  ["/graphic-design", "/services#graphic-design"],
  ["/copywriting", "/services#copywriting"],
  ["/seo", "/services#seo"],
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
