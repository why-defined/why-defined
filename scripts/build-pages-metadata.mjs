import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

const projectRoot = process.cwd();
const contentRoot = path.join(projectRoot, "content", "definitions");
const outputRoot = path.resolve(projectRoot, process.argv[2] ?? "out");
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");
const configuredBasePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim().replace(/\/+$/, "");
const basePath = configuredBasePath
  ? `/${configuredBasePath.replace(/^\/+/, "")}`
  : "";

if (!siteUrl) {
  throw new Error("NEXT_PUBLIC_SITE_URL is required to generate Pages metadata.");
}

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(entries.map(async (entry) => {
    const fullPath = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(fullPath) : fullPath;
  }));
  return files.flat().filter((file) => file.endsWith(".mdx")).sort();
}

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

const definitions = await Promise.all((await walk(contentRoot)).map(async (file) => {
  const { data } = matter(await readFile(file, "utf8"));
  return {
    slug: String(data.slug),
    updatedAt: String(data.updatedAt),
  };
}));

const routes = [
  { path: "", lastModified: "2026-07-28", changeFrequency: "weekly", priority: "1.0" },
  { path: "/contribute", lastModified: "2026-07-28", changeFrequency: "monthly", priority: "0.6" },
  ...definitions.map((definition) => ({
    path: `/definitions/${definition.slug}`,
    lastModified: definition.updatedAt,
    changeFrequency: "monthly",
    priority: "0.8",
  })),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((route) => `  <url>
    <loc>${escapeXml(`${siteUrl}${route.path}/`)}</loc>
    <lastmod>${escapeXml(route.lastModified)}</lastmod>
    <changefreq>${route.changeFrequency}</changefreq>
    <priority>${route.priority}</priority>
  </url>`).join("\n")}
</urlset>
`;

await writeFile(path.join(outputRoot, "sitemap.xml"), sitemap);
await writeFile(
  path.join(outputRoot, "robots.txt"),
  `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`,
);
await writeFile(
  path.join(outputRoot, "manifest.webmanifest"),
  `${JSON.stringify({
    name: "Why Defined · 数学定义故事库",
    short_name: "Why Defined",
    description: "从问题、直觉与反例出发，理解数学定义为什么这样定义。",
    start_url: `${basePath}/`,
    scope: `${basePath}/`,
    display: "standalone",
    background_color: "#f7f4ed",
    theme_color: "#1f6a58",
    lang: "zh-CN",
    icons: [
      {
        src: `${basePath}/icon.svg`,
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  }, null, 2)}
`,
);
await writeFile(path.join(outputRoot, ".nojekyll"), "");
console.log(`Generated Pages metadata for ${routes.length} routes.`);
