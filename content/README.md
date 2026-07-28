# 内容目录

每个数学定义对应 `definitions/<course>/<slug>.mdx` 文件。页面标题、课程、状态和关联关系来自 frontmatter，正文使用标准 Markdown，并支持 `$...$` 与 `$$...$$` 数学公式。

## 完整文章的固定章节

标记为 `status: 完整` 的文章必须按照以下顺序包含且仅包含这些二级标题：

1. 问题从哪里来
2. 直觉想抓住什么
3. 正式定义
4. 条件为何不能少
5. 去掉条件会怎样
6. 它开启了什么
7. 历史与参考

构建脚本会检查元数据、目录与 slug、重复问题、关联定义、章节顺序、最低内容长度和参考资料。运行：

```bash
npm run content:build
```

新增文章时可复制 [`definition-template.mdx`](./definition-template.mdx)。模板位于 `definitions` 目录外，因此不会被网站收录。

除非文件中另有说明，本目录的原创内容采用
[CC BY-SA 4.0](../LICENSE-CONTENT) 许可。
