const isGithubPages = process.env.NEXT_PUBLIC_GITHUB_PAGES === "true";
const hasCustomDomain = process.env.NEXT_PUBLIC_CUSTOM_DOMAIN === "true";
const repo = "Nk-sethia-and-sons";

export const basePath =
  isGithubPages && !hasCustomDomain ? `/${repo}` : "";

export function asset(p: string): string {
  if (!p) return p;
  if (p.startsWith("http")) return p;
  const clean = p.startsWith("/") ? p : `/${p}`;
  return `${basePath}${clean}`;
}
