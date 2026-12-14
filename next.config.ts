import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Keystatic's GitHub mode runs on 127.0.0.1 locally; let the dev server accept it.
  allowedDevOrigins: ["127.0.0.1"],
};

export default nextConfig;
