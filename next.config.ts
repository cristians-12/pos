import { NextConfig } from "next";

const nextConfig: NextConfig = {
  compiler: {
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'awpxhxythmrstoylyslw.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
};

export default nextConfig;