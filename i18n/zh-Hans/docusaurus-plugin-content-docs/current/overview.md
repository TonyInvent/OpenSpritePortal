---
title: 项目概览
---

OpenSprite 是约 0.95 米、具备 31 个驱动关节的人形机器人研究平台。公开 Sprite0825 资产包括 URDF、网格、锁定展示场景、浮动基座场景和命名关节控制参数。整机重量需要按具体装配版本实测。

## 选择开发路径 {#choose-your-path}

- **复现机器人。** 从[复现指南](./build.md)开始，再对照 [BOM](./bom.mdx) 和[电气配置](./electrical.mdx)。
- **修改硬件。** 先查看[原生 FreeCAD 文件](./mechanical.mdx#freecad-source)。
- **运行或训练策略。** 进入[仿真指南](./simulation.md)或 [MacMimic](./supermimic.md)。
- **核对软硬件。** 在真机上使用策略前，先确认[版本和兼容性](./compatibility.md)。

## 项目状态

- 模型：run002 MJCF 和配套控制参数有版本和哈希校验。
- 硬件：已公开两套平台的 BOM 与交互电机地图。
- PPO/AMP：G74 model3000 有仿真和受监督真机实验。
- MacMimic：公开了 OpenSprite v5 速度策略、MuJoCo 回放与独立的 Jetson 真机试验记录。

参阅[兼容性](./compatibility.md)和[仓库入口](./community.md)。[机器人源文件](https://github.com/TonyInvent/open_sprite/blob/f474b2660a6a445e8487340025ac05f4f8caf3f1/README.md)。
