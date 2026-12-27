# blog-source · ScofieldYu 的博客源码

线上地址：<https://scofieldsu.github.io>。Hexo 6，主题是自己写的 `themes/ink`：默认深色，是终端的样子；浅色是黑白灰的水墨，右上角切换；正文放在 mac 窗口里，封面由代码画，不依赖第三方库。
**这是唯一的维护仓库**：在此写文章，`git push` 后由 GitHub Actions 自动构建，并把生成的静态站点推送到 `Scofieldsu.github.io`（GitHub Pages 展示），无需再手动复制产物。

## 日常写文章（新流程）

```bash
# 1. 写文章（二选一）
npx hexo new "文章标题"          # 脚手架生成 source/_posts/<标题>.md
# 或直接新建 source/_posts/xxx.md（参考已有文章的 front-matter）

# 2. 本地预览（可选）
npx hexo server                 # http://localhost:4000
npx hexo generate && node tools/check-links.mjs   # 检查站内链接，CI 里也会跑

# 3. 发布 —— 只需一步 push
git add .
git commit -m "post: 文章标题"
git push                        # CI 自动构建并部署，约 1~2 分钟线上生效
```

发布链路：`push main` → GitHub Actions（`.github/workflows/deploy.yml`）→ `npm ci` + `hexo generate` + 检查站内链接 → 用新产物全量替换 `Scofieldsu.github.io` 的 master → GitHub Pages 更新。

## 一次性配置（已完成的，换机/重建时参考）

1. `Scofieldsu.github.io` 仓库 → **Settings → Deploy keys → Add key**，粘贴本仓库 `deploy_key.pub` 的内容，**勾选 "Allow write access"**；
2. 本仓库 → **Settings → Secrets and variables → Actions → New repository secret**，名称 `DEPLOY_KEY`，值为 `deploy_key` 私钥文件**全文**（含 `-----BEGIN OPENSSH PRIVATE KEY-----` 头尾）。

> `deploy_key` 私钥已被 `.gitignore` 排除，绝不入库；CI 只用 `GITHUB_WORKSPACE` 内的 `deploy_key.pub` 对应私钥（Secret 注入）推产物仓库。

## 写文章的约定

```yaml
---
title: 标题
date: 2026-12-26 20:00:00     # 网址由它决定，发布后不要改。写将来的时间就是定时发布，见下面
categories: AI 与 Agent        # 六选一：AI 与 Agent、自动化测试、测试工程、专项测试、编程、随笔
tags: [Agent 评测, 校准]
description: 一两句话，显示在列表和搜索引擎里
art: ledger                    # 可选，封面用哪张画；不写就按标题和分类自动选
old_path: 2026/12/01/旧标题/   # 可选，改过网址时写旧的，会自动跳转
---
```

**定时发布**：把 `date` 写成将来的时间，照常提交。CI 每天 20:10 重新构建一次，到时间的文章会自动出现，不用守着。

结论放最前面。数据写清楚跑了几次、说明不了什么。图片放 `source/images/`，用 `/images/xxx.webp` 引用。

## 目录结构

```
blog-source/
├── _config.yml           # Hexo 站点配置（url 指向 Scofieldsu.github.io）
├── package.json          # Hexo 6 插件依赖
├── .github/workflows/    # CI 自动构建发布（deploy.yml）
├── scaffolds/            # hexo new 的文章模板
├── source/               # ★ 文章与静态页（都在这里写）
│   ├── _posts/           #   博客文章
│   ├── _data/projects.yml #   「项目」页的内容
│   ├── about/ repository/ tags/ categories/ 404/
│   └── images/           #   站点图片
├── themes/ink/           # 主题。菜单、首页那段话和终端里的数字在它的 _config.yml 里；封面在 scripts/art.js 里
├── tools/check-links.mjs # 检查站内链接
└── public/               # 生成产物（本地 hexo g 输出，不入库）
```

## 手动部署（备用）

CI 不可用时可本地手动推一次：

```bash
npx hexo clean && npx hexo generate && npx hexo deploy
# 依赖本地 git 对 Scofieldsu.github.io 的 SSH 写权限（_config.yml 的 deploy 段）
```

## 备注

- 文章 URL 由 front-matter 日期决定（`:year/:month/:day/:title/`），CI 重建不改变旧链接；
- 原 `.travis.yml` 已删除（Travis 免费额度停服，且分支配置有误），发布职责由 GitHub Actions 接管；
- 若 `Scofieldsu.github.io` 仓库日后想彻底移除，可改用 `peaceiris/actions-gh-pages` 把产物发到本仓库 `gh-pages` 分支，并把 Pages 源改指该分支。
