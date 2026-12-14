---
title: 硬件复现指南
---

按[电子与电机物料表](./bom.mdx)、[单台结构 BOM](./mechanical.mdx#structural-bom)和[电机位置图](./motor-location-map.mdx)规划采购。结构 BOM 按单台列出用量。估价包含电机、CNC 结构及已标价的电气零件。采购前核对完整料号和版本。

## 复现准备

1. 选定计算平台并核对降压模块与 CAN 接口。
2. 下载 [FreeCAD 原生总装和零件文件](./mechanical.mdx#freecad-source)，用于检查或修改结构。对照电机位置图清点电机，拿到制造图纸后再加工。
3. 装配前确认电池连接、保护与线束图。
4. 首次上电前获取适用的调试流程，并核对限位、零位、反馈方向与耦合机构。

逐件 CNC 图纸、装配扭矩及经过验证的针脚级电源线束仍待补齐。[硬件源文件](https://github.com/TonyInvent/open_sprite_BOM/blob/43fa5a1c77da7235520d7925044a4058795ef8a7/README.md) · [运行时工程约束](https://github.com/TonyInvent/open_sprite_runtime/blob/29ea60549157d555d89c33f44448301646e53164/docs/HARDWARE_CONTRACT.md)。
