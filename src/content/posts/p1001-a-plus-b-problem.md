---
title: P1001 A+B Problem 题解
published: 2026-12-19
description: ''
image: ''
tags: [题解, 洛谷]
category: 算法
draft: false
---

## 题目描述

输入两个整数 $a,b$，输出它们的和。

## 数据范围

$$
|a|,|b|\leq 10^9
$$

## 样例

输入：

```text
20 30
```

输出：

```text
50
```

## 算法思路

直接计算：

$$
ans=a+b
$$

## 复杂度

- 时间复杂度：$O(1)$
- 空间复杂度：$O(1)$

## C++ 代码

```cpp
#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    cout << a + b << '\n';
    return 0;
}
```

## 数据类型

$$
|a+b|\leq 2\times 10^9<2^{31}-1
$$

使用 `int` 即可。
