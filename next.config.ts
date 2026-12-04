import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve images as-is: Vercel's optimizer returns 402 once the plan quota is used up.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
