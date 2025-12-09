
import { NextConfig } from "next"; 

const nextConfig = {

  compiler: {
    suppressExtraneousWarnings: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};


export default nextConfig as NextConfig;