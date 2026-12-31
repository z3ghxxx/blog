---
title: "[GWCTF 2019]枯燥的抽奖"
category: "笔记"
date: "2024-05-30T03:53:00+08:00"
slug: "buu-gwctf2019-kuzao-choujiang"
excerpt: "打开看到这个情况不难猜测到是伪随机数，我们直接找源码 可以看到提到了check.php，直接访问 可以看到源代码，mt\\ rand()函数生成伪随机数与种子有关，需要先生成序列，将序列转换成P…"
tags: ["CTF","BUUCTF","Web"]
image: "/assets/template/cover-terminal.webp"
cardPosition: "50% 50%"
---

## 伪随机数，信息收集

![](/assets/legacy/83ab7fba3873.webp)

打开看到这个情况不难猜测到是伪随机数，我们直接找源码

![](/assets/legacy/5e1cdb9e48d8.webp)

可以看到提到了check.php，直接访问

```php
 <?php
#这不是抽奖程序的源代码！不许看！
header("Content-Type: text/html;charset=utf-8");
session_start();
if(!isset($_SESSION['seed'])){
$_SESSION['seed']=rand(0,999999999);
}

mt_srand($_SESSION['seed']);
$str_long1 = "abcdefghijklmnopqrstuvwxyz0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
$str='';
$len1=20;
for ( $i = 0; $i < $len1; $i++ ){
    $str.=substr($str_long1, mt_rand(0, strlen($str_long1) - 1), 1);
}
$str_show = substr($str, 0, 10);
echo "<p id='p1'>".$str_show."</p>";

if(isset($_POST['num'])){
    if($_POST['num']===$str){x
        echo "<p id=flag>抽奖，就是那么枯燥且无味，给你flag{xxxxxxxxx}</p>";
    }
    else{
        echo "<p id=flag>没抽中哦，再试试吧</p>";
    }
}
show_source("check.php");
```

可以看到源代码，mt\_rand()函数生成伪随机数与种子有关，需要先生成序列，将序列转换成PHP\_mt\_seed工具能理解的语言，进行逆向求出种子，再根据种子求出生成的伪随机数
转码的脚本

```
str1='abcdefghijklmnopqrstuvwxyz0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'
str2='hQcUKF8tdV'//这个地方换成你需要得到伪随机字符串的前十个字母
str3 = str1[::-1]
length = len(str2)
res=''
for i in range(len(str2)):
    for j in range(len(str1)):
        if str2[i] == str1[j]:
            res+=str(j)+' '+str(j)+' '+'0'+' '+str(len(str1)-1)+' '
            break
print(res)
```

运行之后我们使用PHP\_mt\_seed进行爆破种子

![](/assets/legacy/bb9b97bb3d4d.webp)

可以看到这里我的种子是62224683，同时是php7.1以上的版本才可以，因为版本不一样结果也不一样。
把种子带入源码本地跑一下即可得到完整的字符串。

```php
<?php
 $_SESSION['seed']=201253479;
 mt_srand(201253479);

 $str_long1 = "abcdefghijklmnopqrstuvwxyz0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
 $str='';
 $len1=20;
 for ( $i = 0; $i < $len1; $i++ ){
     $str.=substr($str_long1, mt_rand(0, strlen($str_long1) - 1), 1);
 }
 #$str_show = substr($str, 0, 10);
 echo "<p id='p1'>".$str."</p>";
?>
```

![](/assets/legacy/cfac81890c34.webp)

得到的带入

![](/assets/legacy/33129ece9212.webp)
