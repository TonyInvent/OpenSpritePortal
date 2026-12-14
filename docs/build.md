---
title: Build guide
---

Use the [electronics and motor BOM](./bom.mdx), [structural BOM](./mechanical.mdx#structural-bom) and [motor map](./motor-location-map.mdx) to plan procurement. The structural BOM lists quantities for one robot. Published estimates include the motor set, CNC structure and currently priced electrical items. Check the full part number and revision before ordering.

## Plan the build

1. Choose a compute platform and review its converter and CAN interface.
2. Download the [native FreeCAD assembly and part files](./mechanical.mdx#freecad-source) to inspect or modify the design. Reconcile each actuator against the location map and obtain mechanical drawings before machining.
3. Confirm battery interconnection, protection and harness drawings with the project team before assembly.
4. Before first power-on, obtain the applicable commissioning procedure and verify limits, joint zero, feedback directions and mechanical coupling against the actual build.

The public material does not yet contain a full CNC line-item drawing package, mechanical assembly torque sheet or validated pin-level power harness. These are required inputs to a full build guide. [Hardware source](https://github.com/TonyInvent/open_sprite_BOM/blob/43fa5a1c77da7235520d7925044a4058795ef8a7/README.md) · [Runtime engineering contract](https://github.com/TonyInvent/open_sprite_runtime/blob/29ea60549157d555d89c33f44448301646e53164/docs/HARDWARE_CONTRACT.md).
