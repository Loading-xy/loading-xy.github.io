# Xu Yinhao · Academic homepage

## 发布内容

首页右上角选择 **+ New**。填写日期和英文标题。课程笔记及活动可只填摘要，也可以加 Markdown 正文。项目和课程报告需要正文。检查预览，选择 **Continue to GitHub**，用仓库所有者账号登录并确认提交。长文请粘贴或上传下载的 Markdown。不要在网页填写私密数据。

每条记录对应一个文件，日期为条目日期。文件名为 `YYYY-MM-DD-title-in-lowercase.md`，不要在标题里重复填写日期。同日同名时修改标题以区分记录。发布后如需改名，请同步更新文内链接和 site/aliases.mjs。

- 项目和比赛在 content/projects/。
- 课程笔记和课程报告在 content/coursework/。
- 活动记录在 content/notes/。旧的 content/notes.md 只用于覆盖旧列表，已停止读取。
- 首页简介与 CV 分别在 content/profile.md 和 content/cv.md。
- 图片放到 content/images/，正文示例为 `![Temperature distribution](images/flow.png)`。

## 从 v8 更新

先备份个人改动。上传根目录的 content、site、build.mjs、.github、README.md 等源码，排除 dist。保留 .github/workflows/pages.yml 的所有者限制。旧版同名源文件即使留在仓库也不会被重复读取。旧网址由 site/aliases.mjs 映射，保留查询和片段。确认没有另行编辑过以下旧稿后，可清理这些旧文件。

- content/projects/tpms.md
- content/projects/sky-lte.md
- content/coursework/positioning.md
- content/coursework/note-2026-09-28-1.md
- content/coursework/cad.md
- content/coursework/routing.md

## 预览与权限

运行 node build.mjs，打开 dist/index.html。工作流仅允许 Loading-xy/loading-xy.github.io 的所有者在 main 上触发发布。这不改变 GitHub 对协作者、应用或部署密钥的权限。公开页面不保存令牌。

## 摘要与课程名称

项目的 summary 同时作为首页摘要和详情页 Abstract。课程用 course 保存课程号，courseName 保存正式名称，title 保存本篇主题并用于文件名和检索。课程小项目可用 subtitle 指定副标题。summary 请概述所学理论、个人工作与结果。+ New 已内置现有四门课的名称，也可手动输入新课程。
