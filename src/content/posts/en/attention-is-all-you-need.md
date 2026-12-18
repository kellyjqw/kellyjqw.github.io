---
title: "Rereading the Transformer: What Is Attention Actually Computing?"
description: "Taking apart “Attention Is All You Need”: scaled dot-product attention, multi-head, and why we divide by √d."
date: 2026-12-10
tags: [transformer, nlp, classics]
draft: true
paper:
  title: Attention Is All You Need
  authors: Vaswani et al.
  venue: NeurIPS 2017
  url: https://arxiv.org/abs/1706.03762
---

> **Sample post** showing the paper-notes layout: the paper card up top, math, and callouts.

## TL;DR

Drop recurrence and convolutions entirely; model sequences with attention alone. Faster to train, better results.

## The core formula

$$
\mathrm{Attention}(Q, K, V) = \mathrm{softmax}\left(\frac{QK^\top}{\sqrt{d_k}}\right)V
$$

### Why scale?

If each component of $q$ and $k$ is independent with mean 0 and variance 1, then $q \cdot k$ has variance $d_k$. Large dot products push softmax into regions with tiny gradients; scaling brings the variance back to 1.

## Multi-head attention

$$
\mathrm{MultiHead}(Q,K,V) = \mathrm{Concat}(\mathrm{head}_1,\dots,\mathrm{head}_h)W^O
$$

## My take

- **Pros**: highly parallel; long-range dependencies in one hop
- **Limits**: $O(n^2)$ in sequence length
- **Open question**: are positional encodings the best we can do?
