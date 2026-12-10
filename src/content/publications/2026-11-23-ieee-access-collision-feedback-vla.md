---
title: "Integrating Collision Feedback Into Vision-Language-Action Models for Safe Shared Space Operations"
date: 2026-11-23
venue: "IEEE Access, vol. 14, pp. 186116–186130"
venueIcon: "ieee"
paperurl: "https://doi.org/10.1109/ACCESS.2026.3756214"
excerpt: "An unsolved problem paper that examines how robot learning systems can collect, interpret and incorporate collision feedback during execution, with a focus on vision-language-action models in spaces shared with people. It contributes a structured research agenda of the open challenges for collision-aware operation."
citation: 'de Carvalho, G. P., Yamada, F. M., Takahashi, H., Sawanobori, T., & Horii, T. (2026). &quot;Integrating Collision Feedback Into Vision-Language-Action Models for Safe Shared Space Operations.&quot; <i>IEEE Access</i>, 14, 186116–186130. https://doi.org/10.1109/ACCESS.2026.3756214'
bibtex: |
  @article{decarvalho2026collisionfeedback,
    title   = {Integrating Collision Feedback Into Vision-Language-Action Models for Safe Shared Space Operations},
    author  = {de Carvalho, Gabriel Peixoto and Yamada, Fernanda Miyuki and Takahashi, Hiroki and Sawanobori, Tetsuya and Horii, Takato},
    journal = {IEEE Access},
    volume  = {14},
    pages   = {186116--186130},
    year    = {2026},
    doi     = {10.1109/ACCESS.2026.3756214},
  }
---

## Abstract

Robots operating around humans must stay safe and efficient. Achieving safe robot behavior remains challenging because robots must make decisions under uncertain conditions and respond to unexpected interactions with their surroundings. A growing trend consists of using human demonstrations to teach artificial intelligence models to interpret sensory data and guide robot motion. Although this approach works in simpler scenarios, it often falls short when conditions become less predictable. Adding more demonstrations alone does not reliably teach a model to avoid collisions, and correcting unsafe actions after they are generated prevents unsafe execution without changing the plan that produced them. Emerging approaches instead use feedback gathered during interaction to guide motion as situations unfold. This strategy allows continuous adjustment, so decisions are no longer limited to prior demonstrations. Despite this potential, the mechanisms required to collect, interpret, and incorporate collision feedback into robot learning systems remain largely unresolved. This unsolved problem paper examines these methods and discusses persistent challenges, including computational constraints and scalability across settings. Our discussion focuses on collision avoidance before contact, as post-contact force control involves different requirements. In hierarchical vision-language-action models, collision anticipation and safety enforcement correspond to two distinct stages of the pipeline. Our review found no recent method that obtains both during execution. Building on this finding, we argue that interactive collision feedback mechanisms offer a promising direction for advancing robot learning in collaborative spaces and increasing safety under collision risks, and we contribute a structured research agenda that identifies the key open challenges required to realize collision-aware operation in shared spaces.
