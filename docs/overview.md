---
title: Project overview
---

OpenSprite is a research and development platform for a roughly 0.95 m humanoid with 31 actuated joints. The public Sprite0825 description includes URDF, meshes, a locked visual scene, a floating-base scene and a named-joint training profile. System-wide weight is omitted until a specific assembly is weighed.

## Choose your path {#choose-your-path}

- **Build the robot.** Read the [build guide](./build.md), then compare the [BOM](./bom.mdx) and [electrical configurations](./electrical.mdx).
- **Modify the hardware.** Start with the [native FreeCAD files](./mechanical.mdx#freecad-source).
- **Run or train a policy.** Start with the [simulation guide](./simulation.md) or [MacMimic](./supermimic.md).
- **Match software to hardware.** Check [versions and compatibility](./compatibility.md) before using a policy with a physical robot.

## Project status

| Area | Evidence |
| --- | --- |
| Model and simulation | Versioned run002 MJCF and profile with hash verification |
| Hardware | Published two-platform BOM and interactive motor map |
| PPO/AMP | G74 model3000 passed published simulation and supervised forward/turn trials |
| MacMimic | OpenSprite v5 velocity policy, MuJoCo replay and separate Jetson test records |

See [Compatibility](./compatibility.md) for the exact scope and [Community](./community.md) for repository roles. [Robot source](https://github.com/TonyInvent/open_sprite/blob/f474b2660a6a445e8487340025ac05f4f8caf3f1/README.md).
