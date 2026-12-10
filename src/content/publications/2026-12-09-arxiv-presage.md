---
title: "PRESAGE: Predictive RErouting for Safe Action GEneration"
date: 2026-12-09
authorship: "main"
venue: "arXiv:2612.14886 [cs.RO], submitted to Autonomous Robots"
venueIcon: "arxiv"
paperurl: "https://arxiv.org/abs/2612.14886"
excerpt: "A training-free safety layer that reroutes the whole arm of a robot under a frozen generative policy around a moving obstacle. In the pick-and-place task with a moving human arm, it raises the safe success rate of Diffusion Policy from 20.5% to 61.5% with no collision, while no baseline exceeds 32.7% with our generators."
citation: 'de Carvalho, G. P., Yamada, F. M., Takahashi, H., Sawanobori, T., & Horii, T. (2026). &quot;PRESAGE: Predictive RErouting for Safe Action GEneration.&quot; <i>arXiv preprint arXiv:2612.14886</i>. https://doi.org/10.48550/arXiv.2612.14886'
bibtex: |
  @misc{peixotodecarvalho2026presage,
    title         = {{PRESAGE}: Predictive {RE}routing for Safe Action {GE}neration},
    author        = {Peixoto de Carvalho, Gabriel and Yamada, Fernanda Miyuki and Takahashi, Hiroki and Sawanobori, Tetsuya and Horii, Takato},
    year          = {2026},
    eprint        = {2612.14886},
    archivePrefix = {arXiv},
    primaryClass  = {cs.RO},
    doi           = {10.48550/arXiv.2612.14886},
    url           = {https://arxiv.org/abs/2612.14886}
  }
---

## Abstract

From diffusion planners to vision-language-action models, generative motion policies learn complex manipulation from demonstrations. However, they have no mechanism to avoid collisions with a previously unseen or moving obstacle. We present PRESAGE, a training-free safety layer that uses a single control barrier function specification to protect the whole arm of a robot under a frozen generative policy against collisions. The specification is enforced as soft guidance at generation time, as a model predictive control filter at execution time, or as both. The layer reroutes every arm link and the carried object around the obstacle, using its predicted motion, instead of restricting the constraint to the end effector or braking along the motion plan. The layer is generator-agnostic and embodiment-agnostic by construction. We evaluate it on diffusion and flow-matching policies, across two manipulation tasks, four simulated robot arms and a real robot, with a human arm model as the moving obstacle. In the pick-and-place task with a moving human arm, the filter raises the safe success rate of Diffusion Policy from 20.5% to 61.5% with no collision, while no baseline exceeds 32.7% with our generators. Furthermore, we evaluate it on two vision-language-action benchmarks, where it lowers the collision rate of two checkpoints of a frozen policy without retraining. To the best of our knowledge this is the first training-free safety layer that reroutes the whole arm of a robot under a frozen generative policy around a moving obstacle, as is common in shared human-robot workspaces.

The [project page](/en/projects/presage/) has the videos, figures and complete tables.
