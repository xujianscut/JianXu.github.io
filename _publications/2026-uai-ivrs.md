---
title: "Implicit Variational Rejection Sampling"
collection: publications
authors: "Jian Xu, Shigui Li, Wei Chen, Jiacheng Li, Zhiqi Lin, Delu Zeng, Xinghao Ding, John Paisley, Qibin Zhao"
venue_short: "UAI 2026"
thumb: ivrs
thumb_alt: "Samples under a wide proposal, accepted below the two-peaked target and rejected above it"
category: conferences
permalink: /publication/2026-uai-ivrs
excerpt: 'Combines implicit variational distributions with rejection sampling: a discriminator estimates the density ratio to the true posterior, and the resampled distribution gives a tighter variational lower bound.'
date: 2026-08-17
venue: 'The 42nd Conference on Uncertainty in Artificial Intelligence (UAI 2026)'
paperurl: 'https://openreview.net/forum?id=fqSPFeDbOU'
citation: 'Xu, J., Li, S., Chen, W., Li, J., Lin, Z., Zeng, D., Ding, X., Paisley, J. and Zhao, Q. (2026). Implicit Variational Rejection Sampling. UAI 2026.'
---

Neural networks can represent implicit variational distributions, but
practical architectures still leave errors in the posterior approximation.
IVRS uses a neural network as the implicit proposal and refines it by
rejection sampling, with a discriminator network estimating the density ratio
between the proposal and the true posterior. The Implicit Resampling Evidence
Lower Bound (IR-ELBO) characterizes the quality of the resampled distribution
and gives a tighter variational lower bound.
