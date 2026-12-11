import path from "path";

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: path.join(process.cwd()),
  },
  experimental: {
    serverActions: {
      // Files go through /api/upload, not Server Actions - actions only
      // carry form fields and block JSON, so a small limit is plenty.
      bodySizeLimit: "2mb",
      timeout: 120,
    },
  },
  serverExternalPackages: ["cloudinary"],
  httpAgentOptions: {
    keepAlive: true,
  },
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
};

export default nextConfig;