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

- [How CineDirector works](#how-cinedirector-works)
- [CineBench and quantitative results](#cinebench)
- [Farewell scene comparison](#qualitative-example)

## How CineDirector works

![CineDirector framework showing how planning, generation, review, and memory updates guide each subsequent shot](figures/framework.png)

1. **Plan the next generation unit.** The planner tracks story events, camera shots, and generation units separately. An event can remain in progress across several clips, including across a cut.
2. **Generate and review the clip.** The reviewer checks sampled frames and audio for event progress, state changes, identity, dialogue, and continuity. A clip can be accepted for verified progress while the remainder of the action stays pending.
3. **Update memory or repair locally.** Narrative Memory records completed events, current states, and verified dialogue. Visual Memory stores approved references and frames from accepted clips. The planner selects references consistent with the current story state. A rejected clip is repaired without regenerating accepted footage.

## CineBench

CineBench evaluates whether a video shows the required events and whether their effects persist across shots. Each task is scored against a fixed set of requirements derived from its text input.

| Task | Scenes | Input and planning responsibility |
| --- | ---: | --- |
| Shot-specified | 30 | Follow an ordered shot list alongside the scene and dialogue requirements. |
| Narrative-driven | 20 | Design the shots and cuts from the essential events, ending, and dialogue requirements. |

- **Event fidelity** checks completion and required relationships between events, such as their order or prerequisites.
- **State consistency** checks whether the required state changes occur and whether their effects persist in later shots.
- **Complementary metrics** cover visual quality and consistency, with text–video alignment for the shot-specified task and narrative coherence and dialogue fidelity for the narrative-driven task.

## Quantitative results

The tables show all event fidelity and state consistency metrics for both tasks, plus narrative coherence for the narrative-driven task. Best baseline is the strongest baseline score for each metric. See Tables 3 and 4 in the [paper](https://arxiv.org/abs/2612.33548) for the full results.

### Shot-specified

| Metric | Best baseline | CineDirector |
| --- | :---: | :---: |
| Event completion ↑ | 0.758 | **0.916** |
| Temporal dependency ↑ | 0.544 | **0.844** |
| State transition accuracy ↑ | 0.517 | **0.658** |
| State persistence ↑ | 0.326 | **0.571** |
| State violation incidence ↓ | 0.024 | **0.007** |

### Narrative-driven

| Metric | Best baseline | CineDirector |
| --- | :---: | :---: |
| Event completion ↑ | 0.703 | **0.938** |
| Event order ↑ | 0.709 | **0.880** |
| Causal consistency ↑ | 0.700 | **0.900** |
| State transition accuracy ↑ | 0.531 | **0.697** |
| State persistence ↑ | 0.367 | **0.492** |
| State violation incidence ↓ | **0.000** | **0.000** |
| Narrative coherence ↑ | 4.10 | **4.80** |

![Radar plots comparing CineDirector and baseline methods across metric families for both CineBench tasks](figures/cinebench-results.png)

Each radar axis summarizes one metric family. The outer ring marks the best score within the task.

### What the ablations show

On 15 narrative-driven scenes, removing observation-grounded memory lowers state persistence from **0.492 to 0.308**. Removing the generation-unit layer lowers event completion from **0.938 to 0.831**. Freezing the initial shot plan lowers state transition accuracy from **0.710 to 0.646**.

## Qualitative example

In the farewell scene, the travelers must board and depart in the same car across several shots. The figure compares four systems at the same story events. CineDirector keeps the travelers and car consistent through boarding and departure.

![Farewell scene comparison across ViMax, MovieAgent, CineCrew, and CineDirector at four story events](figures/farewell-comparison.png)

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
