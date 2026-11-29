import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Files in /public (such as ads.txt) are served automatically, so no rewrite is needed for them.
  async redirects() {
    return [
      {
        
        source: "/privacy-policy",
        destination: "/privacy",
        permanent: true,
      },
      {
        
        source: "/blog/why-in-browser-file-processing-means-100-percent-privacy",
        destination: "/blog/do-browser-based-tools-upload-your-files",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;