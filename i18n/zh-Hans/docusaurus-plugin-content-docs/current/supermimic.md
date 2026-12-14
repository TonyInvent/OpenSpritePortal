---
title: MacMimic
slug: /macmimic
---

MacMimic 在 Apple 芯片上为 OpenSprite v5 训练运动策略。CPU 上运行 MuJoCo 仿真，GPU 上的 MLX 负责训练策略和可微世界模型。OpenSprite 速度策略导出为 ONNX，并附配套 JSON 接口约定，用于仿真回放与 Jetson 集成。仓库也保留了最初的 Unitree G1 仿真基准及其评估结果。

## OpenSprite v5 速度策略

当前公开的速度策略响应前后、横移和偏航指令。MuJoCo 视频展示虚拟 Xbox 指令回放。项目另有记录显示，在横移指令上限为 ±0.42 m/s 的配置下完成了 300 秒受监督 Jetson 真机试验。之后的 ±0.50 m/s 试验观察到了左右横移，并因触发保护而提前结束。各项结果以对应试验配置为准。Standing Groove 和 Disco Point 有各自独立的真机上电试验记录。

[MacMimic 源码](https://github.com/TonyInvent/MacMimic) · [训练实现](https://github.com/TonyInvent/MacMimic/blob/a8ca0bfb685df4071aaafe864da0915ca70b5b75/src/supermimic_mlx/train.py) · [速度策略与接口约定](https://github.com/TonyInvent/MacMimic/releases/tag/opensprite-velocity-s49-it100000) · [评估记录](https://github.com/TonyInvent/MacMimic/blob/a8ca0bfb685df4071aaafe864da0915ca70b5b75/policies/opensprite-velocity-100k/README.md) · [Jetson 真机试验](https://github.com/TonyInvent/MacMimic/blob/a8ca0bfb685df4071aaafe864da0915ca70b5b75/sim2real/README.md)

## 研究来源

MacMimic 基于 BlinkMimic 移植和原始 [SuperMimic 论文](https://arxiv.org/abs/2610.28480)。训练动作来源包括 Ubisoft La Forge LAFAN1 和 Bones Studio 提供的动作数据。署名与适用条款见[第三方声明](https://github.com/TonyInvent/MacMimic/blob/a8ca0bfb685df4071aaafe864da0915ca70b5b75/THIRD_PARTY_NOTICES.md)。

## Sprite SM-Walk R1

早期的 OpenSprite-SuperMimic 分支联合训练动作跟踪与速度指令控制，两套编码器和价值网络共享动作解码器及可微世界模型。策略使用本体反馈和速度指令。

R1 使用 PM01/G71 步行和 100STYLE Neutral 站立，以 80/20 比例重置。在仿真中 0.50 m/s 指令对应 0.329 m/s 实测速度，双脚抬升存在不对称。真机记录为受监督 Xbox 实验和操作员观察，五分钟流程是未使能验证。Apple Silicon MacMimic 使用独立权重与评估记录。

[R1 模型卡](https://github.com/TonyInvent/OpenSprite-SuperMimic/blob/fe4e74f96117debbd66e5511af256418e1edcd23/docs/SPRITE_SM_WALK_R1.md) · [训练配置](https://github.com/TonyInvent/OpenSprite-SuperMimic/blob/fe4e74f96117debbd66e5511af256418e1edcd23/configs/sprite-sm-walk-r1.json) · [发布](https://github.com/TonyInvent/OpenSprite-SuperMimic/releases/tag/sprite-sm-walk-r1-20261119) · [MacMimic](https://github.com/TonyInvent/MacMimic)。
