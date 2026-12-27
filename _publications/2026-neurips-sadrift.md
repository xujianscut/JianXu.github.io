---
title: "Inference-Time Self-Aligned Drift for Few-Step Flow Matching"
collection: publications
authors: "Shigui Li, Jian Xu, Wei Chen, Junmei Yang, Fei Wang, Daiguo Zhou, Delu Zeng"
venue_short: "NeurIPS 2026"
thumb: sadrift
thumb_alt: "A few coarse steps with local noise following a smooth flow path"
category: conferences
permalink: /publication/2026-neurips-sadrift
excerpt: 'An inference-time correction for few-step flow matching that combines a velocity-history drift with local stochastic refinement, with no retraining and no extra function evaluations.'
date: 2026-12-06
venue: 'The Fortieth Annual Conference on Neural Information Processing Systems (NeurIPS 2026)'
paperurl: 'https://openreview.net/forum?id=6ZIc3ymky8'
citation: 'Li, S., Xu, J., Chen, W., Yang, J., Wang, F., Zhou, D. and Zeng, D. (2026). Inference-Time Self-Aligned Drift for Few-Step Flow Matching. NeurIPS 2026.'
---

Coarse ODE sampling can suppress variation in the generated distribution when
flow matching is reduced to a few steps. SADrift forms a drift from the
difference between the current velocity and a moving average of past
predictions, then integrates it with Gaussian fluctuations through an exact
local Ornstein-Uhlenbeck transition. On ImageNet-256 with SiT-XL/2 it cuts
10-NFE Euler FID from 8.35 to 3.82, without retraining, external guidance
models or additional function evaluations.
