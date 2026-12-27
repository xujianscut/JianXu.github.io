---
title: "Look Again Before You Abstain: Budgeted Conformal Evidence Acquisition for Reliable Vision-Language Models"
collection: talks
type: "Talk"
permalink: /talks/2026-11-12-look-again
venue: "RIKEN AIP Workshop on LLM×ML 2026"
date: 2026-11-12
location: "RIKEN AIP Open Space, Tokyo, Japan"
talk_url: "https://zhangzy07.github.io/riken-llm-workshop2026/index.html"
---

Large vision-language models can assert visual details that the image does not
support. Selective prediction controls this risk by abstaining, but it gives up
many claims that a second look at the image could settle. **Budgeted Conformal
Evidence Acquisition (BCEA)** turns the answer-or-abstain decision into a
three-way choice: answer, abstain, or acquire more visual evidence under a
compute budget. Acquiring evidence naively breaks the conformal guarantee;
folding the whole acquisition policy into the score and re-calibrating restores
it while recovering coverage.

Paper: [arXiv 2606.16667](https://arxiv.org/abs/2606.16667).
