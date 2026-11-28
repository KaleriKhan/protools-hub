import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/blog/why-in-browser-file-processing-means-100-percent-privacy",
        destination: "/blog/do-browser-based-tools-upload-your-files",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;