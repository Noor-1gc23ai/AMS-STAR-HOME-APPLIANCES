import type { NextConfig } from "next";

// Replit proxies the preview through its own domain — allow it so
// Next.js dev server serves HMR assets cross-origin without warnings.
const replitDevDomain = process.env.REPLIT_DEV_DOMAIN;

const nextConfig: NextConfig = {
  reactStrictMode: true,

  allowedDevOrigins: [
    // Replit preview domain (injected at runtime)
    ...(replitDevDomain ? [replitDevDomain] : []),
    // Fallback wildcard patterns for other Replit environments
    "*.sisko.replit.dev",
    "*.replit.dev",
    "*.replit.app",
    "*.repl.co",
  ],

 images: {
  remotePatterns: [
    {
      protocol: "https",
      hostname: "res.cloudinary.com",
    },
  ],
},
};

export default nextConfig;
