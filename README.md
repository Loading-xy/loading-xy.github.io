# Xu Yinhao · 个人主页维护指南

[查看主页](https://loading-xy.github.io/) · [网站仓库](https://github.com/Loading-xy/loading-xy.github.io) · [查看发布状态](https://github.com/Loading-xy/loading-xy.github.io/actions)

**日常发布只需要编辑 `content/` 里的 Markdown 文件。** 每条内容一个 `.md` 文件。提交到 `main` 后，网站会自动更新首页、详情页和搜索结果。CV 单独维护。

| 想做什么 | 在哪里改 | 参考现有文件 |
| --- | --- | --- |
| 记录一句学习心得，直接显示在首页 | [发布 Notes](#发布-notes) | [路径规划](content/notes/routing.md) · [CAD](content/notes/cad.md) |
| 写活动记录，点标题看全文 | [带详情页的笔记](#带详情页的笔记) | [实习](content/notes/maintenance.md) · [比赛](content/notes/sky-lte-update.md) |
| 展示科研或独立项目 | [发布 Projects](#发布-projects) | [Sky-LTE](content/projects/sky-lte.md) |
| 展示重要课程成果 | [发布 Coursework](#发布-coursework) | [AAE4203](content/coursework/positioning.md) |
| 在文章里添加代码仓库入口 | [关联 GitHub 代码仓库](#关联-github-代码仓库) | 项目或课程文件头的 `repo` |
| 改个人介绍、简历或网站样式 | [修改配置](#修改配置) | [个人介绍](content/profile.md) · [CV](content/cv.md) |
| 从电脑更新网站，或设置自动发布 | [本地预览与发布](#本地预览与发布) | [发布工作流](.github/workflows/pages.yml) |

## 直接在 GitHub 发布

1. 打开 [Notes](content/notes/)、[Projects](content/projects/) 或 [Coursework](content/coursework/)。新增时点 **Add file → Create new file**，修改时打开原文件，点铅笔图标。
2. 已经进入目标目录时，只填文件名，例如 `mesh-check.md`。复制下方相应模板，替换日期、文字和示例名称。已有文件可用 **Add file → Upload files** 上传。
3. 用 **Preview** 检查文稿，点 **Commit changes**。提交到 `main`，或将修改所在分支合并到 `main`。若文章依赖新图片或新项目，先放入依赖文件，或一起提交。
4. 在 **Actions → Publish website** 打开对应提交，等 `build` 和 `deploy` 都通过。到[主页](https://loading-xy.github.io/)检查栏目、搜索和链接。GitHub 的 Markdown 预览与最终网页排版会有差异。

**命名规则**　文件直接放在栏目目录下。文件名使用小写英文字母、数字和单个短横线，例如 `airfoil-study.md`。三个栏目共用页面地址，文件名不能重复，也不要使用 `index.md`、`cv.md`、`notes.md` 等保留名称。已发布的内容尽量只改 `title`，保留原文件名和旧网址。

## 发布 Notes

### 一句话笔记

在 [content/notes/](content/notes/) 新建 `mesh-check.md`。以下示例会在首页 Notes 显示日期、课程号和一句心得。

```markdown
---
title: Mesh sensitivity in CFD
date: 2026-12-22
course: AAE3008
summary: Comparing three meshes taught me to check lift and drag separately when assessing mesh convergence.
tags: CFD, Mesh convergence
keywords: grid independence lift drag
---
```

**关键是同时填 `course` 和 `summary`，并在第二个 `---` 处结束文件，下面不写正文。**

- `title` 仍为必填项，供搜索和辅助阅读使用。首页直接显示完整的 `summary`，建议用一句纯文本。
- 只知道年份时可写 `date: 2024`。有完整日期时写 `YYYY-MM-DD`。同一年只有年份的记录排在有完整日期的记录之后。
- 读论文或自学时，可以把 `course` 的值换成短标签，如 `Paper reading` 或 `Self-study`。这个字段决定左侧显示的文字。省略它会生成普通笔记。
- 旧文件中的 `topic: note` 可以保留。它本身不控制短笔记模式。访问 `mesh-check.html` 会跳到 `index.html#mesh-check`。
- 已有的 `routing.md` 和 `cad.md` 都放在 `content/notes/`。请勿在 `content/coursework/` 再留一份同名文件。

### 带详情页的笔记

在 [content/notes/](content/notes/) 新建 `positioning-reflection.md`。适合有背景、图表或较长感悟的记录。

```markdown
---
title: Reading a positioning error curve
date: 2026-11-13
summary: A smaller 3D error can still come with a larger error in one direction.
related: positioning
tags: GNSS, MATLAB
---

In our simulation, adding a range measurement reduced the vertical error but increased the north error.

[Compare the three estimates](positioning.html#results)
```

- 普通笔记必须使用完整日期。首页显示可点击的标题和摘要，哪怕正文只有一段也有详情页。
- `related` 填已发布的项目或课程文件名，省略目录和 `.md`。例如 `sky-lte` 或 `positioning`。独立笔记直接删去该行，可用 `topic: Internship` 标明主题。
- 关联后，笔记详情页会链接到原项目或课程，对方详情页会显示 **Related note**。有多篇关联笔记时，入口指向排序最靠前的一篇。

## 发布 Projects

在 [content/projects/](content/projects/) 新建 `airfoil-study.md`。以下是写作模板，发布前请把示例说明换成自己的实际工作。

```markdown
---
title: Airfoil mesh sensitivity
date: 2026-12-22
summary: I compared lift and drag predictions across three mesh resolutions at a fixed angle of attack.
tags: CFD, Aerodynamics, Mesh convergence
keywords: airfoil lift drag mesh independence
context: Independent study
subtitle: Numerical simulation and validation
---

Describe the engineering question and why it matters.

## Method

State the geometry, flow conditions, solver settings and mesh sizes.

## Results {#results}

Report the measured changes in lift and drag and explain the limits of the comparison.

## My involvement {#involvement}

Describe what you implemented, analysed or presented.
```

首页点击标题后进入 `airfoil-study.html`。首页摘要取 `summary` 的第一句，过长时会截断。省略 `summary` 时，系统尝试从正文首段提取。要自由控制首页文字，单独写一句简短的 `summary` 最稳妥。

**正文插图和跳转**　把图片上传到 `content/images/`，目录不存在时可以新建。正文中的图片路径从当前 Markdown 文件所在目录算起，站内文章链接使用生成后的网页名称。

```markdown
![Pressure coefficient distribution](../images/airfoil-cp.png)

[Jump to results](#results)
[Read the positioning study](positioning.html)
```

已有的 Sky-LTE 和 AAE4203 文章包含内嵌图片、公式和样式。只改首页文字时，编辑文件顶部的 `title` 或 `summary` 即可。保留正文中的 `{#results}`、`{#involvement}` 和 `{#recognition}` 等已有锚点。

## 发布 Coursework

重要课程成果放在 [content/coursework/](content/coursework/)，例如 `flow-lab.md`。写法与 Project 相同，另外必须填写 `course`。简短的课程心得放在 Notes。

```markdown
---
title: Pressure distribution over an airfoil
date: 2026
course: AAE3008
context: Fluid Mechanics
summary: I compared the pressure distributions on the upper and lower surfaces of an airfoil.
tags: Fluid mechanics, Aerodynamics
---

Describe the experiment, your analysis and the main finding.
```

项目和课程均支持 `YYYY` 或 `YYYY-MM-DD`。首页显示年份，完整日期参与排序。

## 关联 GitHub 代码仓库

个人主页仓库存放网站文件。每个研究项目可以有自己的代码仓库。**只想让读者从项目详情页打开代码时，在该项目文件头加一行 `repo` 即可。**

1. 打开已有的项目仓库，或在 GitHub [新建仓库](https://github.com/new)并上传项目代码。需要访客直接查看的代码应放在可公开访问的仓库中。
2. 假设代码仓库网址是 `https://github.com/Loading-xy/airfoil-study`，在 `content/projects/airfoil-study.md` 开头的两行 `---` 之间加入下列字段。请换成真实仓库名。

```yaml
repo: Loading-xy/airfoil-study
```

3. 提交后从首页点项目标题，再点详情页的 **GitHub**。检查它是否打开正确的仓库。脚本只校验填写格式，无法确认仓库存在或读者有权限。

`repo` 只填 `所有者/仓库名`，省略 `https://github.com/`、`.git` 和分支路径。它只添加链接，不上传或同步代码。暂时不展示代码时删去这一行。网站仓库及自动发布不会受影响。

要额外链接论文、学校公告或仓库中的具体文件，可在同一个文件头加入 `url` 和 `linkLabel`。下面以 AAE4203 的参考论文为例。

```yaml
url: https://doi.org/10.1049/rsn2.12023
linkLabel: Reference paper
```

`repo` 与 `url` 可以同时存在。首页短笔记没有详情页按钮，需要显示外链时请使用普通笔记或在关联项目中添加。

## 修改配置

### 个人介绍与 CV

- [content/profile.md](content/profile.md) 管理 `name`、`discipline`、`affiliation` 和 `honours`。第二个 `---` 后的正文是个人简介。姓名和专业必填，简介不能为空。
- **保持 PRD 关闭**　继续省略 `programmeGuide`。若将来需要所有 Coursework 详情页都显示 **Programme guide (PDF)**，在个人资料文件头加入 `programmeGuide: https://…`，换成实际 PDF 地址。单篇正文中手写的链接需单独修改。
- [content/cv.md](content/cv.md) 使用 `##` 划分栏目、`###` 新增条目。标题右侧用 ` | ` 分隔日期。首页新增项目不会自动写入 CV。

在 CV 的 `## Selected projects {#projects}` 下加入下面两行及中间的空行，可自动引用 AAE4203 的标题、年份和详情页。已有相同经历时替换原条目，避免重复。

```markdown
### @positioning

Analysed and presented the results of 10,000 Monte Carlo trials comparing three cooperative positioning methods.
```

省略自定义段落时会使用首页简短摘要。`@` 只支持已发布的项目或课程。CV 中原有的 `routing.html` 和 `cad.html` 链接会自动跳到对应的首页笔记。

### 常用字段

每个字段占一行，使用英文冒号。只有文件头两条 `---` 之间的字段参与配置，正文可以分段。修改布尔值时使用小写 `true` 或 `false`。

| 需求 | 操作 |
| --- | --- |
| 置顶或取消置顶 | 添加 `featured: true` 或删除该行。置顶条目优先，同组按日期倒序排列。 |
| 暂时隐藏文章 | 添加 `draft: true`，发布时删掉该行。先处理其他文章、CV 和 `related` 对它的引用。公开仓库中的草稿源文件仍可见。 |
| 补充搜索词 | `tags` 用逗号分隔，详情页会展示。`keywords` 仅供搜索。正文没有全文索引。 |
| 修改项目页信息 | `context` 是背景或课程全名，`subtitle` 是副标题，`award` 是奖项。 |
| 重命名或移动文章 | 保留原文件名可保留网址。更改文件名时，同步更新 `related`、CV、正文链接和锚点。 |

### 需要改网站行为时

| 想改什么 | 文件和位置 |
| --- | --- |
| 栏目英文名、允许的字段、短笔记条件、日期排序 | [site/content.mjs](site/content.mjs) 中的 `labels`、`articleFields`、`profileFields`、`loadEntry`、`entries.sort`。改显示名称时保留原目录键名。 |
| 首页栏目、摘要长度、详情页链接、CV 跳转 | [site/render.mjs](site/render.mjs) 中的 `home`、`shortText`、`renderEntry`、`article` 和 `curriculum`。新增显示字段时先在内容脚本中声明，再在这里输出。 |
| Markdown、表格和简历格式 | [site/markdown.mjs](site/markdown.mjs) 中的 `markdown` 和 `renderCV`。 |
| 颜色、字体、间距 | [首页](site/assets/home.css) · [详情页](site/assets/article.css) · [CV](site/assets/cv.css)。首页和文章还有少量内联样式，在渲染脚本的 `styles` 里。 |
| 搜索和深浅色切换 | [search.js](site/assets/search.js) · [theme.js](site/assets/theme.js) |
| 构建检查及自动部署 | [build.mjs](build.mjs) 检查链接和锚点，生成 `dist/`。[pages.yml](.github/workflows/pages.yml) 设置触发分支、Node 版本及发布目录。 |

## 本地预览与发布

只用 GitHub 网页编辑时，可以跳过本地 Git 操作。

**首次连接已有网站仓库**　安装 [Git](https://git-scm.com/) 和 [Node.js 24](https://nodejs.org/)。在准备存放网站的父目录运行下列命令。已经克隆过仓库时直接进入现有目录。

```sh
git clone https://github.com/Loading-xy/loading-xy.github.io.git
cd loading-xy.github.io
git remote -v
```

如果之前下载的是 ZIP，推荐先克隆仓库，再把改过的文件按原路径复制进去。已有本地 Git 仓库时先运行 `git remote -v`。只有确认缺少 `origin` 且本地确实是这个网站的 Git 仓库时，才需要执行 `git remote add origin https://github.com/Loading-xy/loading-xy.github.io.git`。

**预览**　在仓库根目录运行 `node build.mjs`，然后打开 `dist/index.html`。Windows 也可以双击 [preview.cmd](preview.cmd)。每次修改后重新构建并刷新。无需安装 npm 依赖，`dist/` 中的手动修改会在下一次构建时被覆盖。

**提交**　以下示例适用于在 `main` 上新建了 `mesh-check.md` 的情况。将文件路径替换成本次真正要发布的文件，确认暂存内容后再推送。

```sh
git status
git add content/notes/mesh-check.md
git diff --cached
git commit -m "Add a note on mesh convergence"
git push origin main
```

**首次设置 GitHub Pages**　在网站仓库打开 **Settings → Pages → Build and deployment → Source**，选择 **GitHub Actions**。仓库已经包含发布工作流，无需再添加模板。推送到 `main` 后，工作流使用 Node.js 24 构建并部署 `dist/`。也可在 **Actions → Publish website → Run workflow** 手动触发。

## 发布失败时

先打开 **Actions → Publish website** 中失败的运行记录。`build` 失败时展开 `node build.mjs`，按日志里的文件名检查。只有 `deploy` 失败时，优先核对 Pages 发布源和工作流权限。

| 现象 | 优先检查 |
| --- | --- |
| 新内容没出现 | 文件应直接放在正确栏目目录，扩展名为 `.md`。检查 `draft`、提交分支和最近一次部署结果。 |
| 短笔记变成文章，或年份报错 | 检查 `course`、`summary` 和空正文。使用新版 `site/content.mjs` 与 `site/render.mjs`，去掉下载文件名里的 `(2)` 等编号。 |
| 名称重复或已保留 | 检查三个栏目有无同名文件。路径规划和 CAD 只保留在 `content/notes/`。 |
| `routing.html` 或 `cad.html` 不存在 | 确认两个笔记文件及两份脚本都已就位，检查 CV 中的链接是否与文件名一致。 |
| 找不到关联项目 | `related` 和 `### @文件名` 都省略目录和扩展名。目标必须已发布，且属于 Projects 或 Coursework。 |
| GitHub 按钮没显示或点开报错 | 检查 `repo` 是否写在文件头、格式是否为 `所有者/仓库名`，再检查仓库访问权限。 |
| 图片或锚点失效 | 核对文件名大小写、图片相对路径和正文标题中的 `{#标识}`。 |

[GitHub 网页创建文件](https://docs.github.com/en/repositories/working-with-files/managing-files/creating-new-files) · [新建代码仓库](https://docs.github.com/en/repositories/creating-and-managing-repositories/quickstart-for-repositories) · [克隆仓库](https://docs.github.com/en/repositories/creating-and-managing-repositories/cloning-a-repository) · [管理远程仓库](https://docs.github.com/en/get-started/git-basics/managing-remote-repositories) · [配置 Pages 发布源](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
