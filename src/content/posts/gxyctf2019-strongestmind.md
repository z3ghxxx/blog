---
title: "[GXYCTF2019]StrongestMind"
category: "笔记"
date: "2024-07-13T12:37:00+08:00"
slug: "gxyctf2019-strongestmind"
excerpt: "计算器"
tags: ["CTF","Web"]
series: "CTF 刷题记录"
seriesOrder: 10
image: "/assets/template/cover-dream.jpeg"
cardPosition: "50% 50%"
---

## 计算器

![](/assets/legacy/598facc1aa67.webp)

直接上脚本跑

```python
from requests import *
import time
import re
url="http://d7ae47ab-f31d-482d-bf36-7d505b252d2e.node3.buuoj.cn/index.php"
s=session()
kk = re.compile(r'\d+ [-|+] \d+')
r=s.get(url)

for i in range(1001):

    zz=kk.findall(r.text)[0]
    #print(zz)
    zzz=eval(zz)
    #print(zzz)
    data={"answer":zzz}
    time.sleep(0.1)

    r=s.post(url,data=data)

    r.encoding='utf-8'

    print((r.text))
```

![](/assets/legacy/72783e30b1a6.webp)
