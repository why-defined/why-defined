# Why Defined · 数学定义故事库

> 数学定义不是背诵规则，而是为解决问题、排除反例、保留关键性质而逐步形成的选择。

Why Defined 是一个由社区共同维护的数学定义讲解网站。它不止收录形式化定义，更希望回答：一个数学定义为什么要这样定义？

在线访问：[https://why-defined.github.io/why-defined/](https://why-defined.github.io/why-defined/)

## 内容结构

每篇定义故事尽量回答：

- 定义出现前遇到了什么问题
- 它想刻画的直觉是什么
- 为什么必须包含这些条件
- 去掉某个条件会发生什么
- 是否存在但被排除的自然定义
- 它与后续定理有什么关系
- 历史上如何逐步形成

当前版本包含数学分析、线性代数、概率论、实变函数、抽象代数、拓扑学六个分类，共 12 篇完整定义故事。每篇文章都有独立的动机、严格定义、条件分析、反例、后续关系与参考资料。

## 内容如何维护

所有文章位于 [`content/definitions`](./content/definitions)，使用带 frontmatter 的 MDX/Markdown。首页元数据、课程数量、阅读时间和详情页正文都由内容文件生成。

```bash
npm run content:build
```

该命令会检查元数据、关联 slug、完整文章章节和最低内容长度。详细格式见 [`content/README.md`](./content/README.md)。

## 本地运行

```bash
npm install
npm run dev
```

浏览器访问 `http://localhost:3000`。

完整项目检查：

```bash
npm run validate
```

它会依次执行内容生成、TypeScript 检查、vinext 兼容检查和生产构建。

## 可选配置

复制 `.env.example` 为 `.env.local`：

```bash
cp .env.example .env.local
```

- `NEXT_PUBLIC_GITHUB_REPO_URL`：真实 GitHub 仓库地址；配置后“编辑本页”和贡献按钮会自动指向仓库。
- `NEXT_PUBLIC_SITE_URL`：正式站点地址，用于 canonical URL、站点地图和 robots.txt。
- `NEXT_PUBLIC_BASE_PATH`：站点位于域名子路径时使用；本地开发通常留空。

未配置 GitHub 地址时，相关入口会回到站内贡献指南，不会跳转到无意义的占位仓库。

## 部署

推送到 `main` 后，[GitHub Actions](./.github/workflows/pages.yml) 会构建静态站点并部署到 GitHub Pages。也可以在本地复现 Pages 构建：

```bash
STATIC_EXPORT=true \
NEXT_PUBLIC_BASE_PATH=/why-defined \
NEXT_PUBLIC_SITE_URL=https://why-defined.github.io/why-defined \
NEXT_PUBLIC_GITHUB_REPO_URL=https://github.com/why-defined/why-defined \
npm run build:pages
```

## 参与共建

欢迎通过 Issue 提出定义、疑问和勘误，也欢迎通过 Pull Request 补充讲解。开始之前请阅读 [CONTRIBUTING.md](./CONTRIBUTING.md)。

所有 Pull Request 会通过 GitHub Actions 自动检查内容结构、类型与生产构建。

## 许可证

- 网站代码采用 [MIT License](./LICENSE)。
- 原创数学讲解、图示与 `content/` 下的内容采用 [CC BY-SA 4.0](./LICENSE-CONTENT)。
- 引用的书名、作者名、商标和第三方材料仍归各自权利人所有。
