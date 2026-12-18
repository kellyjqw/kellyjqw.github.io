---
title: 重读 Transformer：注意力到底在算什么
description: 把 “Attention Is All You Need” 拆开来看：缩放点积注意力、多头机制，以及为什么要除以 √d。
date: 2026-12-10
tags: [transformer, nlp, 经典论文]
draft: true
paper:
  title: Attention Is All You Need
  authors: Vaswani et al.
  venue: NeurIPS 2017
  url: https://arxiv.org/abs/1706.03762
---

> **示例文章**：展示论文分析页的样子——顶部的论文卡片、数学公式和引用块。

## 一句话总结

完全抛弃循环和卷积，只用注意力机制做序列建模，训练更快、效果更好。

## 核心公式

缩放点积注意力（Scaled Dot-Product Attention）：

$$
\mathrm{Attention}(Q, K, V) = \mathrm{softmax}\left(\frac{QK^\top}{\sqrt{d_k}}\right)V
$$

其中 $Q \in \mathbb{R}^{n \times d_k}$ 是查询，$K$ 是键，$V$ 是值。

### 为什么要缩放？

假设 $q$ 和 $k$ 的每个分量独立、均值 0、方差 1，那么点积 $q \cdot k = \sum_{i=1}^{d_k} q_i k_i$ 的方差是 $d_k$。维度一大，softmax 的输入就会很极端，梯度几乎消失。除以 $\sqrt{d_k}$ 把方差拉回 1。

## 多头注意力

$$
\mathrm{MultiHead}(Q,K,V) = \mathrm{Concat}(\mathrm{head}_1,\dots,\mathrm{head}_h)W^O
$$

直觉：每个头关注不同的“关系”——有的看语法，有的看指代。

## 我的看法

- **优点**：并行度高；长距离依赖一步到位
- **局限**：复杂度是 $O(n^2)$，长序列吃不消（后来有了一堆 efficient attention 的工作）
- **值得思考**：位置编码真的是最优解吗？

## 读完想继续看的

- RoPE 旋转位置编码
- FlashAttention 的 IO 感知优化
