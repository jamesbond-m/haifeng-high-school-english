from pathlib import Path
import shutil,sys,json,collections
base=Path(__file__).resolve().parents[1]
src=Path(sys.argv[1])/'public/atlas'
out=base/'public/atlas'
idx=json.loads((src/'index.json').read_text())
rows=json.loads((base/'source/records.json').read_text())
lib={e['w'].casefold():e for f in (src/'entries').glob('*.json') for e in json.loads(f.read_text())}
assert len(lib)==idx['count']
def hit(w):
    if w in ['china','Miss']:return
    name={'labour':'labor','café':'cafe','yoghurt':'yogurt'}.get(w,w)
    return lib.get(name.casefold())
data={};assets=collections.Counter()
parts=[('img','webp',1),('thumb','webp',1),('audio/uk','mp3',2),('audio/us','mp3',4),('audio/ex','mp3',8),('audio/ex2','mp3',16)]
for sub,_,_ in parts:(out/sub).mkdir(exist_ok=True,parents=True)
for row in rows:
    w=row['word']
    e=hit(w)
    if not e:continue
    key=e['id']
    assert Path(key).name==key
    m=e['m']
    for sub,ext,bit in parts:
        name=sub+'/'+key+'.'+ext
        if not (m&bit):continue
        if not (src/name).is_file():
            print('missing media',name);m&=~bit;continue
        if not (out/name).is_file() or (out/name).stat().st_size!=(src/name).stat().st_size:
            shutil.copyfile(src/name,out/name)
        assets[sub]+=1
    data[w]={**e,'m':m}
(base/'source/atlas.json').write_text(json.dumps({'topics':idx['topics'],'words':data},ensure_ascii=False))
missing=[r['word'] for r in rows if r['word'] not in data]
(base/'qa/missing.json').write_text(json.dumps(missing,ensure_ascii=False))
print('matched',len(data),'missing',len(missing),'assets',assets)
