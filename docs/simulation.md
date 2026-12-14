---
title: Simulation
---

Start with [Quick start](./start.md) to inspect the locked visual model. The source also publishes a floating-base external-PD scene for controller development and a portable CAD-derived URDF for import.

| Goal | Asset or entry point |
| --- | --- |
| Inspect geometry | Recommended model's `mujoco/scene.xml` |
| Develop an external controller | Recommended model's `mujoco/scene_external_pd.xml` |
| Reproduce run002 dynamics | `TRAINING_BUNDLE.json`, its exact MJCF and matching control profile |
| Run a walking actor | The actor's published scene, joint order and contract |

The floating-base scene specifies no built-in actuators. Its controller supplies external generalized forces and enforces its own limits. The run002 profile pairs 50 Hz policy updates with a 500 Hz simulated PD/physics loop. The bundle pins SHA-256 for its model and profile.

## Replay the PPO/AMP baseline

From the RL checkout follow the frozen G74 package setup, then launch its documented runner:

```sh
./scripts/play_mujoco.sh
```

[Model manifest](https://github.com/TonyInvent/open_sprite/blob/f474b2660a6a445e8487340025ac05f4f8caf3f1/TRAINING_BUNDLE.json) · [Dynamics notes](https://github.com/TonyInvent/open_sprite/blob/f474b2660a6a445e8487340025ac05f4f8caf3f1/docs/run002_training_bundle.md) · [Runner and weights](https://github.com/TonyInvent/open_sprite_rl/blob/63a82f744c78d48ee42f557fb472d7499702ee94/baselines/sprite0825_stage2_g74_model3000/README.md).
