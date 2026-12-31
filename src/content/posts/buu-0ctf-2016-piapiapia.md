---
title: "[0CTF 2016]piapiapia"
category: "笔记"
date: "2024-05-30T03:44:00+08:00"
slug: "buu-0ctf-2016-piapiapia"
excerpt: "考点：代码审计，字符串逃逸。打开之后是一个登录界面，通过dirsearch扫后台可以得到 存在源码泄露，之后代码审计，共泄露了6个源码 首先我们可以从注册和登录界面进行账号注册和登录。 之后对…"
tags: ["CTF","BUUCTF","Web"]
image: "/assets/template/hero-posts.webp"
cardPosition: "50% 50%"
---

## 考点：代码审计，字符串逃逸

打开之后是一个登录界面，通过dirsearch扫后台可以得到

![](/assets/legacy/c7d46fcf4535.webp)

存在源码泄露，之后代码审计，共泄露了6个源码
首先我们可以从注册和登录界面进行账号注册和登录。

![](/assets/legacy/1790cbf3b19b.webp)

之后对其他代码进行审计，显然config.php是我们最终想要读到的文件，那么我们先看我们从什么路径中可以发现文件读取的漏洞呢

![](/assets/legacy/b3da797db739.webp)

在profile.php中看到了file\_get\_contents这个函数

![](/assets/legacy/e9d8cf8dc2af.webp)

那么我们就需要去构造$profile\['photo'\]的指向是config.php，同时我们可以看到

![](/assets/legacy/0c962b3132e7.webp)

也就是序列化了，之后我们可以在update.php中看到了关于我们传参的数据，很明显我们对于photo的值是没有办法控制的

![](/assets/legacy/ea4ec938d570.webp)

但是可以看到代码最后调用了一个函数，update\_profile，我们在class.php中可以看到这个函数的具体工作流程。

![](/assets/legacy/a1f3dd060c24.webp)

![](/assets/legacy/7299887dc5a7.webp)

发现他对我们的字符串进行了处理同时，进行了替换，但是他的黑名单里面有个where,替换之后变成了hacker。
这样的话我们就可以构造递增的字符串逃逸，通过上面的思路我们要构造的是将photo的值改为config.php，通过顺序我们不难发现是要用nikename这个
参量进行伪造。
但是我们可以发现他是对我们传入的参量有限制的

![](/assets/legacy/a77f6623e33c.webp)

我们要通过nikename进行传参的话用数组就是可以绕过的我们要覆盖的payload为

```
";}s:5:“photo”;s:10:“config.php”;}
```

一共34个字符所以我们要传入34个where

```php
<?php
$a = 'where';
$result = str_repeat($a, 34);
echo $result;
```

最后我们nikename的payload为

![](/assets/legacy/3eb089d88214.webp)

```
nikename[]=wherewherewherewherewherewherewherewherewherewherewherewherewherewherewherewherewherewherewherewherewherewherewherewherewherewherewherewherewherewherewherewherewherewhere";}s:5:"photo";s:10:"config.php";}
```

其他的参量按要求写上就行

![](/assets/legacy/bc3de7f7165f.webp)

可以看到base的加密，解码后得到flag

![](/assets/legacy/7639e3250af1.webp)
