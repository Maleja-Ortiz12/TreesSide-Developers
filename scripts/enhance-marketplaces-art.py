"""Usage: python scripts/enhance-marketplaces-art.py
Derive q85 WebPs; nine exact mockup crops enhanced x4 with cached Real-ESRGAN.
No installs/downloads. Persist output paths and SHA256 hashes in provenance.json.
"""
import hashlib
import json
from pathlib import Path
import subprocess
import tempfile
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
TOOL = ROOT / 'node_modules/.cache/restaurant-ai/tool/realesrgan-ncnn-vulkan.exe'
SOURCE = ROOT / 'NEXO, marketplace multivendedor conectado actualizado.png'
MODEL = 'realesrgan-x4plus'
# 1024x1536 mockup; artwork only, excluding adjacent editorial copy.
BOXES = {
    'productos': (268, 550, 984, 752),
    'roles': (380, 824, 480, 877),
    'perfiles': (640, 824, 736, 877),
    'catalogo': (891, 824, 991, 877),
    'moderacion': (378, 898, 479, 947),
    'pedidos': (639, 898, 738, 947),
    'panel': (908, 898, 992, 947),
    'artesana': (360, 1183, 691, 1304),
    'naturaleza': (698, 1183, 1024, 1304),
}
SOURCES = {
    'vendedores': 'Editor NEXO para mochila urbana-1.png',
    'hero': 'NEXO_ Mercado artesanal en laptop y móvil-2.png',
    'compradores': 'Explora productos en NEXO-3.png',
    'detalle': 'Catálogo NEXO con jarrón artesanal destacado-4.png',
    'administracion': 'Panel de supervisión del marketplace-5.png',
    'empaque': 'Artesana empaca un jarrón artesanal-6.png',
}

def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def main():
    if not TOOL.is_file():
        raise RuntimeError('Cached Real-ESRGAN required; no download attempted')
    output = ROOT / 'public/images/services/marketplaces'
    output.mkdir(parents=True, exist_ok=True)
    assets = []
    def persist(name, image, source, crop=None):
        image = image.convert('RGB')
        image.thumbnail((1536, 1536))
        target = output / f'{name}.webp'
        image.save(target, 'WEBP', quality=85)
        assets.append({'name': name, 'source': source.name, 'source_sha256': sha(source),
                       'crop': crop, 'size': image.size, 'output': target.relative_to(ROOT).as_posix(),
                       'sha256': sha(target), 'quality': 85})
    with Image.open(SOURCE) as mockup, tempfile.TemporaryDirectory(prefix='marketplaces-art-') as scratch:
        if mockup.size != (1024, 1536):
            raise ValueError(f'Unexpected mockup size: {mockup.size}')
        for name, box in BOXES.items():
            crop = mockup.convert('RGB').crop(box)
            src, dst = Path(scratch) / f'{name}-in.png', Path(scratch) / f'{name}-out.png'
            crop.save(src)
            subprocess.run([str(TOOL), '-i', str(src), '-o', str(dst), '-m', str(TOOL.parent / 'models'),
                            '-n', MODEL, '-s', '4', '-t', '128', '-j', '1:2:2'],
                           check=True, capture_output=True, timeout=600, cwd=TOOL.parent)
            with Image.open(dst) as enhanced:
                if enhanced.size != (crop.width * 4, crop.height * 4):
                    raise ValueError(f'Unexpected enhanced size: {enhanced.size}')
                persist(name, enhanced, SOURCE, box)
    for name, filename in SOURCES.items():
        source = ROOT / filename
        with Image.open(source) as original:
            persist(name, original, source)
    report = {'model': MODEL, 'scale': 4, 'assets': assets}
    (output / 'provenance.json').write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(json.dumps(report, ensure_ascii=False))

if __name__ == '__main__':
    main()
