---
title: "TO-FLOW: Efficient Continuous Normalizing Flows with Temporal Optimization adjoint with Moving Speed"
collection: publications
authors: "Shian Du, Yihong Luo, Wei Chen, Jian Xu, Delu Zeng"
venue_short: "CVPR 2022"
thumb: toflow
thumb_alt: "Flow lines carrying one Gaussian to two modes, finishing before the original end time"
category: conferences
permalink: /publication/2022-cvpr-toflow
excerpt: 'Speeds up continuous normalizing flows by optimizing the evolution time of the neural ODE alternately with the network weights, with a temporal regularizer for stability.'
date: 2022-06-19
venue: 'IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR 2022)'
paperurl: 'https://arxiv.org/abs/2203.10335'
citation: 'Du, S., Luo, Y., Chen, W., Xu, J. and Zeng, D. (2022). TO-FLOW: Efficient Continuous Normalizing Flows with Temporal Optimization adjoint with Moving Speed. CVPR 2022, pp.12560-12570.'
---

Training continuous normalizing flows on large datasets is slow because the
neural ODE grows more complex as training proceeds. TO-FLOW optimizes the
evolution time of the forward ODE alternately with the network weights by
coordinate descent, and a temporal regularizer keeps the evolution stable. It
can be combined with existing regularization approaches and significantly
accelerates training without sacrificing performance.
