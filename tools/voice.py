"""Optional macOS personal voice cache; never copied to the portable build."""
from pathlib import Path
import subprocess,wave,concurrent.futures,json,sys,os,re
base=Path(__file__).resolve().parents[1]
def valid(path):
    try:
        with wave.open(str(path)) as w:return w.getnframes()>1000 and w.getframerate()==22050
    except (OSError,wave.Error,EOFError):return False
def render(job):
    key,lang,txt=job
    dest=base/'local-voice'/lang/(key+'.wav')
    dest.parent.mkdir(exist_ok=True,parents=True)
    if valid(dest):return
    voice='Samantha' if lang=='us' else 'Daniel'
    tmp=dest.with_suffix('.tmp.wav')
    subprocess.run(['say','-v',voice,'-o',str(tmp),'--file-format=WAVE','--data-format=LEI16@22050',txt],check=True,timeout=25)
    if not valid(tmp): raise ValueError('empty speech: '+key)
    os.replace(tmp,dest)
def jobs():
    rows={r['word']:r for r in json.loads((base/'source/records.json').read_text())}
    for line in (base/'source/extra.txt').read_text().splitlines():
        fields=line.split('|')
        if len(fields)!=5:raise ValueError(line)
        w=fields[0].split()[0].replace('_',' ')
        key='hs%04d'%rows[w]['n']
        script={'Mr':'Mister','Mrs':'Missus','Ms':'Miz','AI':'A I','PE':'P E','I':'I','CE':'C E','BCE':'B C E','TV':'T V','us':'us','a':'a','used':'used','X-ray':'X ray'}.get(w,w)
        assert re.fullmatch(r"[a-zA-Z .'-]+",script)
        yield key,'uk',script
        yield key,'us',script
        yield key,'ex',re.sub(r'[\[\]]','',fields[2])
if __name__=='__main__':
    alljobs=list(jobs())
    if '--check' not in sys.argv:
        with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
            for _ in pool.map(render,alljobs):pass
    print('Valid WAVs:',sum(valid(base/'local-voice'/lang/(key+'.wav')) for key,lang,text in alljobs),'of',len(alljobs))
