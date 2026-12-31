---
title: "[GKCTF 2021]easycms"
category: "笔记"
date: "2024-07-13T12:30:00+08:00"
slug: "gkctf-2021-easycms"
excerpt: "cms"
tags: ["CTF","Web"]
series: "CTF 刷题记录"
seriesOrder: 9
image: "/assets/template/cover-minimal.webp"
cardPosition: "50% 50%"
---

## cms

因为hint中告诉我们登录密码是弱口令，所以我们直接登陆就可以
扫描后台找到了admin.php这个登录页面直接弱口令admin 12345登录上去

![](/assets/legacy/f90de107d282.webp)

可以找到这里有一个控制主页面的可执行代码，如果我们改成木马就可以拿到shell了

![](/assets/legacy/1a50f8bcf9d6.webp)

但是这里我们没有找到这个文件但是在设计->组件->素材库中有可以上传文件的地方，我们上传一个txt文件

![](/assets/legacy/2fc020a72fec.webp)

利用名称进行目录穿越
../../../../../../system/tmp/xdwe

![](/assets/legacy/03384167dd66.webp)

然后我们再次尝试

![](/assets/legacy/9978ad77a784.webp)

保存成功，之后我们去到起始页面

![](/assets/legacy/3549f4615916.webp)

发现所有布局全被改掉了，我们直接连他

![](/assets/legacy/1da2cc5a0f77.webp)

连上之后根目录找到flag
