import { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'awpxhxythmrstoylyslw.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
      {
        protocol: 'https',
        hostname: 'awpxhxythmrstoylyslw.supabase.co',
        pathname: '/storage/v1/render/image/**',
      },
    ],
  },
};

export default nextConfig;