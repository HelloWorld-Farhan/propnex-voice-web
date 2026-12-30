import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  serverExternalPackages: ["bcryptjs", "jsonwebtoken", "@prisma/client", ".prisma/client"],
  async rewrites() {
    const apiBase = (
      process.env.API_SERVER_URL ||
      process.env.BACKEND_ORIGIN ||
      process.env.NEXT_PUBLIC_API_URL ||
      "http://localhost:3002"
    ).replace(/\/$/, "");
    return {
      beforeFiles: [
        // IMPORTANT: /api/users/* local routes (me, signin, signup, etc.) are handled
        // by Next.js route files in src/app/api/users/ - do NOT proxy those.
        // Only proxy webhook which has no local implementation.
        {
          source: "/api/webhook/:path*",
          destination: `${apiBase}/api/webhook/:path*`,
        },
        // Proxy specific user routes that don't have local implementations
        {
          source: "/api/users/remind-admin",
          destination: `${apiBase}/api/users/remind-admin`,
        },
        {
          source: "/api/users/request-number",
          destination: `${apiBase}/api/users/request-number`,
        },
      ],
      fallback: [
        {
          source: "/api/:path*",
          destination: `${apiBase}/api/:path*`,
        },
      ],
    };
  },
};

export default nextConfig;
