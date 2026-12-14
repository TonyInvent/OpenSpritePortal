---
title: Hardware
---

The shared 31-motor layout supports two compute configurations. The published BOM has platform-specific DC/DC converters and the same four motor buses.

| Platform | Motor interface | Converter |
| --- | --- | --- |
| SpacemiT K3 CoM260 Kit (8 GB LPDDR5 / 128 GB UFS) | 4 onboard CAN FD channels used | VCF4824EBO-120WFR3-N, 24 V / 120 W |
| NVIDIA Jetson Orin Nano Super Developer Kit | Kunhong 4-channel USB-to-CAN FD EVK | VCB4812SBO-100WR3, 12 V / 100 W |

## Bus topology {#bus-topology}

Choose the compute platform to inspect the four motor buses, motor groups and CAN IDs. K3 labels the motor ports CAN0–CAN3. The Jetson adapter uses KCAN1–KCAN4. Select a port or motor in the original BOM diagram for its details.

import BusTopology from '@site/src/components/BusTopology';

<BusTopology />

[Compare the BOM](./bom.mdx) · [Find a motor](./motor-location-map.mdx) · [Inspect electrical topology](./electrical.mdx). [Published hardware release](https://github.com/TonyInvent/open_sprite_BOM/blob/43fa5a1c77da7235520d7925044a4058795ef8a7/README.md).
