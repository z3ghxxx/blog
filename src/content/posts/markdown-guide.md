---
title: "写文章指南：这个博客怎么用"
category: "指南"
date: "2026-12-20T10:00:00+08:00"
slug: "markdown-guide"
excerpt: "从新建文章、填写 Frontmatter，到本地预览和推送发布，一篇讲清这个 Fonscape 博客的写作流程。"
tags: ["指南", "Markdown", "博客"]
series: "博客搭建"
seriesOrder: 3
image: "/assets/cover-markdown-guide.jpg"
cardPosition: "50% 50%"
---

这篇文章记录这个博客的日常写作流程，方便以后查阅。

## 新建文章

文章放在 `src/content/posts/` 目录下，文件名默认就是文章的网址。例如 `hello-world.md` 对应 `/post/hello-world`。

在文件开头写入 Frontmatter：

```yaml
---
title: "文章标题"
category: "随笔"
date: "2027-01-01T09:00:00+08:00"
slug: "my-new-post"
excerpt: "一两句话的摘要，会显示在文章列表和搜索结果里。"
tags: ["随笔", "技术"]
series: "博客搭建"
seriesOrder: 4
image: "/assets/cover-markdown-guide.jpg"
cardPosition: "50% 50%"
---
```

几个要点：

- `title`、`category`、`date` 是必填字段；
- `category` 要与 `fonscape.config.js` 里的 `postCategories` 对应，当前可用的是“随笔”“笔记”“指南”；
- 字符串统一用双引号，数组和对象必须写成合法 JSON；
- `slug` 只能使用小写字母、数字、`/`、`_`、`-`，不能以 `/` 结尾。

可选字段还有 `featured`（置顶）、`featuredOrder`（置顶顺序）、`coverMode`（`wide` 或 `none`）、`outlineNumbering`（章节编号）等，完整说明见仓库里的 `GUIDE.md`。

## 编写正文

Frontmatter 之后正常写 Markdown 即可：

```md
## 二级标题

正文段落，支持 **加粗**、*斜体*、[链接](https://example.com) 和 `行内代码`。

- 列表项一
- 列表项二

> 引用一段话。
```

主题基于 GFM，还支持表格、任务列表、代码块高亮、GitHub 风格提示块、KaTeX 数学公式与 Mermaid 图表。

提示块写法：

```md
> [!NOTE]
> 这是一条补充说明。
```

数学公式与图表：

```md
行内公式 $E=mc^2$。

$$
L = \frac{1}{2} \rho v^2 S C_L
$$
```

```mermaid
flowchart LR
  A[开始写作] --> B[本地预览] --> C[推送发布]
```

## 插入图片

把图片放到 `public/assets/` 目录下，在文章里用从站点根目录开始的路径引用：

```md
![图片说明](/assets/cover-markdown-guide.jpg)
```

## 本地预览

在博客目录执行：

```bash
pnpm install --frozen-lockfile
pnpm dev
```

打开终端里提示的本地地址（默认是 `http://localhost:5173`）即可实时预览，修改文章后页面会自动刷新。

## 构建与发布

```bash
pnpm build   # 生成静态文件到 dist/
git add .
git commit -m "post: 新文章标题"
git push
```

推送后 GitHub Actions 会自动重新构建并发布，一两分钟后线上页面就会更新。

## 小约定

- 标题简洁明确，尽量控制在 30 字以内；
- 日期使用带时区的 ISO 格式，例如 `2027-01-01T09:00:00+08:00`；
- 标签保持简短、准确，`excerpt` 认真写，它会出现在文章列表里；
- 封面图从 `public/assets/` 里选，文件名大小写要与配置一致。
