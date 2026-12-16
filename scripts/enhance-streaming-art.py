"""Derive streaming q85 WebPs and x4 option crops using cached Real-ESRGAN only; no downloads.
Usage: python scripts/enhance-streaming-art.py
Crops use the 1024x1536 streaming actualizado.png; exclude adjacent DOM copy.
"""
import hashlib
import json
from pathlib import Path
import subprocess
import tempfile
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
TOOL = ROOT / 'node_modules/.cache/restaurant-ai/tool/realesrgan-ncnn-vulkan.exe'
SOURCE = ROOT / 'streaming actualizado.png'
# Inner option screens only (left, top, right, bottom), excluding adjacent headings and qualifications.
BOXES = {
    'integrado': (326, 657, 479, 742),
    'personalizada': (670, 656, 835, 741),
}
MODEL = 'realesrgan-x4plus'


def main():
    output = ROOT / 'public/images/services/streaming'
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
    with tempfile.TemporaryDirectory(prefix='streaming-art-') as scratch:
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
        'hero': 'ONDA_ Sesión acústica en vivo-1.png',
        'programacion': 'Programación vibrante de ONDA-2.png',
        'senal': 'Mañanas con sentido en vivo-3.png',
        'estudio': 'Voces de la ciudad en vivo-4.png',
        'portal': 'Portal ONDA de música y cultura-5.png',
        'movil': 'Podcast ONDA en estudio cálido-6.png',
    }
    for name, source in sources.items():
        with Image.open(ROOT / source) as original:
            derived = original.convert('RGB')
            derived.thumbnail((1536, 1536))
            derived.save(output / f'{name}.webp', 'WEBP', quality=85)
            results.append({'image': name, 'size': derived.size})
    print(json.dumps({'source': SOURCE.name, 'source_sha256': source_hash, 'model': MODEL, 'scale': 4, 'tiles': results},
                     ensure_ascii=False))


if __name__ == '__main__':
    main()
