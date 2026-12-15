"""Upscale the one Servicio técnico art slot that has no supplied PNG, cropped from the mockup.

odd/tasks/soporte-service.md S5 (user decision "Recortarlas del mockup"): the second thumbnail of
"La atención que necesita tu equipo." (hands on a laptop with code) is cropped from the root mockup and
upscaled x4 with the official Real-ESRGAN tool already cached by enhance-restaurant-art.py.

Usage: python scripts/enhance-soporte-art.py OUTPUT.png
Writes only OUTPUT.png (keep it outside the repository, e.g. in the system temp directory); the WebP is then
derived with sharp like the other soporte exports. Never downloads tools, installs packages, or modifies the mockup.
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
SOURCE = ROOT / 'soporte tecnico actualizado.png'
# Thumbnail spans x 38-254, y 747-824 of the 1024x1536 mockup; 3px inset keeps its ~8px rounded corners
# and the cream edge on the right out of the crop.
BOX = (41, 750, 250, 821)
MODEL = 'realesrgan-x4plus'


def main():
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    output = Path(sys.argv[1]).resolve()
    if not TOOL.is_file():
        raise RuntimeError('Expected the existing official portable Real-ESRGAN cache; no download was attempted.')
    source_hash = hashlib.sha256(SOURCE.read_bytes()).hexdigest()
    with Image.open(SOURCE) as image:
        if image.size != (1024, 1536):
            raise ValueError(f'unexpected mockup size {image.size}')
        crop = image.convert('RGB').crop(BOX)
    with tempfile.TemporaryDirectory(prefix='soporte-art-') as scratch:
        crop_path = Path(scratch) / 'codigo-input.png'
        crop.save(crop_path)
        command = [str(TOOL), '-i', str(crop_path), '-o', str(output), '-m', str(TOOL.parent / 'models'),
                   '-n', MODEL, '-s', '4', '-t', '128', '-j', '1:2:2']
        subprocess.run(command, check=True, capture_output=True, timeout=600, cwd=TOOL.parent)
    with Image.open(output) as enhanced:
        expected = (crop.width * 4, crop.height * 4)
        if enhanced.size != expected:
            raise RuntimeError(f'unexpected enhanced dimensions {enhanced.size}')
    if hashlib.sha256(SOURCE.read_bytes()).hexdigest() != source_hash:
        raise RuntimeError('mockup changed during processing')
    print(json.dumps({'source': SOURCE.name, 'source_sha256': source_hash, 'crop': BOX, 'model': MODEL, 'scale': 4,
                      'size': expected, 'output': str(output)}, ensure_ascii=False))


if __name__ == '__main__':
    main()
