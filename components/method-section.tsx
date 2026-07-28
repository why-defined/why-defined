import { AlertTriangle, History, Lightbulb, Puzzle, Telescope } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Telescope,
    title: "问题从哪里来",
    text: "先回到定义出现之前：旧工具解决不了什么，哪种现象需要被准确描述？",
  },
  {
    number: "02",
    icon: Lightbulb,
    title: "直觉想抓住什么",
    text: "用图像、例子与自然语言，说清楚形式符号背后想保留的核心感觉。",
  },
  {
    number: "03",
    icon: AlertTriangle,
    title: "条件为何不能少",
    text: "逐条拆开定义。去掉一个条件，用最小的反例看看哪项关键性质会崩塌。",
  },
  {
    number: "04",
    icon: Puzzle,
    title: "它开启了什么",
    text: "连接后续定理与更大结构：这个定义为何好用，又让哪些证明成为可能？",
  },
];

export function MethodSection() {
  return (
    <section className="method-section" id="method">
      <div className="shell">
        <div className="method-intro">
          <span className="eyebrow">HOW WE TELL A DEFINITION</span>
          <h2>不止给出答案，<br />更展示答案如何长出来</h2>
          <p>
            每篇讲解沿着同一条推理路径展开。我们不把定义包装成凭空出现的规则，而是复原一次真实的数学选择。
          </p>
          <div className="history-chip">
            <History size={18} />
            <span><b>历史不是装饰</b> · 看见定义如何在争论与修正中成形</span>
          </div>
        </div>
        <div className="method-steps">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <article className="method-step" key={step.number}>
                <span className="step-number">{step.number}</span>
                <div className="step-icon"><Icon size={20} /></div>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
