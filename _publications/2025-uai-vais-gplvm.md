---
title: "Variational Learning of Gaussian Process Latent Variable Models through Stochastic Gradient Annealed Importance Sampling"
collection: publications
authors: "Jian Xu, Shian Du, Junmei Yang, Qianli Ma, Delu Zeng, John Paisley"
venue_short: "UAI 2025"
thumb: vais
thumb_alt: "A stack of densities annealed from one broad hump to three sharp peaks"
category: conferences
permalink: /publication/2025-uai-vais-gplvm
excerpt: 'VAIS-GPLVM builds the variational posterior of a Bayesian GPLVM by annealed importance sampling with time-inhomogeneous unadjusted Langevin dynamics, giving tighter bounds and higher log-likelihoods.'
date: 2025-07-21
venue: 'Proceedings of the 41st Conference on Uncertainty in Artificial Intelligence (UAI 2025)'
paperurl: 'https://proceedings.mlr.press/v286/xu25a.html'
codeurl: 'https://github.com/xujianscut/VAIS-GPLVM'
citation: 'Xu, J., Du, S., Yang, J., Ma, Q., Zeng, D. and Paisley, J. (2025). Variational Learning of Gaussian Process Latent Variable Models through Stochastic Gradient Annealed Importance Sampling. UAI 2025, PMLR 286, pp.4663-4680.'
---

Importance-weighted Bayesian GPLVMs give a tighter variational bound, but
finding an effective proposal is hard in high-dimensional spaces and on
complex data. VAIS-GPLVM anneals the posterior into a sequence of intermediate
distributions and follows them with time-inhomogeneous unadjusted Langevin
dynamics, combining the strengths of sequential Monte Carlo samplers and
variational inference. All variables in the evidence lower bound are
reparameterized for efficient training.
