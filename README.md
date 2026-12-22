<div align="center">

# CineDirector: Grounding Narrative Progression in Observation for Multi-Shot Video Generation

<p>
  Anqi Li<sup>1</sup>, Junhao Du<sup>1</sup>, Xinyuan Chen<sup>2,†</sup>, Guo Lu<sup>1,‡</sup><br>
  <sup>1</sup>Shanghai Jiao Tong University · <sup>2</sup>Shanghai Artificial Intelligence Laboratory<br>
  <sup>†</sup>Project lead. <sup>‡</sup>Corresponding author.
</p>

[![Project Page](https://img.shields.io/badge/Project-Page-green)](https://lianqi1008.github.io/CineDirector/)
[![CineDirector on arXiv](https://img.shields.io/badge/CineDirector-arXiv-red)](https://arxiv.org/abs/2612.33548)

</div>

## Overview

**CineDirector plans each new shot using events and state changes verified in earlier footage.**

![CineDirector framework showing how planning, generation, review, and memory updates guide each subsequent shot](figures/framework.png)

- **Plan across cuts.** Separate story events, camera shots, and generation units so an action can continue across clips.
- **Review each clip.** Check which planned events occurred and which states changed.
- **Carry the story forward.** Record verified changes in Narrative Memory and select references from Visual Memory for the next clip.

## CineBench and results

**CineBench** uses film scenes with actions that span cuts to evaluate event fidelity and state consistency. It covers two tasks. In **shot-specified generation**, the system follows a given shot list. In **narrative-driven generation**, the system designs its own shots from a narrative prompt.

Compared with the strongest baseline on each metric, CineDirector improves state transition accuracy from **0.517 to 0.658** in shot-specified generation and event completion from **0.703 to 0.938** in narrative-driven generation.

![Radar plots comparing CineDirector and baseline methods across metric families for both CineBench tasks](figures/cinebench-results.png)

## Citation

```bibtex
@misc{li2026cinedirector,
  title         = {CineDirector: Grounding Narrative Progression in Observation for Multi-Shot Video Generation},
  author        = {Li, Anqi and Du, Junhao and Chen, Xinyuan and Lu, Guo},
  year          = {2026},
  eprint        = {2612.33548},
  archivePrefix = {arXiv},
  primaryClass  = {cs.CV},
  url           = {https://arxiv.org/abs/2612.33548}
}
```
