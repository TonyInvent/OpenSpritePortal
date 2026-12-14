"""Render the locked, public MuJoCo scene using its compiled triangle meshes."""
import sys
import matplotlib.pyplot as plt
from matplotlib.collections import PolyCollection
import mujoco
import numpy as np

model = mujoco.MjModel.from_xml_path(sys.argv[1])
data = mujoco.MjData(model)
mujoco.mj_forward(model, data)
forward = np.array([0.90, -0.43, 0.13])
forward /= np.linalg.norm(forward)
right = np.cross([0, 0, 1], forward)
right /= np.linalg.norm(right)
upward = np.cross(forward, right)
shapes, colors = [], []
for geom in range(model.ngeom):
    if model.geom_type[geom] != mujoco.mjtGeom.mjGEOM_MESH or model.geom_rgba[geom, 3] < .1:
        continue
    mesh = model.geom_dataid[geom]
    start, count = model.mesh_vertadr[mesh], model.mesh_vertnum[mesh]
    first, faces = model.mesh_faceadr[mesh], model.mesh_facenum[mesh]
    points = model.mesh_vert[start:start + count] @ data.geom_xmat[geom].reshape(3, 3).T
    points += data.geom_xpos[geom]
    triangles = points[model.mesh_face[first:first + faces]]
    normal = np.cross(triangles[:, 1] - triangles[:, 0], triangles[:, 2] - triangles[:, 0])
    normal /= np.maximum(np.linalg.norm(normal, axis=1, keepdims=True), 1e-15)
    light = .40 + .60 * np.clip(normal @ np.array([.75, -.3, .56]), 0, 1)
    tone = np.array([.76, .89, .94]) if geom % 3 else np.array([.33, .65, .70])
    shapes.append(triangles)
    colors.append(light[:, None] * tone)

triangles = np.concatenate(shapes)
order = np.argsort(triangles.mean(axis=1) @ forward)
image = triangles[order] @ np.stack([right, upward]).T
figure = plt.figure(figsize=(7.2, 8))
axis = figure.add_axes((0, 0, 1, 1), aspect='equal')
palette = np.concatenate(colors)[order]
axis.add_collection(PolyCollection(image, facecolors=palette, edgecolors=palette, linewidths=.1))
lo, hi = image.min(axis=(0, 1)), image.max(axis=(0, 1))
axis.set_xlim(lo[0] - .07, hi[0] + .07)
axis.set_ylim(lo[1] - .035, hi[1] + .035)
axis.set_axis_off()
figure.savefig(sys.argv[2], dpi=100, transparent=True)
