---
title: 版本与兼容性
---

按公开版本匹配模型、策略与控制接口。相同机器人名称和电机数仍可能对应不同惯量、控制参数和观测历史。

| 版本 | 适用范围 |
| --- | --- |
| run002 模型包 | MJCF 和配套 500 Hz 参数，供仿真使用 |
| G74 model3000 | 历史腰部资产（偏航连杆约 2.071 kg）、795 维输入、受监督真机记录 |
| G74 model5999 | 独立研究候选 |
| 官方 R1 | 匹配 R1 接口及 v5 资产，分别记录仿真与监督真机 |
| MacMimic update 1800 | 独立 ONNX，11 月 20 日发布评估使用 MuJoCo |

[模型清单](https://github.com/TonyInvent/open_sprite/blob/f474b2660a6a445e8487340025ac05f4f8caf3f1/TRAINING_BUNDLE.json) · [G74 包](https://github.com/TonyInvent/open_sprite_rl/blob/63a82f744c78d48ee42f557fb472d7499702ee94/baselines/sprite0825_stage2_g74_model3000/README.md) · [R1 模型卡](https://github.com/TonyInvent/OpenSprite-SuperMimic/blob/fe4e74f96117debbd66e5511af256418e1edcd23/docs/SPRITE_SM_WALK_R1.md)。
