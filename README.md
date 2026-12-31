# z3のblog

z3ghxxx 的个人博客。应用安全工程师，关注 Web 渗透、SDL 与 AI/Agent 安全；这里记录安全研究、CTF 笔记和生活随笔。

- 联系：ID z3 ｜ 微信 z3ghxxxo_O ｜ GitHub [z3ghxxx](https://github.com/z3ghxxx)
- 内容使用 Markdown 写作，由 Git 管理，通过 GitHub Actions 自动发布到 GitHub Pages

- 线上地址：<https://z3ghxxx.github.io/blog/>（在仓库 **Settings → Pages** 中启用 GitHub Actions 后生效）
- 密码保护文章：明文放在 `private/posts/`，用 `pnpm protect:post` 生成密文，详见 [SITE.md](./SITE.md)
- 站点说明：[SITE.md](./SITE.md)

## 技术栈

- [Fonscape](https://github.com/UndefinedFons/Fonscape) 2.3.5：React + TypeScript + Vite 博客主题（MIT）
- Markdown + Frontmatter 内容管理
- GitHub Actions + GitHub Pages 自动构建部署

## 本地运行

需要 Node.js ≥ 22.18 和 pnpm 11.16。

```bash
pnpm install --frozen-lockfile
pnpm dev      # 本地预览，默认 http://localhost:5173
pnpm build    # 构建到 dist/
```

当前仓库使用便携版 Node 22.24 与 pnpm 11.16 验证通过。

## 写文章

在 `src/content/posts/` 新建 `<slug>.md`：

```yaml
---
title: "文章标题"
category: "随笔"
date: "2027-01-01T09:00:00+08:00"
excerpt: "一两句话的摘要。"
tags: ["随笔"]
image: "/assets/cover-hello.jpg"
---
```

`category` 可填“随笔”“笔记”“指南”；封面图放在 `public/assets/`。更多字段与站点配置说明见 [SITE.md](./SITE.md)。

## 部署

推送到 `main` 后，`.github/workflows/deploy-pages.yml` 会自动构建并部署到 GitHub Pages：

- 仓库为 `z3ghxxx/blog` 时，站点位于 `https://z3ghxxx.github.io/blog/`；
- 仓库为 `z3ghxxx.github.io` 时，站点位于 `https://z3ghxxx.github.io/`；
- 首次部署需要在 GitHub 仓库 **Settings → Pages → Build and deployment** 中把 **Source** 设为 **GitHub Actions**。

当前为纯静态博客，账户、评论、友链已关闭（`showCommunity: false`）。需要这些动态功能时，可参考 [Fonscape](https://github.com/UndefinedFons/Fonscape) 的部署说明接入 Cloudflare Workers + D1 或 Vercel + Turso。

## 目录

```text
blog/
├─ fonscape.config.js              # 站点资料、开关与头图
├─ src/content/posts/              # 文章（Markdown）
├─ public/assets/                  # 封面、头像
├─ public/static-api-shim.js       # GitHub Pages 静态数据垫片
├─ tools/inject-pages-shim.mjs     # 注入垫片并生成 404.html
├─ src/basePath.ts                 # 子路径部署适配
├─ .github/workflows/deploy-pages.yml
├─ SITE.md                         # 站点配置与部署说明
└─ LICENSE                         # Fonscape 的 MIT 许可
```

## 许可

界面基于 [Fonscape](https://github.com/UndefinedFons/Fonscape)，遵循 [MIT License](./LICENSE)。
