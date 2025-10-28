import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'media.istockphoto.com',
      },
    ],
  },
  allowedDevOrigins: [
    "http://172.31.128.1:3000",
  ],
};

export default nextConfig;
