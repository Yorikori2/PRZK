#!/usr/bin/env python3
"""Cut the concept sheet (concept/cast.png) into sprites with see-through backgrounds and pack them into concept/atlas.png + concept/atlas.json."""
import json,os,numpy as np
from PIL import Image
from scipy import ndimage as nd
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
im=np.asarray(Image.open(os.path.join(ROOT,'concept/cast.png')).convert('RGB')).astype(int)
def grid(x0,y0,w,h,n,dx,names):return [[names[i],[x0+i*dx,y0,w,h]] for i in range(n)]
G={}
G['player']=[[n,b] for n,b in zip(['남성 (기본)','남성 (모자)','남성 (후드)','남성 (특수)','여성 (기본)','여성 (모자)','여성 (후드)','여성 (특수)'],
 [[36,394,85,134],[134,398,83,130],[231,398,82,130],[325,396,82,132],[432,394,86,134],[528,397,83,131],[625,398,79,130],[717,398,80,130]])]
G['npc']=grid(832,393,74,80,6,77.5,['군인','간호사','의사','노인','정비공','펑크 소녀'])+grid(832,474,74,80,6,77.5,['학생','수녀','요리사','건설 노동자','간호사 B','카우보이'])
G['zombie']=[[n,b] for n,b in zip(['일반 좀비','스피드 좀비','탱커 좀비','비만 좀비','특성 좀비','광기 좀비','군인 좀비','특수 좀비','돌연변이','보스 좀비'],
 [[30,605,67,107],[109,608,78,104],[193,603,93,109],[290,598,94,114],[388,594,77,118],[471,597,78,115],[555,601,78,111],[634,597,80,115],[723,597,118,115],[844,594,150,118]])]
G['enemy']=grid(1012,604,70,108,4,70.5,['약탈자','군인','테러리스트','조직원'])
G['vehicle']=[[n,b] for n,b in zip(['민간 SUV','경찰차','군용 픽업','구급차','군용 트럭','오토바이','험비','스쿨버스'],
 [[25,790,110,72],[142,786,109,76],[255,786,102,78],[363,784,106,84],[21,856,115,98],[148,867,94,86],[252,865,105,90],[365,859,105,93]])]
G['build']=[['24시 편의점',[490,788,112,95]],['2층 주택',[600,786,104,97]],['창고',[704,786,112,96]],['주유소',[816,788,146,92]]]
G['fx']=[[n,b] for n,b in zip(['폭발','총구 화염','베기','반짝임','회복'],[[1010,1010,96,94],[1108,1017,179,75],[1006,1094,205,81],[1163,1080,42,46],[1231,1100,62,73]])]
G['ui']=[[n,b] for n,b in zip(['상태창','미니맵','가방','총','구급상자','탄약','설정'],[[976,793,197,84],[1185,786,113,103],[976,890,62,64],[1040,890,62,64],[1103,890,62,64],[1166,890,63,64],[1230,890,61,64]])]
def auto(x0,y0,x1,y1,minh=18,minw=12):
  s=im[y0:y1,x0:x1];bd=np.concatenate([s[0],s[-1],s[:,0],s[:,-1]]);bg=np.median(bd,0)
  m=nd.binary_closing(np.abs(s-bg).sum(2)>40,iterations=2);lab,n=nd.label(nd.binary_dilation(m,iterations=2))
  r=[[x0+sl[1].start,y0+sl[0].start,sl[1].stop-sl[1].start,sl[0].stop-sl[0].start] for sl in nd.find_objects(lab)]
  r=[b for b in r if b[3]>=minh and b[2]>=minw];r.sort(key=lambda b:(round(b[1]/34),b[0]));return r
ITN=['돌격소총','소총','저격소총','야구방망이','탄약 상자','권총','구급상자','통조림','음료 캔','칼','구급약','큰 구급상자','통조림 B','콩 통조림','고기','소화기','음료 B','약병','냄비','수류탄','붕대','배낭','배낭 B','군용 배낭','서류','헬멧','열쇠','군용 헬멧','기타']
G['item']=[[ITN[i] if i<len(ITN) else '아이템 %d'%(i+1),b] for i,b in enumerate(auto(488,1010,984,1182))]
G['prop']=[['소품 %d'%(i+1),b] for i,b in enumerate(auto(488,882,962,962,minh=16))]
def cut(b):
  x,y,w,h=[int(round(v)) for v in b];s=im[y:y+h,x:x+w];bd=np.concatenate([s[0],s[-1],s[:,0],s[:,-1]]);bg=np.median(bd,0)
  near=np.abs(s-bg).sum(2)<46;lab,n=nd.label(near);edge=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
  out=np.isin(lab,list(edge));a=np.where(out,0,255).astype(np.uint8)
  ys,xs=np.where(a>0)
  if len(ys)==0:return None
  y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
  rgba=np.dstack([s,a]).astype(np.uint8)[y0:y1,x0:x1];return Image.fromarray(rgba,'RGBA')
sprites=[]
for g,lst in G.items():
  for n,b in lst:
    c=cut(b)
    if c:sprites.append((g,n,c))
W=1024;x=y=rh=0;pos=[]
for g,n,c in sprites:
  if x+c.width>W:x=0;y+=rh+2;rh=0
  pos.append((x,y));x+=c.width+2;rh=max(rh,c.height)
atl=Image.new('RGBA',(W,y+rh));meta={}
for (g,n,c),(px,py) in zip(sprites,pos):atl.paste(c,(px,py));meta.setdefault(g,[]).append([n,px,py,c.width,c.height])
atl.save(os.path.join(ROOT,'concept/atlas.png'),optimize=True);json.dump(meta,open(os.path.join(ROOT,'concept/atlas.json'),'w'),ensure_ascii=False)
print({g:len(v) for g,v in meta.items()},atl.size)
