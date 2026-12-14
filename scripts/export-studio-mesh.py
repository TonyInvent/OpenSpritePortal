"""Export visible world-space triangles from the locked Sprite0825 scene."""
import sys
from pathlib import Path
import mujoco
import numpy as np

model = mujoco.MjModel.from_xml_path(sys.argv[1])
data = mujoco.MjData(model)
mujoco.mj_forward(model, data)
offset = 1
with Path(sys.argv[2]).open("w") as obj:
    for geom in range(model.ngeom):
        if model.geom_type[geom] != mujoco.mjtGeom.mjGEOM_MESH or model.geom_rgba[geom, 3] < .1:
            continue
        mesh = model.geom_dataid[geom]
        start, count = model.mesh_vertadr[mesh], model.mesh_vertnum[mesh]
        first, faces = model.mesh_faceadr[mesh], model.mesh_facenum[mesh]
        points = model.mesh_vert[start:start + count] @ data.geom_xmat[geom].reshape(3, 3).T
        points += data.geom_xpos[geom]
        # Change coordinate convention from MuJoCo Z-up to SceneKit Y-up.
        points = points[:, [1, 2, 0]] * [-1, 1, 1]
        name = mujoco.mj_id2name(model, mujoco.mjtObj.mjOBJ_MESH, mesh) or str(geom)
        obj.write(f"o {name}\ns 1\n")
        for x, y, z in points:
            obj.write(f"v {x:.7f} {y:.7f} {z:.7f}\n")
        for a, b, c in model.mesh_face[first:first + faces] + offset:
            obj.write(f"f {a} {b} {c}\n")
        offset += count
