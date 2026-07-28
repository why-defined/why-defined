import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

const projectRoot = process.cwd();
const contentRoot = path.join(projectRoot, "content", "definitions");
const metadataOutput = path.join(projectRoot, "lib", "generated-metadata.ts");
const articlesOutput = path.join(projectRoot, "lib", "generated-articles.ts");

const courseCatalog = [
  { key: "analysis", label: "数学分析", mark: "ε" },
  { key: "linear", label: "线性代数", mark: "A" },
  { key: "probability", label: "概率论", mark: "P" },
  { key: "real", label: "实变函数", mark: "μ" },
  { key: "algebra", label: "抽象代数", mark: "G" },
  { key: "topology", label: "拓扑学", mark: "◯" },
];

const frontmatterSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1),
  enTitle: z.string().min(1),
  course: z.string().min(1),
  courseKey: z.enum(["analysis", "linear", "probability", "real", "algebra", "topology"]),
  stage: z.enum(["入门", "进阶"]),
  teaser: z.string().min(20),
  symbol: z.string().min(1),
  accent: z.enum(["coral", "blue", "amber", "green", "violet"]),
  status: z.enum(["完整", "待补充"]),
  questions: z.array(z.string().min(1)).min(2).refine((items) => new Set(items).size === items.length, "questions must be unique"),
  prerequisites: z.array(z.string()).default([]),
  related: z.array(z.string()).default([]),
  updatedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "updatedAt must use YYYY-MM-DD"),
});

const requiredSections = [
  "问题从哪里来",
  "直觉想抓住什么",
  "正式定义",
  "条件为何不能少",
  "去掉条件会怎样",
  "它开启了什么",
  "历史与参考",
];

function sectionId(index) {
  return ["problem", "intuition", "definition", "conditions", "counterexamples", "after", "history"][index] ?? `section-${index + 1}`;
}

function parseSections(markdown) {
  const matches = [...markdown.matchAll(/^##\s+(.+)$/gm)];
  return {
    intro: markdown.slice(0, matches[0]?.index ?? markdown.length).trim(),
    sections: matches.map((match, index) => {
      const start = match.index + match[0].length;
      const end = matches[index + 1]?.index ?? markdown.length;
      return {
        id: sectionId(index),
        title: match[1].trim(),
        body: markdown.slice(start, end).trim(),
      };
    }),
  };
}

function estimateReadingMinutes(markdown) {
  const chineseCharacters = (markdown.match(/[\u3400-\u9fff]/g) ?? []).length;
  const latinWords = (markdown.match(/[A-Za-z]+(?:'[A-Za-z]+)?/g) ?? []).length;
  return Math.max(1, Math.ceil((chineseCharacters + latinWords * 2) / 420));
}

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(entries.map(async (entry) => {
    const fullPath = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(fullPath) : fullPath;
  }));
  return files.flat().filter((file) => file.endsWith(".mdx")).sort();
}

const files = await walk(contentRoot);
if (files.length === 0) throw new Error("No definition content found.");

const definitions = [];
const articles = {};
const seenSlugs = new Set();

for (const file of files) {
  const source = await readFile(file, "utf8");
  const parsed = matter(source);
  const result = frontmatterSchema.safeParse(parsed.data);
  if (!result.success) {
    throw new Error(`${path.relative(projectRoot, file)} frontmatter invalid:\n${result.error.message}`);
  }

  const meta = result.data;
  if (seenSlugs.has(meta.slug)) throw new Error(`Duplicate definition slug: ${meta.slug}`);
  seenSlugs.add(meta.slug);

  const relativeParts = path.relative(contentRoot, file).split(path.sep);
  if (relativeParts[0] !== meta.courseKey) {
    throw new Error(`${meta.slug}: file must live under content/definitions/${meta.courseKey}/`);
  }
  if (path.basename(file) !== `${meta.slug}.mdx`) {
    throw new Error(`${meta.slug}: filename must be ${meta.slug}.mdx`);
  }

  const expectedCourse = courseCatalog.find((course) => course.key === meta.courseKey);
  if (expectedCourse?.label !== meta.course) {
    throw new Error(`${meta.slug}: course must be "${expectedCourse?.label}" for courseKey "${meta.courseKey}"`);
  }

  const article = parseSections(parsed.content);
  const sections = article.sections;
  if (meta.status === "完整") {
    const headings = sections.map((section) => section.title);
    if (headings.length !== requiredSections.length || headings.some((heading, index) => heading !== requiredSections[index])) {
      throw new Error(`${meta.slug}: completed article sections must appear once in the required order`);
    }
    if (article.intro) throw new Error(`${meta.slug}: completed article must begin with its first ## section`);
    for (const section of sections) {
      if (section.body.length < 80) throw new Error(`${meta.slug}: section "${section.title}" is too short`);
    }
    const historySection = sections.find((section) => section.title === "历史与参考");
    const referenceCount = historySection?.body.match(/^- /gm)?.length ?? 0;
    if (referenceCount < 2) throw new Error(`${meta.slug}: history section needs at least two references`);
    if (parsed.content.length < 1500) throw new Error(`${meta.slug}: completed article is too short to be marked 完整`);
  }

  definitions.push({
    ...meta,
    readingMinutes: estimateReadingMinutes(parsed.content),
    sourcePath: path.relative(projectRoot, file).split(path.sep).join("/"),
  });
  articles[meta.slug] = { slug: meta.slug, ...article };
}

definitions.sort((a, b) => {
  const courseDifference =
    courseCatalog.findIndex((course) => course.key === a.courseKey) -
    courseCatalog.findIndex((course) => course.key === b.courseKey);
  if (courseDifference !== 0) return courseDifference;
  if (a.status !== b.status) return a.status === "完整" ? -1 : 1;
  return a.title.localeCompare(b.title, "zh-CN");
});

for (const definition of definitions) {
  for (const relatedSlug of definition.related) {
    if (relatedSlug === definition.slug) throw new Error(`${definition.slug}: cannot relate to itself`);
    if (!seenSlugs.has(relatedSlug)) throw new Error(`${definition.slug}: unknown related definition "${relatedSlug}"`);
  }
}

const courses = [
  { key: "all", label: "全部", mark: "∑", count: definitions.length },
  ...courseCatalog.map((course) => ({
    ...course,
    count: definitions.filter((definition) => definition.courseKey === course.key).length,
  })),
];

const metadataSource = `// Generated by scripts/build-content.mjs. Do not edit by hand.
import type { Course, Definition } from "./content-types";

export const courses: Course[] = ${JSON.stringify(courses, null, 2)};

export const definitions: Definition[] = ${JSON.stringify(definitions, null, 2)};
`;

const articlesSource = `// Generated by scripts/build-content.mjs. Do not edit by hand.
import type { DefinitionArticle } from "./content-types";

export const definitionArticles: Record<string, DefinitionArticle> = ${JSON.stringify(articles, null, 2)};
`;

await writeFile(metadataOutput, metadataSource);
await writeFile(articlesOutput, articlesSource);
console.log(`Validated ${definitions.length} definitions (${definitions.filter((item) => item.status === "完整").length} complete).`);
