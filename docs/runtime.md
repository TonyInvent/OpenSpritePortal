---
title: Robot runtime
---

The runtime is the hardware-side integration for feedback, policy inference and actuators. The documented OpenIMU G74 configuration uses a native sensor receiver, latest-state IPC and a native policy/CAN process. Its policy runs at 50 Hz, ordinary motor sends at 50 Hz, and the four ankle motors at 500 Hz with host-side coupled mapping. The 2 kHz CAN scheduler is a scheduling rate.

```mermaid
flowchart LR
  Sensor[OpenIMU receiver] --> IPC[Latest-state IPC]
  IPC --> Actor[Native ONNX policy]
  Feedback[Motor feedback] --> Actor
  Actor --> Limits[Joint and motor protection]
  Limits --> CAN[CAN FD transmission]
  CAN --> Feedback
```

A supervised 120-second OpenIMU Xbox session was recorded on November 24, 2026. The observer confirmed walking and the run logged disable verification for all 31 motors. The recorded session depends on a specific prepared Jetson, calibration, actor and runtime. [Session scope](https://github.com/TonyInvent/open_sprite_runtime/blob/29ea60549157d555d89c33f44448301646e53164/docs/OPENIMU_MIXED_RATE_XBOX.md) · [Protection implementation](https://github.com/TonyInvent/open_sprite_runtime/blob/29ea60549157d555d89c33f44448301646e53164/native/src/policy_protection.hpp) · [Sim-to-real plan](https://github.com/TonyInvent/open_sprite_runtime/blob/29ea60549157d555d89c33f44448301646e53164/docs/SIM2REAL_PLAN.md).
