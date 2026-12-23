# Xu Yinhao · 学术个人主页

基于 **Node.js 24** 构建的零依赖静态学术个人主页（`yinhao-xu.github.io`）。内容使用 Markdown 管理，通过 `build.mjs` 生成静态页面到 `dist/`，并由 GitHub Actions 自动发布到 GitHub Pages。

---

## 一、网页模块介绍

### 1. 首页（`index.html`）

- **顶部导航与工具栏**
  - 锚点导航：`Projects`、`Course Notes`、`Activity Log`
  - **`+ New`**：跳转至在线新建条目页面（`write.html`）
  - **主题切换按钮**：在浅色 / 深色模式之间切换（默认跟随系统，手动切换后自动记忆）
- **个人简介区**
  - 展示姓名、学院/单位、研究方向简介、荣誉信息及 `Curriculum vitae (CV) ↗` 入口
- **三大内容板块**
  - **Selected Projects & Competitions（项目与竞赛）**：展示研究项目与竞赛记录，右上角内置**全站实时搜索框**
  - **Course Notes（课程笔记）**：展示课程笔记与课程小项目，显示日期、课程号、正式课程名、副标题及学习摘要
  - **Activity Log（活动日志）**：记录实习经历、竞赛获奖、论文阅读等动态

### 2. 文章详情页（`<slug>.html`）

- 每条项目、课程记录或活动都会生成独立的详情页，包含：
  - 顶部返回对应板块的导航链接
  - 日期、课程号/类型、奖项、标签、外链资源（如 GitHub 仓库、项目页、关联条目、培养方案 PDF）
  - 项目页会自动把 `summary` 渲染为 **Abstract**
  - Markdown 正文（支持表格横向滚动包裹、自定义锚点 `{#id}`、HTML 片段及本地图片）
- **旧链接兼容**：`site/aliases.mjs` 中配置的旧文件名会自动生成跳转页（`canonical` + 重定向），保留查询参数与锚点。

### 3. 简历页（`cv.html`）

- 由 `content/cv.md` 渲染为结构化简历页面，当前包含：
  - Education（教育背景）
  - Research and selected projects（研究与项目）
  - Engineering experience（工程经历）
  - Honours and awards（荣誉与奖项）
  - Technical skills（技术技能）
- 支持使用 `### @<slug>` 简写直接引用已发布的项目或课程条目，无需重复手写链接与摘要。

### 4. 在线新建条目页（`write.html`，首页右上角 `+ New`）

- 纯前端静态草稿工具（**不请求后端、不保存任何令牌**，内置严格 CSP 策略），提供 **4 种内容模板**：
  1. **Course note**：课程笔记（可只填摘要，正文可选）
  2. **Course project**：课程小项目（需要副标题、摘要与正文）
  3. **Project or competition**：研究项目或竞赛（需要标题、Abstract 与正文，可选择类型 `Research project` / `Competition`）
  4. **Activity log**：活动记录（可只填摘要，正文可选）
- 内置功能：
  - **课程名自动补全**：输入现有课程号（`AAE4203`、`AAE3008`、`AAE2101`、`IC2105`、`AAE2101 / IC2105`、`AAE1001`）自动填入正式课程名，也支持手动输入新课程
  - **文件名自动生成与查重**：根据日期和英文标题自动生成 `YYYY-MM-DD-title.md`，并校验是否与已有条目重复
  - **Markdown 实时预览**：可展开查看即将提交的完整文件内容
  - **提交方式自动适配**：短草稿可直接带内容跳转 GitHub 新建；较长草稿会自动提示复制 Markdown 或下载 `.md` 文件后上传
  - **便捷入口**：页内提供图片上传、各目录文件上传、管理活动记录和查看部署状态的快捷链接

### 5. 内置交互能力

- **全站实时搜索**（`site/assets/search.js`）：输入关键词即时筛选三个板块的内容，匹配标题、课程号、课程名、副标题、摘要、标签及关联条目。
- **深浅色主题**（`site/assets/theme.js`）：页面首屏渲染前应用主题避免闪烁，支持手动切换并存入 `localStorage`。
- **构建时校验**（`build.mjs`）：每次构建都会自动检查页面内是否存在重复 `#id` 锚点，以及站内链接、图片和静态资源是否缺失。

---

## 二、如何使用网页

### 访客浏览

1. 打开首页后，可通过顶部导航快速跳转到 **Projects**、**Course Notes**、**Activity Log**，或点击 **CV** 查看简历。
2. 在 **Selected Projects & Competitions** 右侧搜索框输入关键词（如课程号 `AAE3008`、技术词 `CFD`、`MATLAB` 等）即可跨板块实时筛选。
3. 点击任意条目标题可进入详情页；点击右上角太阳/月亮图标可切换深浅色主题。

### 站长发布新内容

#### 方式 A：通过网页 `+ New` 发布（推荐）

1. 点击首页右上角 **`+ New`** 进入 `write.html`。
2. 选择模板（课程笔记 / 课程小项目 / 项目或竞赛 / 活动日志）。
3. 填写日期、英文标题、课程号/类型、摘要（以及 Markdown 正文）。
4. 展开 **Preview Markdown** 检查无误后：
   - **短内容**：点击 **Continue to GitHub ↗**，登录 GitHub 后确认提交；
   - **长内容**：点击 **Copy and open GitHub ↗** 复制正文后粘贴提交，或点击 **Download .md** 下载文件后通过页底 **Upload a file ↗** 上传。
5. 如需配图，点击页内 **Upload images ↗** 将图片上传至 `content/images/`，正文引用示例：

   ```markdown
   ![Flow field](images/flow.png)
   ```

#### 方式 B：直接编辑 `content/` 中的 Markdown

每条记录对应一个 `.md` 文件，命名规范为 **`YYYY-MM-DD-title-in-lowercase.md`**（仅使用小写字母、数字和短横线，不要在标题中重复写日期）：

| 内容类型 | 存放路径 |
| :--- | :--- |
| 项目与竞赛 | `content/projects/` |
| 课程笔记与课程小项目 | `content/coursework/` |
| 活动日志 | `content/notes/` |
| 首页简介 | `content/profile.md` |
| 个人简历 | `content/cv.md` |
| 文章配图 | `content/images/` |

常用文件头（Front Matter）字段（每个字段一行）：

```yaml
---
title: Thermal and Hydraulic Performance of TPMS Micro-combustors
date: 2026-10-01
course: AAE3008          # 课程条目必填；活动日志可填活动类型
courseName: Fundamental Thermal-fluid Science
subtitle: ...            # 可选：课程小项目副标题
context: Research project
summary: 摘要内容（项目中同时用作首页摘要与详情页 Abstract）
tags: CFD, Heat Transfer # 可选，逗号分隔
repo: user/repo-name     # 可选，GitHub 仓库
url: https://...         # 可选，外部项目页链接
award: ...               # 可选，获奖信息
featured: true           # 可选，置顶排序
related: tpms            # 仅限 notes 使用，关联已有项目或课程
draft: true              # 可选，设为 true 时构建会跳过该条目
---
```

---

## 三、本地预览与自动部署

### 环境要求

- **Node.js 24**（无需运行 `npm install`）

### 本地预览

- **Windows 快捷方式**：直接双击根目录下的 `preview.cmd`，会自动构建并在浏览器中打开 `dist/index.html`。
- **命令行方式**：

  ```bash
  node build.mjs
  ```

  构建成功后，用浏览器打开 `dist/index.html` 预览。

### 自动部署

- 将修改推送到 `main` 分支（或在 GitHub Actions 页面手动触发 `Publish website`），`.github/workflows/pages.yml` 会自动执行 `node build.mjs` 并部署 `dist/` 到 GitHub Pages。

---

## 四、目录结构

```text
.
├── .github/workflows/pages.yml   # GitHub Pages 自动构建与部署工作流
├── build.mjs                     # 静态站点构建脚本与链接/锚点校验
├── preview.cmd                   # Windows 一键构建并预览脚本
├── content/                      # 所有可编辑内容（日常维护主要改这里）
│   ├── profile.md                # 首页个人简介与荣誉
│   ├── cv.md                     # 简历正文
│   ├── projects/                 # 项目与竞赛文章
│   ├── coursework/               # 课程笔记与课程小项目
│   ├── notes/                    # 活动日志（旧版 content/notes.md 已不再读取）
│   └── images/                   # 图片资源
└── site/                         # 站点源码、模板与静态资源
    ├── aliases.mjs               # 旧版网址到新文件名的映射重定向
    ├── content.mjs               # 内容解析与字段校验
    ├── markdown.mjs              # Markdown / CV 渲染逻辑
    ├── render.mjs                # 首页、详情页、CV、write 页 HTML 生成
    ├── templates/                # 页面模板（write.html、favicon、SVG）
    ├── assets/                   # CSS 与前端脚本（search.js、theme.js、write.js）
    └── vendor/                   # 内置 marked.mjs 解析器
```

---

## 五、注意事项

- **不要在网页中填写私密信息**：`write.html` 生成的短草稿会放在 GitHub URL 参数中，可能保留在浏览器历史记录里。
- **不要手动编辑 `dist/`**：该目录由 `build.mjs` 自动生成和覆盖，请只修改 `content/` 或 `site/`。
- **避免同日同名**：同一天发布多条记录时，请使用不同的英文标题；已发布的文章如需改名，请同步更新文内引用链接与 `site/aliases.mjs`。
- **遗留文件说明**：`site/aliases.mjs` 中列出的旧文件名在构建时会自动跳过，不会重复显示在首页。确认无额外修改后，可在合适时机按需清理。
