"""Build a standalone static zip or a private source archive and verify each member."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED, ZIP_STORED
from hashlib import sha256
import json, argparse, os

root = Path(__file__).resolve().parents[1]
out = root / '交付'
out.mkdir(exist_ok=True)
report = root / 'qa'
report.mkdir(exist_ok=True)
parser = argparse.ArgumentParser()
parser.add_argument('kind', choices=['static', 'source'])
mode = parser.parse_args().kind
if mode == 'static':
    base = root / 'dist'
    paths = [base]
    dest = out / '高中英语单词背诵-静态部署.zip'
else:
    base = root
    required = ['.gitignore', 'src', 'public', 'tools', 'source', 'docs', 'package.json',
                'package-lock.json', 'vite.config.ts', 'tsconfig.json', 'index.html', 'LICENSE',
                'CONTENT_LICENSE.md', '启动高中英语.command', 'README.md', 'qa', 'output/playwright']
    paths = [base / p for p in required]
    dest = out / '高中英语单词背诵-源码与词库.zip'
tmp = dest.with_suffix('.partial')
members = {}
for folder in paths:
    assert folder.exists(), folder
    for p in sorted(folder.rglob('*')) if folder.is_dir() else [folder]:
        if not p.is_file() or p.is_symlink() or '__pycache__' in p.parts or p.name=='.DS_Store':
            continue
        name = p.relative_to(base).as_posix()
        if name.startswith('qa/archive-') or name.startswith('qa/package-'):
            continue
        assert name not in members and 'node_modules' not in p.parts and 'local-voice' not in p.parts
        members[name] = p
assert 'index.html' in members
if mode=='static':
    assert 'atlas/index.json' in members and 'atlas/exam.json' in members
    assert not any(k.endswith(('.pdf','.wav','.py','.tsx','.ts','.csv')) or k.startswith(('source/','qa/','dist/')) for k in members)
if mode=='source':
    assert 'public/atlas/index.json' in members and 'tools/build.py' in members
    assert any(k.startswith('source/') and k.endswith('.pdf') for k in members)
with ZipFile(tmp, 'w', allowZip64=True) as z:
    for name, p in members.items():
        binary=p.suffix.lower() in ('.webp','.mp3','.m4a','.png','.woff2','.ogg','.jpg','.pdf')
        z.write(p, name, compress_type=ZIP_STORED if binary else ZIP_DEFLATED)
with ZipFile(tmp) as z:
    assert z.testzip() is None
    assert set(z.namelist())==set(members)
    prefix = '' if mode=='static' else 'public/'
    count = json.loads(z.read(prefix+'atlas/index.json'))['count']
    questions = len(json.loads(z.read(prefix+'atlas/exam.json')))
    assert count==3099 and questions==json.loads((report/'verification.json').read_text())['questions']
    assert all(z.getinfo(k).file_size==p.stat().st_size for k,p in members.items())
    if mode=='static':
        assert all(z.read(k)==p.read_bytes() for k,p in members.items())
os.replace(tmp,dest)
digest=sha256()
with dest.open('rb') as f:
    for buf in iter(lambda:f.read(2**20),b''):
        digest.update(buf)
info=dict(filename=dest.name,bytes=dest.stat().st_size,files=len(members),words=count,questions=questions,sha256=digest.hexdigest(),crc='OK')
(report/('archive-'+mode+'.json')).write_text(json.dumps(info,ensure_ascii=False,indent=2))
print(info)
raw=[]
for name in ('static','source'):
    f=report/('archive-'+name+'.json')
    if f.exists():
        entry=json.loads(f.read_text())
        if (out/entry['filename']).exists():raw.append(entry['sha256']+'  '+entry['filename'])
(out/'SHA256SUMS.txt').write_text('\n'.join(raw)+'\n')
