/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  serverExternalPackages: ["@workos-inc/node"],
  // Allow specific IP addresses for development cross-origin requests
  allowedDevOrigins: ["192.168.50.131"],
  images: {
    domains: [
      "lh3.googleusercontent.com",
      "avatars.githubusercontent.com",
      "images.clerk.dev",
    ],
  },
};

module.exports = nextConfig;
