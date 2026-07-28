"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, SlidersHorizontal, X } from "lucide-react";
import { courses, definitions } from "@/lib/definitions";

export function DefinitionExplorer() {
  const [course, setCourse] = useState("all");
  const [query, setQuery] = useState("");
  const searchInput = useRef<HTMLInputElement>(null);
  const completeCount = definitions.filter((item) => item.status === "完整").length;
  const draftCount = definitions.length - completeCount;

  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInput.current?.focus();
        searchInput.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      if (event.key === "Escape" && document.activeElement === searchInput.current) {
        setQuery("");
        searchInput.current?.blur();
      }
    }

    if (window.location.hash === "#definition-search") {
      window.setTimeout(() => searchInput.current?.focus(), 100);
    }
    window.addEventListener("keydown", focusSearch);
    return () => window.removeEventListener("keydown", focusSearch);
  }, []);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return definitions.filter((item) => {
      const matchesCourse = course === "all" || item.courseKey === course;
      const matchesQuery =
        !normalized ||
        [item.title, item.enTitle, item.teaser, item.course, ...item.questions, ...item.prerequisites]
          .join(" ")
          .toLowerCase()
          .includes(normalized);
      return matchesCourse && matchesQuery;
    });
  }, [course, query]);

  return (
    <section className="explore-section" id="explore">
      <div className="shell">
        <div className="section-heading split-heading">
          <div>
            <span className="eyebrow">EXPLORE THE LIBRARY</span>
            <h2>从一个困惑开始</h2>
          </div>
          <p>选择一门课程，看看那些熟悉的定义，曾经在回答怎样的问题。</p>
        </div>

        <div className="explorer">
          <aside className="course-filter" aria-label="按课程筛选">
            <div className="filter-title">
              <SlidersHorizontal size={16} />
              课程
            </div>
            {courses.map((item) => (
              <button
                key={item.key}
                className={course === item.key ? "active" : ""}
                onClick={() => setCourse(item.key)}
                aria-pressed={course === item.key}
              >
                <span className="course-mark">{item.mark}</span>
                <span>{item.label}</span>
                <small>{item.count}</small>
              </button>
            ))}
          </aside>

          <div className="definition-results">
            <label className="search-field" id="definition-search">
              <Search size={19} />
              <input
                ref={searchInput}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="搜索一个定义或困惑…"
                aria-label="搜索定义"
                aria-controls="definition-results"
              />
              {query ? (
                <button
                  type="button"
                  className="clear-search"
                  aria-label="清空搜索"
                  onClick={() => {
                    setQuery("");
                    searchInput.current?.focus();
                  }}
                >
                  <X size={15} />
                </button>
              ) : (
                <kbd>⌘ K</kbd>
              )}
            </label>

            <div className="result-meta" aria-live="polite">
              <span>共找到 {filtered.length} 个定义</span>
              <span className="legend">
                <i /> {completeCount} 篇完整讲解
                {draftCount > 0 && <><i className="muted-dot" /> {draftCount} 篇等待共建</>}
              </span>
            </div>

            <div className="definition-grid" id="definition-results">
              {filtered.map((item, index) => (
                <Link
                  href={`/definitions/${item.slug}`}
                  className={`definition-card accent-${item.accent}`}
                  key={item.slug}
                  style={{ "--delay": `${index * 45}ms` } as React.CSSProperties}
                >
                  <div className="card-top">
                    <span className="course-tag">{item.course}</span>
                    <span
                      className={`status-dot ${item.status === "待补充" ? "waiting" : ""}`}
                      title={item.status}
                    />
                  </div>
                  <div className="math-stamp">{item.symbol}</div>
                  <h3>{item.title}</h3>
                  <span className="en-title">{item.enTitle}</span>
                  <p>{item.teaser}</p>
                  <div className="card-footer">
                    <span>{item.readingMinutes} 分钟 · {item.questions.length} 个关键问题</span>
                    <span className="read-more">
                      阅读故事 <ArrowUpRight size={15} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="empty-state">
                <span>∅</span>
                <h3>还没有找到这个定义</h3>
                <p>也许它正等着你来写下第一个问题。</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
