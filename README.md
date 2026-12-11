# DSH Dashboard

一个把 Obsidian 首页做成工作台的插件：打开就能看到今天、入口、最近改动、常用网站、任务看板和库统计。纯本地、不联网、无构建步骤。
*A dashboard home view for Obsidian: greeting, daily progress, quick links, recent notes, sites, task board and vault stats.*

> **默认值是一套通用目录名**（`Inbox` / `Projects` / `Journal` / `Attachments` / `Templates` / `Tasks.md`）。装上后先到设置里把快捷入口、常用网站和「新待办写到哪」改成你自己库里的路径——默认值指向不存在的笔记时，点击不会有反应。

## 截图

![工作台总览](docs/dashboard.png)

![任务看板](docs/task-board.png)

## 功能

- **今日条**：问候语 + 时钟 +「完成 X / Y · Z%」进度条；
- **快捷入口**：8 个图标磁贴，可指向文件夹、笔记或任意命令；
- **最近修改**：按修改时间倒序，行间有分隔线，有更新时自动把最久的挤出去（400ms 防抖）；
- **常用网站**：分组短链，点击用系统浏览器打开；
- **任务看板**：扫描全库 `- [ ] / - [/] / - [x]`，左列待办（可滚动），右栏「进行中 / 已完成」两块等高、各自滚动，各 50 条；
  - 悬停出现「开始 / 退回待办 / 完成」，勾错可在 6 秒内点提示撤销；
  - 触屏设备上按钮常显（`@media (hover: none)`）；
  - 右上角「＋」可在工作台直接新增待办，写入设置里的目标文件；
  - 任务文字里写 `[[某篇笔记]]`，来源标签会变成可点的链接，跳到那篇笔记而不是任务文件；
- **库统计**：笔记数、标签数、总字数、附件数（30 秒缓存）；
- **搜索**：`关键词` 走文件名 + 全文；`#标签` 查标签；`>命令` 查命令面板；支持**拼音首字母**（`gzl` → 工作台）；`Ctrl/Cmd+K` 聚焦搜索框，回车看全部。

## 安装

### 手动

1. 新建 `<你的库>/.obsidian/plugins/dsh-dashboard/`；
2. 从本仓库 Release 下载 `main.js`、`manifest.json`、`styles.css` 放进去；
3. Obsidian → 设置 → 第三方插件 → 启用 **DSH Dashboard**。

### BRAT

添加本仓库地址 `Autumn123-sx/obsidian-dsh-dashboard` 即可，BRAT 会读 Release 里的三个文件。

## 设置

| 项 | 说明 |
|---|---|
| 打开 Obsidian 时显示 | 启动后自动打开工作台 |
| 搜索正文 | 关掉则只搜文件名（更省） |
| 快捷入口 / 常用网站 / 卡片 | 三个可视编辑器，支持 `↑ ↓` 调序、`×` 隐藏、下拉添加卡片 |
| 最近修改排除 | 每行一个：写目录名排除整目录，写文件名排除那篇 |
| 新待办写到哪 | 「＋」新增的任务追加到这个文件末尾 |

设置项保存在插件目录的 `data.json`（已 gitignore，不进仓库）。

### 默认值

| 项 | 默认 |
|---|---|
| 快捷入口 | 收件箱 `Inbox` / 项目 `Projects` / 日记 `Journal` / 附件 `Attachments` / 模板 `Templates` / 任务 `Tasks.md` / 搜索（命令）/ 设置（命令） |
| 常用网站 | 参考：MDN、维基百科、Obsidian 帮助 · 工具：GitHub、Obsidian 论坛、Markdown 指南 · 学习：中国大学 MOOC、学堂在线、OI Wiki |
| 最近修改排除 | `Attachments`、`Templates` |
| 新待办写到哪 | `Inbox.md` |

只有「打开 Obsidian 时显示」默认关闭，其余默认值都可以在设置页里改。

## 命令

- `DSH Dashboard: 打开工作台`
- `DSH Dashboard: 选中的任务开始做` / `退回待办`

用法：先在工作台里点一条任务（会高亮选中），再执行命令。

## 已知限制

- 默认目录名是通用示例（`Inbox` / `Projects` / …），和你库里的结构不一致时要在设置里改；
- `>命令` 搜索用到 `app.commands`（Obsidian 未在公开 API 里文档化），取不到时这一段搜索会返回空，不影响其它功能；
- 任务扫描是**全量**的（每次重算）：实测 1000 篇 / 1.8 MB 约 1 ms，没有做增量索引；
- 界面文案目前只有中文。

## 开发

没有构建步骤，仓库里的 `main.js` 就是运行时代码（CommonJS，`require("obsidian")`）。
改完在 Obsidian 里执行 `obsidian reload`（或重载插件）即可，`.obsidian/plugins/dsh-dashboard/` 下有改动都要重载。

## License

MIT
