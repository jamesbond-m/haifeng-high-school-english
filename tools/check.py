"""Read the emitted site back. Check the link to each source row and media file."""
from pathlib import Path
import sys,json,collections,xml.etree.ElementTree as ET,hashlib,re,zipfile,wave
from PIL import Image
root=Path(__file__).resolve().parents[1]
d=root/'dist';atlas=d/'atlas'
def load(p):return json.loads(p.read_text())
idx=load(atlas/'index.json')
records=load(root/'source/records.json')
entries=[x for p in sorted((atlas/'entries').glob('*.json'),key=lambda p:int(p.stem)) for x in load(p)]
assert len(records)==len(entries)==idx['count']==len(idx['words'])==3099
assert {r['rank'] for r in records}=={0,1,2}
ids=set();total=collections.Counter();notes=[];bad=[]
for i,(row,e,ref) in enumerate(zip(idx['words'],entries,records)):
    try:
        key,w,zh,ipa,rank,topic,m,aliases,other,supplement,raw=row
        assert key==e['id'] and key not in ids and key not in ('__proto__','constructor','toString')
        ids.add(key)
        assert w==e['w']==ref['word'] and raw==e['raw']==ref['raw']
        assert e['sourcePage']==ref['page'] and e['bookPage']==ref['book']
        assert rank==raw.count('*')==ref['rank'] and idx['cefr'][rank]==e['cefr']
        assert topic>=0 and idx['topics'][topic][0]==e['topic']
        assert e['senses'] and all(t['pos'] and t['zh'] and t['en'] for t in e['senses'])
        assert e['ex'] and all(t['en'] and t['zh'] for t in e['ex'])
        assert e['col'] and all(c.strip() for c in e['col']) and ipa and e['uk'] and e['us']
        assert 'IELTS' not in str(e) and '雅思' not in str(e)
        assert e['m']==m and e['supplement']==supplement
        total[e['cefr']]+=1
        total['examples']+=len(e['ex'])
        if not supplement:
            assert m&15==15
            for sub in ['img','thumb']:
                with Image.open(atlas/sub/(key+'.webp')) as img:
                    assert img.width>48 and img.height>48
                    img.verify()
                total[sub]+=1
            for bit,k in [(2,'uk'),(4,'us'),(8,'ex'),(16,'ex2')]:
                if m&bit:
                    f=atlas/'audio'/k/(key+'.mp3')
                    assert f.stat().st_size>120
                    with f.open('rb') as fp:
                        h=fp.read(4);assert h.startswith(b'ID3') or h[0]==255
                    total['audio_'+k]+=1
        else:
            ET.parse(atlas/'symbols'/(key+'.svg'));total['symbols']+=1
            if (root/'local-voice').exists():
                for lang in ['uk','us','ex']:
                    with wave.open(str(root/'local-voice'/lang/(key+'.wav'))) as f:
                        assert f.getnframes()>1000 and f.getframerate()==22050
                        assert any(f.readframes(f.getnframes()))
                    total['local_voice']+=1
        if e['forms'] or e['fam']:total['forms_or_family']+=1
        if e['compare']:total['pairCards']+=1
    except Exception as err:bad.append([i+1,ref['raw'],type(err).__name__,str(err),sys.exc_info()[2].tb_lineno])
quiz=load(atlas/'exam.json')
assert len({q['uid'] for q in quiz})==len(quiz)
for q in quiz:
    assert q['id'] in ids and len(set(q['options']))==len(q['options'])>=2 and q['why'] and q['prompt']
    if q['kind'] in ('phrase','pair'):assert q['prompt'].count('___')==1,q
    if q['kind']=='reading':assert q['prompt'].count('[')==q['prompt'].count(']')==1
    if q['kind']=='form' and '___' in q['prompt']:
        assert q['zh'] and q['prompt'].count('___')==1
        total['formation_in_context']+=1
    total['question_'+q['kind']]+=1
assert not (d/'local-voice').exists() and not list(d.rglob('*.pdf'))
print(total,'issues',len(bad),bad[:12])
report=dict(checked=len(records),counts=total,questions=len(quiz),issues=bad,sourceSHA256=hashlib.sha256(next((root/'source').glob('*.pdf')).read_bytes()).hexdigest())
(root/'qa/verification.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
assert not bad
