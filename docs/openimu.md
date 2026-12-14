---
title: OpenIMU and firmware
---

OpenIMU is a standalone board built around STM32G431CBU6 and the six-axis ICM-45686. SPI acquisition is triggered by the sensor's data-ready interrupt. The FreeRTOS task packs and transmits samples over CAN FD. The firmware documents an 800 Hz output data rate, CAN ID 0x001, 1/5 Mbit/s nominal/data bit rates and a 16-byte payload.

| Bytes | Signal |
| --- | --- |
| 0–1 | Unsigned sensor timestamp, microseconds modulo 65536 |
| 2–7 | Signed accelerometer XYZ |
| 8–13 | Signed gyro XYZ |
| 14–15 | Signed raw temperature |

Each word is big-endian. The host must match full-scale settings and mount axes to the exact firmware and hardware.

![OpenIMU board and enclosure with X, Y and Z axes marked](/media/open-imu.png)

[Published enclosure rendering](https://github.com/TonyInvent/OpenIMU/blob/e70e680753cc4a370d5c148cb0d2bb2bd7f4d75d/3D/open_imu.png).

## Build and host verification

Run from the OpenIMU checkout with CMake 3.21+, Ninja and Arm GNU Toolchain.

```sh
cmake -S . -B build/cmake-release -G Ninja -DCMAKE_BUILD_TYPE=Release
cmake --build build/cmake-release
```

The project also documents STM32CubeIDE builds and a simulated AHRS demo. The Jetson runtime links a dedicated CAN FD receiver, while the earlier BOM lists USB-C sensing. [Firmware build and protocol](https://github.com/TonyInvent/OpenIMU/blob/e70e680753cc4a370d5c148cb0d2bb2bd7f4d75d/README.md) · [Firmware task](https://github.com/TonyInvent/OpenIMU/blob/e70e680753cc4a370d5c148cb0d2bb2bd7f4d75d/Core/Src/imu_task.c) · [Enclosure](https://github.com/TonyInvent/OpenIMU/blob/e70e680753cc4a370d5c148cb0d2bb2bd7f4d75d/3D/README.md) · [Jetson integration](https://github.com/TonyInvent/open_sprite_runtime/blob/29ea60549157d555d89c33f44448301646e53164/docs/OPENIMU_MIXED_RATE_XBOX.md).
