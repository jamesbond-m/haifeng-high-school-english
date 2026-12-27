"""Build the school atlas from the frozen source subset and original supplements."""
from pathlib import Path
import collections,json,re,html,csv,hashlib
base=Path(__file__).resolve().parents[1]
S=base/'source';P=base/'public/atlas';Q=base/'qa'
def load(n):return json.loads((S/n).read_text())
def write(path,content):path.write_text(json.dumps(content,ensure_ascii=False,separators=(',',':')))
def lines(n):return [s for s in (S/n).read_text().splitlines() if s.strip()]
records=load('records.json');lib=load('atlas.json')
topics=lib['topics'];keys=[t[0] for t in topics]
levels=['基础','必修','选必'];ref={r['word']:r for r in records}
assert len(ref)==len(records)
def norm(s):return re.sub('[^a-zA-Z]','',s).lower()
def strip(s):return s.replace('[','').replace(']','')
def marked(s):return '…'.join(re.findall(r'\[(.*?)\]',s))
def key(w):return lib['words'][w]['id'] if w in lib['words'] else 'hs%04d'%ref[w]['n']
def topic(w):
    for k,group in {
     'science':'absorb bacteria calculate clone detect evolve gravity hybrid phenomenon resistance trial',
     'technology':'AI drone disc output scan TV Wi-Fi mobile_phone',
     'environment':'endangered sustain wetland tropical',
     'health':'breast cancer choke disability stomachache X-ray relieve',
     'education':'educator competence examine learn schoolbag PE lesson reading',
     'history':'BCE CE civilisation Confucius Confucianism dynasty liberation myth origin pagoda memorial',
     'arts':'calligraphy dragon fable photographer rhyme rhythm song metaphor tone',
     'travel':'aboard compass frontier voyage',
     'nature':'camel hen leaf lightning zoo fertile',
     'work':'bonus committee consultation enterprise institute labour work mission housing',
     'sport':'boxing marathon Olympic opponent victory lap kung_fu',
     'society':'association community ethnic racial minority justice humanity violence charity',
     'government':'communist constitution liberty theft intervention',
     'economy':'import modernization',
     'emotion':'adorable bored desire empathy enthusiastic happy patience sympathy sad outgoing',
     'thinking':'anticipate acknowledge aware conclude emphasis perceive reflect thinking thorough',
     'media':'coverage reveal'}.items():
        if w.replace(' ','_') in group.split():return k
    return 'daily'
extra={}
for line in lines('extra.txt'):
    info,en,ex,cn,ic=line.split('|')
    w,pr,pos,zh=info.split(' ',3);w=w.replace('_',' ')
    ipa=['/'+i.replace('_',' ').replace(',', '/, /')+'/' for i in pr.split('/')]
    assert marked(ex) and marked(cn) and w in ref and w not in extra
    extra[w]=dict(w=w,id=key(w),uk=ipa[0],us=ipa[-1],topic=topic(w),m=0,icon=ic,senses=[dict(pos=pos.replace('/','./')+'.',zh=zh,en=en)],ex=[dict(en=strip(ex),zh=strip(cn))],col=[marked(ex)+'｜'+marked(cn)],fam=[],syn=[],ant=[],tip='',note='')
assert not set(extra)&set(lib['words'])
assert set(ref)==set(extra)|set(lib['words']),(set(ref)-set(extra)-set(lib['words']))
def link(w):
    s={'respectful':'respect','respectable':'respect','given':'give','practice':'practise','every day':'everyday','may be':'maybe','tried':'try','managed':'manage','expanded':'expand','extended':'extend'}.get(w,w)
    if s in ref:return s
    return next((n for n in ref if w in ref[n]['variants']),None)
quizzes=[];parts=collections.defaultdict(list);compare=collections.defaultdict(list);forms={}
def push(mode,head,body,choices,info,cn=''):
    assert head in ref and len(choices)==len(set(choices)) and all(choices)
    uid=mode+'-'+key(head)+'-'+hashlib.sha1(body.encode()).hexdigest()[:8]
    quizzes.append(dict(uid=uid,kind=mode,id=key(head),prompt=body,options=choices,why=info,zh=cn))
for line in lines('reading.txt'):
    head,ex,zh,a,b,c=line.split('|');word=link(head)
    assert word,head
    parts[word].append(dict(en=ex,zh=zh,meaning=a))
    push('reading',word,ex,[a,b,c],marked(ex)+' 在这里表示“'+a+'”。',zh)
for line in lines('pairs.txt'):
    a,b,prompt,zh,tip=line.split('|')
    x=link(a);y=link(b)
    assert x or y,(a,b)
    for w in set([x,y])-{None}:compare[w].append(tip)
    push('pair',x or y,prompt,[a,b],tip,zh)
for line in lines('verbs.txt'):
    w,past,pp=line.split()
    if w not in ref:continue
    forms[w]='过去式 '+past+'　过去分词 '+pp
    if w=='lie':forms[w]='躺、位于　lay → lain　｜　说谎　lied → lied'
    if w=='hang':forms[w]+='（悬挂）'
    if w=='read':forms[w]+='（两者都读 /red/）'
    if w not in ('lie','hang','bear','get','be') and len({w,past,pp})==3:
        push('form',w,'选出 '+w+' 的过去分词。',[pp,past,w],w+' → '+past+' → '+pp)
        push('form',w,'选出 '+w+' 的一般过去式。',[past,pp,w],w+' → '+past+' → '+pp)
for group in ['child children','foot feet','tooth teeth','woman women','man men','mouse mice','goose geese','phenomenon phenomena','leaf leaves','wolf wolves','shelf shelves','life lives','wife wives','knife knives','half halves','person people','means means','sheep sheep','deer deer','basis bases','analysis analyses','crisis crises','thief thieves','potato potatoes','tomato tomatoes','hero heroes']:
    w,p=group.split();forms[w]='复数 '+p
for group in ['good better best','well better best','bad worse worst','many more most','much more most','little less least','far farther/further farthest/furthest']:
    w,c,s=group.split();forms[w]='比较级 '+c+'　最高级 '+s
forms.update({'bacteria':'单数 bacterium　复数 bacteria','noodle':'复数 noodles','do':'第三人称单数 does　过去式 did　过去分词 done','be':'现在式 am / is / are　过去式 was / were　过去分词 been','have':'第三人称单数 has　过去式 had　过去分词 had','used':'used to do 过去常常做　be used to doing 习惯于做','able':'ability（名词）　unable（反义形容词）','abandon':'abandoned（过去式、过去分词）　abandoning（现在分词）','absorb':'absorbed（过去式、过去分词）　absorbing（现在分词）','participate':'participation（参与）　participant（参加者）','succeed':'success（名词）　successful（形容词）　successfully（副词）'})
# Contextual word formation. The base entry stays tied to the PDF.
for line in lines('derivation.txt'):
    word,answer,b,c,sentence,zh,reason=line.split('|')
    assert sentence.count('___')==1 and word in ref and zh and reason
    push('form',word,sentence,[answer,b,c],reason,zh)
    forms[word]=(forms.get(word,'')+'　'+word+' → '+answer).strip()
special={'a':'an 用在元音音素前，如 an hour。a 用在辅音音素前，如 a university。','actor':'actor 可泛指演员，actress 特指女演员。','bride':'bride 指新娘，bridegroom 指新郎。','chairman':'chairman 指男主席，chairwoman 指女主席，chairperson 不强调性别。','emperor':'emperor 是皇帝，empress 可指女皇或皇后。','host':'host 可指主人或主持人，hostess 可指女主人或女主持人。','policeman':'policeman 和 policewoman 分别指男警察和女警察。','prince':'prince 是王子，princess 是公主。','salesman':'salesman 是男销售员，saleswoman 是女销售员。','china':'小写 china 表示瓷器。国名 China 首字母大写。','Miss':'Miss 可作称呼，小写 miss 作动词时可表示错过、想念。','humorous':'原表印作 humourous，学习和拼写采用常用规范拼写 humorous。','band':'a rock band 是摇滚乐队，a rubber band 是橡皮筋。','labour':'labour 为英式拼写，labor 为美式拼写。','café':'也可写作 cafe。','yoghurt':'也可写作 yogurt。','its':"its 表示它的，it's 是 it is 或 it has 的缩写。",'everyday':'everyday 是形容词，every day 作时间状语。','used':'used to do 过去常常做，be used to doing 习惯于做，be used to do 被用来做。','economic':'economic 与经济有关，economical 表示节约的。'}
variant={'café':['cafe'],'yoghurt':['yogurt'],'Wi-Fi':['wifi'],'OK':['okay'],'modernization':['modernisation'],'inquire':['enquire']}
entries=[];words=[];counts=collections.Counter();lookup={};imageDir=P/'symbols';imageDir.mkdir(exist_ok=True)
rows=[]
for r in records:
    w=r['word'];e=dict(extra[w] if w in extra else lib['words'][w])
    rank=r['rank'];raw=r['raw'];id=key(w)
    assert id not in lookup and Path(id).name==id
    lookup[id]=w
    v=r['variants']+variant.get(w,[])
    # Spelling variants only. Gender pairs and contextual forms such as a/an
    # can be looked up on the same card but are not interchangeable in a gap.
    equivalents=set("analyze anyone apologize centimeter center civilization color criticize dialog disk everyone favor favorite flavor gram gray honor humor kilometer labor meter millimeter Mr. Mrs. Ms. neighbor neighborhood organization organize percent practice program realize recognize someone theater toward cafe yogurt wifi okay modernisation enquire".split())
    accepted=[a for a in v if a in equivalents]
    e.update(w=w,cefr=levels[rank],raw=raw,sourcePage=r['page'],bookPage=r['book'],variants=v,accepted=accepted,reading=parts[w],compare=compare[w],forms=forms.get(w,''),supplement=w in extra)
    if w in special:e['tip']=special[w]
    if w=='abandon':e['col']=['abandon doing sth｜放弃做某事','abandon a plan｜放弃计划','be abandoned by｜被……遗弃','with abandon｜尽情地']
    if w=='a':e['uk']=e['us']='/ə/, /eɪ/';e['col']+=['an honest student｜一个诚实的学生']
    if w=='whether':e['col']=['whether … or not｜是否']
    if w=='hesitate':e['col']=['hesitate to do sth｜做某事时犹豫']
    if w=='you':e['col']=['both of you｜你们两人']
    if w=='the':e['col']=['the same as｜与……一样']
    if w=='teapot':e['col']=['a china teapot｜瓷茶壶','a pot of tea｜一壶茶']
    if w=='work':e['col']+=['work out｜解决；锻炼','a work of art｜一件艺术品']
    if w in extra:
        hue=(r['n']*37)%360
        svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 480" width="480" height="480"><defs><linearGradient id="g" x2=".85" y2="1"><stop stop-color="hsl({hue},55%,90%)"/><stop offset="1" stop-color="hsl({hue},42%,72%)"/></linearGradient></defs><rect width="480" height="480" fill="url(#g)"/><path d="M0 380Q100 280 270 362T480 342V480H0" fill="#fff" opacity=".24"/><circle cx="238" cy="231" r="158" fill="#fff8e7" opacity=".8"/><g fill="none" stroke="white" stroke-width="3" opacity=".8"><circle cx="238" cy="231" r="171"/><path d="M61 111h40m-20-20v40M375 367h46m-23-23v46"/></g><text x="240" y="295" text-anchor="middle" font-size="184" font-family="Apple Color Emoji,Segoe UI Emoji,Noto Color Emoji,sans-serif">{html.escape(e.pop("icon"))}</text></svg>'
        (imageDir/(id+'.svg')).write_text(svg)
    senses=e['senses'];z=senses[0]['pos']+' '+senses[0]['zh']
    pool=' '.join(s['zh'] for s in senses[1:])+' '+' '.join(x['meaning'] for x in e['reading'])
    words.append([id,w,z,e['uk'],rank,keys.index(e['topic']),e['m'],v,pool.strip(),w in extra,raw])
    entries.append(e)
    rows.append([r['n'],id,r['page'],r['book'],raw,w,levels[rank],z,'补写' if w in extra else 'Word Atlas','、'.join(v)])
    counts.update([levels[rank]])
    if len(senses)>1:counts['multiple']+=1
    if e['fam'] or e['forms']:counts['familyOrForm']+=1
    if e['col']:counts['collocations']+=1
    if e['compare']:counts['compare']+=1
    if e['reading']:counts['reading']+=1
# Phrase cloze: exact headwords in a multiword collocation, with Chinese context.
import random
pools=collections.defaultdict(list)
for e in entries:pools[e['senses'][0]['pos']].append(e)
for e in entries:
    head=e['w']
    if len(head)<3 or head in ('Miss','China','china','miss'):continue
    for col in e['col']:
        pair=re.split('[｜|]',col,maxsplit=1)
        if len(pair)!=2:continue
        phrase,cn=(v.strip() for v in pair)
        if not cn or not re.search('[一-鿿]',cn):continue
        pattern=re.compile(r"(?<![\w'-])"+re.escape(head)+r"(?![\w'-])",re.I)
        if len(pattern.findall(phrase))!=1:continue
        body=pattern.sub('___',phrase)
        if not re.search('[a-zA-Z]{2,}',body) or len(body)>85:continue
        pool=pools[e['senses'][0]['pos']]
        if len(pool)<30:continue
        choices=[head]
        for c in random.Random(e['id']).sample(pool,min(40,len(pool))):
            other=c['w'];first=c['senses'][0]['zh'].split('；')[0]
            if len(other)<3 or first in cn or other.lower() in body.lower() or other.lower()==head.lower() or other in e['syn']+e['ant']+e['variants'] or other in choices:continue
            choices.append(other)
            if len(choices)==3:break
        if len(choices)==3:
            push('phrase',head,body,choices,phrase+' · '+cn,cn)
            break
assert len(set(t['uid'] for t in quizzes))==len(quizzes)
idx=dict(id='haifeng-hs-2025',name='海枫高中英语',version=1,count=len(entries),examples=sum(len(e['ex']) for e in entries),illustrated=len(lib['words']),symbols=len(extra),chunk=100,topics=topics,cefr=levels,words=words)
(P/'entries').mkdir(exist_ok=True)
write(P/'index.json',idx)
for i in range(0,len(entries),100):write(P/'entries'/f'{i//100}.json',entries[i:i+100])
write(P/'exam.json',quizzes)
with (Q/'词目核对表.csv').open('w',encoding='utf-8-sig',newline='') as f:
 writer=csv.writer(f);writer.writerow(['序号','ID','PDF页','印刷页','课标原文','学习词形','层级','首义','来源','关联写法']);writer.writerows(rows)
report=dict(total=len(entries),atlas=len(lib['words']),extra=len(extra),examples=idx['examples'],labels=counts,quizzes=collections.Counter(t['kind'] for t in quizzes))
print(report);write(Q/'counts.json',report)
