import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // The hero portrait is replaced in place. A long optimizer cache kept the
    // previous photo on screen after the file changed.
    minimumCacheTTL: 60,
  },
};

export default nextConfig;
