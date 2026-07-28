import Link from "next/link";
import { ArrowDown, ArrowRight, Github } from "lucide-react";
import { RepositoryLink } from "@/components/repository-link";

export function Hero() {
  return (
    <section className="hero">
      <div className="grid-paper" aria-hidden="true" />
      <div className="shell hero-inner">
        <div className="hero-copy">
          <div className="hero-kicker">
            <span className="kicker-line" />
            A COMMUNITY-BUILT MATH LIBRARY
          </div>
          <h1>
            一个数学定义，
            <br />
            <em>为什么</em>要这样定义？
          </h1>
          <p className="hero-lead">
            公式告诉你「是什么」，故事告诉你「为什么」。
            <br />
            从问题、直觉与反例出发，重新认识那些熟悉的定义。
          </p>
          <div className="hero-actions">
            <Link href="#explore" className="primary-button">
              开始探索 <ArrowDown size={17} />
            </Link>
            <RepositoryLink className="text-button">
              <Github size={17} /> 参与开放共建
              <ArrowRight size={15} />
            </RepositoryLink>
          </div>
          <div className="hero-proof">
            <div className="avatar-stack" aria-hidden="true">
              <span>∫</span><span>π</span><span>λ</span><span>Σ</span>
            </div>
            <p>
              <strong>开放、严谨、可讨论</strong>
              <small>每个定义都由社区共同打磨</small>
            </p>
          </div>
        </div>

        <div className="hero-visual" aria-label="从直觉到定义的推导草稿">
          <div className="tape tape-top" />
          <div className="note-paper">
            <span className="paper-label">一张定义的草稿</span>
            <div className="scribble-note note-one">“越来越近”…多近？</div>
            <div className="formula formula-one">
              <span>lim</span>
              <small>x → a</small>
              <b>f(x) = L</b>
            </div>
            <svg className="curve-sketch" viewBox="0 0 320 165" aria-hidden="true">
              <path d="M20 132 H300 M44 150 V18" className="axis" />
              <path d="M48 124 C95 120, 112 82, 153 75 C190 69, 214 37, 286 31" />
              <path d="M153 139 V75 M38 75 H153" className="guide" />
              <circle cx="153" cy="75" r="5" />
              <text x="145" y="155">a</text>
              <text x="18" y="80">L</text>
            </svg>
            <div className="epsilon-card">
              <span>∀ ε &gt; 0</span>
              <b>∃ δ &gt; 0</b>
              <small>让误差可以被任意控制</small>
            </div>
            <div className="scribble-note note-two">不是抵达，是承诺！</div>
            <svg className="red-arrow" viewBox="0 0 80 45" aria-hidden="true">
              <path d="M5 38 C24 11, 50 9, 69 19" />
              <path d="M59 11 L70 19 L57 24" />
            </svg>
          </div>
          <div className="mini-note">
            <span>去掉 “任意” 会怎样？</span>
            <b>反例会告诉你答案。</b>
          </div>
        </div>
      </div>
      <div className="hero-ribbon">
        <span>从直觉出发</span><i>→</i>
        <span>遭遇反例</span><i>→</i>
        <span>修补条件</span><i>→</i>
        <span>保留关键性质</span>
      </div>
    </section>
  );
}
