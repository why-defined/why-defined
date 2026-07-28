const configuredGithubUrl = process.env.NEXT_PUBLIC_GITHUB_REPO_URL?.replace(/\/+$/, "");
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");
const configuredBasePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim().replace(/\/+$/, "");
const basePath = configuredBasePath
  ? `/${configuredBasePath.replace(/^\/+/, "")}`
  : "";

export const siteConfig = {
  name: "Why Defined",
  title: "Why Defined · 数学定义故事库",
  description: "从问题、直觉与反例出发，理解一个数学定义为什么要这样定义。",
  siteUrl: configuredSiteUrl || "http://localhost:3000",
  basePath,
  githubUrl: configuredGithubUrl || null,
};

export function absoluteSiteUrl(path = "") {
  if (!path) return siteConfig.siteUrl;
  return `${siteConfig.siteUrl}/${path.replace(/^\/+/, "")}`;
}

export function repositoryUrl(path?: string, mode: "view" | "edit" = "view") {
  if (!siteConfig.githubUrl) return null;
  if (!path) return siteConfig.githubUrl;
  const action = mode === "edit" ? "edit" : "blob";
  return `${siteConfig.githubUrl}/${action}/main/${path}`;
}
