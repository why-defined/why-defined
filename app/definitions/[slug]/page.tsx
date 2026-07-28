import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CircleDashed,
  Clock3,
  FilePenLine,
  Github,
  MessageCircle,
} from "lucide-react";
import { ArticleMarkdown } from "@/components/article-markdown";
import { RepositoryLink } from "@/components/repository-link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { definitionArticles } from "@/lib/generated-articles";
import { definitions, getDefinition } from "@/lib/definitions";
import { absoluteSiteUrl } from "@/lib/site-config";

export function generateStaticParams() {
  return definitions.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getDefinition(slug);
  return {
    title: item ? `${item.title}为什么这样定义？` : "未找到定义",
    description: item?.teaser,
    alternates: item ? { canonical: absoluteSiteUrl(`/definitions/${item.slug}`) } : undefined,
    openGraph: item ? {
      type: "article",
      title: `${item.title}为什么这样定义？`,
      description: item.teaser,
      url: absoluteSiteUrl(`/definitions/${item.slug}`),
      modifiedTime: item.updatedAt,
      section: item.course,
    } : undefined,
  };
}

export default async function DefinitionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getDefinition(slug);
  const article = definitionArticles[slug];
  if (!item || !article) notFound();

  const isComplete = item.status === "完整" && article.sections.length > 0;
  const related = item.related
    .map((relatedSlug) => getDefinition(relatedSlug))
    .filter((definition) => definition !== undefined);
  const currentIndex = definitions.findIndex((definition) => definition.slug === slug);
  const previousDefinition = definitions[currentIndex - 1];
  const nextDefinition = definitions[currentIndex + 1];

  return (
    <>
      <SiteHeader />
      <main className="story-page" id="main-content">
        <div className="story-hero">
          <div className="grid-paper" />
          <div className="shell">
            <Link href="/#explore" className="back-link">
              <ArrowLeft size={16} /> 返回定义库
            </Link>
            <div className="story-title-row">
              <div>
                <div className="story-meta">
                  <span>{item.course}</span><i>·</i>
                  <span>{item.stage}</span><i>·</i>
                  <span className={isComplete ? "complete" : ""}>{item.status}</span><i>·</i>
                  <span className="reading-time"><Clock3 size={12} /> {item.readingMinutes} 分钟</span>
                </div>
                <h1>{item.title}</h1>
                <p className="story-en">{item.enTitle}</p>
                <p className="story-question">为什么要这样定义？</p>
              </div>
              <div className={`story-symbol accent-${item.accent}`}>{item.symbol}</div>
            </div>
          </div>
        </div>

        <div className={`shell story-layout ${!isComplete ? "draft-layout" : ""}`}>
          <aside className="story-toc">
            <span>{isComplete ? "本文路径" : "文章状态"}</span>
            {isComplete ? (
              article.sections.map((section, index) => (
                <a href={`#${section.id}`} className={index === 0 ? "active" : ""} key={section.id}>
                  {String(index + 1).padStart(2, "0")} {section.title}
                </a>
              ))
            ) : (
              <div className="draft-status"><CircleDashed size={14} /> 等待共建</div>
            )}
            <div className="toc-rule" />
            <a href="#discussion"><MessageCircle size={14} /> 参与共建</a>
            <RepositoryLink path={item.sourcePath} mode="edit">
              <Github size={14} /> 编辑本页
            </RepositoryLink>
          </aside>

          <article className="story-content">
            {isComplete ? (
              article.sections.map((section, index) => (
                <section id={section.id} key={section.id}>
                  <span className="chapter-label">
                    {String(index + 1).padStart(2, "0")} · {section.title}
                  </span>
                  <h2>{section.title}</h2>
                  <ArticleMarkdown>{section.body}</ArticleMarkdown>
                </section>
              ))
            ) : (
              <section className="draft-article">
                <div className="draft-icon"><FilePenLine size={24} /></div>
                <span className="eyebrow">AN OPEN QUESTION</span>
                <h2>这篇定义故事还在生长</h2>
                <ArticleMarkdown>{article.intro}</ArticleMarkdown>
                <div className="draft-questions">
                  <span>最需要回答的问题</span>
                  {item.questions.map((question, index) => (
                    <div key={question}>
                      <small>{String(index + 1).padStart(2, "0")}</small>
                      <p>{question}</p>
                    </div>
                  ))}
                </div>
                <div className="draft-outline">
                  <BookOpen size={18} />
                  <div>
                    <b>建议的写作结构</b>
                    <p>问题 → 直觉 → 正式定义 → 条件必要性 → 反例 → 后续关系 → 历史与参考</p>
                  </div>
                </div>
              </section>
            )}

            {related.length > 0 && (
              <section className="related-section" id="related">
                <span className="chapter-label">继续探索</span>
                <h2>与这个定义相连</h2>
                <div className="related-grid">
                  {related.map((definition) => (
                    <Link href={`/definitions/${definition.slug}`} key={definition.slug}>
                      <span>{definition.course}</span>
                      <b>{definition.title}</b>
                      <small>{definition.teaser}</small>
                      <ArrowRight size={16} />
                    </Link>
                  ))}
                </div>
              </section>
            )}

            <nav className="story-pagination" aria-label="定义文章导航">
              {previousDefinition ? (
                <Link href={`/definitions/${previousDefinition.slug}`} className="previous">
                  <span>上一篇</span>
                  <b><ArrowLeft size={15} /> {previousDefinition.title}</b>
                </Link>
              ) : <span />}
              {nextDefinition ? (
                <Link href={`/definitions/${nextDefinition.slug}`} className="next">
                  <span>下一篇</span>
                  <b>{nextDefinition.title} <ArrowRight size={15} /></b>
                </Link>
              ) : <span />}
            </nav>

            <section className="discussion-card" id="discussion">
              <div>
                <span className="eyebrow">A LIVING DEFINITION</span>
                <h2>{isComplete ? "这篇讲解还可以更好" : "从一个问题开始贡献"}</h2>
                <p>
                  {isComplete
                    ? "发现不严谨的地方？有更漂亮的反例或更直观的解释？欢迎继续打磨。"
                    : "不必一次写完全文。补充一个反例、一段直觉或一条可靠参考资料，都是贡献。"}
                </p>
              </div>
              <RepositoryLink className="dark-button" path={item.sourcePath} mode="edit">
                {isComplete ? "编辑这篇文章" : "开始补充"} <ArrowRight size={16} />
              </RepositoryLink>
            </section>
          </article>

          {isComplete && (
            <aside className="story-aside">
              <span>这一页回答</span>
              {item.questions.map((question, index) => (
                <div key={question}>
                  <small>{String(index + 1).padStart(2, "0")}</small>
                  <p>{question}</p>
                </div>
              ))}
              <div className="article-facts">
                <small>前置知识</small>
                <p>{item.prerequisites.join(" · ") || "无"}</p>
                <small>更新日期</small>
                <p>{item.updatedAt}</p>
              </div>
            </aside>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
