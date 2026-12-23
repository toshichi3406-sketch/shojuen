import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 抹茶ギフトのオーダーメイド（静的HTML。日本語版 /gift と海外版 /custom-gifts は互いにリンクしない）
  async rewrites() {
    return [
      { source: "/gift", destination: "/gift/index.html" },
      { source: "/gift/reason", destination: "/gift/reason.html" },
      { source: "/gift/about", destination: "/gift/about.html" },
      { source: "/custom-gifts", destination: "/custom-gifts/index.html" },
    ];
  },
  async redirects() {
    return [
      { source: "/blog", destination: "/journal", permanent: true },
      { source: "/blog/:slug", destination: "/journal/:slug", permanent: true },
      { source: "/column", destination: "/journal", permanent: true },
      { source: "/column/:slug", destination: "/journal/:slug", permanent: true },
      { source: "/the-leaves", destination: "/the-matcha", permanent: true },
      { source: "/farms", destination: "/producers", permanent: true },
      { source: "/brew", destination: "/how-to", permanent: true },
      { source: "/brewing", destination: "/how-to", permanent: true },
      { source: "/tea-library", destination: "/the-matcha", permanent: true },
    ];
  },
};

export default nextConfig;
