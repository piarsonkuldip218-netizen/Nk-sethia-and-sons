/** @type {import('next').NextConfig} */
const isGithubPages = process.env.GITHUB_PAGES === "true";
const hasCustomDomain = process.env.CUSTOM_DOMAIN === "true";
const repo = "Nk-sethia-and-sons";

const nextConfig = {
  output: "export",
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
    ],
  },
  basePath: isGithubPages && !hasCustomDomain ? `/${repo}` : "",
  assetPrefix: isGithubPages && !hasCustomDomain ? `/${repo}/` : "",
  trailingSlash: true,
  reactStrictMode: true,
};

export default nextConfig;
