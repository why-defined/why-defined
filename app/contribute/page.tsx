import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileQuestion,
  GitPullRequest,
  MessageSquareText,
  PencilLine,
  TerminalSquare,
} from "lucide-react";
import { RepositoryLink } from "@/components/repository-link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { absoluteSiteUrl, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "参与共建",
  description: "从一个问题、一条反例或一次校对开始，共同完善数学定义故事库。",
  alternates: { canonical: absoluteSiteUrl("/contribute") },
};

const contributionPaths = [
  {
    icon: FileQuestion,
    title: "提出一个好问题",
    text: "指出哪个定义条件让你困惑、你原本会怎样定义，以及现有解释哪里没有说服你。",
  },
  {
    icon: PencilLine,
    title: "补充一段讲解",
    text: "不必一次写完整篇文章。一个准确直觉、一个最小反例或一条可靠史料都很有价值。",
  },
  {
    icon: MessageSquareText,
    title: "校对与讨论",
    text: "检查量词、符号、反例和历史表述。明确区分严格事实与方便理解的现代重构。",
  },
  {
    icon: GitPullRequest,
    title: "提交完整文章",
    text: "使用统一的七段结构，让新内容通过自动检查后进入定义库。",
  },
];

export default function ContributePage() {
  return (
    <>
      <SiteHeader />
      <main className="contribute-page" id="main-content">
        <section className="contribute-hero">
          <div className="grid-paper" />
          <div className="shell">
            <Link href="/" className="back-link"><ArrowLeft size={16} /> 返回首页</Link>
            <span className="eyebrow">BUILD THE LIBRARY TOGETHER</span>
            <h1>从一个真正的<br /><em>“为什么”</em>开始</h1>
            <p>这里需要的不只是答案，还需要好问题、反例、校对与不同理解路径。</p>
            <RepositoryLink className="primary-button" fallbackHref="/contribute#local-workflow">
              {siteConfig.githubUrl ? "查看项目仓库" : "查看本地流程"} <ArrowRight size={16} />
            </RepositoryLink>
          </div>
        </section>

        <section className="shell contribution-options">
          <div className="section-heading split-heading">
            <div><span className="eyebrow">WAYS TO CONTRIBUTE</span><h2>每种贡献都有价值</h2></div>
            <p>如果还没有配置 GitHub 仓库，你也可以直接在本地编辑内容文件并提交 Git commit。</p>
          </div>
          <div className="contribution-option-grid">
            {contributionPaths.map((path, index) => {
              const Icon = path.icon;
              return (
                <article key={path.title}>
                  <span>0{index + 1}</span>
                  <Icon size={22} />
                  <h3>{path.title}</h3>
                  <p>{path.text}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="contribution-workflow" id="local-workflow">
          <div className="shell">
            <div className="workflow-copy">
              <span className="eyebrow">LOCAL WORKFLOW</span>
              <h2>在本地写下一篇故事</h2>
              <p>文章使用普通 Markdown，并支持 LaTeX 数学公式。复制模板后，只需专注于内容。</p>
              <div className="workflow-checks">
                {["元数据与文件路径一致", "七个必要章节齐全", "关联定义真实存在", "历史部分包含参考资料"].map((item) => (
                  <span key={item}><CheckCircle2 size={15} /> {item}</span>
                ))}
              </div>
            </div>
            <div className="terminal-card">
              <div className="terminal-bar"><TerminalSquare size={15} /> Terminal <i /><i /><i /></div>
              <pre><code>{`# 1. 复制文章模板
cp content/definition-template.mdx \\
  content/definitions/analysis/new-topic.mdx

# 2. 编辑后检查内容
npm run content:build

# 3. 本地预览
npm run dev

# 4. 完整验证
npm run validate`}</code></pre>
            </div>
          </div>
        </section>

        <section className="shell writing-standard">
          <span className="eyebrow">EDITORIAL STANDARD</span>
          <h2>一篇完整文章要回答七件事</h2>
          <ol>
            {[
              ["问题从哪里来", "定义出现前，旧工具解决不了什么？"],
              ["直觉想抓住什么", "形式符号背后要保留哪种关键感觉？"],
              ["正式定义", "对象、条件与量词如何准确排列？"],
              ["条件为何不能少", "每个条件究竟承担什么任务？"],
              ["去掉条件会怎样", "最简单的反例是什么？"],
              ["它开启了什么", "哪些定理和结构依赖它？"],
              ["历史与参考", "它如何形成，事实依据在哪里？"],
            ].map(([title, text], index) => (
              <li key={title}><span>0{index + 1}</span><div><b>{title}</b><p>{text}</p></div></li>
            ))}
          </ol>
          <div className="standard-actions">
            <RepositoryLink className="dark-button" fallbackHref="/contribute#local-workflow">
              开始贡献 <GitPullRequest size={16} />
            </RepositoryLink>
            <Link href="/#explore">先浏览定义库 <ArrowRight size={15} /></Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
