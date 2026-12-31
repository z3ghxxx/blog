---
title: "[FireshellCTF2020]Caas"
category: "笔记"
date: "2024-07-16T11:23:00+08:00"
slug: "fireshellctf2020-caas"
excerpt: "c语言编译器"
tags: ["CTF","Web"]
series: "CTF 刷题记录"
seriesOrder: 22
image: "/assets/template/cover-dream.jpeg"
cardPosition: "50% 50%"
---

## c语言编译器

打开之后看见是个输入框，随便输入然后发现报错是c语言的，尝试输出helloword

```
#include <stdio.h>

int main() {
    printf("Hello, World! \n");
    return 0;
}
```

给我们了一个文件，运行一下

![](/assets/legacy/f49ea8b0b60f.webp)

编译器没跑了，直接

```
#include "/flag"
```

报错中漏了flag

![](/assets/legacy/576d2353b195.webp)
