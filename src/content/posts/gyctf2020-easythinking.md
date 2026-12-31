---
title: "[GYCTF2020]EasyThinking"
category: "笔记"
date: "2024-07-13T11:38:00+08:00"
slug: "gyctf2020-easythinking"
excerpt: "think模板，6.0特性"
tags: ["CTF","Web"]
series: "CTF 刷题记录"
seriesOrder: 7
image: "/assets/template/hero-about-fons-2026.webp"
cardPosition: "50% 50%"
---

## think模板，6.0特性

因为题目已经很明确给我们了hint，直接尝试查看特性

![](/assets/legacy/86d437e0069b.webp)

发现这里是任意文件写入的hint
具体可以查看https://www.freebuf.com/vuls/352360.html
这里我们直接进行账号注册

![](/assets/legacy/8eb634a1fba9.webp)

因为他是根据cookie的名称进行定义文件名称的所以我们可以直接写文件名，这里的文件名长度要求是32位。
之后登录上去之后再搜索栏中可以写入key值，传入一句话木马

![](/assets/legacy/32af9d5fda86.webp)

之后直接访问 /runtime/session/sess\_文件名

![](/assets/legacy/63b2a56f4d38.webp)

连他！！！！！！
利用插件绕过waf

![](/assets/legacy/3f32fba0ea96.webp)
