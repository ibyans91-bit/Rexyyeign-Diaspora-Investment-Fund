/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  experimental: {
    optimizeCss: true,
  },

  // Opt in to Turbopack explicitly
  turbopack: {},

  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      "why-is-node-running": false,
      tap: false,
      tape: false,
      "ts-node": false,
      "@react-native-async-storage/async-storage": false,
    }
    return config
  },

  async rewrites() {
    return [
      {
        source: "/dashboard/:path*",
        destination: "/dashboard/:path*",
      },
    ]
  },

  async headers() {
    return [
      {
        source: "/_next/static/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/images/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, immutable",
          },
        ],
      },
    ]
  },
}

export default nextConfig