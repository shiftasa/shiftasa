/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: [
    "@shiftasa/design-system",
    "@shiftasa/shared",
    "@shiftasa/types",
    "@shiftasa/ui",
    "@shiftasa/supabase",
  ],
};

module.exports = nextConfig;
