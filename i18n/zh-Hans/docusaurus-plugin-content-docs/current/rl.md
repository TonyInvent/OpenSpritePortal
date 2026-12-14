---
title: 强化学习
---

G74 model3000 是四颗 J4340P 肩部电机版 Sprite0825 的 PPO/AMP 步态基线。策略包含八帧本体观测和三维速度指令，共 795 维，以 50 Hz 输出 31 个目标关节量。PPO 学习控制，AMP 提供动作先验。

```mermaid
flowchart LR
  Config[固定模型及训练配置] --> Train[Isaac Lab PPO 与 AMP]
  Ref[已审查的参考动作] --> Train
  Train --> Check[Isaac Lab 和 MuJoCo 检查]
  Check --> Contract[导出并检查运行时接口]
  Contract --> Trial[受监督真机试验]
```

通过 Isaac Lab 和 MuJoCo 的站立、前进、转向与反复启停检查，并有 0.10 m/s 指令的受监督前进实验。倒退与横移不在已验证范围内。model5999 是候选；G60 与 V38 是历史结果。

按源仓库安装指定 Ubuntu、Isaac Sim 和 Isaac Lab 软件栈，再在 RL 仓库执行 `./scripts/07_train_g74.sh` 启动公开训练配置。[训练流程](https://github.com/TonyInvent/open_sprite_rl/blob/63a82f744c78d48ee42f557fb472d7499702ee94/docs/TRAINING_PIPELINE.md) · [中文交接](https://github.com/TonyInvent/open_sprite_rl/blob/63a82f744c78d48ee42f557fb472d7499702ee94/docs/SPRITE0825_STABLE_WALK_HANDOFF.md)。
