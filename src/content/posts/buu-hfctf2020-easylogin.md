---
title: "[HFCTF2020]EasyLogin"
category: "笔记"
date: "2024-05-30T03:57:00+08:00"
slug: "buu-hfctf2020-easylogin"
excerpt: "进来之后直接注册进行登录抓包，可以看到是有session验证的用之前的网站可以看到 同时在注册的时候admin的名是不能注册的，这样的话 没有权限的话就可以直接想办法伪造了，但是对称密钥我们找…"
tags: ["CTF","BUUCTF","Web"]
image: "/assets/template/hero-poems.webp"
cardPosition: "50% 50%"
---

## jwt伪造

进来之后直接注册进行登录抓包，可以看到是有session验证的用之前的网站可以看到

![](/assets/legacy/bb44854aeb63.webp)

同时在注册的时候admin的名是不能注册的，这样的话

![](/assets/legacy/a13dae809ff3.webp)

没有权限的话就可以直接想办法伪造了，但是对称密钥我们找不到，jwt信息格式：前两部分均是base64加密，第三部分加密方式为第一部分声明的加密算法结合密匙进行加密
当加密时使用的是 none 方法，验证时只要密钥处为 undefined 或者空之类的，即便后面的算法指名为 HS256，验证也还是按照 none 来验证通过，那这样的话我们就可以直接伪造jwt的信息了，对header和payload部分信息分别进行修改和加密，然后拼接加密后的字符串（注意删掉填充符=）这样的话我们就可以进行jwt伪造了

```python
import base64

a = '{"alg":"none","typ":"JWT"}'
b = '{"secretid":[],"username":"admin","password":"123","iat":1660895973}'
print(base64.b64encode(a.encode('utf-8')))
print(base64.b64encode(b.encode('utf-8')))
```

![](/assets/legacy/b1e0d59b8c9a.webp)

将跑出来的东西的等号换成.进行拼接然后可以看到

![](/assets/legacy/e35f3d2a638a.webp)

之后我们在cookie进行对应更改

![](/assets/legacy/4186a0a72ca3.webp)

发现也没用，直接访问api/flag

![](/assets/legacy/0ed122e2ee4f.webp)

得到flag
