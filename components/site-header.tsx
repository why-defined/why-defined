"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Github, Menu, Search, X } from "lucide-react";
import { RepositoryLink } from "@/components/repository-link";
import { siteConfig } from "@/lib/site-config";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="shell nav-inner">
        <Link href="/" className="brand" aria-label="Why Defined 首页" onClick={closeMenu}>
          <span className="brand-mark">?</span>
          <span className="brand-type">
            <strong>Why Defined</strong>
            <small>数学定义故事库</small>
          </span>
        </Link>
        <nav className="main-nav" aria-label="主导航">
          <Link href="/#explore">浏览定义</Link>
          <Link href="/#method">讲解方法</Link>
          <Link href="/contribute">参与共建</Link>
        </nav>
        <div className="nav-actions">
          <Link className="icon-button" href="/#definition-search" aria-label="搜索定义">
            <Search size={18} />
          </Link>
          <RepositoryLink className="github-button">
            <Github size={17} />
            参与共建
          </RepositoryLink>
          <button
            className="mobile-menu"
            aria-label={menuOpen ? "关闭菜单" : "打开菜单"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((current) => !current)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <nav
        className={`mobile-navigation ${menuOpen ? "open" : ""}`}
        id="mobile-navigation"
        aria-label="移动端导航"
        aria-hidden={!menuOpen}
      >
        <Link href="/#explore" onClick={closeMenu}>浏览定义</Link>
        <Link href="/#method" onClick={closeMenu}>讲解方法</Link>
        <Link href="/contribute" onClick={closeMenu}>参与共建</Link>
        {siteConfig.githubUrl && (
          <RepositoryLink onClick={closeMenu}>
            <Github size={16} /> 查看项目仓库
          </RepositoryLink>
        )}
      </nav>
    </header>
  );
}
