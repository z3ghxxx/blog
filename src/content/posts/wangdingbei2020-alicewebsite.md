---
title: "[网鼎杯 2020 半决赛]AliceWebsite"
category: "笔记"
date: "2024-07-13T10:55:00+08:00"
slug: "wangdingbei2020-alicewebsite"
excerpt: "考点，文件包含"
tags: ["CTF","Web"]
series: "CTF 刷题记录"
seriesOrder: 6
image: "/assets/template/hero-friends-fons-2026.webp"
cardPosition: "50% 50%"
---

## 考点，文件包含

把附件下载下来后可以看到index.php的源码

![](/assets/legacy/84af8fb9b12a.webp)

发现在action中存在文件包含的漏洞点，我们尝试访问flag

![](/assets/legacy/bdc30ecda0d0.webp)

再尝试根目录下

![](/assets/legacy/06bdb79dfbd0.webp)

爆出flag，有点不像第四页的难度
