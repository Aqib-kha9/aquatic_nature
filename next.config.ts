import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * Next 16 unified caching: enables the 'use cache' directive, cacheLife and
   * cacheTag — required by the admin panel plan (§5) so public reads stay fast
   * and admin writes invalidate exactly the collections they touch.
   * See node_modules/next/dist/docs — cacheComponents.md / cacheLife.md.
   */
  cacheComponents: true,
  images: {
    remotePatterns: [
      // The site logo (and any other brand asset) is uploaded to Cloudinary
      // from the admin Site Config form. `next/image` refuses to optimise
      // unlisted hosts, so allow res.cloudinary.com here.
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
