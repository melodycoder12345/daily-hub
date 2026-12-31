# Daily Hub

[在线阅读](https://melodycoder12345.github.io/daily-hub/)

## 发布一期

在 main 分支新增一个 UTF-8 文件 `content/<栏目>/YYYY-MM-DD-<标识>.md`。日期按北京时间计算。日报使用 daily，周报使用 weekly。同一栏目同一天只发一期正式稿。重试前先检查目标路径，已有文件时停止，避免覆盖。

日报栏目为 tech、business、government、news。周报栏目为 github-weekly、books。文件头用以下六个字段，每行一个，冒号后留一个空格。字符串直接写原文，勿包引号。示例仅说明格式。

```markdown
---
title: 技术热点日报 · 本期主题
summary: 简短导读
source: 首条原文的发布方
url: https://example.org/article
minutes: 3
sample: false
---

## 今日重点

### 事件标题

简述事实、适用范围和实际影响。[原文](https://example.org/article)
```

只提交核实过的公开资料，逐条附可直达的 HTTPS 原文链接。正文至少包含文件头的原文链接。支持二、三级标题、段落、列表、引用、加粗、行内代码和简单竖线表格。不要在公开仓库提交私人资料、内部链接、密钥、草稿或本地路径。构建校验格式和链接结构，无法代替发稿前的事实核查。

## 构建与检查

在干净的工作区用 Node.js 24 运行 `node --check assets/app.js && node scripts/build.mjs`。输出目录 _site 必须事先不存在。构建会校验稿件并生成 index.json 和按需加载的 search.json，仅打包阅读器和去掉文件头的正文。历史样刊保留原链接，排在同日正式稿之后。content/_checks 不发布。

Pages 的发布源为 GitHub Actions。推送 main 后检查 Publish Daily Hub 的 build 和 deploy 两个任务，再核对线上索引与正文。若校验失败，修正报错文件后重新提交，上一版站点仍可访问。无需手工编辑索引或提交构建产物。没有定时采集工作流。
