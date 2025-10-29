/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    typedRoutes: true,
  },
  output: process.env.STATIC_EXPORT === "true" ? "export" : undefined,
};

export default nextConfig;
