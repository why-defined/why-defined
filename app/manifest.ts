import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Why Defined · 数学定义故事库",
    short_name: "Why Defined",
    description: "从问题、直觉与反例出发，理解数学定义为什么这样定义。",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f4ed",
    theme_color: "#1f6a58",
    lang: "zh-CN",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
