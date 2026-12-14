---
title: MacMimic
slug: /macmimic
---

MacMimic trains motion policies for OpenSprite v5 on Apple silicon. CPU MuJoCo runs simulation, and MLX trains the policy and differentiable world model on the GPU. The OpenSprite velocity actor is exported as ONNX with a matching JSON contract for replay and Jetson integration. The repository also contains its original Unitree G1 simulation benchmark with separate results.

## OpenSprite v5 velocity policy

The current published velocity package follows forward, lateral and yaw commands. Its MuJoCo video is a virtual Xbox replay. The project separately reports a supervised 300-second Jetson run with a lateral command limit of ±0.42 m/s. A later test at ±0.50 m/s produced left and right walking and ended early on a protective stop. The test records tie the results to specific configurations. The standing groove and Disco Point policies have separate powered test records.

[MacMimic source](https://github.com/TonyInvent/MacMimic) · [Training implementation](https://github.com/TonyInvent/MacMimic/blob/a8ca0bfb685df4071aaafe864da0915ca70b5b75/src/supermimic_mlx/train.py) · [Velocity package and contract](https://github.com/TonyInvent/MacMimic/releases/tag/opensprite-velocity-s49-it100000) · [Evaluation notes](https://github.com/TonyInvent/MacMimic/blob/a8ca0bfb685df4071aaafe864da0915ca70b5b75/policies/opensprite-velocity-100k/README.md) · [Jetson test records](https://github.com/TonyInvent/MacMimic/blob/a8ca0bfb685df4071aaafe864da0915ca70b5b75/sim2real/README.md)

## Research sources

MacMimic builds on the BlinkMimic port and the original [SuperMimic paper](https://arxiv.org/abs/2610.28480). Motion sources include Ubisoft La Forge LAFAN1 and Motion Data by Bones Studio. See the [third-party notices](https://github.com/TonyInvent/MacMimic/blob/a8ca0bfb685df4071aaafe864da0915ca70b5b75/THIRD_PARTY_NOTICES.md) for attribution and applicable terms.

## Sprite SM-Walk R1

The earlier OpenSprite-SuperMimic branch trained motion tracking and velocity-command control jointly using separate encoders and critics, a shared decoder and a differentiable world model. The exported velocity actor used proprioception and commands.

The R1 training run combined PM01/G71 walking with 100STYLE Neutral standing using an 80/20 reset mix. In simulation, a 0.50 m/s command produced 0.329 m/s and unequal foot clearance. The published hardware notes describe supervised Xbox trials and operator observations. The five-minute schedule was validated without motor enable. The R1 model card records the scope, failures and package hashes.

The earlier Apple-silicon [MacMimic R1 release](https://github.com/TonyInvent/MacMimic/releases/tag/opensprite-r1-mac-s49-it1800) has its own checkpoint and simulation evaluation.

[R1 model card](https://github.com/TonyInvent/OpenSprite-SuperMimic/blob/fe4e74f96117debbd66e5511af256418e1edcd23/docs/SPRITE_SM_WALK_R1.md) · [R1 configuration](https://github.com/TonyInvent/OpenSprite-SuperMimic/blob/fe4e74f96117debbd66e5511af256418e1edcd23/configs/sprite-sm-walk-r1.json) · [Motion references](https://github.com/TonyInvent/OpenSprite-SuperMimic/blob/fe4e74f96117debbd66e5511af256418e1edcd23/docs/REFERENCE_MOTIONS.md) · [Release](https://github.com/TonyInvent/OpenSprite-SuperMimic/releases/tag/sprite-sm-walk-r1-20261119) · [MacMimic](https://github.com/TonyInvent/MacMimic).
