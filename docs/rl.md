---
title: Reinforcement learning
---

G74 model3000 is the PPO/AMP stable-walking baseline for the Sprite0825 with four J4340P shoulder motors. A velocity-command actor uses 795 inputs (eight frames of proprioceptive history plus three command values) and emits 31 joint targets at 50 Hz. PPO learns control while an unconditional AMP prior encourages motion consistent with the reference data.

## Evaluation and reproduction

```mermaid
flowchart LR
  Config[Pinned robot and training configuration] --> Train[Isaac Lab PPO and AMP]
  Ref[Reviewed motion reference] --> Train
  Train --> Check[Isaac Lab and MuJoCo gates]
  Check --> Contract[Export and verify the runtime contract]
  Contract --> Trial[Supervised hardware trial]
```

The released baseline passed Isaac Lab and MuJoCo stand, forward, turn and repeated start/stop gates. A supervised physical trial covered starts, forward walking at a 0.10 m/s command, stops and low-speed turns. Reverse and lateral walking fall outside those results. G74 model5999 is a separate candidate; G60 model3450 and V38 are historical artifacts.

The tested training stack uses Ubuntu 24.04, Isaac Sim 5.1.0 and a pinned Isaac Lab revision. Follow the source install and overlay steps, then use `./scripts/07_train_g74.sh` from the RL checkout for the published scratch recipe. [Training pipeline](https://github.com/TonyInvent/open_sprite_rl/blob/63a82f744c78d48ee42f557fb472d7499702ee94/docs/TRAINING_PIPELINE.md) · [Resolved environment](https://github.com/TonyInvent/open_sprite_rl/blob/63a82f744c78d48ee42f557fb472d7499702ee94/baselines/sprite0825_stage2_g74_model3000/params/env.yaml) · [PPO/AMP configuration](https://github.com/TonyInvent/open_sprite_rl/blob/63a82f744c78d48ee42f557fb472d7499702ee94/baselines/sprite0825_stage2_g74_model3000/params/agent.yaml) · [Handoff](https://github.com/TonyInvent/open_sprite_rl/blob/63a82f744c78d48ee42f557fb472d7499702ee94/docs/SPRITE0825_STABLE_WALK_HANDOFF.en.md).
