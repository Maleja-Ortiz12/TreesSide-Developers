"""Derive videojuegos q85 WebPs and four x4 mockup crops using cached Real-ESRGAN only; no downloads.
Usage: python scripts/enhance-videojuegos-art.py
Crops use the 1024x1536 video juegos actualizada.png; exclude adjacent DOM copy.
"""
import hashlib
import json
from pathlib import Path
import subprocess
import tempfile
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
TOOL = ROOT / 'node_modules/.cache/restaurant-ai/tool/realesrgan-ncnn-vulkan.exe'
SOURCE = ROOT / 'video juegos actualizada.png'
# Mockup pixels (left, top, right, bottom): two offer artworks and two gallery scenes.
# Exclude adjacent DOM headings; retain illustrated UI in pixels only. Leap crop has no tablet.
BOXES = {
    'nuevo-web': (42, 643, 241, 765),
    'nuevo-graybox': (379, 644, 552, 766),
    'nuevo-cristal': (752, 1034, 1010, 1115),
    'nuevo-salto': (752, 1126, 1010, 1204),
}
MODEL = 'realesrgan-x4plus'


def main():
    output = ROOT / 'public/images/services/videojuegos'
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
    with tempfile.TemporaryDirectory(prefix='videojuegos-art-') as scratch:
        for name, crop in crops.items():
            crop_path = Path(scratch) / f'{name}-input.png'
            crop.save(crop_path)
            target = Path(scratch) / f'{name}.png'
            command = [str(TOOL), '-i', str(crop_path), '-o', str(target), '-m', str(TOOL.parent / 'models'),
                       '-n', MODEL, '-s', '4', '-t', '128', '-j', '1:2:2']
            subprocess.run(command, check=True, capture_output=True, timeout=600, cwd=TOOL.parent)
            with Image.open(target) as enhanced:
                expected = (crop.width * 4, crop.height * 4)
                if enhanced.size != expected:
                    raise RuntimeError(f'unexpected enhanced dimensions {enhanced.size} for {name}')
            # q85, within 1536px; enhanced crop preserves original 4x geometry.
            enhanced = Image.open(target).convert('RGB')
            enhanced.thumbnail((1536, 1536))
            enhanced.save(output / f'{name}.webp', 'WEBP', quality=85)
            results.append({'tile': name, 'crop': BOXES[name], 'size': expected, 'output': str(target)})
    if hashlib.sha256(SOURCE.read_bytes()).hexdigest() != source_hash:
        raise RuntimeError('mockup changed during processing')
    sources = {
        'nuevo-hero': 'Salto hacia el cristal turquesa-3.png',
        'nuevo-prototipo': 'Prototipo de salto en islas flotantes-1.png',
        'nuevo-inicial': 'Explorador ante el cristal turquesa-2.png',
        'nuevo-completo': 'Mapa de niveles en islas flotantes-5.png',
        'nuevo-puzzle': 'Explorador ante el puzzle del templo-6.png',
        'nuevo-editor': 'Aventura en islas flotantes-4.png',
        'nuevo-mundo': 'Explorador en ruinas flotantes-7.png',
        'nuevo-ruinas': 'Salto entre ruinas flotantes-8.png',
    }
    for name, source in sources.items():
        with Image.open(ROOT / source) as original:
            derived = original.convert('RGB')
            if name == 'nuevo-prototipo':
                # Lower gray-box half only; omit composite separator.
                derived = derived.crop((0, 514, 1536, 1024))
            derived.thumbnail((1536, 1536))
            derived.save(output / f'{name}.webp', 'WEBP', quality=85)
            results.append({'image': name, 'size': derived.size})
    print(json.dumps({'source': SOURCE.name, 'source_sha256': source_hash, 'model': MODEL, 'scale': 4, 'tiles': results},
                     ensure_ascii=False))


if __name__ == '__main__':
    main()
