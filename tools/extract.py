"""Read both columns of the main 2025 list. Never pad to preface totals."""
from pathlib import Path
import re,fitz,collections,json,hashlib,unicodedata,csv
P=Path(__file__).resolve().parent.parent
pdf=next((P/'source').glob('*.pdf'))
d=fitz.open(pdf)
rows=[]; marks=''; pages=[]
for page in list(d)[:57]:
    lines=[(l['bbox'],''.join(x['text'] for x in l['spans']).strip()) for b in page.get_text('dict')['blocks'] for l in b.get('lines',[]) if l['bbox'][1]<675]
    lines=[(b,w) for b,w in lines if w and (page.number or b[1]>433)]
    lines.sort(key=lambda q:(q[0][0]>230,q[0][1]))
    pagewords=[]
    for bbox,raw in lines:
        if re.fullmatch('[A-Z]',raw) and raw not in marks:
            marks+=raw;continue
        assert re.fullmatch(r"[A-Za-zé’ ,/().=*-]+",raw),(page.number,raw,bbox)
        rank=raw.count('*')
        assert rank<=2
        display=raw.rstrip('*').strip()
        base=display.split(' (')[0].split('/')[0].strip()
        choices=display.split(' (')[0].split('/')[1:]
        if '(' in display:
            choices+=[v.strip() for v in display.split('(')[1].strip('=) ').split(',')]
        if base=='according':base='according to';choices=['according']
        if base=='humourous':base='humorous';choices=['humourous']
        if base=='o’clock':base="o'clock"
        if base=='practise':choices=['practice']
        row=dict(n=len(rows)+1,page=page.number+1,book=page.number+73,raw=raw,word=base,variants=choices,rank=rank)
        rows.append(row);pagewords.append(raw)
    pages.append(dict(page=page.number+1,count=len(pagewords),first=pagewords[0],last=pagewords[-1],entries=pagewords))
assert marks=='ABCDEFGHIJKLMNOPQRSTUVWXYZ',marks
assert rows[0]['word']=='a.m.' and rows[-1]['word']=='zoo'
print(len(rows),collections.Counter(w['rank'] for w in rows),[w for w in rows if w['word'].lower() in ('china','miss','a','humorous')])
for name,x in [('source/records',rows),('qa/pages',pages)]:
    (P/(name+'.json')).write_text(json.dumps(x,ensure_ascii=False,indent=1))
(P/'qa/records.txt').write_text('\n'.join(str(w['n'])+' '+str(w['page'])+' '+w['raw'] for w in rows))
print('sha256',hashlib.sha256(pdf.read_bytes()).hexdigest())
