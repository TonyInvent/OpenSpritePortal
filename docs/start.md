---
title: Quick start
---

Start with the locked visual scene. Git and Python 3.10+ are required by the documented setup. You can inspect the robot geometry without connecting hardware or downloading a policy.

## Linux and macOS

```bash
git clone https://github.com/TonyInvent/open_sprite.git
cd open_sprite
git checkout f474b2660a6a445e8487340025ac05f4f8caf3f1
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m mujoco.viewer --mjcf=models/sprite0825_v5_supermimic_run002_20261106/mujoco/scene.xml
```

On macOS, replace the final command's `python` with `mjpython` from the virtual environment.

## Windows PowerShell

```powershell
git clone https://github.com/TonyInvent/open_sprite.git
cd open_sprite
git checkout f474b2660a6a445e8487340025ac05f4f8caf3f1
py -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python -m mujoco.viewer --mjcf=models/sprite0825_v5_supermimic_run002_20261106/mujoco/scene.xml
```

## Check the asset bundle

Run `python scripts/validate_models.py` from the checkout after installing the requirements. If a mesh fails to load, check the working directory, commit and complete checkout before changing mesh paths. A locked robot is expected in this viewer. For floating-base and policy playback, see [Simulation](./simulation.md).

[Source commands](https://github.com/TonyInvent/open_sprite/blob/f474b2660a6a445e8487340025ac05f4f8caf3f1/README.md) · [Requirements](https://github.com/TonyInvent/open_sprite/blob/f474b2660a6a445e8487340025ac05f4f8caf3f1/requirements.txt).
