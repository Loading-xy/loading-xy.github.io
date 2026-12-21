# Yinhao Xu · 个人主页维护指南

**日常只改 [content](content/) 里的 Markdown 文件。** 一个文件对应一条内容。改一次标题，首页和详情页会一起更新。添加文章时，首页列表、排序、搜索和阅读链接都会自动生成。

[改个人简介](content/profile.md) · [改 CV](content/cv.md) · [项目](content/projects/) · [课程](content/coursework/) · [笔记](content/notes/) · [首次部署](#首次部署) · [本地预览](#本地预览)

## 改哪一段文字

| 要改的内容 | 打开这里 | 具体改哪里 |
| --- | --- | --- |
| 姓名、学校、奖项、个人介绍 | [profile.md](content/profile.md) | `name`、`affiliation`、`honours` 和第二行分隔线后面的正文 |
| 个人简历 | [cv.md](content/cv.md) | `##` 是栏目，`###` 是经历，竖线右边是时间，空一行后写说明 |
| Sky-LTE 标题、首页摘要、获奖信息 | [sky-lte.md](content/projects/sky-lte.md) | `title`、`summary`、`award` |
| Sky-LTE 正文和实测数据 | [同一个文件](content/projects/sky-lte.md) | 找到 `## Four field trials`，直接改段落或表格 |
| GitHub 仓库 | [website.md](content/projects/website.md) | `repo` 填 `用户名/仓库名`，没有公开仓库就省略该行 |
| 课程报告 | [定位](content/coursework/positioning.md) · [材料](content/coursework/materials.md) · [液压](content/coursework/hydraulics.md) · [路径规划](content/coursework/routing.md) · [CAD](content/coursework/cad.md) | `course` 是课程号，`context` 是课程名，`subtitle` 是详情页副标题 |
| 笔记 | [网站维护](content/notes/website-update.md) · [实习](content/notes/maintenance.md) · [比赛](content/notes/sky-lte-update.md) | 写一段短文，或加小标题扩展为独立文章 |

**修改已发布文章时保留文件名。** 例如 `sky-lte.md` 对应 `sky-lte.html`。改标题不影响旧链接。CV 的 `{#experience}` 等标记是固定的跳转位置，修改栏目名时请保留。

## 在 GitHub 上添加文章

首次使用先按下方的[首次部署](#首次部署)设置一次。之后可以完全在浏览器里写作。

1. 进入 [projects](content/projects/)、[coursework](content/coursework/) 或 [notes](content/notes/)，选择 **Add file → Create new file**。修改已有内容时打开对应文件，点击铅笔图标。
2. 新建文件时输入名称，例如 `airfoil-study.md`。三个目录中的文件名都要唯一，只用小写英文字母、数字和短横线。
3. 复制下面对应的模板。开头两行 `---` 之间是页面信息，每个字段单独一行。下面的正文用空行分段，`##` 表示小标题。中文和英文都可以。
4. 用 **Preview** 检查正文，点 **Commit changes**。改动进入 `main` 后，在 **Actions → Publish website** 看结果。GitHub 的 Markdown 预览只展示文稿，实际排版以生成的网站为准。

### 项目文章

保存为 `content/projects/airfoil-study.md`。以下是写作示例，正文换成自己的方法和结果。

```markdown
---
title: Airfoil mesh sensitivity
date: 2026-12-21
summary: How does mesh resolution affect the predicted lift and drag of an airfoil?
tags: CFD, Airfoil, Mesh study
---

Describe the question and the flow conditions here.

## Method

Describe what you changed between runs and what you kept fixed.

## Results

Report the lift and drag coefficients and explain the main difference.
```

- 有代码时，在文件头加 `repo: Loading-xy/实际仓库名`。标题和 **GitHub** 直达该仓库，**Read article** 打开本站文章。
- 只想展示代码时，保留 `summary` 和 `repo`，删掉第二行分隔线之后的正文。见 [Personal website](content/projects/website.md)。
- 忘记写摘要时，首页会采用正文首段。想让首页更简洁，可以单独写一句 `summary`。

### 课程文章

保存为 `content/coursework/flow-lab.md`。课程文章需要填写 `course`，首页会把课程号放在年份旁边。

```markdown
---
title: Comparing pressure distributions
date: 2026
course: AAE3008
context: Fluid Mechanics
tags: Pressure, Aerodynamics
---

Introduce the question here.

## Results

Explain what the pressure distribution shows.
```

### 短笔记或长文

保存为 `content/notes/mesh-update.md`。独立笔记可以省略 `related`。要关联上面的项目，就填它的文件名，不加 `.md`。

```markdown
---
title: Choosing a reference mesh
date: 2026-12-21
related: airfoil-study
---

Write a short observation here.
```

只写一段时，全文直接显示在 Notes。再写一个段落、小标题，或添加 `summary` 和正文，就会生成单独的笔记页及 **Read note** 链接。`related` 既可以关联项目，也可以关联课程。见[比赛笔记](content/notes/sky-lte-update.md)。

## 图片、链接和表格

把图片放进 [content/images](content/images/)，在项目、课程或笔记正文里使用相对路径。图片名的大小写要和文件一致。正文也可以直接写 Markdown 表格。

```markdown
![Pressure distribution on the upper surface](../images/pressure.png)

[Related study](positioning.html)

| Case | Lift coefficient | Drag coefficient |
| --- | ---: | ---: |
| A | 0.50 | 0.012 |
| B | 0.52 | 0.011 |
```

已有文章里的 `<!-- figure: routing -->` 一类标记负责插入交互图。可以移动整行改变图表位置，改正文时保留标记即可。

## 常用字段

| 字段 | 用法 |
| --- | --- |
| `title`、`date` | 必填。项目和课程用 `YYYY` 或 `YYYY-MM-DD`。笔记用完整日期。默认从新到旧排序。 |
| `summary` | 首页摘要，写成单行纯文本。正文可以分段。 |
| `tags`、`keywords` | 标签用逗号隔开。额外的搜索词写在 `keywords`，不显示在页面上。 |
| `featured: true` | 在对应栏目置顶。去掉这一行就恢复日期排序。 |
| `draft: true` | 暂时不生成该条目。发布时删掉这一行。公开仓库中的原文件仍然可见。 |
| `repo` | GitHub 仓库短路径，例如 `Loading-xy/loading-xy.github.io`。 |
| `url`、`linkLabel` | 额外的 https 链接或站内页面和按钮文字，例如学校公告。 |
| `context`、`subtitle`、`award` | 详情页标题上方信息、副标题、首页奖项文字。 |
| `related`、`topic` | 笔记用 `related` 关联条目。独立笔记可以用 `topic` 标注主题。 |

文件头使用简单的单行文本，冒号用英文半角 `:`，支持整行以 `#` 开头的注释。请勿使用 YAML 多行语法或列表缩进。正文支持 Markdown，也会保留作者写入的 HTML。

## 本地预览

- **第一次查看**　解压后直接打开 `dist/index.html`。预览包已包含生成好的网站和交互图。
- **修改后查看**　安装 [Node.js 24](https://nodejs.org/)，在 Windows 双击 `preview.cmd`，或在仓库根目录运行以下命令，再刷新 `dist/index.html`。无需安装 npm 包。

```sh
node build.mjs
```

`dist/` 每次都会重新生成，手动修改会丢失。它已加入 `.gitignore`。从 GitHub 克隆源码后，第一次本地预览也需要运行生成命令。

## 首次部署

1. 在本地仓库中放入源码，让 `README.md`、`build.mjs`、`preview.cmd`、`content/`、`site/`、`.gitignore` 和 `.github/` 位于仓库根目录。确认 [pages.yml](.github/workflows/pages.yml) 也已包含。保留原仓库的 `.git` 目录和其他独立文件。
2. 在仓库 **Settings → Pages → Build and deployment → Source** 中选择 **GitHub Actions**。压缩包里已提供工作流。若已有其他发布工作流，先确认不会同时部署同一网站。
3. 将源码提交到 `main` 分支。若使用其他分支，同步修改工作流中的 `branches`。打开 **Actions → Publish website** 检查构建和部署是否成功。也可以用 **Run workflow** 手动运行。
4. 工作流只发布新生成的 `dist/`。原版根目录的 HTML、`app.js`、`projects.js` 和 PDF 不参与这次生成。确认新站正常后，可以在版本控制里清理不再使用的旧文件。不要把旧 PDF 放进 `content/images/`。

参考 [GitHub Pages 发布源](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) 和 [自定义工作流](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)。

## 遇到错误

| 现象 | 检查位置 |
| --- | --- |
| 新文章没有显示 | 确认文件直接放在对应目录下，后缀是 `.md`，没有 `draft: true`，并检查最新 Actions 运行结果。 |
| 构建失败 | 打开 **build → node build.mjs**。日志会指出文件、日期、重复文件名、缺失字段或失效的站内链接。 |
| 笔记找不到项目 | `related` 要对应已发布的文件名，省略目录和扩展名。删除或改名时同步检查笔记、CV 和正文链接。 |
| 文章里缺图 | 先上传图片，检查文件名和大小写，再在正文使用 `../images/文件名`。 |

## 代码位置

- [site/content.mjs](site/content.mjs) 读取文章、检查字段、排序和关联笔记。
- [site/render.mjs](site/render.mjs) 组织首页、CV 和文章页。[site/markdown.mjs](site/markdown.mjs) 处理 Markdown、表格和插图。
- [site/assets](site/assets/) 保存样式、主题、搜索及交互逻辑。[site/figures](site/figures/) 保存课程图表。
- [build.mjs](build.mjs) 检查站内链接，生成静态页面。Markdown 使用随仓库提供的 [Marked 17.0.5](site/vendor/marked-LICENSE.md)。
