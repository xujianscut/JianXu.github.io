---
layout: archive
title: "CV"
permalink: /cv/
redirect_from:
  - /resume
---

{% include base_path %}

<p class="links"><a href="{{ base_path }}/files/cv_jianxu.pdf">Download CV (PDF)</a></p>

Education
======
* **Ph.D. in Computational Mathematics & Electronic Information**, South China University of Technology, 2020 – 2025
  * Advisor: Prof. Delu Zeng
  * CSC-sponsored visiting Ph.D. student at RIKEN AIP, Japan, under Prof. Qibin Zhao
  * First-author papers at **ICML 2024 (Oral, Top 1%)**, **ICLR 2026**, **AAAI 2024**, **AISTATS 2025**, **UAI 2025**, **IEEE TNNLS**, and **KBS**

* **M.Sc. in Basic Mathematics**, South China University of Technology, 2018 – 2020
  * Advisor: Assoc. Prof. Bingsheng Lin
  * First-Class Academic Scholarship

* **B.A. in Business Administration**, Communication University of China, 2013 – 2017
  * National College Student Mathematics Competition, Second Prize

* **High school**, Anqing No. 1 High School, Anhui, China, 2010 – 2013
  * Provincial Second Prizes in the National High School Mathematics League and the High School Physics Competition

Positions
======
* **Postdoctoral Researcher**, RIKEN iTHEMS & AIP, Tokyo, Japan, 2026.02 – present
  * Host: Prof. Qibin Zhao
  * Project: quantum machine learning, jointly led by RIKEN iTHEMS and RIKEN AIP

* **Research Assistant**, South China University of Technology, 2023.12 – 2024.02
  * NSFC proposal support · Topic: intelligent emergence mechanisms in generative AI
  * Advisor: Prof. Delu Zeng

Collaborations
======
* **Columbia University** — long-running collaboration with Prof. John Paisley on Bayesian deep learning, variational inference, and generative models
* **RIKEN AIP / iTHEMS, Japan** — postdoc under Prof. Qibin Zhao, working on probabilistic and quantum machine learning

Publications
======
{% for post in site.publications reversed %}
* {{ post.citation }} [Link]({{ post.paperurl }})
{% endfor %}
{% for p in site.data.more_papers %}
* {{ p.authors }}. {{ p.title }}. {{ p.venue }}. [Link]({{ p.url }})
{% endfor %}

Skills
======
* **Bayesian machine learning** — Gaussian processes, Student-t processes, variational inference, diffusion-based inference
* **Deep generative models** — denoising diffusion, normalizing flows, neural operators, stochastic processes
* **Mathematical foundations** — stochastic differential equations, information geometry, natural gradients
* **Quantum machine learning** — quantum kernels, parameterized quantum circuits, quantum generative models, tensor networks, quantum state tomography
* **Quantum hardware** — experiments on 156-qubit IBM Quantum Heron processors (ibm_aachen, ibm_kawasaki, ibm_pittsburgh)
* **Quantum software** — Qiskit, Qiskit Runtime, Qiskit Aer, PennyLane, TensorCircuit
* **Programming** — Python (PyTorch, NumPy, SciPy, scikit-learn), MATLAB; familiar with HPC workflows (Singularity, SGE/UGE)

Service
======
* Conference reviewer: ICML, NeurIPS, ICLR, AISTATS, UAI, AAAI, CVPR, ECCV, ACL, ICASSP
* Journal reviewer: Transactions on Machine Learning Research (TMLR), IEEE Transactions on Signal Processing (TSP)
* Co-author on collaborative projects across SCUT, RIKEN, and Columbia
