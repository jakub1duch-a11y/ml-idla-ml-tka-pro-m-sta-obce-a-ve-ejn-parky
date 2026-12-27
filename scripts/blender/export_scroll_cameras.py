"""Export active perspective camera animation as a deterministic, video-ready shot.
Run inside Blender: blender -b scene.blend -P scripts/blender/export_scroll_cameras.py -- shot.json
This describes Blender-local coordinates only; convert with glTF axis convention before a live 3D match cut.
The separately rendered film starts at video t=0 for scene.frame_start.
"""
import json
import sys
from pathlib import Path


def main():
    import bpy
    args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    if len(args) != 1:
        raise SystemExit("Pass output .json path after --")
    scene = bpy.context.scene
    camera = scene.camera
    if not camera or camera.data.type != "PERSP":
        raise RuntimeError("An active perspective camera is required")
    if scene.unit_settings.scale_length <= 0:
        raise RuntimeError("Invalid scene unit scale")
    if scene.frame_end <= scene.frame_start:
        raise RuntimeError("Render a multi-frame shot")
    fps = scene.render.fps / scene.render.fps_base
    frames = []
    previous = scene.frame_current
    try:
        # Sampling each rendered frame includes evaluated constraints and animated optics.
        for frame in range(scene.frame_start, scene.frame_end + 1, scene.frame_step):
            scene.frame_set(frame)
            depsgraph = bpy.context.evaluated_depsgraph_get()
            active = scene.camera
            if not active or active.data.type != "PERSP":
                raise RuntimeError("All shot cameras must be perspective")
            evaluated = active.evaluated_get(depsgraph)
            mat = evaluated.matrix_world
            pos, quat, _ = mat.decompose()
            frames.append({
                "frame": frame,
                "time": (frame - scene.frame_start) / fps,
                "position": list(pos),
                "quaternionWXYZ": list(quat),
                "lensMm": evaluated.data.lens,
                "verticalFovRad": evaluated.data.angle_y,
                "focusDistance": evaluated.data.dof.focus_distance,
            })
    finally:
        scene.frame_set(previous)
    # A step other than one creates a different export cadence: disallow it for web synchronization.
    if scene.frame_step != 1:
        raise RuntimeError("Set render frame step to 1 so the film matches manifest timing")
    manifest = {
        "schema": "mlzidla.scroll-shot.v1",
        "source": Path(bpy.data.filepath).name,
        "coordinateSystem": "BLENDER_Z_UP_RIGHT_HANDED",
        "quaternionOrder": "WXYZ",
        "unitScaleMeters": scene.unit_settings.scale_length,
        "fps": fps,
        "resolution": [int(scene.render.resolution_x * scene.render.resolution_percentage / 100),
                       int(scene.render.resolution_y * scene.render.resolution_percentage / 100)],
        "shot": {"start": 0, "end": len(frames) / fps},
        "frames": frames,
    }
    out = Path(args[0])
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
