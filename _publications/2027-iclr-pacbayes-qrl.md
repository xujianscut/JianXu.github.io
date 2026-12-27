---
title: "Beyond Parameter Count: A PAC-Bayesian View of Fisher Complexity and Generalization in Quantum Policies and Value Functions"
collection: publications
authors: "Jian Xu, Delu Zeng, John Paisley, Qibin Zhao"
venue_short: "ICLR 2027"
thumb: pacbayes
thumb_alt: "Two quantum circuits with the same rotations and different entangling gates"
category: conferences
permalink: /publication/2027-iclr-pacbayes-qrl
excerpt: 'ICLR 2027. A PAC-Bayesian bound for quantum policies and value functions whose complexity term is the Fisher effective dimension of the circuit, not its parameter count; at fixed parameter count it orders circuits by their train-test gap, also on IBM quantum hardware.'
date: 2026-12-17
venue: 'The Fifteenth International Conference on Learning Representations (ICLR 2027)'
paperurl: 'https://openreview.net/forum?id=z3s3MyZ0gz'
codeurl: 'https://github.com/xujianscut/pacbayes-quantum-policies'
citation: 'Xu, J., Zeng, D., Paisley, J. and Zhao, Q. (2027). Beyond Parameter Count: A PAC-Bayesian View of Fisher Complexity and Generalization in Quantum Policies and Value Functions. ICLR 2027.'
---

Parameter count is the usual proxy for the capacity of variational quantum
circuits, yet circuits with the same number of trainable rotations can
generalize very differently. We derive a PAC-Bayesian bound for quantum
policies and value functions with a Gauss-Newton posterior, whose complexity
term is the Fisher effective dimension of the circuit. Holding the parameter
count fixed and varying only the entangling structure, circuits with larger
Fisher effective dimension show larger train-test gaps in bandit and
reinforcement-learning tasks, while parameter count is a weak predictor; the
ordering persists on an IBM Heron quantum processor.
