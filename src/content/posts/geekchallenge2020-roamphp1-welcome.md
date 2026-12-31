---
title: "[极客大挑战 2020]Roamphp1-Welcome"
category: "笔记"
date: "2024-07-15T14:37:00+08:00"
slug: "geekchallenge2020-roamphp1-welcome"
excerpt: "前端代码审计，信息收集，sha1绕过"
tags: ["CTF","Web"]
series: "CTF 刷题记录"
seriesOrder: 14
image: "/assets/template/cover-swim.webp"
cardPosition: "50% 50%"
---

## 前端代码审计，信息收集，sha1绕过

![](/assets/legacy/1acfbab286e3.webp)

进来之后发现什么都没有，什么东西都找不到，扫后台也没东西，可以看到在请求头中有异常

![](/assets/legacy/b8cb35195da6.webp)

尝试切换get传参为post传参

![](/assets/legacy/eb60ec4f6928.webp)

爆出了源码

```php
 <?php
error_reporting(0);
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
header("HTTP/1.1 405 Method Not Allowed");
exit();
} else {

    if (!isset($_POST['roam1']) || !isset($_POST['roam2'])){
        show_source(__FILE__);
    }
    else if ($_POST['roam1'] !== $_POST['roam2'] && sha1($_POST['roam1']) === sha1($_POST['roam2'])){
        phpinfo();  // collect information from phpinfo!
    }
}
```

这里就是基础的绕过，数组绕过sha1就好了

```
roam1[]=1&roam2[]=2
```

![](/assets/legacy/0bee62447dd3.webp)

找到flag
