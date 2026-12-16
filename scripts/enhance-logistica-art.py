"""Upscale the four Logística empresarial tiles that have no supplied PNG, cropped from the mockup.

odd/tasks/logistica-service.md S5 (user decision "Recortarlas del mockup con IA"): the four photos of
"Diseñado para tu tipo de operación." (Entregas, Visitas técnicas, Mantenimiento, Gestión de activos) are cropped from
the root mockup and upscaled x4 with the official Real-ESRGAN tool already cached by enhance-restaurant-art.py.

Usage: python scripts/enhance-logistica-art.py OUTPUT_DIR
Writes only OUTPUT_DIR/<tile>.png (keep it outside the repository, e.g. in the system temp directory); the WebPs are then
derived with sharp like the other logistica exports. Never downloads tools, installs packages, or modifies the mockup.
The other exports are plain sharp derivations of the supplied PNGs (the map part of #3 and the phone screen of #6 are
sharp crops recorded in the task log).
"""
import hashlib
import json
from pathlib import Path
import subprocess
import sys
import tempfile
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
TOOL = ROOT / 'node_modules/.cache/restaurant-ai/tool/realesrgan-ncnn-vulkan.exe'
SOURCE = ROOT / 'logistica actualizada.png'
# Tiles span x 285-453, 461-628, 637-805, 815-982 and y 1260-1337 of the 1024x1536 mockup. A 3px inset keeps their
# rounded corners and the cream gap out; the crop stops at y 1312, above the burned-in labels (icon tops at y ~1314),
# because the page renders each label as text over the photo.
BOXES = {
    'entregas': (288, 1263, 451, 1312),
    'visitas': (464, 1263, 626, 1312),
    'mantenimiento': (640, 1263, 803, 1312),
    'activos': (818, 1263, 980, 1312),
}
MODEL = 'realesrgan-x4plus'


def main():
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    output = Path(sys.argv[1]).resolve()
    if not TOOL.is_file():
        raise RuntimeError('Expected the existing official portable Real-ESRGAN cache; no download was attempted.')
    output.mkdir(parents=True, exist_ok=True)
    source_hash = hashlib.sha256(SOURCE.read_bytes()).hexdigest()
    with Image.open(SOURCE) as image:
        if image.size != (1024, 1536):
            raise ValueError(f'unexpected mockup size {image.size}')
        rgb = image.convert('RGB')
        crops = {name: rgb.crop(box) for name, box in BOXES.items()}
    results = []
    with tempfile.TemporaryDirectory(prefix='logistica-art-') as scratch:
        for name, crop in crops.items():
            crop_path = Path(scratch) / f'{name}-input.png'
            crop.save(crop_path)
            target = output / f'{name}.png'
            command = [str(TOOL), '-i', str(crop_path), '-o', str(target), '-m', str(TOOL.parent / 'models'),
                       '-n', MODEL, '-s', '4', '-t', '128', '-j', '1:2:2']
            subprocess.run(command, check=True, capture_output=True, timeout=600, cwd=TOOL.parent)
            with Image.open(target) as enhanced:
                expected = (crop.width * 4, crop.height * 4)
                if enhanced.size != expected:
                    raise RuntimeError(f'unexpected enhanced dimensions {enhanced.size} for {name}')
            results.append({'tile': name, 'crop': BOXES[name], 'size': expected, 'output': str(target)})
    if hashlib.sha256(SOURCE.read_bytes()).hexdigest() != source_hash:
        raise RuntimeError('mockup changed during processing')
    print(json.dumps({'source': SOURCE.name, 'source_sha256': source_hash, 'model': MODEL, 'scale': 4, 'tiles': results},
                     ensure_ascii=False))


if __name__ == '__main__':
    main()
