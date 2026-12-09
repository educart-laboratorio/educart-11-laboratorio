#!/usr/bin/env python3
"""Compose accessible, named EducART share covers after the public build."""
from collections import defaultdict
from datetime import date
from hashlib import sha256
from html import escape, unescape
from pathlib import Path
from urllib.parse import urlencode, urljoin, urlsplit, unquote
from PIL import Image, ImageDraw, ImageFont
import json, math, os, re, sys, unicodedata

ROOT = Path(sys.argv[1]).resolve()
ORIGIN = 'https://educart.pro'
OUT = ROOT / 'og' / 'links'
OUT.mkdir(parents=True, exist_ok=True)
FONTS = Path(os.environ.get('EDUCART_FONT_DIR', '/usr/share/fonts/truetype/dejavu'))
BOLD = FONTS / 'DejaVuSans-Bold.ttf'
SERIF = FONTS / 'DejaVuSerif-Bold.ttf'
REGULAR = FONTS / 'DejaVuSans.ttf'
MONO = FONTS / 'DejaVuSansMono.ttf'
COLORS = {
 'PORTFÓLIO': ('#101929','#23334c','#ffb829'),
 'ARTISTA FORMADOR': ('#1b182a','#352548','#ffd579'),
 'FORMAÇÃO': ('#182522','#214639','#ffb829'),
 'SERVIÇO': ('#132733','#255065','#ffb829'),
 'ESCOLA': ('#121d3b','#233c68','#ffb829'),
 'ESPETÁCULO': ('#211721','#42263a','#ffb829'),
 'RADAR CULTURAL': ('#20202b','#3d2736','#ffb829'),
 'RADAR DE EDITAIS': ('#111d37','#203a62','#ffb829'),
 'OPORTUNIDADES': ('#132d2c','#225549','#ffb829'),
}
MT = re.compile(r'<meta\b[^>]*>', re.I | re.S)
ATTR = re.compile(r"""([\w:-]+)\s*=\s*(["'])(.*?)\2""", re.S)
TITLE = re.compile(r'<title[^>]*>(.*?)</title>', re.I|re.S)
ENDHEAD = re.compile(r'</head\s*>', re.I)
KEYS = {'og:image','og:image:url','og:image:secure_url','og:image:width','og:image:height','og:image:type','og:image:alt','twitter:image','twitter:image:alt','twitter:card','og:title','og:description','og:url','og:type','twitter:title','twitter:description'}
MONTHS = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez']

def clean(s):
    return re.sub(r'\s+', ' ', unescape(re.sub(r'<[^>]+>', ' ', s))).strip()

def meta_head(s):
    return ENDHEAD.split(s,maxsplit=1)[0]

def meta_key(t):
    a = {k.lower():unescape(v) for k,_,v in ATTR.findall(t)}
    return a.get('property',a.get('name','')).lower(), a.get('content','')

def tags_of(s):
    return dict(meta_key(t) for t in MT.findall(meta_head(s)))

def route(f):
    return '/'+f.relative_to(ROOT).as_posix().removesuffix('index.html')

def link_original(r,t):
    return urljoin(ORIGIN+r,t.get('og:image','')) if t.get('og:image') else ''

def local_image(src):
    sp = urlsplit(src)
    if not src or sp.netloc != 'educart.pro':
        return None
    p = ROOT / unquote(sp.path).lstrip('/')
    return p if p.is_file() else None

def text_wrap(draw, text, font, width):
    out, line = [], ''
    for word in text.split():
        test = f'{line} {word}'.strip()
        if draw.textlength(test, font=font) <= width: line = test
        else:
            if line: out.append(line)
            line = word
    if line: out.append(line)
    return out

def make(uid, title, group, sub):
    digest=sha256(uid.encode()).hexdigest()
    slug=unicodedata.normalize('NFKD',title).encode('ascii','ignore').decode().lower()
    slug=re.sub(r'[^a-z0-9]+','-',slug).strip('-')[:55] or 'educart'
    leaf=f'{slug}-{digest[:12]}.jpg'
    bg,shade,accent=COLORS[group]
    from PIL.ImageColor import getrgb
    A,B=getrgb(bg),getrgb(shade)
    tex=Image.new('RGB',(150,79))
    px=tex.load()
    for y in range(79):
        for x in range(150):
            t=max(0,min(1,.9*x/150-.2*y/79+0.07*math.cos(x/25+y/22)))
            px[x,y]=tuple(round(a+(b-a)*t) for a,b in zip(A,B))
    canvas=tex.resize((1200,630),Image.Resampling.BICUBIC)
    d=ImageDraw.Draw(canvas)
    dim='#525569'
    d.rounded_rectangle((27,27,1173,603),radius=24,outline='#747383',width=1)
    d.line((67,482,1133,482),fill=dim,width=1)
    for row in range(3):
        for col in range(3):
            palette=(('#44a4f0','#ffb829','#f1626a'),('#ffb829','#f1626a','#ffb829'),('#f1626a','#ffb829','#44a4f0'))
            x,y=71+col*12,72+row*12
            d.ellipse((x,y,x+7,y+7),fill=palette[row][col])
    d.text((116,66),'EducART',font=ImageFont.truetype(BOLD,35),fill='#fff6e4')
    d.text((72,147),group,font=ImageFont.truetype(MONO,24),fill=accent)
    seed=bytes.fromhex(digest)
    edge=880+(seed[0]%67)
    for n in range(7):
        span=76+n*17+(seed[n+1]%12)
        d.arc((edge-span,314-span,edge+span,314+span),180+seed[n+4]%85,430+seed[n+6]%45,fill=dim,width=2)
    d.ellipse((edge-74,240,edge+74,388),fill=bg,outline=accent,width=3)
    words=[word for word in re.findall(r'[\wÀ-ÿ]+',title) if len(word)>2 and word[0].isalpha()]
    initials=''.join(w[0] for w in words[:2]).upper()[:2] or 'E'
    d.text((edge,313),initials,anchor='mm',font=ImageFont.truetype(SERIF,60),fill=accent)
    for size in range(68,29,-2):
        font=ImageFont.truetype(SERIF,size)
        lines=text_wrap(d,title,font,720)
        gap=round(size*1.15)
        if len(lines)*gap<=275 and all(d.textlength(x,font=font)<725 for x in lines):break
    for j,line in enumerate(lines):
        d.text((72,196+j*gap),line,font=font,fill='#fff6e4')
    font=ImageFont.truetype(REGULAR,25)
    for j,line in enumerate(text_wrap(d,sub,font,1000)[:2]):
        d.text((72,515+j*34),line,font=font,fill='#e7e2df')
    d.line((72,575,112,575),fill=accent,width=3)
    canvas.save(OUT/leaf,'JPEG', quality=89,optimize=True,progressive=True)
    return f'/og/links/{leaf}'

def default_labels(r, title):
    if r=='/educart-base.html': return 'Oficina de Atores Salvador','ESCOLA','Conheça a escola e as formações'
    if r=='/agenda/': return 'Radar Cultural','RADAR CULTURAL','Agenda de Salvador · Espetáculos e programação cultural'
    if r=='/artistas/': return 'Artistas da EducART','PORTFÓLIO','Encontre artistas e explore seus trabalhos'
    if r=='/artistas/editorial/': return 'Por trás de cada cena','PORTFÓLIO','Seleção editorial do catálogo de artistas'
    if r=='/espetaculos/': return 'Espetáculos e Mostras','ESPETÁCULO','Acervo cênico da EducART'
    if r=='/escola/': return 'Oficina de Atores Salvador','ESCOLA','Aprendizado e prática para a cena'
    if r=='/escola/catalogo/': return 'Catálogo de Formações','FORMAÇÃO','Encontros e percursos de formação em Salvador'
    if r=='/escola/experiencias-formativas/': return 'Experiências Formativas','FORMAÇÃO','Conheça os percursos da Escola EducART'
    if '/docentes/' in r: return title,'ARTISTA FORMADOR','Oficina de Atores Salvador'
    if r.startswith('/artistas/'): return title,'PORTFÓLIO','Catálogo de Artistas EducART'
    if 'dia-de-foto-e-audiovisual' in r: return title,'SERVIÇO','Fotografia e vídeo para portfólio · Casa Gameleira'
    if r.startswith('/escola/'): return title,'FORMAÇÃO','Escola EducART · Salvador'
    if r.startswith('/espetaculos/'): return title,'ESPETÁCULO','Acervo cênico EducART'
    return title,'RADAR CULTURAL','EducART · Salvador'

def fields(title,desc,img,url,alt,typ='website'):
    absolute=urljoin(ORIGIN,img)
    return {'og:type':typ,'og:title':title,'og:description':desc,'og:url':url,'og:image':absolute,'og:image:secure_url':absolute,'og:image:type':'image/jpeg','og:image:width':'1200','og:image:height':'630','og:image:alt':alt,'twitter:card':'summary_large_image','twitter:title':title,'twitter:description':desc,'twitter:image':absolute,'twitter:image:alt':alt}

def patch(r,p,s,title,desc,im,alt,typ):
    head, sep, rest = s.partition('</head>')
    assert sep, r
    head=MT.sub(lambda m:'' if meta_key(m.group())[0] in KEYS else m.group(),head)
    tags='\n'.join(f'<meta {"name" if key.startswith("twitter:") else "property"}="{key}" content="{escape(value,quote=True)}">' for key,value in fields(title,desc,im,ORIGIN+r,alt,typ).items())
    put(p,head+'\n'+tags+'\n'+sep+rest)

def put(p,text):
    # Replacing the inode keeps prior deployment stages untouched.
    tmp=p.with_name(p.name+'.share-tmp')
    tmp.write_bytes(text.encode('utf-8'))
    tmp.replace(p)

def profile_name(t): return re.split(r'\s*\|\s*',t,maxsplit=1)[0].strip()
rows=[]; images=defaultdict(list)
for f in sorted(ROOT.rglob('*.html')):
    r=route(f)
    if re.match(r'^/secretaria(?:[./-]|$)|^/api/',r):continue
    s=f.read_bytes().decode('utf-8');t=tags_of(s);src=link_original(r,t);p=local_image(src);
    h=sha256(p.read_bytes()).hexdigest() if p else None
    rows.append((r,f,s,t,src,h))
    if h:images[h].append(r)
home_hash=next(h for r,_,_,_,_,h in rows if r=='/')
made=[]; skipped=[]
for r,f,s,t,src,h in rows:
    if r=='/':continue
    if r=='/escola/catalogo/palhaco-para-cena/':
        skipped.append(r);continue  # same formation, explicit canonical alias
    is_repeat = h and len(images[h])>1 and set(images[h])!={'/escola/catalogo/palhaco-para-cena/','/escola/catalogo/interpretacao-teatral/'}
    if src and h and not is_repeat and h!=home_hash:
        continue
    title=profile_name(clean(t.get('og:title','') or (TITLE.search(s) or [None,''])[1]))
    if not title:
        title=Path(r.rstrip('/')).stem.replace('-',' ').capitalize()
    title,group,sub=default_labels(r,title)
    desc=clean(t.get('og:description') or t.get('description') or sub)
    img=make(r,title,group,sub)
    patch(r,f,s,title+' | EducART',desc,img,title+' · '+group,t.get('og:type','website'))
    made.append(r)

agenda=(ROOT/'agenda/index.html').read_text(encoding='utf-8')
data=json.loads(re.search(r'const REAL_DATASET = ({[\s\S]+?\n    });',agenda).group(1))
by_session={}; by_event={}; options={}
for event in data['eventos']:
    work=event['espetaculo']
    title=clean(work['titulo'])
    for session in event['sessoes']:
        day=date.fromisoformat(session['data']);day_label=f'{day.day:02d} {MONTHS[day.month-1]}'
        time=session.get('hora_inicio')
        detail=f'{day_label} · {time}' if time else day_label
        loc=clean(session.get('local',{}).get('nome',''))
        detail+=f' · {loc}' if loc else ''
        sid=session['sessao_id']
        r='/agenda/?'+urlencode({'evento':event['slug'],'sessao':sid})
        im=make(r,title,'RADAR CULTURAL',detail)
        by_session[sid]=fields(title+' | Radar Cultural EducART',detail,im,ORIGIN+r,title+' · '+detail,'article')
        by_event.setdefault(event['slug'],sid)

for key,r,title,group,sub in [
 ('opportunities','/?oportunidades=1','Oportunidades para artistas','OPORTUNIDADES','Chamadas de trabalho e seleção na Bahia'),
 ('radar','/agenda/?radar=1','Radar de Editais','RADAR DE EDITAIS','Editais e chamadas culturais para artistas'),
 ('services','/escola/catalogo/?ver=servicos','Serviços para Portfólio','SERVIÇO','Fotografia e audiovisual na Oficina de Atores Salvador'),
]:
    im=make(r,title,group,sub)
    options[key]=fields(title+' | EducART',sub,im,ORIGIN+r,title+' · '+group)
put(OUT/'cards.json',json.dumps({'sessions':by_session,'events':by_event,'views':options},ensure_ascii=False,separators=(',',':')))
print(json.dumps({'html':len(rows),'new_page_covers':len(made),'aliases':skipped,'session_covers':len(by_session),'views':len(options),'new_jpegs':len(list(OUT.glob('*.jpg')))},ensure_ascii=False))
