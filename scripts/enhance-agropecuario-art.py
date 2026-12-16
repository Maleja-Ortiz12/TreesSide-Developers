"""Usage: python scripts/enhance-agropecuario-art.py
Derive q85 WebPs; seven exact mockup crops enhanced x4 with cached Real-ESRGAN.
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
SOURCE = ROOT / 'TreesSet_ soluciones agropecuarias actualizada.png'
MODEL = 'realesrgan-x4plus'
# 1024x1536 mockup; artwork only, excluding adjacent editorial copy.
BOXES = {
    'panorama': (716, 610, 1024, 841),
    'actividades': (179, 655, 260, 733),
    'cultivos': (410, 655, 488, 733),
    'ganaderia': (656, 655, 712, 733),
    'inventario': (201, 746, 260, 823),
    'gastos': (446, 746, 488, 823),
    'reportes': (680, 770, 711, 822),
}
SOURCES = {
    'labores': 'Agenda agrícola de Finca El Arrayán-1.png',
    'hero': 'Gestión agrícola digital en Finca El Arrayán-2.png',
    'insumos': 'Inventario agrícola de Finca El Arrayán-3.png',
    'campo': 'Agricultor colombiano con celular junto a vacas-4.png',
    'costos': 'Costos por actividad en Finca El Arrayán-5.png',
    'consulta': 'Gestión de finca en tablet y móvil-6.png',
}

def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def main():
    if not TOOL.is_file():
        raise RuntimeError('Cached Real-ESRGAN required; no download attempted')
    output = ROOT / 'public/images/services/agropecuario'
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
    with Image.open(SOURCE) as mockup, tempfile.TemporaryDirectory(prefix='agropecuario-art-') as scratch:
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
