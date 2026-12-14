---
title: 仿真
---

[快速开始](./start.md)加载锁定的几何展示场景。浮动基座场景用于外部 PD 控制开发，CAD 派生的 URDF 可导入其他仿真工具。

复现 run002 使用 TRAINING_BUNDLE.json 指定的 MJCF 与配套控制参数。50 Hz 策略与 500 Hz 仿真 PD 配对，文件有 SHA-256 校验。外部 PD 场景没有内置执行器，控制器负责广义力和限幅。

## 回放 PPO/AMP 基线

依照 G74 包配置环境，然后在 RL 仓库根目录执行：

```sh
./scripts/play_mujoco.sh
```

[模型清单](https://github.com/TonyInvent/open_sprite/blob/f474b2660a6a445e8487340025ac05f4f8caf3f1/TRAINING_BUNDLE.json) · [动力学说明](https://github.com/TonyInvent/open_sprite/blob/f474b2660a6a445e8487340025ac05f4f8caf3f1/docs/run002_training_bundle.md) · [回放与权重](https://github.com/TonyInvent/open_sprite_rl/blob/63a82f744c78d48ee42f557fb472d7499702ee94/baselines/sprite0825_stage2_g74_model3000/README.md)。
