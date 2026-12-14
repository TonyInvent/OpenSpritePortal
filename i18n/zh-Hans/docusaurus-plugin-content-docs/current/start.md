---
title: 快速开始
---

使用锁定展示场景开始。依照源仓库说明安装 Git 和 Python 3.10 或更高版本，无需连接真机或下载策略。

## Linux 与 macOS

```bash
git clone https://github.com/TonyInvent/open_sprite.git
cd open_sprite
git checkout f474b2660a6a445e8487340025ac05f4f8caf3f1
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m mujoco.viewer --mjcf=models/sprite0825_v5_supermimic_run002_20261106/mujoco/scene.xml
```

macOS 将最后一条命令的 `python` 换成虚拟环境中的 `mjpython`。

## Windows PowerShell

```powershell
git clone https://github.com/TonyInvent/open_sprite.git
cd open_sprite
git checkout f474b2660a6a445e8487340025ac05f4f8caf3f1
py -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python -m mujoco.viewer --mjcf=models/sprite0825_v5_supermimic_run002_20261106/mujoco/scene.xml
```

## 资产检查

安装依赖后在仓库根目录运行 `python scripts/validate_models.py`。网格加载失败时，检查工作目录、提交号和文件是否完整。此场景锁定关节，浮动基座和策略回放见[仿真](./simulation.md)。[原始命令](https://github.com/TonyInvent/open_sprite/blob/f474b2660a6a445e8487340025ac05f4f8caf3f1/README.md)。
