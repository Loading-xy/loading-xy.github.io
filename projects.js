// 修改这里即可更新主页。网站部署到 用户名.github.io 后会自动识别账号。
const profile = {
  name: "", // 可选，留空时显示 GitHub 用户名
  github: "Loading-xy",
  intro: "这里收集了我做过的项目，也记录了从最初的想法到动手实现的过程。"
};

const projects = [
  {
    title: "个人项目主页",
    summary: "把作品和开发日志放在一起，给每个项目留下一份可以回看的记录。",
    status: "持续更新",
    tags: ["HTML", "CSS", "JavaScript"],
    url: "self", // self 指向本站源码。其他项目可填 https:// 开头的地址，或留空
    notes: [
      { date: "2026-12-16", title: "写下第一条项目记录", text: "做这个主页时，我想把项目的过程也留下来。每次更新，只要在项目里加一条带日期的笔记，它就会出现在时间线上。\n\n首版加入了项目搜索、更新日志和深色模式。首页的小岛和天文台用 SVG 绘制，放大后依然清晰。" }
    ]
  }
];
