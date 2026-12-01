/* PROJECT LEGACY — hand-drawn pixel people for the concept sample.
   Chibi build (big head) after the concept sheet, 22×32 canvas, 4 walk frames × 3 facings (down / up / side).
   CHAR.frame(id, dir, f) → canvas   dir: 0 down, 1 up, 2 side (faces right; flip for left)
   CHAR.LIST: [id, name, group] */
(function(){
const OL=[20,18,26];
const C=(h)=>[parseInt(h.substr(1,2),16),parseInt(h.substr(3,2),16),parseInt(h.substr(5,2),16)];
const dk=(c,k)=>c.map(v=>Math.max(0,Math.round(v*(1-k)))),lt=(c,k)=>c.map(v=>Math.min(255,Math.round(v+(255-v)*k)));
/* looks: skin, hair, top, top2 (vest/trim), pants, shoes, pack, head gear, hair style */
const L={
 m1:{n:'남성 (기본)',skin:'#f0c39c',hair:'#2a2633',top:'#3f5f93',top2:'#2b3346',pants:'#2b2e3a',shoe:'#4a3424',pack:'#7a5232',hs:'short'},
 m2:{n:'남성 (모자)',skin:'#efc29a',hair:'#3a2a22',top:'#7a5534',top2:'#e8e2d4',pants:'#6d6447',shoe:'#3a2a1c',pack:'#5a4a32',hs:'short',gear:'cap',gearC:'#25272d'},
 m3:{n:'남성 (후드)',skin:'#e8b892',hair:'#22232a',top:'#5a606c',top2:'#3d424c',pants:'#3f5f8f',shoe:'#2a2a2e',pack:'#3d3a34',hs:'short',gear:'hood',mask:1},
 m4:{n:'남성 (특수)',skin:'#e9b996',hair:'#1e1c22',top:'#323a2c',top2:'#5a5f48',pants:'#4f5434',shoe:'#2a2622',pack:'#4a4a3a',hs:'short',gear:'shades'},
 f1:{n:'여성 (기본)',skin:'#f6cfab',hair:'#6b3d26',top:'#e9e3d6',top2:'#7a5232',pants:'#2e2c38',shoe:'#5a3a24',pack:'#7a5232',hs:'pony'},
 f2:{n:'여성 (모자)',skin:'#f6d0ad',hair:'#e2b94e',top:'#2a2c34',top2:'#8a2f2a',pants:'#3a4a6a',shoe:'#e8e4dc',pack:'#4a3a2a',hs:'long',gear:'cap',gearC:'#1f2026'},
 f3:{n:'여성 (후드)',skin:'#f4cba6',hair:'#1c1a24',top:'#5a4a7c',top2:'#3a3050',pants:'#2a2a36',shoe:'#3a2a3a',pack:'#3a3444',hs:'long',gear:'phones'},
 f4:{n:'여성 (특수)',skin:'#f3caa5',hair:'#2a2030',top:'#2f3b5c',top2:'#c8c8d0',pants:'#2a2e3a',shoe:'#3a2a22',pack:'#5a4a3a',hs:'long',gear:'medic'},
 a1:{n:'군인 동료',skin:'#b98762',hair:'#1e1a18',top:'#5a6a3a',top2:'#465230',pants:'#4f5a34',shoe:'#2a2418',pack:'#4f5a34',hs:'short',gear:'helmet'},
 a2:{n:'간호사 동료',skin:'#f6cfab',hair:'#8a3a2a',top:'#f0f0f4',top2:'#e88aa0',pants:'#f0f0f4',shoe:'#e0e0e8',pack:'#d8d8e0',hs:'pony',gear:'nurse',nopack:1},
 z1:{n:'일반 좀비',skin:'#93a88a',hair:'#3a3530',top:'#5a6070',top2:'#3a3e4a',pants:'#3a3a48',shoe:'#2a2622',zom:1,hs:'messy'},
 z2:{n:'스피드 좀비',skin:'#a3a890',hair:'#2a2622',top:'#7a3a3a',top2:'#4a2a2a',pants:'#3a4a6a',shoe:'#2a2622',zom:1,hs:'bald'},
 z3:{n:'비만 좀비',skin:'#b0a08a',hair:'#3a3530',top:'#c8c0a8',top2:'#8a8270',pants:'#3a4a6a',shoe:'#2a2622',zom:1,fat:1,hs:'bald'},
 z4:{n:'군인 좀비',skin:'#8aa080',hair:'#2a2622',top:'#5a6a3a',top2:'#465230',pants:'#4f5a34',shoe:'#2a2418',zom:1,gear:'helmet',hs:'short'},
 z5:{n:'보스 좀비',skin:'#7a6aa0',hair:'#4a2a5a',top:'#5a2a3a',top2:'#3a1a2a',pants:'#3a2a3a',shoe:'#2a1a22',zom:1,fat:1,boss:1,hs:'bald'}};
function make(look,dir,f){const W=22,H=32,id=new ImageData(W,H),d=id.data;const P=(x,y,c)=>{x|=0;y|=0;if(x<0||y<0||x>=W||y>=H)return;const i=(y*W+x)*4;d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];d[i+3]=255};
 const R=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)P(x+i,y+j,c)};
 const sk=C(look.skin),skS=dk(sk,.18),hr=C(look.hair),hrL=lt(hr,.22),hrD=dk(hr,.3),tp=C(look.top),tpD=dk(tp,.25),tpL=lt(tp,.18),t2=C(look.top2),pn=C(look.pants),pnD=dk(pn,.25),sh=C(look.shoe),pk=C(look.pack||'#5a4a3a'),pkD=dk(pk,.3),pkL=lt(pk,.2);
 const walk=[0,1,0,-1][f],bob=(f%2)?1:0,z=look.zom,fat=look.fat?2:0,hunch=z?1:0;
 const gun=!z&&!look.nopack,gunC=[46,48,54],gunL=[92,96,104],wood=[122,82,50];
 const top=1+bob+hunch;/* head top y */
 if(dir==0){/* ---------- facing down ---------- */
  if(!look.nopack){R(4-fat,14+bob,14+fat*2,8,pkD);}
  /* legs */const ly=22+bob,lh=6;R(7,ly,3,lh-(walk>0?1:0),pn);R(12,ly,3,lh-(walk<0?1:0),pn);R(7,ly,1,lh-1,pnD);R(12,ly,1,lh-1,pnD);
  R(6,ly+lh-(walk>0?1:0),4,2,sh);R(12,ly+lh-(walk<0?1:0),4,2,sh);
  /* torso */R(6-fat,14+bob,10+fat*2,9,tp);R(6-fat,14+bob,1,9,tpD);R(15+fat,14+bob,1,9,tpD);R(10,15+bob,2,7,t2);R(6-fat,21+bob,10+fat*2,1,tpD);if(fat)R(8,18+bob,6,3,lt(tp,.3));
  if(look.gear=='medic'||look.gear=='nurse'){R(10,16+bob,2,1,[200,40,40]);}
  /* arms */const as=z?0:walk;
  if(z){R(3-fat,14+bob,3,4,tp);R(16+fat,14+bob,3,4,tp);R(3-fat,18+bob,3,2,sk);R(16+fat,18+bob,3,2,sk)}
  else{R(4-fat,15+bob+as,2,6,tp);R(16+fat,15+bob-as,2,6,tp);R(4-fat,21+bob+as,2,2,sk);R(16+fat,21+bob-as,2,2,sk)}
  if(gun){for(let i=0;i<14;i++){P(3+i,22+bob-i*.45,gunC);P(3+i,23+bob-i*.45,i<4?wood:gunL)}}
  /* head */R(3,top,16,13,sk);R(3,top+9,16,4,skS);R(3,top,16,6,hr);R(3,top,2,10,hr);R(17,top,2,10,hr);
  for(let x=5;x<17;x+=2)P(x,top+6,hr);P(6,top+7,hr);P(13,top+7,hr);R(5,top+1,4,1,hrL);
  if(look.hs=='long'){R(2,top+3,2,13,hr);R(18,top+3,2,13,hr)}if(look.hs=='pony'){R(2,top+4,1,6,hr);R(19,top+4,1,6,hr)}if(look.hs=='bald'){R(3,top,16,5,sk);R(3,top,16,1,skS);R(3,top,2,8,skS);R(17,top,2,8,skS)}if(look.hs=='messy'){P(4,top-1,hr);P(9,top-1,hr);P(15,top-1,hr)}
  /* face */const ey=top+8;if(z){R(6,ey,2,2,[255,60,40]);R(13,ey,2,2,[255,60,40]);R(8,ey+3,5,1,[90,30,30]);P(9,ey+4,[160,30,30]);P(5,top+5,[120,40,40])}
  else{R(6,ey,2,3,OL);R(13,ey,2,3,OL);P(6,ey,[255,255,255]);P(13,ey,[255,255,255]);R(10,ey+3,2,1,dk(sk,.35));P(5,ey+2,lt([230,120,120],.3));P(16,ey+2,lt([230,120,120],.3))}
  if(look.gear=='shades'){R(5,ey,12,2,[20,22,28]);P(6,ey,[120,140,170]);P(13,ey,[120,140,170])}
  if(look.mask){R(6,ey+2,10,3,[80,84,92]);R(6,ey+2,10,1,[110,114,122])}
  if(look.gear=='cap'){const g=C(look.gearC);R(3,top-1,16,5,g);R(3,top+4,16,2,dk(g,.3));R(9,top,4,2,lt(g,.35))}
  if(look.gear=='hood'){R(2,top-1,18,6,tpD);R(2,top-1,3,13,tpD);R(17,top-1,3,13,tpD);R(4,top,14,1,tp)}
  if(look.gear=='helmet'){const g=[90,104,60];R(2,top-1,18,7,g);R(2,top+5,18,1,dk(g,.35));R(5,top,6,1,lt(g,.3))}
  if(look.gear=='medic'||look.gear=='nurse'){R(3,top-1,16,5,[240,240,244]);R(3,top+4,16,1,[200,200,210]);R(10,top,2,4,[214,46,46]);R(9,top+1,4,2,[214,46,46])}
  if(look.gear=='phones'){R(1,top+6,3,5,[236,236,240]);R(18,top+6,3,5,[236,236,240]);R(3,top-1,16,1,[236,236,240])}
  if(z){P(8,17+bob,[120,30,30]);P(9,18+bob,[150,30,30]);R(12,19+bob,2,2,dk(tp,.5))}}
 else if(dir==1){/* ---------- facing up (back) ---------- */
  const ly=22+bob,lh=6;R(7,ly,3,lh-(walk<0?1:0),pn);R(12,ly,3,lh-(walk>0?1:0),pn);R(6,ly+lh-(walk<0?1:0),4,2,sh);R(12,ly+lh-(walk>0?1:0),4,2,sh);
  R(6-fat,14+bob,10+fat*2,9,tp);R(6-fat,14+bob,1,9,tpD);R(15+fat,14+bob,1,9,tpD);
  if(z){R(3-fat,14+bob,3,4,tp);R(16+fat,14+bob,3,4,tp)}else{R(4-fat,15+bob-walk,2,6,tp);R(16+fat,15+bob+walk,2,6,tp);R(4-fat,21+bob-walk,2,2,sk);R(16+fat,21+bob+walk,2,2,sk)}
  if(!look.nopack){R(5,14+bob,12,9,pk);R(5,14+bob,12,2,pkL);R(5,22+bob,12,1,pkD);R(9,17+bob,4,3,pkD);R(10,18+bob,2,1,pkL)}
  if(gun){R(15,6+bob,2,12,gunC);R(15,6+bob,1,12,gunL)}
  R(3,top,16,12,hr);R(3,top,16,2,hrL);R(3,top+10,16,2,hrD);
  if(look.hs=='long')R(4,top+10,14,6,hr);if(look.hs=='pony'){R(9,top+9,4,8,hr);R(10,top+9,2,8,hrL)}if(look.hs=='bald'){R(3,top,16,12,sk);R(3,top+9,16,3,skS)}
  if(look.gear=='cap'){const g=C(look.gearC);R(3,top-1,16,6,g);R(8,top+5,6,1,dk(g,.4))}
  if(look.gear=='hood'){R(2,top-1,18,13,tpD);R(4,top,14,2,tp)}if(look.gear=='helmet'){const g=[90,104,60];R(2,top-1,18,8,g);R(5,top,8,1,lt(g,.3))}
  if(look.gear=='medic'||look.gear=='nurse'){R(3,top-1,16,5,[240,240,244])}if(look.gear=='phones'){R(1,top+6,3,5,[236,236,240]);R(3,top-1,16,1,[236,236,240])}
  R(3,top+12,16,1,skS)}
 else{/* ---------- facing right (side) ---------- */
  const ly=22+bob,lh=6;R(9-walk*2,ly,3,lh,pnD);R(9-walk*2,ly+lh,4,2,dk(sh,.2));R(10+walk*2,ly,3,lh,pn);R(10+walk*2,ly+lh,4,2,sh);
  if(!look.nopack){R(3,14+bob,5,8,pk);R(3,14+bob,5,2,pkL);R(3,21+bob,5,1,pkD)}
  R(7-fat,14+bob,8+fat*2,9,tp);R(7-fat,14+bob,1,9,tpD);R(7-fat,21+bob,8+fat*2,1,tpD);R(13+fat,15+bob,1,6,t2);
  if(z){R(12,15+bob,8,3,tp);R(19,15+bob,2,3,sk)}
  else if(gun){for(let i=0;i<11;i++)P(10+i,19+bob,gunC);for(let i=0;i<9;i++)P(12+i,18+bob,gunL);R(7,19+bob,4,2,wood);R(12,20+bob,2,2,gunC);R(11,17+bob,3,3,tp);R(14,18+bob,2,2,sk)}
  else{R(10,15+bob+walk,3,6,tp);R(10,21+bob+walk,3,2,sk)}
  R(4,top,15,12,sk);R(4,top+9,15,3,skS);R(4,top,15,5,hr);R(4,top,6,10,hr);R(5,top+1,5,1,hrL);P(12,top+5,hr);P(15,top+5,hr);
  if(look.hs=='long')R(3,top+3,5,13,hr);if(look.hs=='pony'){R(1,top+5,4,7,hr);R(1,top+5,4,1,hrL)}if(look.hs=='bald'){R(4,top,15,5,sk);R(4,top,6,10,skS)}
  P(19,top+8,sk);P(19,top+9,skS);const ey=top+7;
  if(z){R(15,ey,2,2,[255,60,40]);R(15,ey+4,3,1,[90,30,30])}else{R(15,ey,2,3,OL);P(15,ey,[255,255,255]);P(17,ey+4,dk(sk,.35))}
  if(look.gear=='shades')R(13,ey,6,2,[20,22,28]);if(look.mask)R(13,ey+2,6,3,[80,84,92]);
  if(look.gear=='cap'){const g=C(look.gearC);R(4,top-1,15,5,g);R(14,top+3,7,2,dk(g,.3))}
  if(look.gear=='hood'){R(3,top-1,14,6,tpD);R(3,top-1,6,13,tpD)}if(look.gear=='helmet'){const g=[90,104,60];R(3,top-1,17,7,g);R(3,top+5,17,1,dk(g,.35))}
  if(look.gear=='medic'||look.gear=='nurse'){R(4,top-1,15,5,[240,240,244]);R(10,top,2,3,[214,46,46]);R(9,top+1,4,1,[214,46,46])}if(look.gear=='phones'){R(7,top+5,4,5,[236,236,240]);R(8,top-1,2,6,[236,236,240])}}
 /* round off the head's corners so it reads as a head, not a box */
 const X=(x,y)=>{if(x<0||y<0||x>=W||y>=H)return;d[(y*W+x)*4+3]=0};const hx0=dir==2?4:3,hx1=18,cy=[top-1,top];
 for(const y of cy){X(hx0-1,y);X(hx0,y);X(hx1,y);X(hx1+1,y)}X(hx0,top+1);X(hx1,top+1);X(hx0-1,top+1);X(hx1+1,top+1);X(hx0,top+12);X(hx1,top+12);
 if(dir==1)for(let x=5;x<17;x+=3)for(let y=top+3;y<top+10;y++)if(d[(y*W+x)*4+3]&&look.hs!='bald'&&!look.gear)P(x,y,hrD);
 /* outline: every empty pixel touching the figure turns dark */
 const a=new Uint8Array(W*H);for(let i=0;i<W*H;i++)a[i]=d[i*4+3]?1:0;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(a[y*W+x])continue;if((x>0&&a[y*W+x-1])||(x<W-1&&a[y*W+x+1])||(y>0&&a[(y-1)*W+x])||(y<H-1&&a[(y+1)*W+x]))P(x,y,OL)}
 const c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').putImageData(id,0,0);return c}
const CACHE={};
window.CHAR={LIST:Object.entries(L).map(([k,v])=>[k,v.n,k[0]]),look:k=>L[k],
 frame(k,dir,f){const key=k+dir+f;return CACHE[key]||(CACHE[key]=make(L[k],dir,f))}};
})();
