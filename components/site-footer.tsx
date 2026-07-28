import Link from "next/link";
import { Github, Heart } from "lucide-react";
import { RepositoryLink } from "@/components/repository-link";
import { siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div>
          <Link href="/" className="brand footer-brand">
            <span className="brand-mark">?</span>
            <span className="brand-type">
              <strong>Why Defined</strong>
              <small>数学定义故事库</small>
            </span>
          </Link>
          <p>数学定义不是背诵规则，而是一次次面对问题后作出的选择。</p>
        </div>
        <div className="footer-links">
          <Link href="/#explore">浏览定义</Link>
          <Link href="/#method">写作规范</Link>
          <Link href="/contribute">参与贡献</Link>
          <RepositoryLink fallbackHref="/contribute#local-workflow">
            <Github size={15} /> {siteConfig.githubUrl ? "GitHub" : "内容模板"}
          </RepositoryLink>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© 2026 Why Defined · 内容以 CC BY-SA 4.0 开放</span>
        <span className="made-with">
          由社区用 <Heart size={13} fill="currentColor" /> 共同维护
        </span>
      </div>
    </footer>
  );
}
