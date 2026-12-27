"""Independently compare the ordered word and star stream with pypdf."""
from pypdf import PdfReader
import json,re,collections
from pathlib import Path
root=Path(__file__).resolve().parents[1]
doc=PdfReader(next((root/'source').glob('*.pdf')))
rows=json.loads((root/'source/records.json').read_text())
raw=[];errors=[]; labels='ABCDEFGHIJKLMNOPQRSTUVWXYZ'
for n,p in enumerate(doc.pages[:57],1):
 s=p.extract_text()
 if n==1:s=s[s.index('a.m.'):];labels=labels[1:]
 s=re.sub('普通高中英语课程标准[（(]2017年版2025年修订[）)]','',re.sub(r'\s+','',s))
 s=re.sub('^([│附录]+)?'+str(n+72)+'|([│附录]+)?'+str(n+72)+'$','',s)
 s=s.strip('│附录')
 for r in (r for r in rows if r['page']==n):
  v=r['raw'].replace(' ','')
  if labels and s.startswith(labels[0]+v):s=s[1:];labels=labels[1:]
  if not s.startswith(v):
   errors.append((n,v,s[:50]));break
  s=s[len(v):]
 if s and labels and s==labels[0]:labels=labels[1:];s=''
 if s:errors.append((n,'remaining',s[:40]))
print('source',len(rows),collections.Counter(r['rank'] for r in rows),'differences',len(errors),errors[:5],labels)
assert not errors and not labels
