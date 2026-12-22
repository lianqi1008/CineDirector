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

<table>
  <thead>
    <tr>
      <th rowspan="2" align="left" scope="col">Metric ↑</th>
      <th colspan="2" align="center" scope="colgroup">Shot-specified</th>
      <th colspan="2" align="center" scope="colgroup">Narrative-driven</th>
    </tr>
    <tr>
      <th align="center" scope="col">Best baseline</th>
      <th align="center" scope="col">CineDirector</th>
      <th align="center" scope="col">Best baseline</th>
      <th align="center" scope="col">CineDirector</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Event completion</td>
      <td align="center">0.758</td>
      <td align="center"><strong>0.916</strong></td>
      <td align="center">0.703</td>
      <td align="center"><strong>0.938</strong></td>
    </tr>
    <tr>
      <td>State transition accuracy</td>
      <td align="center">0.517</td>
      <td align="center"><strong>0.658</strong></td>
      <td align="center">0.531</td>
      <td align="center"><strong>0.697</strong></td>
    </tr>
    <tr>
      <td>State persistence</td>
      <td align="center">0.326</td>
      <td align="center"><strong>0.571</strong></td>
      <td align="center">0.367</td>
      <td align="center"><strong>0.492</strong></td>
    </tr>
  </tbody>
  <tbody>
    <tr>
      <td>Temporal dependency</td>
      <td align="center">0.544</td>
      <td align="center"><strong>0.844</strong></td>
      <td colspan="2" align="center">—</td>
    </tr>
    <tr>
      <td>Event order</td>
      <td colspan="2" align="center">—</td>
      <td align="center">0.709</td>
      <td align="center"><strong>0.880</strong></td>
    </tr>
    <tr>
      <td>Causal consistency</td>
      <td colspan="2" align="center">—</td>
      <td align="center">0.700</td>
      <td align="center"><strong>0.900</strong></td>
    </tr>
    <tr>
      <td>Narrative coherence</td>
      <td colspan="2" align="center">—</td>
      <td align="center">4.10</td>
      <td align="center"><strong>4.80</strong></td>
    </tr>
  </tbody>
</table>

Higher is better for all metrics. The best baseline is selected per metric. A dash indicates that the metric does not apply to that task. Full results appear in Tables 3 and 4 of the [paper](https://arxiv.org/abs/2612.33548).

![Radar plots comparing CineDirector and baseline methods across metric families for both CineBench tasks](figures/cinebench-results.png)

Each radar axis summarizes one metric family. The outer ring marks the best score within the task.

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
