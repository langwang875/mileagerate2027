/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static export: every page is prerendered HTML, deployed as files.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  // Inline the (small) stylesheet so the first paint does not wait on a
  // render-blocking CSS request — measured ~950ms on simulated 4G.
  experimental: { inlineCss: true },
  poweredByHeader: false,
};

export default nextConfig;
