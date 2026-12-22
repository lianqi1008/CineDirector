# CineDirector: Grounding Narrative Progression in Observation for Multi-Shot Video Generation

[Paper (arXiv:2612.33548)](https://arxiv.org/abs/2612.33548)

CineDirector generates multi-shot video by reviewing each clip for completed events and state changes. It records verified observations in a Narrative Memory and uses them to plan subsequent shots and select visual references. CineBench evaluates how well systems carry out events and preserve their resulting states in shot-specified and narrative-driven generation tasks.

## How CineDirector works

![CineDirector framework showing how planning, generation, review, and memory updates guide each subsequent shot](figures/framework.png)

## CineBench results

![Radar plots comparing CineDirector and baseline methods across metric families for both CineBench tasks](figures/cinebench-results.png)
