"""Derive the /servicios/sitios-web artwork (odd/tasks/corporativos-service.md S5).

Usage: python scripts/enhance-corporativos-art.py   (no arguments)

* Six supplied illustrations (HABITA / RAÍCES / ANA ESTUDIO, user decision L2 "Imágenes nuevas + recortes con IA") are
  converted to quality-85 WebP within 1536px.
* The three "Tu información, clara desde la primera visita." miniatures have no supplied PNG, so they are exact crops of
  the mockup `corporativos actualizado.png`, upscaled x4 with the official Real-ESRGAN tool (realesrgan-x4plus) already
  cached by enhance-restaurant-art.py. Never downloads tools or installs packages.

Writes only public/images/services/sitios-web/<name>.webp and provenance.json (exact boxes, source and output hashes,
dimensions and persisted paths). Crop/upscale scratch lives in an OS temp directory removed automatically on exit.
Root originals are read-only and verified unchanged after processing.
"""
import hashlib
import json
from pathlib import Path
import subprocess
import tempfile
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
TOOL = ROOT / 'node_modules/.cache/restaurant-ai/tool/realesrgan-ncnn-vulkan.exe'
OUT = ROOT / 'public/images/services/sitios-web'
MOCKUP = 'corporativos actualizado.png'
MODEL = 'realesrgan-x4plus'
QUALITY = 85
MAX_SIDE = 1536

# Persisted export -> supplied root PNG (numbered as in the task spec).
SUPPLIED = {
    'hero': 'Mockup web de arquitectura y comunidad-1.png',
    'raices': 'Raíces_ comunidades que crecen juntas-2.png',
    'habita': 'Estudio Habita_ arquitectura para vivir mejor-3.png',
    'contacto': 'Contacto HABITA entre hojas y terracota-4.png',
    'pantallas': 'Estudio de arquitectura en tres pantallas-5.png',
    'ana': 'Diseño con propósito en ANA ESTUDIO-6.png',
}
# Image area of each clarity card in the 1024x1536 mockup (cards span x 278-505, 521-749, 765-999 and y 355-459; the
# first card's image ends at y ~448); a 3px inset keeps the rounded corners and the cream gap out and stops above the
# card's text row.
BOXES = {
    'que-haces': (281, 358, 502, 446),
    'por-que': (525, 358, 746, 456),
    'contactarte': (768, 358, 996, 456),
}


def sha(path):
    return hashlib.sha256(Path(path).read_bytes()).hexdigest()


def save_webp(image, name):
    image = image.convert('RGB')
    if max(image.size) > MAX_SIDE:
        image.thumbnail((MAX_SIDE, MAX_SIDE), Image.LANCZOS)
    target = OUT / f'{name}.webp'
    image.save(target, 'WEBP', quality=QUALITY, method=6)
    return {'path': target.relative_to(ROOT).as_posix(), 'width': image.width, 'height': image.height, 'sha256': sha(target)}


def main():
    if not TOOL.is_file():
        raise RuntimeError('Expected the existing official portable Real-ESRGAN cache; no download was attempted.')
    sources = [MOCKUP, *SUPPLIED.values()]
    for name in sources:
        if not (ROOT / name).is_file():
            raise FileNotFoundError(name)
    before = {name: sha(ROOT / name) for name in sources}
    OUT.mkdir(parents=True, exist_ok=True)
    outputs = {}
    for name, source in SUPPLIED.items():
        with Image.open(ROOT / source) as image:
            outputs[name] = {'source': source, 'source_size': list(image.size), **save_webp(image, name)}
    with Image.open(ROOT / MOCKUP) as image:
        if image.size != (1024, 1536):
            raise ValueError(f'unexpected mockup size {image.size}')
        crops = {name: image.convert('RGB').crop(box) for name, box in BOXES.items()}
    with tempfile.TemporaryDirectory(prefix='corporativos-art-') as scratch:
        for name, crop in crops.items():
            crop_path = Path(scratch) / f'{name}-input.png'
            enhanced_path = Path(scratch) / f'{name}-x4.png'
            crop.save(crop_path)
            command = [str(TOOL), '-i', str(crop_path), '-o', str(enhanced_path), '-m', str(TOOL.parent / 'models'),
                       '-n', MODEL, '-s', '4', '-t', '128', '-j', '1:2:2']
            subprocess.run(command, check=True, capture_output=True, timeout=600, cwd=TOOL.parent)
            with Image.open(enhanced_path) as enhanced:
                expected = (crop.width * 4, crop.height * 4)
                if enhanced.size != expected:
                    raise RuntimeError(f'unexpected enhanced dimensions {enhanced.size} for {name}')
                outputs[name] = {'source': MOCKUP, 'crop': list(BOXES[name]), 'model': MODEL, 'scale': 4,
                                 **save_webp(enhanced, name)}
    after = {name: sha(ROOT / name) for name in sources}
    if after != before:
        raise RuntimeError('a root original changed during processing')
    provenance = {
        'task': 'odd/tasks/corporativos-service.md S5',
        'note': 'HABITA, RAÍCES and ANA ESTUDIO are illustrative designs, not clients; forms in the images are not functional.',
        'quality': QUALITY,
        'sources': {name: {'sha256': digest} for name, digest in before.items()},
        'outputs': outputs,
    }
    (OUT / 'provenance.json').write_text(json.dumps(provenance, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(json.dumps({'outputs': {name: [item['width'], item['height']] for name, item in outputs.items()},
                      'scratch': 'removed'}, ensure_ascii=False))


if __name__ == '__main__':
    main()
