---
title: 机器人运行时
---

运行时连接状态反馈、策略推理与执行器。文档记录的 OpenIMU G74 配置采用独立原生传感器接收、最新状态 IPC 与原生策略/CAN 进程。策略 50 Hz、普通电机发送 50 Hz、四个踝部电机 500 Hz，踝部映射由主机执行。2 kHz 是总线调度频率。

2026 年 11 月 24 日记录了一次 120 秒的 OpenIMU 受监督 Xbox 实验。操作员确认有步行，日志确认结束时 31 台电机均禁用。该记录绑定特定 Jetson 环境、校准、策略和运行时代码。[实验记录](https://github.com/TonyInvent/open_sprite_runtime/blob/29ea60549157d555d89c33f44448301646e53164/docs/OPENIMU_MIXED_RATE_XBOX.md) · [保护实现](https://github.com/TonyInvent/open_sprite_runtime/blob/29ea60549157d555d89c33f44448301646e53164/native/src/policy_protection.hpp) · [部署计划](https://github.com/TonyInvent/open_sprite_runtime/blob/29ea60549157d555d89c33f44448301646e53164/docs/SIM2REAL_PLAN.md)。
