import type { Metadata } from "next";
import "katex/dist/katex.min.css";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: siteConfig.title,
    template: "%s · Why Defined",
  },
  description: siteConfig.description,
  manifest: siteConfig.basePath ? `${siteConfig.basePath}/manifest.webmanifest` : undefined,
  keywords: ["数学定义", "数学分析", "线性代数", "概率论", "抽象代数", "拓扑学", "数学学习"],
  authors: [{ name: "Why Defined Community" }],
  alternates: { canonical: siteConfig.siteUrl },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.siteUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>
        <a className="skip-link" href="#main-content">跳到主要内容</a>
        {children}
      </body>
    </html>
  );
}
