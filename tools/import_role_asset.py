#!/usr/bin/env python3
"""Import one generated front view without overwriting existing assets."""
import json
import re
import shutil
import struct
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
payload = json.loads(sys.argv[1])
source = Path(payload['source']).resolve()
if 'generated_images' not in source.parts or not source.is_file():
    raise ValueError('Generated source image not found')
with source.open('rb') as stream:
    header = stream.read(24)
if not header.startswith(b'\x89PNG\r\n\x1a\n') or header[12:16] != b'IHDR' or struct.unpack('>II', header[16:24]) != (900, 1600):
    raise ValueError('Expected a 900 × 1600 front PNG')
kind = payload['kind']
if kind not in ('inner', 'costume'):
    raise ValueError('Unsupported garment type')
catalog_path = ROOT / 'data/catalog.json'
catalog = json.loads(catalog_path.read_text())
index_path = ROOT / 'data/garment-images.json'
index = json.loads(index_path.read_text())
prefix = 'I' if kind == 'inner' else 'C'
ids = {item['id'] for item in catalog['items']}
ids.update(path.stem for path in (ROOT / 'assets' / kind).iterdir())
n = max((int(i[1:]) for i in ids if re.fullmatch(prefix + r'\d+', i)), default=0) + 1
ident = f'{prefix}{n:03d}'
view_dir = ROOT / 'assets' / kind / ident
view_dir.mkdir()
target = view_dir / 'front.png'
shutil.copyfile(source, target)
front = str(target.relative_to(ROOT))
name = f"{payload['era']}风{payload['role']}{payload['gender']}{payload['season']}季{'内衬' if kind == 'inner' else '外衣'}"
latest = json.loads(catalog_path.read_text())
if any(item['id'] == ident for item in latest['items']):
    raise FileExistsError(f'Catalog changed while importing {ident}; generated files retained')
catalog = latest
metadata = {
    'id': ident, 'kind': kind, 'name': name, 'era': payload['era'], 'gender': payload['gender'],
    'season': payload['season'], 'role': payload['role'], 'summary': '角色专属服饰参考',
}
catalog['items'].append({
    **metadata, 'description': name + '；原创时代题材设计，非考证复原。', 'image': front,
    'views': ['正面'], 'status': '需复核', 'review': 'AI 创作参考；正面轮廓与时代形制需人工复核。',
    'prompt': payload['prompt'], 'view_files': {'front': front}, 'source_type': '内置 imagegen，独立正面图',
})
index['items'].append({**metadata, 'views': {'front': front}})
catalog_path.write_text(json.dumps(catalog, ensure_ascii=False, indent=2) + '\n')
index_path.write_text(json.dumps(index, ensure_ascii=False, indent=2) + '\n')
print(json.dumps({'id': ident, 'name': name}, ensure_ascii=False))
