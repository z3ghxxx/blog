# z3のblog · 站点说明

本站基于开源的 [Fonscape](https://github.com/UndefinedFons/Fonscape)（v2.3.5，MIT）主题搭建。主题的原始文档与升级说明见上游仓库，本文件记录这个站点自己的配置与发布方式。

## 本地运行

环境要求：Node.js ≥ 22.18，pnpm 11.16。

```bash
pnpm install --frozen-lockfile
pnpm dev      # 本地预览，默认 http://localhost:5173
pnpm build    # 构建到 dist/
pnpm check    # 官方完整检查（内容、测试、类型、lint、构建、性能预算）
```

本地开发时没有后端进程，页脚运行时间与浏览量会走失败回退；GitHub Pages 构建会注入静态数据垫片，线上不会出现这些请求错误。

## 站点自定义内容

| 内容 | 位置 |
| --- | --- |
| 站点资料、开关、头图 | `fonscape.config.js`（user 归属，升级不会覆盖） |
| 文章 | `src/content/posts/*.md`（user 归属） |
| 图片与头像 | `public/assets/`（user 归属） |
| 图标 | `public/favicon.svg` |
| 封面与头图 | Fonscape 演示站插画，已下载到 `public/assets/template/` |
| 头像 | `public/assets/avatar.webp` |
| 博客园迁移图片 | `public/assets/legacy/` |

当前配置：

- 站点名 `z3のblog`，作者 z3ghxxx，分类为 随笔 / 笔记。
- 文章共 43 篇：博客园迁移 42 篇（25 篇单篇 +《BUU刷题记录》拆分的 17 篇独立文章；已排除《数据结构学习记录》），以及《2026 年碎碎念（屁话版）》。
- `showPoems`、`showMusic` 关闭；`showCommunity` 关闭（GitHub Pages 为纯静态托管，账户、评论、友链需要 Fonscape 官方后端）。
- `siteUrl` 留空时本地不生成 RSS 与站点地图；GitHub Pages 工作流会注入站点地址。本地模拟项目站点构建：

  ```powershell
  $env:BASE_PATH = '/blog/'
  $env:SITE_URL = 'https://<你的用户名>.github.io/blog'
  pnpm build
  node tools/inject-pages-shim.mjs
  ```

`BASE_PATH` 会同时传给 Vite（`base`）与运行时辅助函数（`src/basePath.ts`）；不设置时为 `/`，与 Fonscape 官方根路径部署一致。

## 发布到 GitHub Pages（已内置）

仓库的 `.github/workflows/deploy-pages.yml` 会在推送 `main` 后自动构建并部署，支持两种仓库：

| 仓库 | BASE_PATH | 访问地址 |
| --- | --- | --- |
| `<用户名>.github.io` | `/` | `https://<用户名>.github.io` |
| 任意名称，例如 `blog` | `/blog/` | `https://<用户名>.github.io/blog/` |

1. 在 GitHub 新建公开仓库（`blog` 或 `<用户名>.github.io` 都可以）。
2. 在仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**（工作流也会尝试自动开启）。
3. 推送 `main` 后等待 **Actions** 中的 `Deploy to GitHub Pages` 完成。

工作流会计算 `BASE_PATH` 和 `SITE_URL`（包含子路径），随后：

- 构建时把 Vite 资源、页面路由、内容分块、图片和 RSS 链接统一到子路径前缀；
- 调用 `tools/inject-pages-shim.mjs` 注入 `public/static-api-shim.js`，为 `/api/site/runtime`、`/api/content/stats`、`/api/content/view` 返回静态数据（页脚运行时间正常、浏览量为 0、无 404 报错）；
- 将 `index.html` 复制为 `404.html`，让 `/posts`、`/post/<slug>`、`/about` 等路径刷新或直达时仍能加载 SPA（GitHub Pages 以 404 状态返回该文件，页面本身正常渲染）。

这些处理只影响 GitHub Pages 产物；Cloudflare 与 Vercel 构建保持 Fonscape 官方行为（`BASE_PATH` 未设置时 base 为 `/`）。

绑定自定义域名后站点位于域名根路径，需要把工作流中的 `BASE_PATH` 改为 `/`，并把 `SITE_URL` 设为自定义域名。

## 子路径适配说明

Fonscape 官方要求站点部署在域名根路径。为了让 `blog` 这样的项目仓库也能使用 GitHub Pages，本项目在主题源码上做了少量站点级适配：

- `src/basePath.ts`：读取构建时的 `BASE_PATH` / Vite `BASE_URL`，提供 `withBasePath()` 与 `stripBasePath()`。
- `src/routes.ts`、`src/sectionAvailability.ts`、`src/routeState.ts`、`src/heroImages.ts`、`src/responsiveImages.ts`、`src/content/index.ts`、`src/appRoutes.tsx`、`src/RichArticleContent.tsx`、`src/ZoomableImage.tsx`、`src/main.tsx`：路由、图片、内容分块、字体样式与 Markdown 链接的子路径处理。
- `src/siteUrl.ts`：允许 `siteUrl` 带子目录，RSS 与站点地图据此生成。
- `vite.config.mjs`：设置 `base` 并让路由预加载脚本识别子路径；`scripts/generate-sitemap.ts` 使用内部路由生成绝对地址。

升级 Fonscape 主题时，这些 theme 归属文件可能与上游改动冲突，需要先阅读 Updater 的合并提示，再决定保留本站适配。配置、文章和图片属于 user 归属，升级不会覆盖；新增的未登记文件（`SITE.md`、`tools/`、`public/static-api-shim.js`、`public/favicon.svg`）会被 Updater 跳过。上游自带的 `README.md`、`GUIDE.md`、`AGENTS.md` 已从站点仓库移除，主题说明统一以上游仓库为准；升级时 Updater 可能会恢复这些主题文档，可以直接删除。

## 加密文章（密码保护）

本站支持给文章加密码：带 `locked: true` 的文章只显示标题、封面和密码框，正文用密码在浏览器本地解密后显示。正文以 `PBKDF2-SHA256`（600,000 次迭代）+ `AES-256-GCM` 加密，网站只发布密文，密码不会上传、也不会写进仓库。

1. 把明文放在 `private/posts/<slug>.md`（`private/` 已加入 `.gitignore`，不要提交它）。
2. 设置密码并生成加密文章：

   ```powershell
   $env:FONSCAPE_POST_PASSWORD = '你的强密码'
   pnpm protect:post private/posts/<slug>.md
   ```

   脚本会生成两个文件：

   - `src/content/posts/<slug>.md`：只包含公开元数据的 stub，带 `locked: true` 和字数统计
   - `public/fonscape/protected/<slug>.json`：加密后的正文载荷

3. 把 stub 和密文载荷一起提交并推送，GitHub Actions 会自动部署。
4. 修改文章时编辑 `private/posts/<slug>.md` 后重新运行脚本。只改标题、摘要、封面可以直接改 stub，但下次运行脚本会用明文源的 frontmatter 覆盖 stub。

说明：

- 标题、摘要、封面、标签、日期是公开的；正文在输入密码前只以密文存在。
- 正文里用相对路径引用的本地图片（例如 `![图](pic.webp)`，图片与明文一起放在 `private/posts/` 下）会被转成 data URL 一并加密；`/assets/...`、外链图片和封面不会加密。
- 密码只在浏览器里用于派生密钥，刷新页面后需要重新输入。
- 正文里有大量 `$`（例如 PHP 变量）时，可以在 Frontmatter 加上 `math: false` 关闭数学公式渲染，避免文字被误识别成公式。
- 纯静态站没有服务端鉴权，拿到密文的人可以离线猜密码；请使用足够长的强密码，不要复用重要账号的密码。
- 浏览器需要 HTTPS 或 localhost 才能使用 WebCrypto 解密。

## 需要账户与评论时（可选，官方方案）

按 [Fonscape 官方指南](https://github.com/UndefinedFons/Fonscape/blob/main/GUIDE.md) 的「部署」章节，把同一仓库接入 Cloudflare Workers + D1 或 Vercel + Turso，即可启用 Fonscape 的账户、评论、通知、浏览量统计与站点运行时间。步骤概要：

1. 在 `fonscape.config.js` 中把 `showCommunity` 改为 `true`。
2. 按官方一键部署按钮或 `wrangler` / Vercel 配置部署，并设置自行生成、不含默认值的 `ADMIN_BOOTSTRAP_TOKEN`。
3. 打开 `/admin/setup` 用该令牌创建首位管理员。

注意：接入后端后不要再走 GitHub Pages 的静态垫片产物，否则只会得到静态数据。
