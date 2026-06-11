# 7-0 MCP Server

> 7-0 的 MCP 服务

[![MCP Badge](https://lobehub.com/badge/mcp/rocnubie-7-0-mcp)](https://lobehub.com/mcp/rocnubie-7-0-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Read Only](https://img.shields.io/badge/server-read--only-2ea44f)](#tools)
[![smithery](https://smithery.ai/badge/7-0)](https://smithery.ai)
[![MCP](https://img.shields.io/badge/MCP-1.0-blue)](https://modelcontextprotocol.io)
[![Node](https://img.shields.io/badge/node-%3E%3D18-339933?logo=node.js&logoColor=white)](https://nodejs.org)

🌐 [English](./README.md) · **简体中文** · [Português (BR)](./README.pt-BR.md) · [Español](./README.es.md) · [Français](./README.fr.md) · [Deutsch](./README.de.md)

<p align="center"><a href="https://seteazero.com"><img src="./assets/hero.png" alt="7-0" width="720" /></a></p>

本 MCP 服务把 7-0 的官方知识面（game modes, roster picks, and scenarios, FAQ, official links）暴露给支持 Model Context Protocol 的 AI 客户端（Claude Desktop、Cursor、Windsurf、Continue 等）。只读、零 API key、零额度、约 50 ms 冷启动。

官方网站: https://seteazero.com

## 🎮 关于 7-0

7-0 是一款免账号的浏览器游戏：玩家组建一支 2026 年世界杯阵容，走完 7 轮淘汰赛，目标是举起奖杯且一场不丢。阵容直接从 Wikipedia 公开的 2026 世界杯各队名单抓取，比赛走一套确定性的事件流模拟引擎，全程在浏览器端跑完——不等服务器、不注册账号、不内购。永久链接保存在 Cloudflare D1，任何一次完整赛程都可以分享并完整复现：同一个 URL，同样的 7 场比赛，同样按分钟展开的进球进程，每个人打开都一样。

## 主要功能

- **2026 世界杯真实阵容**——所有国家队的球员名单都来自 Wikipedia 的公开页面，是实际入围的球员，而不是历史泛用名单。
- **7 轮淘汰赛结构**——小组赛到决赛被压缩成"连胜 7 场"的单一通关路径，一次开赛 15 分钟内打完，但每一步选择都决定走向。
- **确定性事件模拟**——比赛引擎按时间顺序输出场上事件（射门、犯规、红黄牌、进球），相同输入永远产生相同结果，正是这个特性让分享链接对每个人都展开成一模一样的赛事。
- **历史世界杯数据库**——历届世界杯数据来自 Fjelstul World Cup Database（CC-BY-SA 4.0），让球员的统计提示和历史背景与公开记录保持一致。
- **5 种语言界面**——发布即支持英语、西班牙语、法语、德语、巴西葡萄牙语，每种语言都有独立的 locale 路由。
- **Cloudflare Pages + D1 永久链接**——结束的赛程会写入 D1，并通过内容地址化的 URL 重新打开，朋友收到链接看到的就是完全一致的阵容、7 场比赛和最终结果。
- **不绑定 FIFA、不使用任何 logo**——球队和球员名字仅作为事实性引用出现，不使用队徽、赞助标志或照片，保持知识产权友好、面向所有家庭用户。

## 适用场景

- **朋友圈赛事对赌**——一群人开同一组随机种子，比较各自的阵容选择，再贴出永久链接复盘。
- **比赛日热身**——一场真实比赛开始前先打一局，作为预测阵型和状态的低成本演练。
- **小组赛和淘汰赛推演**——同一套对手序列下测试不同阵容的表现，用模拟结果支撑你坚持的首发主张。
- **本地化球迷社区**——西语、葡语、法语、德语、英语用户可以共用一条赛程链接，但各自看自己语言的页面。
- **直播和短视频内容**——录一场可复现的赛程并贴出链接，让观众用相同种子复盘并配合作出反应。

## 适合谁

7-0 适合关注 2026 年世界杯并想用结构化方式快速测试"哪支队伍能走多远"的足球迷。它对一两次轻度尝鲜的休闲用户友好，也适合反复跑同一模拟器、为某种战术或选材结论辩护的深度用户。游戏没有账号系统，但有可重现的分享链接，因此特别适合朋友之间不想注册账号、又希望共用一套对赌结果的小群体。对内容创作者来说，它也是一个稳定的"假设性赛事结果"来源。任何会用纸笔画对阵图的球迷，在这里都能得到一个更快、可分享的等价物。

## 工具 (Tools)

### `list_scenarios`
Return the canonical list of game modes and scenarios the site exposes (free play, daily, leaderboards, etc.). (7-0)

_Input:_ no parameters. _Returns:_ text/markdown.

### `get_official_links`
Return the canonical list of official links for 7-0 (website, support, docs when available).

_Input:_ no parameters. _Returns:_ text/markdown.

## 资源 (Resources)

- `site://7-0/scenarios` — Available game modes, scenarios, and roster-building constraints.
- `site://7-0/faq` — Short FAQ generated from public site metadata.
- `site://7-0/links` — Canonical URLs to share with users.

## 提示 (Prompts)

### `tell_me_about_7_0`
Summarize what the site is, who it's for, and how it works. — 7-0

### `plan_a_run_7_0`
Plan a single play-through: pick a mode, draft a roster strategy, and predict outcomes. — 7-0

## 安装

### 通过 Smithery 安装

```bash
npx -y @smithery/cli install 7-0-mcp --client claude
```

(Replace `claude` with `cursor`, `windsurf`, or `continue` for those clients.)

### 从源码安装

```bash
git clone https://github.com/rocnubie/7-0-mcp.git
cd 7-0-mcp
pnpm install
```

随后写入你的 MCP 客户端配置文件（Claude Desktop 是 `claude_desktop_config.json`，Cursor / Windsurf / Continue 是 `mcp.json`）：

```json
{
  "mcpServers": {
    "7-0-mcp": {
      "command": "node",
      "args": [
        "/absolute/path/to/7-0-mcp/src/index.mjs"
      ]
    }
  }
}
```

### 使用 MCP Inspector 调试

```bash
npx @modelcontextprotocol/inspector node src/index.mjs
```

## 官方链接

- Website: https://seteazero.com
- Support: support@seteazero.com

## 本地开发

```bash
pnpm install
pnpm start                 # 通过 stdio 启动 server
```

## 许可证

MIT
