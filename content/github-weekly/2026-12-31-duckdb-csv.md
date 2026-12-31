---
title: 用 DuckDB 查 CSV，为什么不用建表？
summary: 拿到一份陌生的表格，先用一条查询看清数据的形状。
source: DuckDB
url: https://duckdb.org/docs/stable/data/csv/overview
minutes: 1
sample: true
---

收到几十个按月导出的 CSV 文件，第一件事往往是想看看里面有什么。为了这件事搭一个数据库服务，准备工作可能比分析本身还长。

## 从十行开始

在 DuckDB 里可以直接执行 SELECT * FROM read_csv('orders.csv') LIMIT 10。先看看分隔符、表头和日期有没有读对，再写汇总。

## 最容易丢的是开头的零

像 00127 这样的门店编号，看上去是数字，实际用来标识一个门店。先按文本读入再检查，能避免后续关联表格时找不到对应记录。
