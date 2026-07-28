import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found" id="main-content">
      <span>∅</span>
      <h1>这个定义还没有被写下</h1>
      <p>定义库仍在生长，也许下一篇故事正等着你。</p>
      <Link href="/">回到首页</Link>
    </main>
  );
}
