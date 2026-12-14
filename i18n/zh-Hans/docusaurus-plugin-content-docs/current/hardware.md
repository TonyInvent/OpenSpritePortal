---
title: 硬件总览
---

两套计算方案共用 31 电机布局和四条电机总线。

| 平台 | 电机通信 | 降压模块 |
| --- | --- | --- |
| SpacemiT K3 CoM260 Kit（8 GB LPDDR5 / 128 GB UFS） | 使用 4 路板载 CAN FD | VCF4824EBO-120WFR3-N，24 V / 120 W |
| NVIDIA Jetson Orin Nano Super Developer Kit | Kunhong 四路 USB 转 CAN FD EVK | VCB4812SBO-100WR3，12 V / 100 W |

## 电机通信拓扑 {#bus-topology}

选择计算平台即可查看四路电机总线、电机分组和 CAN ID。K3 的电机端口为 CAN0–CAN3，Jetson 转换器的端口为 KCAN1–KCAN4。在 BOM 原图中点击端口或电机可查看详情。

import BusTopology from '@site/src/components/BusTopology';

<BusTopology />

[物料表](./bom.mdx) · [电机位置](./motor-location-map.mdx) · [电气拓扑](./electrical.mdx) · [硬件源文件](https://github.com/TonyInvent/open_sprite_BOM/blob/43fa5a1c77da7235520d7925044a4058795ef8a7/README.md)。
