// import type { NextConfig } from "next";
// import path from "path";
// import { fileURLToPath } from "url";

// const projectRoot = path.dirname(fileURLToPath(import.meta.url));

// const nextConfig: NextConfig = {
//   turbopack: {
//     root: projectRoot,
//   },
//   images: {
//     formats: ["image/avif", "image/webp"],
//     remotePatterns: [
//       {
//         protocol: "https",
//         hostname: "robohash.org",
//       },
//     ],
//   },
// };

// export default nextConfig;



import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  turbopack: {
    root: projectRoot,
  },
  webpack: (config, { dev }) => {
    if (dev) {
      config.watchOptions = {
        poll: 1000,
        aggregateTimeout: 300,
      };
    }
    return config;
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "robohash.org",
      },
    ],
  },
};

export default nextConfig;