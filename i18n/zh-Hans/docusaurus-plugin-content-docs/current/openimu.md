---
title: OpenIMU 与固件
---

OpenIMU 是独立模块，采用 STM32G431CBU6、六轴 ICM-45686 和 FreeRTOS。传感器数据就绪中断触发 SPI 采样，任务封包后通过 CAN FD 发送。固件记录为 800 Hz、标准 ID 0x001、仲裁/数据速率 1/5 Mbit/s。

16 字节大端数据依次是 2 字节微秒计数、6 字节加速度 XYZ、6 字节角速度 XYZ 和 2 字节温度原始值。主机须与对应固件的量程和安装方向一致。

![标有 X、Y、Z 轴的 OpenIMU 板卡与外壳](/media/open-imu.png)

[机壳图片源文件](https://github.com/TonyInvent/OpenIMU/blob/e70e680753cc4a370d5c148cb0d2bb2bd7f4d75d/3D/open_imu.png)。

## 编译

在 OpenIMU 仓库内运行，需要 CMake 3.21 或更高版本、Ninja 和 Arm GNU 工具链。

```sh
cmake -S . -B build/cmake-release -G Ninja -DCMAKE_BUILD_TYPE=Release
cmake --build build/cmake-release
```

较新的 Jetson 实验采用独立 CAN FD 接收器。早期 BOM 记录的是 USB-C 传感器方案。[固件与协议](https://github.com/TonyInvent/OpenIMU/blob/e70e680753cc4a370d5c148cb0d2bb2bd7f4d75d/README.md) · [机壳](https://github.com/TonyInvent/OpenIMU/blob/e70e680753cc4a370d5c148cb0d2bb2bd7f4d75d/3D/README.md) · [Jetson 集成](https://github.com/TonyInvent/open_sprite_runtime/blob/29ea60549157d555d89c33f44448301646e53164/docs/OPENIMU_MIXED_RATE_XBOX.md)。
