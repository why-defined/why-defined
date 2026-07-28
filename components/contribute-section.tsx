import { ArrowRight, GitPullRequest, MessageCircleQuestion, PencilLine } from "lucide-react";
import Link from "next/link";
import { RepositoryLink } from "@/components/repository-link";

export function ContributeSection() {
  return (
    <section className="contribute-section" id="contribute">
      <div className="shell contribute-card">
        <div className="contribute-copy">
          <span className="eyebrow">THIS LIBRARY NEEDS YOUR QUESTION</span>
          <h2>每一个“为什么”，<br />都值得被认真回答</h2>
          <p>
            不必是数学家才能参与。提出一个没想通的问题、补充一个反例、修正一句表述，都是让定义变得更清楚的一步。
          </p>
          <div className="contribute-actions">
            <RepositoryLink className="dark-button">
              发起一次贡献 <ArrowRight size={17} />
            </RepositoryLink>
            <Link href="/contribute" className="quiet-link">
              阅读贡献指南
            </Link>
          </div>
        </div>
        <div className="contribute-paths">
          <article>
            <MessageCircleQuestion size={22} />
            <div><b>提出问题</b><span>用 Issue 留下一个定义困惑</span></div>
            <span>01</span>
          </article>
          <article>
            <PencilLine size={22} />
            <div><b>补充讲解</b><span>从直觉、反例或历史切入</span></div>
            <span>02</span>
          </article>
          <article>
            <GitPullRequest size={22} />
            <div><b>共同校对</b><span>通过 Pull Request 讨论与合并</span></div>
            <span>03</span>
          </article>
        </div>
      </div>
    </section>
  );
}
