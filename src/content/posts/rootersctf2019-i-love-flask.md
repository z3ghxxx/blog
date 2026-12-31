---
title: "[RootersCTF2019]I_<3_Flask"
category: "笔记"
date: "2024-07-13T09:44:00+08:00"
slug: "rootersctf2019-i-love-flask"
excerpt: "考点，注入点探测，ssti，jinja模板"
tags: ["CTF","Web"]
series: "CTF 刷题记录"
seriesOrder: 2
image: "/assets/template/cover-swim.webp"
cardPosition: "50% 50%"
---

## 考点，注入点探测，ssti，jinja模板

打开题目后可以看到是flask，不难联想到是模板注入，但是我们还是不知道注入点的参数，所以我们可以用arjun去进行探测
配置方法

```
pip3 install arjun
arjun -u 网址
```

![](/assets/legacy/c6edf962405f.webp)

之后我们先尝试注入{{7\*'7'}}

![](/assets/legacy/77983ede1ed0.webp)

可以通过回显判断出是jinjia模板直接上fenjing

![](/assets/legacy/72c12aa466fa.webp)

直接命令执行即可
ls /

![](/assets/legacy/5379136f6eee.webp)

ls

![](/assets/legacy/ad1f40feacd9.webp)

cat flag.txt

![](/assets/legacy/2521c1e8c162.webp)
