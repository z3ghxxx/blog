---
title: "发布指南：把博客部署到 GitHub Pages"
category: "指南"
date: "2026-12-10T16:00:00+08:00"
slug: "deploy-github-pages"
excerpt: "一步步把 Fonscape 博客推上 GitHub，并通过 Actions 自动发布成公开可访问的网站。"
tags: ["指南", "GitHub Pages", "部署"]
series: "博客搭建"
seriesOrder: 2
image: "/assets/cover-deploy.jpg"
cardPosition: "50% 50%"
---

这个博客通过 GitHub Pages 公开访问：推送代码后，GitHub Actions 会构建 Fonscape 站点并自动部署。下面是完整的发布步骤。

## 第一步：创建 GitHub 仓库

登录 GitHub，新建一个 **Public** 仓库。两种命名方式都可以：

| 仓库名 | 访问地址 |
| --- | --- |
| `<你的用户名>.github.io` | `https://<你的用户名>.github.io` |
| 任意名称，例如 `blog` | `https://<你的用户名>.github.io/<仓库名>/` |

仓库保持不勾选“初始化 README”。本文以仓库名 `blog` 为例，站点会部署在 `https://<你的用户名>.github.io/blog/`。

## 第二步：开启 GitHub Pages

进入仓库的 **Settings → Pages → Build and deployment**，把 **Source** 选择为 **GitHub Actions**。

如果这一步没有提前设置，工作流里的 `actions/configure-pages` 也会尝试自动开启 Pages。若首次运行失败，手动按上面的步骤设置后再重新运行即可。

## 第三步：推送代码

在博客目录执行以下命令（把地址换成你自己的仓库）：

```bash
git init
git add .
git commit -m "init: 初始化博客"
git branch -M main
git remote add origin https://github.com/<你的用户名>/blog.git
git push -u origin main
```

## 第四步：等待自动部署

推送成功后，打开仓库的 **Actions** 页面，可以看到 `Deploy to GitHub Pages` 工作流。它会：

1. 根据仓库名计算 `BASE_PATH` 与 `SITE_URL`，例如 `/blog/` 和 `https://<你的用户名>.github.io/blog`；
2. 安装依赖并执行 `pnpm build`；
3. 生成 RSS（`/feed.xml`）与站点地图（`/sitemap.xml`）；
4. 注入纯静态模式的数据垫片，并把 `index.html` 复制为 `404.html`，让 `/posts`、`/post/...` 这样的路径可以直接打开或刷新；
5. 上传产物并部署到 GitHub Pages。

构建完成后，访问 `https://<你的用户名>.github.io/blog/` 就能看到博客。

## 关于子路径

Fonscape 官方主题按站点根路径设计。这个站点加了一层构建时的 `BASE_PATH` 适配：工作流会自动识别仓库类型，把 Vite 资源、页面路由、内容分块、图片和 RSS 链接统一到 `/blog/` 这样的子路径下；仓库名为 `<你的用户名>.github.io` 时 `BASE_PATH` 为 `/`，与官方行为一致。

## 关于静态模式与评论

GitHub Pages 只能托管静态文件，因此 `fonscape.config.js` 里关闭了依赖数据库的账户、评论与友链板块：

```js
showCommunity: false,
```

Fonscape 官方支持的 Cloudflare Workers + D1 或 Vercel + Turso 部署可以启用这些社区功能。之后如果想加评论，可以按仓库 `README.md` 与 `GUIDE.md` 的说明接入，并把 `showCommunity` 改回 `true`。

## 绑定自定义域名（可选）

在 **Settings → Pages → Custom domain** 填写域名，在域名服务商处添加一条指向 `<你的用户名>.github.io` 的 CNAME 记录，最后勾选 **Enforce HTTPS**。

绑定自定义域名后站点位于域名根路径，需要把工作流中的 `BASE_PATH` 改为 `/`，并把 `SITE_URL` 设为自定义域名。
