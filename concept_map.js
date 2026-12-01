/* PROJECT LEGACY — hand-built pixel backgrounds for the concept sample, drawn in code after the concept sheet.
   World unit: 1 px. Tile T=32. Characters are ~46 px tall, so trees/buildings are sized to them.
   CMAP.build(key) → {w,h,ground,objs,lights,dark}
     ground: canvas of the floor
     objs:   [{x,y,c,ox,oy,solid:[x,y,w,h]|null,anim?}] — y is the foot line used for depth sorting */
(function(){
const T=32;
function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let R=rng(1);
const ri=(a,b)=>a+Math.floor(R()*(b-a+1));
function cnv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const q=c.getContext('2d');q.imageSmoothingEnabled=false;return[c,q]}
function hx(c){c=c.replace('#','');return[parseInt(c.substr(0,2),16),parseInt(c.substr(2,2),16),parseInt(c.substr(4,2),16)]}
function sh(c,k){const a=hx(c).map(v=>Math.max(0,Math.min(255,Math.round(k>0?v+(255-v)*k:v*(1+k)))));return'#'+a.map(v=>v.toString(16).padStart(2,'0')).join('')}
function F(q,x,y,w,h,c){q.fillStyle=c;q.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
const OL='#15171c';
/* fill a rect with speckled noise from a base colour (fast, per pixel) */
function tex(q,x,y,w,h,base,amp,spk,spkC){const id=q.getImageData(x,y,w,h),d=id.data,b=hx(base),s=spkC?hx(spkC):null;
 for(let i=0;i<w*h;i++){const n=(R()-.5)*amp;let r=b[0]+n,g=b[1]+n,bb=b[2]+n;if(s&&R()<spk){r=s[0]+n;g=s[1]+n;bb=s[2]+n}d[i*4]=r;d[i*4+1]=g;d[i*4+2]=bb;d[i*4+3]=255}q.putImageData(id,x,y)}
function blob(q,cx,cy,rx,ry,c){q.fillStyle=c;q.beginPath();q.ellipse(cx,cy,rx,ry,0,0,7);q.fill()}

/* ---------------- ground painters ---------------- */
function grass(q,x,y,w,h,dark){tex(q,x,y,w,h,dark?'#2f6026':'#3e7a2e',14,.08,dark?'#244c1d':'#2e6224');
 for(let i=0;i<w*h/26;i++){const px=x+R()*w|0,py=y+R()*h|0;F(q,px,py,1,2,R()<.5?'#5a9a3a':'#4c8a33')}
 for(let i=0;i<w*h/900;i++){const px=x+R()*w|0,py=y+R()*h|0;F(q,px,py,2,2,['#e8d86a','#e0e4ea','#d47ab0'][ri(0,2)])}}
function dirt(q,x,y,w,h){tex(q,x,y,w,h,'#8a6a44',16,.1,'#6f5234');for(let i=0;i<w*h/220;i++){const px=x+R()*w|0,py=y+R()*h|0;F(q,px,py,2,1,'#a8865a')}}
function asphalt(q,x,y,w,h){tex(q,x,y,w,h,'#3c3f46',12,.06,'#2f3238');
 for(let k=0;k<w*h/9000;k++){let px=x+R()*w,py=y+R()*h;for(let i=0;i<ri(8,22);i++){F(q,px,py,1,1,'#23252a');px+=R()*2-1;py+=R()*2-.6}}
 for(let k=0;k<w*h/30000;k++)blob(q,x+R()*w,y+R()*h,ri(4,9),ri(2,5),'#2b2d33aa')}
function sidewalk(q,x,y,w,h){tex(q,x,y,w,h,'#8e8a92',8,.05,'#7a7680');
 for(let yy=y;yy<y+h;yy+=12)F(q,x,yy,w,1,'#6c6971');for(let yy=y;yy<y+h;yy+=12)for(let xx=x+((yy/12|0)%2)*8;xx<x+w;xx+=16)F(q,xx,yy,1,12,'#6c6971');
 for(let i=0;i<w*h/1400;i++)F(q,x+R()*w,y+R()*h,ri(1,3),1,'#4f7d3a')}
function concrete(q,x,y,w,h,c){tex(q,x,y,w,h,c||'#6d7078',9,.05,'#5d6068');for(let yy=y;yy<y+h;yy+=T)F(q,x,yy,w,1,'#55585f');for(let xx=x;xx<x+w;xx+=T*2)F(q,xx,y,1,h,'#55585f');
 for(let k=0;k<w*h/12000;k++)blob(q,x+R()*w,y+R()*h,ri(5,12),ri(3,6),'#4a4d5466')}
function metal(q,x,y,w,h){tex(q,x,y,w,h,'#4a5058',8,.04,'#40454d');
 for(let yy=y;yy<y+h;yy+=T){F(q,x,yy,w,1,'#2e3238');F(q,x,yy+1,w,1,'#5c636c')}for(let xx=x;xx<x+w;xx+=T){F(q,xx,y,1,h,'#2e3238');F(q,xx+1,y,1,h,'#5c636c')}
 for(let yy=y+4;yy<y+h;yy+=T)for(let xx=x+4;xx<x+w;xx+=T){F(q,xx,yy,2,2,'#6a717a');F(q,xx+T-8,yy,2,2,'#6a717a');F(q,xx,yy+T-8,2,2,'#6a717a');F(q,xx+T-8,yy+T-8,2,2,'#6a717a')}}
function hazard(q,x,y,w,h){q.save();q.beginPath();q.rect(x,y,w,h);q.clip();F(q,x,y,w,h,'#d9a62a');q.fillStyle='#1e1f22';for(let i=-h;i<w;i+=12){q.beginPath();q.moveTo(x+i,y+h);q.lineTo(x+i+6,y+h);q.lineTo(x+i+6+h,y);q.lineTo(x+i+h,y);q.fill()}q.restore()}
function water(q,x,y,w,h){tex(q,x,y,w,h,'#2e6aa8',10,.06,'#285c94');for(let i=0;i<w*h/120;i++){const px=x+R()*w|0,py=y+R()*h|0;F(q,px,py,ri(3,7),1,R()<.7?'#5b9ad6':'#a9d6f2')}}
function layer(q,fn){const c=q.canvas,[t,tq]=cnv(c.width,c.height);fn(tq);q.drawImage(t,0,0)}
function path(q,pts,wd,fn){/* thick wobbly path: stamp circles, then texture via clip */q.save();q.beginPath();for(let i=0;i<pts.length-1;i++){const[a,b]=[pts[i],pts[i+1]],n=Math.hypot(b[0]-a[0],b[1]-a[1])/4;
 for(let k=0;k<=n;k++){const t=k/n,px=a[0]+(b[0]-a[0])*t,py=a[1]+(b[1]-a[1])*t,r=wd/2+Math.sin((px+py)*.05)*3;q.moveTo(px+r,py);q.arc(px,py,r,0,7)}}q.clip();layer(q,fn);q.restore()}

/* ---------------- object painters (return {c,ox,oy}) ---------------- */
function pine(s){const r_=pine0(s);r_.tree=1;return r_}
function pine0(s){s=s||1;const w=Math.round(46*s),h=Math.round(74*s);const[c,q]=cnv(w,h);const cx=w/2;
 F(q,cx-3,h-14*s,6,14*s,'#4a2f1c');F(q,cx-3,h-14*s,2,14*s,'#6b4429');
 const tiers=4;for(let i=0;i<tiers;i++){const ty=4*s+i*14*s,tw=(12+i*8)*s,th=22*s;
  q.fillStyle=OL;q.beginPath();q.moveTo(cx,ty-1);q.lineTo(cx-tw-1,ty+th+1);q.lineTo(cx+tw+1,ty+th+1);q.fill();
  q.fillStyle='#2c5e2a';q.beginPath();q.moveTo(cx,ty);q.lineTo(cx-tw,ty+th);q.lineTo(cx+tw,ty+th);q.fill();
  q.fillStyle='#3f7d33';q.beginPath();q.moveTo(cx,ty+1);q.lineTo(cx-tw+3,ty+th-1);q.lineTo(cx+2,ty+th-1);q.fill();
  for(let k=0;k<tw*2;k++)F(q,cx-tw*.6+R()*tw*.9,ty+th*.35+R()*th*.55,1,1,R()<.5?'#5f9e45':'#244f22');F(q,cx-tw+2,ty+th-2,tw*2-4,2,'#1f4520')}
 return{c,ox:w/2,oy:h-3}}
function bush(){const[c,q]=cnv(28,20);blob(q,14,12,13,8,OL);blob(q,14,11,12,7,'#2f6a2b');blob(q,11,9,7,4,'#4a8c38');for(let i=0;i<10;i++)F(q,4+R()*20,6+R()*10,1,1,'#69a84a');return{c,ox:14,oy:18}}
function rock(s){const w=18*s|0,h=12*s|0;const[c,q]=cnv(w+2,h+2);blob(q,w/2+1,h/2+1,w/2,h/2,OL);blob(q,w/2+1,h/2,w/2-1,h/2-1,'#7b7f86');blob(q,w/2-1,h/2-2,w/3,h/4,'#9a9ea5');return{c,ox:w/2,oy:h}}
function log(){const[c,q]=cnv(36,12);F(q,2,2,32,8,OL);F(q,3,3,30,6,'#6b4429');F(q,3,3,30,2,'#87593a');blob(q,33,6,4,4,'#b08a5a');blob(q,33,6,2,2,'#7a5a3a');return{c,ox:18,oy:10}}
function crate(){const[c,q]=cnv(20,22);F(q,0,0,20,22,OL);F(q,1,1,18,8,'#b38a52');F(q,1,9,18,12,'#8c6638');F(q,1,9,18,1,'#5f4424');F(q,3,11,1,9,'#6b4c2a');F(q,16,11,1,9,'#6b4c2a');F(q,3,14,14,1,'#6b4c2a');return{c,ox:10,oy:21}}
function barrel(col){const[c,q]=cnv(16,22);F(q,1,3,14,18,OL);F(q,2,4,12,16,col);F(q,2,4,3,16,sh(col,.25));F(q,2,9,12,1,sh(col,-.4));F(q,2,15,12,1,sh(col,-.4));blob(q,8,4,6,3,OL);blob(q,8,4,5,2,sh(col,.15));return{c,ox:8,oy:21}}
function sandbags(n){const w=n*14+4;const[c,q]=cnv(w,20);for(let r=0;r<2;r++)for(let i=0;i<n-r;i++){const x=2+i*14+r*7,y=10-r*8;blob(q,x+7,y+5,8,5,OL);blob(q,x+7,y+4,7,4,'#a8935e');F(q,x+3,y+2,6,1,'#c4ad74')}return{c,ox:w/2,oy:18}}
function car(kind,vert){const P={civ:['#8d97a6','#b7c0cc'],taxi:['#d9b13b','#efd06a'],police:['#e6e8ec','#ffffff'],army:['#58663a','#6f7f48'],blue:['#3f6ea8','#5d8cc4'],red:['#9c3a32','#bf5248'],truck:['#4f5c34','#6a7843']}[kind];
 const L=kind=='truck'?92:66,W=kind=='truck'?40:34;const[c0,q]=cnv(W,L);
 F(q,1,2,W-2,L-4,OL);F(q,2,3,W-4,L-6,P[0]);F(q,3,4,3,L-8,P[1]);
 if(kind=='truck'){F(q,3,4,W-6,22,P[1]);F(q,5,8,W-10,7,'#22303e');F(q,4,30,W-8,L-36,'#6b7350');for(let y=34;y<L-6;y+=6)F(q,4,y,W-8,1,'#535a3c')}
 else{F(q,5,12,W-10,9,'#22303e');F(q,7,13,6,3,'#5c7896');F(q,5,L-20,W-10,7,'#22303e');F(q,5,24,W-10,L-46,P[1]);F(q,6,25,W-12,1,'#ffffff55')}
 F(q,4,2,6,2,'#f4e7a0');F(q,W-10,2,6,2,'#f4e7a0');F(q,4,L-4,6,2,'#b8322a');F(q,W-10,L-4,6,2,'#b8322a');
 if(kind=='police'){F(q,5,24,W/2-5,4,'#d8332b');F(q,W/2,24,W/2-5,4,'#2a62d6');F(q,2,30,W-4,8,'#1b1d22')}
 for(let i=0;i<14;i++)F(q,2+R()*(W-4),3+R()*(L-6),1,1,'#5a4a3a');
 if(!vert){const[c,q2]=cnv(L,W);q2.translate(L,0);q2.rotate(Math.PI/2);q2.drawImage(c0,0,0);return{c,ox:L/2,oy:W-2,car:1}}
 return{c:c0,ox:W/2,oy:L-2,car:1}}
/* building in 3/4 view: roof (top) W×D, front wall height Hf */
function building(o){const W=o.w,D=o.d,H=o.h,[c,q]=cnv(W,D+H);const roof=o.roof||'#6c6f79',wall=o.wall||'#5b6787';
 F(q,0,0,W,D+H,OL);F(q,1,1,W-2,D-1,sh(roof,-.25));F(q,4,4,W-8,D-7,roof);tex(q,4,4,W-8,D-7,roof,10,.05,sh(roof,-.15));F(q,1,1,W-2,1,sh(roof,.25));
 /* roof clutter */for(let i=0;i<(o.ac??3);i++){const x=ri(8,W-28),y=ri(7,Math.max(8,D-22));F(q,x,y,18,14,OL);F(q,x+1,y+1,16,12,'#a3a7ae');blob(q,x+9,y+7,5,5,'#5e626a');F(q,x+5,y+6,8,1,'#2f3237');F(q,x+1,y+12,16,1,'#7d8189')}
 if(o.tank){blob(q,W-22,D/2,10,10,OL);blob(q,W-22,D/2,9,9,'#8b6a4a');blob(q,W-24,D/2-2,5,5,'#a8835e')}
 for(let i=0;i<4;i++)F(q,ri(6,W-10),ri(6,D-8),ri(2,5),ri(2,4),sh(roof,-.3)+'aa');
 /* wall */const wy=D;F(q,1,wy,W-2,H-1,wall);tex(q,1,wy,W-2,H-1,wall,8,.04,sh(wall,-.12));F(q,1,wy,W-2,3,sh(wall,-.45));
 if(o.store){const sy=wy+6;F(q,1,sy,W-2,8,'#e9edf2');F(q,1,sy+2,W-2,2,'#d23a32');F(q,1,sy+5,W-2,2,'#3a62c8');F(q,W/2-11,sy-3,22,13,OL);F(q,W/2-10,sy-2,20,11,'#d23a32');
  q.fillStyle='#fff';q.font='bold 9px monospace';q.textAlign='center';q.fillText('24',W/2,sy+7);
  F(q,6,sy+12,W-12,H-24,'#1e2a3a');for(let x=8;x<W-8;x+=14){F(q,x,sy+13,12,H-27,'#4f86b8');F(q,x+1,sy+14,3,H-30,'#9cc8ea');F(q,x+6,sy+20,5,4,'#e6c15a')}F(q,W/2-7,wy+H-18,14,17,'#152030')}
 else{const fl=Math.max(1,Math.floor((H-14)/20));for(let f=0;f<fl;f++){const y=wy+7+f*20;for(let x=6;x<W-14;x+=16){const br=R()<.15;F(q,x,y,10,12,OL);F(q,x+1,y+1,8,10,br?'#2a2d33':R()<.18?'#e6c86a':'#2d3d5a');if(!br)F(q,x+2,y+2,2,4,'#7fa8d4');if(br)F(q,x+1,y+5,8,2,'#7a5a3a')}F(q,1,y+16,W-2,1,sh(wall,-.25))}
  const dx=o.door??W/2-8;F(q,dx,wy+H-20,16,19,OL);F(q,dx+1,wy+H-19,14,18,'#3a2c22');F(q,dx+1,wy+H-19,14,2,'#6a5038');if(o.awn){F(q,dx-6,wy+H-24,28,5,o.awn);for(let x=dx-6;x<dx+22;x+=4)F(q,x,wy+H-24,2,5,'#e9edf2')}}
 F(q,1,wy+H-3,W-2,2,sh(wall,-.5));
 return{c,ox:W/2,oy:D+H-1,solid:[-W/2+2,-(D+H)+8,W-4,D+H-8],roofD:D,bld:1}}
function cabin(){const W=104,D=44,H=40,[c,q]=cnv(W,D+H);F(q,0,0,W,D+H,OL);
 /* slate roof, gable seen from the front */for(let y=1;y<D;y++){const k=y/D;F(q,1,y,W-2,1,sh('#4b5878',-.2+k*.25))}for(let y=4;y<D;y+=5)for(let x=(y%10?0:6)+1;x<W-1;x+=12)F(q,x,y,1,4,'#2f3850');F(q,W/2-1,1,2,D-1,'#69769a');F(q,70,4,10,14,'#6a4a3a');F(q,70,4,10,3,'#8a6a5a');
 for(let y=D;y<D+H-1;y+=6){F(q,1,y,W-2,5,'#7a5234');F(q,1,y,W-2,1,'#9a6c46');F(q,1,y+5,W-2,1,'#4d321e')}
 F(q,W/2-8,D+H-24,16,23,OL);F(q,W/2-7,D+H-23,14,22,'#3b271a');[14,W-30].forEach(x=>{F(q,x,D+10,16,13,OL);F(q,x+1,D+11,14,11,'#e2b85a');F(q,x+7,D+11,1,11,OL);F(q,x+1,D+16,14,1,OL)});
 return{c,ox:W/2,oy:D+H-1,solid:[-W/2+2,-(D+H)+10,W-4,D+H-10]}}
function tent(){const[c,q]=cnv(64,46);q.fillStyle=OL;q.beginPath();q.moveTo(32,1);q.lineTo(63,44);q.lineTo(1,44);q.fill();q.fillStyle='#b9945a';q.beginPath();q.moveTo(32,3);q.lineTo(61,43);q.lineTo(3,43);q.fill();
 q.fillStyle='#d4b07a';q.beginPath();q.moveTo(32,3);q.lineTo(14,43);q.lineTo(3,43);q.fill();q.fillStyle='#2a1e14';q.beginPath();q.moveTo(32,16);q.lineTo(42,43);q.lineTo(22,43);q.fill();return{c,ox:32,oy:44,solid:[-28,-18,56,16]}}
function tower(){const W=50,H=120,[c,q]=cnv(W,H);const L='#6b4429';
 for(const x of[8,38]){F(q,x,40,5,H-40,OL);F(q,x+1,40,3,H-41,L)}for(let y=50;y<H-8;y+=22){q.strokeStyle='#4a2f1c';q.lineWidth=2;q.beginPath();q.moveTo(10,y);q.lineTo(40,y+20);q.moveTo(40,y);q.lineTo(10,y+20);q.stroke()}
 F(q,2,30,W-4,12,OL);F(q,3,31,W-6,10,'#8a5a36');F(q,6,10,W-12,22,OL);F(q,7,11,W-14,20,'#7a5234');F(q,10,15,W-20,8,'#1e2430');F(q,0,2,W,10,OL);F(q,1,3,W-2,8,'#4b5878');F(q,1,3,W-2,2,'#69769a');
 return{c,ox:W/2,oy:H-1,solid:[-18,-10,36,10]}}
function fence(len,vert,kind){/* chain-link (army/city) or wooden (forest) */const W=vert?8:len,H=vert?len+24:26,[c,q]=cnv(W,H);
 if(kind=='wood'){if(vert){F(q,2,0,4,H,OL);F(q,3,0,2,H,'#7a5234')}else{for(let x=0;x<W;x+=12){F(q,x,2,4,24,OL);F(q,x+1,3,2,22,'#7a5234')}F(q,0,8,W,3,'#8a5a36');F(q,0,17,W,3,'#8a5a36')}return{c,ox:vert?4:0,oy:H-1,solid:vert?[-4,-H+20,8,H-20]:[0,-8,W,8]}}
 if(vert){F(q,2,0,4,H,'#5c6068');for(let y=0;y<H;y+=16)F(q,1,y,6,3,'#2e3036')}
 else{for(let y=4;y<24;y+=3)for(let x=(y%6?0:1);x<W;x+=3)F(q,x,y,1,1,'#9aa0a8aa');F(q,0,3,W,2,'#7c828a');for(let x=0;x<W;x+=24){F(q,x,0,3,26,OL);F(q,x+1,1,1,24,'#8c929a')}F(q,0,0,W,1,'#b0b5bc')}
 return{c,ox:vert?4:0,oy:H-1,solid:vert?[-4,-H+20,8,H-20]:[0,-8,W,8]}}
function hangar(){const W=200,D=70,H=84,[c,q]=cnv(W,D+H);
 for(let x=0;x<W;x++){const k=Math.sin(x/W*Math.PI);F(q,x,0,1,D,sh('#56628a',-.35+k*.45));if(x%14==0)F(q,x,0,1,D,'#2a3048')}F(q,0,0,W,1,OL);
 /* arched front */q.fillStyle=OL;q.beginPath();q.moveTo(0,D+H);q.lineTo(0,D+20);q.quadraticCurveTo(W/2,D-36,W,D+20);q.lineTo(W,D+H);q.fill();
 q.fillStyle='#4a5576';q.beginPath();q.moveTo(2,D+H-1);q.lineTo(2,D+21);q.quadraticCurveTo(W/2,D-33,W-2,D+21);q.lineTo(W-2,D+H-1);q.fill();
 F(q,40,D+20,W-80,H-21,OL);F(q,42,D+22,W-84,H-24,'#2b3040');for(let y=D+26;y<D+H-2;y+=6)F(q,42,y,W-84,1,'#3e4558');F(q,W/2-1,D+22,2,H-24,'#1c2030');
 F(q,W/2-14,D+6,28,10,'#d9dde4');q.fillStyle='#2a3048';q.font='bold 8px monospace';q.textAlign='center';q.fillText('H-01',W/2,D+14);
 return{c,ox:W/2,oy:D+H-1,solid:[-W/2+4,-(D+H)+20,W-8,D+H-20]}}
function heli(){const[c,q]=cnv(130,130);q.translate(65,65);q.rotate(-.5);blob(q,0,0,15,30,OL);blob(q,0,-2,13,28,'#556340');blob(q,-4,-8,6,14,'#6f7f52');blob(q,0,-22,9,7,'#1e2a36');F(q,-3,24,6,40,OL);F(q,-2,25,4,38,'#556340');F(q,-10,58,20,4,'#3e4a2e');
 return{c,ox:65,oy:90,solid:[-20,-50,40,40],rotor:true}}
function dish(){const[c,q]=cnv(44,64);F(q,20,30,4,34,OL);F(q,21,30,2,33,'#8c929a');blob(q,22,22,20,16,OL);blob(q,22,21,18,14,'#d9dde4');blob(q,18,18,9,6,'#f2f4f7');blob(q,22,22,3,3,'#5c6068');return{c,ox:22,oy:63,solid:[-8,-8,16,8]}}
function tankw(){const[c,q]=cnv(56,64);F(q,4,20,48,42,OL);F(q,5,21,46,40,'#c9ccd2');F(q,5,21,10,40,'#e4e6ea');F(q,40,21,11,40,'#9da1a8');blob(q,28,20,24,12,OL);blob(q,28,19,23,11,'#e4e6ea');F(q,44,24,3,36,'#6c7078');for(let y=26;y<60;y+=4)F(q,43,y,5,1,'#4a4d54');return{c,ox:28,oy:62,solid:[-24,-30,48,30]}}
function campfire(){const[c,q]=cnv(44,30);for(let i=0;i<9;i++){const a=i/9*6.28;blob(q,22+Math.cos(a)*16,16+Math.sin(a)*9,5,4,OL);blob(q,22+Math.cos(a)*16,15+Math.sin(a)*9,4,3,'#8a8e96')}F(q,14,14,16,3,'#5a3a22');F(q,18,12,3,8,'#6b4429');return{c,ox:22,oy:24,solid:[-14,-8,28,8],fire:true}}
function locker(){const[c,q]=cnv(40,44);F(q,0,0,40,44,OL);for(let x=1;x<39;x+=13){F(q,x,1,12,42,'#56657a');F(q,x+1,4,10,1,'#2e3644');F(q,x+1,7,10,1,'#2e3644');F(q,x+9,20,2,4,'#a8b0bc')}return{c,ox:20,oy:43,solid:[-20,-14,40,14]}}
function gen(){const[c,q]=cnv(56,40);F(q,0,6,56,34,OL);F(q,1,7,54,32,'#5f6b3f');F(q,1,7,54,6,'#76844e');for(let x=6;x<50;x+=5)F(q,x,16,2,16,'#3c4428');F(q,44,0,8,10,'#3a3d44');return{c,ox:28,oy:39,solid:[-28,-20,56,20]}}
function console1(){const[c,q]=cnv(64,36);F(q,0,0,64,36,OL);F(q,1,1,62,18,'#2c3440');for(let x=4;x<60;x+=20){F(q,x,3,16,12,'#0f1a28');F(q,x+1,4,14,10,'#2f78c8');F(q,x+2,6,8,1,'#9fd4ff');F(q,x+2,9,11,1,'#5fb0f0')}F(q,1,19,62,16,'#4a525e');for(let x=6;x<58;x+=6)F(q,x,24,3,2,['#e04a3a','#4ac86a','#e6c14a'][x%3]);return{c,ox:32,oy:35,solid:[-32,-14,64,14],glow:'#5fb0f0'}}
/* a block of bunker wall: dark top with pipes + steel front face */
function bwall(W,D){const H=34,[c,q]=cnv(W,D+H);F(q,0,0,W,D+H,OL);F(q,1,1,W-2,D-1,'#23272e');for(let y=4;y<D-3;y+=9){F(q,2,y,W-4,4,'#3c434d');F(q,2,y,W-4,1,'#5a636e')}
 F(q,1,D,W-2,H-1,'#3d434c');for(let x=1;x<W-1;x+=24){F(q,x,D,1,H,'#2a2e35');F(q,x+2,D+4,2,2,'#6a717a');F(q,x+2,D+H-7,2,2,'#6a717a')}F(q,1,D,W-2,2,'#596069');F(q,1,D+H-4,W-2,3,'#23272e');
 return{c,ox:0,oy:D+H-1,solid:[0,-(D+H)+6,W,D+H-6]}}
function vault(){const[c,q]=cnv(90,80);blob(q,45,40,40,38,OL);blob(q,45,40,37,35,'#8a929c');blob(q,45,40,28,26,'#6a727c');blob(q,45,40,26,24,'#a6aeb8');blob(q,45,40,8,8,'#3d434c');
 q.strokeStyle='#4a5058';q.lineWidth=3;for(let i=0;i<6;i++){const a=i/6*6.28;q.beginPath();q.moveTo(45+Math.cos(a)*9,40+Math.sin(a)*9);q.lineTo(45+Math.cos(a)*22,40+Math.sin(a)*22);q.stroke()}
 for(let i=0;i<12;i++){const a=i/12*6.28;F(q,45+Math.cos(a)*32-1,40+Math.sin(a)*32-1,3,3,'#4a5058')}return{c,ox:45,oy:79}}
function hpad(q,cx,cy){blob(q,cx,cy,46,46,'#5b5e65');blob(q,cx,cy,42,42,'#e9ecf0');blob(q,cx,cy,39,39,'#5b5e65');F(q,cx-16,cy-20,7,40,'#e9ecf0');F(q,cx+9,cy-20,7,40,'#e9ecf0');F(q,cx-9,cy-3,18,7,'#e9ecf0')}

/* ---------------- zones ---------------- */
function put(objs,o,x,y){objs.push({...o,x,y})}
function scatter(objs,n,w,h,avoid,mk){let k=0,tries=0;while(k<n&&tries++<n*30){const x=20+R()*(w-40),y=40+R()*(h-50);if(avoid(x,y))continue;if(objs.some(o=>Math.abs(o.x-x)<26&&Math.abs(o.y-y)<18))continue;put(objs,mk(),x,y);k++}}
const Z={};
Z.city=function(){R=rng(11);const w=T*40,h=T*30,[g,q]=cnv(w,h),objs=[],lights=[];
 sidewalk(q,0,0,w,h);const rx=T*15,ry=T*16,rw=T*5;
 asphalt(q,0,ry,w,rw);asphalt(q,rx,0,rw,h);
 /* lane lines */for(let x=0;x<w;x+=28)if(x<rx-6||x>rx+rw+6)F(q,x,ry+rw/2-1,16,3,'#d9b13b');for(let y=0;y<h;y+=28)if(y<ry-6||y>ry+rw+6)F(q,rx+rw/2-1,y,3,16,'#d9b13b');
 F(q,0,ry+2,w,2,'#cfd3d8');F(q,0,ry+rw-4,w,2,'#cfd3d8');F(q,rx+2,0,2,h,'#cfd3d8');F(q,rx+rw-4,0,2,h,'#cfd3d8');F(q,rx,ry,rw,rw,'#3c3f46');tex(q,rx,ry,rw,rw,'#3c3f46',12,.06,'#2f3238');
 for(let i=0;i<7;i++){F(q,rx-30,ry+8+i*20,26,10,'#d6d9de');F(q,rx+rw+4,ry+8+i*20,26,10,'#d6d9de');F(q,rx+8+i*20,ry-30,10,26,'#d6d9de');F(q,rx+8+i*20,ry+rw+4,10,26,'#d6d9de')}
 /* curbs */F(q,0,ry-2,rx,2,'#55585f');F(q,rx+rw,ry-2,w,2,'#55585f');F(q,0,ry+rw,rx,2,'#55585f');F(q,rx+rw,ry+rw,w,2,'#55585f');F(q,rx-2,0,2,ry,'#55585f');F(q,rx+rw,0,2,ry,'#55585f');F(q,rx-2,ry+rw,2,h,'#55585f');F(q,rx+rw,ry+rw,2,h,'#55585f');
 /* buildings */
 put(objs,building({w:150,d:58,h:62,store:1,roof:'#6e7280',wall:'#e2e4e8',ac:2}),rx+rw+20+75,ry-24);lights.push([rx+rw+95,ry-40,70,'#ffe6a0']);
 put(objs,building({w:130,d:70,h:86,roof:'#666a75',wall:'#5b6787',tank:1}),rx-150,ry-30);
 put(objs,building({w:100,d:60,h:66,roof:'#77736c',wall:'#a8927a',awn:'#c84a3a'}),rx-310,ry-40);
 put(objs,building({w:120,d:70,h:104,roof:'#6c6f79',wall:'#c8b8a0'}),rx+rw+260,ry-60);
 put(objs,building({w:140,d:64,h:70,roof:'#5f636e',wall:'#6e7a96'}),rx-200,h-30);
 put(objs,building({w:110,d:56,h:60,roof:'#72767f',wall:'#b79a86',awn:'#3a8a5a'}),rx+rw+120,h-40);
 put(objs,building({w:96,d:60,h:84,roof:'#666a75',wall:'#8a94a8'}),rx+rw+300,h-36);
 put(objs,building({w:120,d:60,h:60,roof:'#6c6f79',wall:'#9aa3b6'}),rx-140,ry-260);
 put(objs,building({w:130,d:66,h:92,roof:'#6a6c74',wall:'#b2a48e'}),rx+rw+90,ry-250);
 /* trees along the sidewalks + cars + junk */
 for(const[x,y]of[[rx-40,ry-12],[rx+rw+40,ry+rw+40],[rx-60,ry+rw+44],[60,ry-14],[w-60,ry-14],[200,ry+rw+40],[w-200,ry+rw+44],[rx-36,120],[rx+rw+36,200],[rx-36,h-120]])put(objs,pine(.85),x,y);
 put(objs,car('taxi',0),220,ry+rw-14);put(objs,car('civ',0),w-220,ry+24);put(objs,car('police',1),rx+rw-20,ry-90);put(objs,car('blue',0),rx+rw+190,ry+rw-12);put(objs,car('red',1),rx+22,ry+rw+150);put(objs,car('civ',1),rx+22,90);
 for(const[x,y]of[[rx-60,ry+rw+20],[rx+rw+70,ry-8],[400,ry-6]])put(objs,barrel(['#b8322a','#2f5fa8','#5f6b3f'][ri(0,2)]),x,y);
 put(objs,crate(),rx+rw+40,ry+rw+16);put(objs,crate(),rx+rw+58,ry+rw+20);put(objs,sandbags(4),rx-80,ry+rw+70);
 return{w,h,ground:g,objs,lights,start:[rx+rw/2,ry+rw+60],dark:0}};
Z.forest=function(){R=rng(22);const w=T*40,h=T*30,[g,q]=cnv(w,h),objs=[],lights=[];grass(q,0,0,w,h);
 const rvx=w-150;water(q,rvx,0,90,h);for(let y=0;y<h;y++){const e=Math.sin(y*.04)*6;F(q,rvx-4+e,y,6,1,'#5a5a52');F(q,rvx+88+e,y,6,1,'#5a5a52')}
 /* waterfall at the top */for(let y=0;y<70;y++)for(let x=rvx+20;x<rvx+70;x+=3)F(q,x+(y%2),y,2,1,R()<.5?'#d8eefa':'#7fb8e6');blob(q,rvx+45,72,34,10,'#bfe0f5aa');
 const P1=[[0,h*.55],[200,h*.5],[420,h*.52],[600,h*.45],[800,h*.5],[rvx-10,h*.52]],P2=[[560,h],[560,h*.75],[600,h*.48],[620,h*.2],[640,0]];
 path(q,P1,48,t=>dirt(t,0,0,w,h));path(q,P2,40,t=>dirt(t,0,0,w,h));
 /* clearing */q.save();q.beginPath();q.ellipse(600,h*.46,118,66,0,0,7);q.clip();layer(q,t=>dirt(t,520,h*.46-70|0,170,140));q.restore();
 /* bridge */const by=h*.52;F(q,rvx-12,by-26,114,52,OL);for(let x=rvx-10;x<rvx+100;x+=8){F(q,x,by-24,7,48,'#8a5a36');F(q,x,by-24,7,2,'#a8784e')}F(q,rvx-12,by-30,114,4,'#5a3a22');F(q,rvx-12,by+24,114,4,'#5a3a22');
 put(objs,campfire(),600,h*.46+14);lights.push([600,h*.46,120,'#ffb050']);
 put(objs,cabin(),440,h*.46-30);put(objs,tent(),720,h*.46+10);put(objs,tower(),760,h*.46-80);put(objs,cabin(),520,h-30);
 put(objs,log(),560,h*.46+40);put(objs,log(),650,h*.46+46);put(objs,crate(),700,h*.46-40);put(objs,crate(),716,h*.46-36);put(objs,barrel('#5f6b3f'),730,h*.46-30);
 put(objs,car('civ',0),160,h*.55+6);
 for(let x=rvx-60;x<rvx;x+=1){}
 const onPath=(x,y)=>{if(x>rvx-20&&x<rvx+100)return 1;if(Math.hypot((x-600)/140,(y-h*.46)/86)<1)return 1;const near=(P)=>P.some((p,i)=>i<P.length-1&&segD(x,y,p,P[i+1])<40);return near(P1)||near(P2)};
 scatter(objs,170,w,h,onPath,()=>R()<.8?pine(.85+R()*.4):bush());scatter(objs,26,w,h,(x,y)=>x>rvx-20&&x<rvx+100,()=>R()<.6?rock(.8+R()*.6):bush());
 for(let x=360;x<470;x+=12)put(objs,fence(12,0,'wood'),x,h*.46+56);
 return{w,h,ground:g,objs,lights,start:[560,h*.6],dark:0,water:[rvx,0,90,h],bridge:[rvx-12,by-26,114,52]}};
function segD(x,y,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t)}
Z.army=function(){R=rng(33);const w=T*40,h=T*30,[g,q]=cnv(w,h),objs=[],lights=[];grass(q,0,0,w,h,1);concrete(q,40,60,w-80,h-100);
 asphalt(q,w/2-60,h-60,120,60);asphalt(q,60,h/2-30,w-120,60);for(let x=80;x<w-80;x+=30)F(q,x,h/2-1,16,3,'#d9b13b');
 hpad(q,w-230,h/2+130);hazard(q,w/2-120,190,240,8);
 for(let x=40;x<w-40;x+=96)put(objs,fence(96,0),x,60);for(let x=40;x<w/2-60;x+=96)put(objs,fence(Math.min(96,w/2-60-x),0),x,h-40);for(let x=w/2+60;x<w-40;x+=96)put(objs,fence(Math.min(96,w-40-x),0),x,h-40);
 put(objs,fence(h-100,1),40,h-40);put(objs,fence(h-100,1),w-40,h-40);
 put(objs,tower(),70,90);put(objs,tower(),w-70,90);put(objs,tower(),w/2-90,h-30);put(objs,tower(),w/2+90,h-30);
 put(objs,hangar(),w/2,190);
 put(objs,building({w:150,d:56,h:52,roof:'#4f5f8a',wall:'#d8c4a2',ac:2}),230,220);put(objs,building({w:150,d:56,h:52,roof:'#4f5f8a',wall:'#d8c4a2',ac:2}),230,h-110);
 put(objs,building({w:110,d:50,h:46,roof:'#3f6fa8',wall:'#c9ccd2',ac:1}),w-200,250);
 put(objs,heli(),w-230,h/2+170);put(objs,dish(),130,160);put(objs,tankw(),110,h/2+150);put(objs,tankw(),170,h/2+150);
 put(objs,car('truck',1),w/2-150,h/2+130);put(objs,car('army',1),w/2-90,h/2+110);put(objs,car('army',0),w/2+40,h/2+90);
 put(objs,sandbags(5),w/2,h-90);put(objs,sandbags(3),w/2-140,h/2-50);put(objs,sandbags(3),w/2+150,h/2-50);
 for(let i=0;i<6;i++)put(objs,crate(),w/2+140+(i%3)*20,h/2+160+(i/3|0)*16);for(let i=0;i<4;i++)put(objs,barrel('#5f6b3f'),330+i*16,h/2+170);
 scatter(objs,30,w,h,(x,y)=>x>36&&x<w-36&&y>50&&y<h-30,()=>R()<.7?pine(.9):bush());
 return{w,h,ground:g,objs,lights,start:[w/2,h-90],dark:0}};
Z.bunker=function(){R=rng(44);const w=T*36,h=T*26,[g,q]=cnv(w,h),objs=[],lights=[];metal(q,0,0,w,h);
 F(q,w/2-40,0,80,h,'#40454d');tex(q,w/2-40,0,80,h,'#454a52',8,.04,'#3b4047');F(q,w/2-36,0,3,h,'#d9a62a');F(q,w/2+33,0,3,h,'#d9a62a');F(q,0,h/2-36,w,72,'#454a52');F(q,0,h/2-32,w,3,'#d9a62a');F(q,0,h/2+29,w,3,'#d9a62a');
 hazard(q,w/2-40,150,80,8);hpad(q,w-150,h-120);
 for(let i=0;i<14;i++){const x=ri(40,w-80),y=ri(60,h-60);F(q,x,y,24,16,'#26292f');for(let k=2;k<24;k+=4)F(q,x+k,y+2,2,12,'#3a3f47')}
 for(let i=0;i<10;i++){let x=ri(30,w-30),y=ri(60,h-60);for(let k=0;k<60;k++){F(q,x,y,2,2,'#1c1e22');x+=R()*3-1.2;y+=R()*2-.5}}
 for(let i=0;i<16;i++)blob(q,ri(20,w-20),ri(50,h-30),ri(6,14),ri(3,7),R()<.3?'#5a2a2244':'#1e202544');
 /* walls: outer + room dividers (gaps = doors) */
 const W=(x,y,ww,dd)=>put(objs,bwall(ww,dd),x,y+dd+33);
 W(0,0,w,44);W(0,h-40,w/2-60,40);W(w/2+60,h-40,w/2-60,40);
 W(0,44,24,h/2-80-44);W(w-24,44,24,h/2-80-44);W(0,h/2+44,24,h-40-(h/2+44)-34);W(w-24,h/2+44,24,h-40-(h/2+44)-34);
 W(24,h/2-90,w/2-90,22);W(w/2+66,h/2-90,w/2-90,22);W(24,h/2+70,w/2-100,22);W(w/2+66,h/2+70,120,22);
 W(w/2-66,44,22,h/2-90-44-34);W(w/2+44,44,22,h/2-90-44-34);
 put(objs,vault(),w/2,80+40);lights.push([w/2,90,90,'#9fd4ff']);
 put(objs,console1(),160,150);put(objs,console1(),240,150);lights.push([200,140,90,'#5fb0f0']);
 put(objs,locker(),w-240,140);put(objs,locker(),w-196,140);put(objs,locker(),w-152,140);for(let i=0;i<4;i++)put(objs,crate(),w-260+i*22,200);
 put(objs,gen(),130,h-120);put(objs,gen(),200,h-120);lights.push([165,h-150,80,'#ff5040']);lights.push([w/2,h/2,120,'#e8eef8']);
 put(objs,car('army',0),w-330,h-90);for(let i=0;i<5;i++)put(objs,barrel(['#b8322a','#5f6b3f'][i%2]),300+i*16,h-80);
 lights.push([w-150,h-120,90,'#e8eef8']);for(const x of[120,w/2-120,w/2+120,w-120])lights.push([x,70,46,'#ff3a2a']);
 return{w,h,ground:g,objs,lights,start:[w/2,h/2+10],dark:.45,noShadow:1}};

/* ================= closer to the concept sheet: richer trees, grass, roofs and street clutter =================
   (these definitions replace the plainer ones above; the zone layouts stay the same) */
function blobsImg(w,h,blobs,pal,ol,hi){const id=new ImageData(w,h),d=id.data;const put=(x,y,c)=>{if(x<0||y<0||x>=w||y>=h)return;const i=(y*w+x)*4;d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];d[i+3]=255};
 const P=pal.map(hx),O=hx(ol),HI=hi?hx(hi):null;
 for(const[cx,cy,r,ry]of blobs){const yr=r*(ry||1);for(let y=Math.floor(cy-yr-1);y<=cy+yr+1;y++)for(let x=Math.floor(cx-r-1);x<=cx+r+1;x++){const dx=(x+.5-cx)/r,dy=(y+.5-cy)/yr,dd=Math.hypot(dx,dy);if(dd>1)continue;
  if(dd>1-1.25/r){put(x,y,O);continue}let l=.58-(dx*.42+dy*.6)*.62+(R()-.5)*.28;const k=Math.max(0,Math.min(P.length-1,Math.floor(l*P.length)));put(x,y,HI&&l>.92&&R()<.5?HI:P[k])}}
 return id}
const TREEP=[['#16391f','#215a2a','#2f7a33','#4a9a3c'],['#173a26','#1f5434','#2c7040','#46904a'],['#1d3a1a','#2c5a22','#40782c','#65a03a']];
function pine0(s){s=s||1;const w=Math.round(54*s),h=Math.round(84*s),[c,q]=cnv(w,h),cx=w/2,pal=TREEP[ri(0,2)];
 F(q,cx-3,h-16*s,7,16*s,'#2a1a10');F(q,cx-2,h-16*s,5,15*s,'#5a3a22');F(q,cx-2,h-16*s,2,15*s,'#7a5232');
 const B=[],n=4;for(let t=0;t<n;t++){const k=1-t/n,ty=h-22*s-t*15*s,tw=(8+k*16)*s,r=(5+k*3)*s;const m=Math.max(2,Math.round(tw*2/(r*1.3)));
  for(let i=0;i<m;i++){const x=cx-tw+(i+.5)*(tw*2/m);B.push([x,ty+Math.abs(x-cx)/tw*-3*s,r,.9])}B.push([cx,ty-6*s,r*1.05,.95])}
 B.push([cx,10*s,6*s,1.1]);q.putImageData(blobsImg(w,h,B,pal,'#0e2214','#8cc85a'),0,0);
 /* re-draw the trunk peeking under the lowest tier */F(q,cx-2,h-10*s,5,9*s,'#5a3a22');F(q,cx-2,h-10*s,2,9*s,'#7a5232');F(q,cx-3,h-2,7,2,'#2a1a10');
 return{c,ox:w/2,oy:h-2,solid:[-6,-6,12,6]}}
function oak(s){s=s||1;const w=Math.round(52*s),h=Math.round(58*s),[c,q]=cnv(w,h),cx=w/2;F(q,cx-3,h-16*s,6,16*s,'#2a1a10');F(q,cx-2,h-16*s,4,15*s,'#6a4429');
 const B=[];for(let i=0;i<9;i++){const a=i/9*6.28;B.push([cx+Math.cos(a)*12*s,22*s+Math.sin(a)*8*s,10*s,.85])}B.push([cx,20*s,12*s,.9],[cx-4*s,14*s,8*s,.9]);
 q.putImageData(blobsImg(w,h,B,TREEP[2],'#122a12','#9ad060'),0,0);F(q,cx-2,h-12*s,4,11*s,'#6a4429');return{c,ox:w/2,oy:h-2,tree:1,solid:[-5,-6,10,6]}}
function bush(){const w=34,h=24,[c,q]=cnv(w,h);const B=[[10,15,8,.8],[24,15,8,.8],[17,11,9,.85]];q.putImageData(blobsImg(w,h,B,TREEP[ri(0,2)],'#0e2214','#8cc85a'),0,0);
 if(R()<.35)for(let i=0;i<4;i++)F(q,6+R()*22,6+R()*12,2,2,['#e86a8a','#f2e06a','#f0f0f4'][ri(0,2)]);return{c,ox:w/2,oy:h-2}}
function vnoise(q,x,y,w,h,cell,cols,alpha){const gw=Math.ceil(w/cell)+2,gh=Math.ceil(h/cell)+2,[n,nq]=cnv(gw,gh);for(let j=0;j<gh;j++)for(let i=0;i<gw;i++)F(nq,i,j,1,1,cols[ri(0,cols.length-1)]);
 q.save();q.globalAlpha=alpha;q.imageSmoothingEnabled=true;q.drawImage(n,0,0,gw,gh,x-cell,y-cell,gw*cell,gh*cell);q.restore();q.imageSmoothingEnabled=false}
function grass(q,x,y,w,h,dark){const b=dark?'#2f6026':'#3f7d2f';tex(q,x,y,w,h,b,12,.07,dark?'#28531f':'#357029');
 layer(q,t=>{vnoise(t,x,y,w,h,22,dark?['#244c1d','#2f6026','#3a7230']:['#2d6526','#3f7d2f','#4f9236','#5aa03c'],.55);
  /* re-grain the soft patches so they stay pixel-y */const id=t.getImageData(x,y,w,h),d=id.data;for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const n=(R()-.5)*16;d[i]+=n;d[i+1]+=n;d[i+2]+=n}t.putImageData(id,x,y)});
 for(let i=0;i<w*h/60;i++){const px=x+R()*w|0,py=y+R()*h|0;F(q,px,py,1,2,'#2a5a22');F(q,px+1,py-1,1,2,R()<.5?'#6fb048':'#5a9a3a')}
 for(let i=0;i<w*h/500;i++){const px=x+R()*w|0,py=y+R()*h|0;F(q,px-2,py,1,3,'#26501e');F(q,px,py-1,1,4,'#26501e');F(q,px+2,py,1,3,'#26501e');F(q,px,py-1,1,1,'#7cbc50')}
 for(let i=0;i<w*h/700;i++){const px=x+R()*w|0,py=y+R()*h|0;const c=['#f2e06a','#f0f0f4','#e86a8a','#8ab4f0'][ri(0,3)];F(q,px,py,2,2,c);F(q,px,py,1,1,'#ffffff')}}
function building(o){const W=o.w,D=o.d,H=o.h,[c,q]=cnv(W,D+H);const roof=o.roof||'#6c6f79',wall=o.wall||'#5b6787';
 F(q,0,0,W,D+H,OL);F(q,1,1,W-2,D-1,sh(roof,.18));F(q,4,4,W-8,D-7,roof);tex(q,4,4,W-8,D-7,roof,9,.05,sh(roof,-.12));
 for(let y=8;y<D-4;y+=8)F(q,4,y,W-8,1,sh(roof,-.08));F(q,4,4,W-8,2,sh(roof,-.35));F(q,4,4,2,D-7,sh(roof,-.3));F(q,1,1,W-2,1,sh(roof,.4));
 const box=(x,y,w,h,col,fn)=>{F(q,x+2,y+2,w,h,'#00000055');F(q,x,y,w,h,OL);F(q,x+1,y+1,w-2,h-2,col);F(q,x+1,y+1,w-2,1,sh(col,.3));F(q,x+1,y+h-3,w-2,2,sh(col,-.3));if(fn)fn(x,y,w,h)};
 const spots=[];const free=(x,y,w,h)=>x>=7&&y>=7&&x+w<=W-7&&y+h<=D-5&&!spots.some(s=>x<s[0]+s[2]+3&&x+w+3>s[0]&&y<s[1]+s[3]+3&&y+h+3>s[1]);
 const place=(w,h,fn)=>{for(let t=0;t<30;t++){const x=ri(7,W-7-w),y=ri(7,Math.max(7,D-5-h));if(free(x,y,w,h)){spots.push([x,y,w,h]);fn(x,y);return}}};
 place(26,20,(x,y)=>{box(x,y,26,20,sh(wall,-.15));F(q,x+9,y+10,8,9,'#2a2420');F(q,x+9,y+10,8,1,'#5a4a3a')});
 if(o.solar??R()<.6)place(40,22,(x,y)=>{F(q,x+2,y+2,40,22,'#00000055');F(q,x,y,40,22,OL);for(let i=0;i<4;i++)for(let j=0;j<2;j++){F(q,x+1+i*10,y+1+j*10,9,9,'#22406e');F(q,x+2+i*10,y+2+j*10,7,1,'#6a9ad8');F(q,x+2+i*10,y+5+j*10,7,1,'#3a5e98')}});
 for(let i=0;i<(o.ac??3)+1;i++)place(18,14,(x,y)=>box(x,y,18,14,'#a9adb4',()=>{blob(q,x+9,y+7,5,5,'#55595f');blob(q,x+9,y+7,3,3,'#7d8187');F(q,x+4,y+7,10,1,'#3a3d42');F(q,x+9,y+2,1,10,'#3a3d42')}));
 if(o.tank)place(22,22,(x,y)=>{blob(q,x+13,y+13,11,11,'#00000055');blob(q,x+11,y+11,11,11,OL);blob(q,x+11,y+11,10,10,'#8b6a4a');blob(q,x+9,y+9,5,5,'#a8835e');F(q,x+10,y+1,2,20,'#5a4030')});
 for(let i=0;i<5;i++)place(6,6,(x,y)=>{blob(q,x+3,y+3,3,3,OL);blob(q,x+3,y+3,2,2,'#7d8187')});
 if(R()<.7){const y=ri(10,D-12);F(q,8,y,W-16,2,'#4a4d54');F(q,8,y,W-16,1,'#8a8e96')}
 for(let i=0;i<4;i++)blob(q,ri(8,W-8),ri(8,D-8),ri(3,7),ri(2,4),R()<.5?sh(roof,-.25)+'99':'#4f7d3588');
 /* wall */const wy=D;F(q,1,wy,W-2,H-1,wall);tex(q,1,wy,W-2,H-1,wall,8,.04,sh(wall,-.12));F(q,1,wy,W-2,3,sh(wall,-.5));F(q,1,wy+3,W-2,1,sh(wall,-.25));
 if(o.store){const sy=wy+6;F(q,1,sy,W-2,9,'#eef1f4');F(q,1,sy+2,W-2,2,'#d23a32');F(q,1,sy+5,W-2,2,'#2f9a5a');F(q,W/2-12,sy-4,24,14,OL);F(q,W/2-11,sy-3,22,12,'#d23a32');F(q,W/2-11,sy-3,22,2,'#ff6a5a');
  q.fillStyle='#fff';q.font='bold 9px monospace';q.textAlign='center';q.fillText('24',W/2,sy+7);
  F(q,6,sy+13,W-12,H-25,'#16202c');for(let x=8;x<W-10;x+=14){F(q,x,sy+14,12,H-28,'#3f78ae');F(q,x+1,sy+15,3,H-31,'#a6d2f2');F(q,x+5,sy+22,6,3,'#e6c15a');F(q,x+5,sy+27,6,3,'#d26a5a')}
  F(q,W/2-8,wy+H-19,16,18,'#0e1620');F(q,W/2-1,wy+H-19,2,18,'#5a6a7a');F(q,6,wy+H-4,W-12,2,'#5a5d64')}
 else{const fl=Math.max(1,Math.floor((H-16)/20));for(let f=0;f<fl;f++){const y=wy+7+f*20;for(let x=6;x<W-14;x+=16){const br=R()<.12,lit=R()<.16;
   F(q,x-1,y-1,12,15,sh(wall,.25));F(q,x,y,10,12,OL);F(q,x+1,y+1,8,10,br?'#1e2126':lit?'#e8c86a':'#2b3b58');if(!br){F(q,x+1,y+1,8,1,'#6f9bd0');F(q,x+2,y+2,2,4,'#8fb8e4');F(q,x+5,y+1,1,10,OL)}
   if(br)F(q,x+1,y+5,8,2,'#7a5a3a');F(q,x-1,y+13,12,2,sh(wall,-.35));if(R()<.12){F(q,x+1,y+15,9,6,OL);F(q,x+2,y+16,7,4,'#b4b8be')}}
  F(q,1,y+17,W-2,1,sh(wall,-.22))}
  if(o.sign){F(q,W/2-26,wy+H-34,52,10,OL);F(q,W/2-25,wy+H-33,50,8,o.sign);for(let i=0;i<6;i++)F(q,W/2-21+i*7,wy+H-31,5,4,'#f4f4f4')}
  const dx=o.door??W/2-8;F(q,dx,wy+H-21,16,20,OL);F(q,dx+1,wy+H-20,14,19,'#3a2c22');F(q,dx+1,wy+H-20,14,2,'#6a5038');F(q,dx+7,wy+H-20,1,19,OL);
  if(o.awn){F(q,dx-8,wy+H-26,32,6,OL);for(let x=dx-7;x<dx+23;x+=4){F(q,x,wy+H-25,2,5,o.awn);F(q,x+2,wy+H-25,2,5,'#eef1f4')}}}
 F(q,1,wy+H-4,W-2,3,sh(wall,-.55));for(let i=0;i<W/10;i++)F(q,ri(2,W-4),wy+H-5,ri(2,4),2,'#3d6a2a');
 return{c,ox:W/2,oy:D+H-1,solid:[-W/2+2,-(D+H)+8,W-4,D+H-8],roofD:D,bld:1}}
function bench(){const[c,q]=cnv(30,16);F(q,0,2,30,10,OL);F(q,1,3,28,3,'#8a5a36');F(q,1,7,28,3,'#7a4c2c');F(q,3,12,3,4,OL);F(q,24,12,3,4,OL);return{c,ox:15,oy:15,solid:[-15,-6,30,6]}}
function cone(){const[c,q]=cnv(12,14);q.fillStyle=OL;q.beginPath();q.moveTo(6,0);q.lineTo(11,12);q.lineTo(1,12);q.fill();q.fillStyle='#e8642a';q.beginPath();q.moveTo(6,1);q.lineTo(10,11);q.lineTo(2,11);q.fill();F(q,3,6,6,2,'#f4f4f4');F(q,0,11,12,3,OL);F(q,1,11,10,2,'#c4501e');return{c,ox:6,oy:13}}
function planter(){const[c,q]=cnv(36,30);const b=bush();q.drawImage(b.c,1,0);F(q,1,18,34,12,OL);F(q,2,19,32,10,'#8a8e96');F(q,2,19,32,2,'#a8acb4');return{c,ox:18,oy:29,solid:[-17,-10,34,10]}}
function trashbags(){const[c,q]=cnv(30,18);for(let i=0;i<4;i++){const x=6+i*6+R()*3,y=10-((i%2)*4);blob(q,x,y,6,5,OL);blob(q,x,y-1,5,4,'#2a2d33');F(q,x-2,y-3,2,1,'#5a5f68')}return{c,ox:15,oy:16}}
function container(col){const W=96,D=30,H=34,[c,q]=cnv(W,D+H);F(q,0,0,W,D+H,OL);F(q,1,1,W-2,D-1,sh(col,.15));for(let x=4;x<W-2;x+=6)F(q,x,1,2,D-1,sh(col,-.1));F(q,1,D,W-2,H-1,col);for(let x=3;x<W-2;x+=5)F(q,x,D+2,2,H-4,sh(col,-.22));F(q,1,D,W-2,2,sh(col,-.5));
 for(let i=0;i<10;i++)F(q,ri(2,W-6),ri(D+2,D+H-4),ri(2,5),ri(1,3),'#6a4a32aa');return{c,ox:W/2,oy:D+H-1,solid:[-W/2+2,-(D+H)+8,W-4,D+H-8],roofD:D,bld:1}}
function atent(){const W=86,D=34,H=22,[c,q]=cnv(W,D+H);F(q,0,0,W,D+H,OL);
 /* ridge tent from above: two roof slopes meeting at a ridge, light side up-left */F(q,1,1,W-2,D/2,'#7a8a52');F(q,1,D/2+1,W-2,D/2-1,'#56633a');F(q,1,D/2,W-2,1,'#9aac68');
 for(let x=10;x<W-4;x+=14){F(q,x,1,1,D-1,'#4a552f')}F(q,1,1,W-2,1,'#9aac68');
 F(q,1,D,W-2,H-1,'#4f5a32');F(q,W/2-10,D+2,20,H-3,'#1e2214');F(q,W/2-1,D+2,2,H-3,'#4f5a32');F(q,4,D+H-3,W-8,2,'#2e3520');
 return{c,ox:W/2,oy:D+H-1,solid:[-W/2+3,-(D+H)+8,W-6,D+H-8],roofD:D,bld:1}}
function barrier(){const[c,q]=cnv(44,18);F(q,0,4,44,14,OL);F(q,1,5,42,12,'#a8acb2');F(q,1,5,42,3,'#c8ccd2');for(let x=4;x<40;x+=10)F(q,x,10,5,5,'#d23a32');return{c,ox:22,oy:17,solid:[-22,-8,44,8]}}
function tankv(col){const[c,q]=cnv(40,60);F(q,2,10,36,48,OL);F(q,3,11,34,46,col);F(q,3,11,8,46,sh(col,.3));F(q,30,11,7,46,sh(col,-.3));blob(q,20,10,18,8,OL);blob(q,20,9,17,7,sh(col,.2));for(let y=20;y<56;y+=12)F(q,3,y,34,2,'#d9a62a');F(q,14,30,12,8,'#1e2a36');F(q,15,31,10,2,'#5fb0f0');return{c,ox:20,oy:59,solid:[-18,-22,36,22],glow:'#5fb0f0'}}
function rack(){const[c,q]=cnv(30,52);F(q,0,0,30,52,OL);F(q,1,1,28,10,'#2a2e36');F(q,1,11,28,40,'#20242b');for(let y=14;y<48;y+=5){F(q,3,y,24,3,'#2e333c');F(q,4,y+1,2,1,R()<.5?'#4ae06a':'#5fb0f0');F(q,8,y+1,2,1,R()<.3?'#e04a3a':'#4ae06a')}return{c,ox:15,oy:51,solid:[-15,-14,30,14]}}
function pipesFloor(q,x,y,len,vert){for(let k=0;k<3;k++){const o=k*7;if(vert){F(q,x+o,y,6,len,OL);F(q,x+o+1,y,4,len,['#6a717a','#8a6a3a','#5a7a5a'][k]);F(q,x+o+1,y,1,len,'#9aa2ac')}else{F(q,x,y+o,len,6,OL);F(q,x,y+o+1,len,4,['#6a717a','#8a6a3a','#5a7a5a'][k]);F(q,x,y+o+1,len,1,'#9aa2ac')}}}
function plot(q,x,y,w,h){dirt(q,x,y,w,h);for(let yy=y+4;yy<y+h-2;yy+=8){F(q,x+2,yy,w-4,3,'#5e4428');for(let xx=x+4;xx<x+w-4;xx+=6){F(q,xx,yy-3,3,3,'#3f8a33');F(q,xx+1,yy-4,1,1,'#7cc850');if(R()<.2)F(q,xx+1,yy-2,2,2,R()<.5?'#e0503a':'#e8c84a')}}}
const DECOR={
 city(M){const q=M.ground.getContext('2d'),O=M.objs,rx=T*15,ry=T*16,rw=T*5,w=M.w,h=M.h;
  for(let i=0;i<16;i++){const x=ri(20,w-20),y=ri(20,h-20);if((y>ry-4&&y<ry+rw+4)||(x>rx-4&&x<rx+rw+4)){blob(q,x,y,7,7,'#2a2c31');blob(q,x,y,6,6,'#45484f');F(q,x-4,y-1,9,1,'#2a2c31');F(q,x-4,y+2,9,1,'#2a2c31')}}
  for(let x=40;x<w;x+=170){if(Math.abs(x-rx-rw/2)<rw)continue;O.push({...lamp(),x,y:ry-8});O.push({...lamp(),x:x+80,y:ry+rw+20});M.lights.push([x,ry-60,46,'#ffe6a0'])}
  for(let y=40;y<h;y+=170){if(Math.abs(y-ry-rw/2)<rw)continue;O.push({...lamp(),x:rx-12,y});O.push({...lamp(),x:rx+rw+12,y:y+80})}
  for(const[x,y]of[[rx-110,ry+rw+26],[rx+rw+300,ry+rw+26],[120,ry+rw+26]])O.push({...bench(),x,y});
  for(const[x,y]of[[rx+rw+120,ry+rw+70],[rx-260,ry+rw+70],[rx+rw+200,ry-10],[260,ry-10]])O.push({...planter(),x,y});
  for(const[x,y]of[[rx+rw-30,ry-60],[rx+rw-14,ry-40],[rx+40,ry+rw+130],[240,ry+rw-40],[256,ry+rw-30]])O.push({...cone(),x,y});
  for(const[x,y]of[[rx-130,ry-14],[rx+rw+60,ry+rw+40],[w-120,ry+rw+30]])O.push({...trashbags(),x,y});
  O.push({...car('civ',0),x:w-90,y:ry+rw-14},{...car('red',0),x:90,y:ry+22},{...car('taxi',1),x:rx+rw-24,y:h-80},{...car('blue',1),x:rx+24,y:200});
  O.push({...barrier(),x:rx+rw/2,y:ry-40},{...barrier(),x:rx+rw/2-46,y:ry-40})},
 forest(M){const q=M.ground.getContext('2d'),O=M.objs,w=M.w,h=M.h,rvx=w-150;
  plot(q,400,M.h*.46+70,120,48);for(let x=396;x<526;x+=12)O.push({...fence(12,0,'wood'),x,y:M.h*.46+124});
  for(let y=6;y<h;y+=14){const e=Math.sin(y*.04)*6;O.push({...rock(.6+R()*.5),x:rvx-6+e+R()*4,y});O.push({...rock(.6+R()*.5),x:rvx+92+e+R()*4,y:y+7})}
  for(let i=0;i<w*h/90;i++){}const ok=(x,y)=>!(x>rvx-30&&x<rvx+110)&&!O.some(o=>Math.abs(o.x-x)<22&&Math.abs(o.y-y)<14)&&Math.hypot((x-600)/150,(y-h*.46)/95)>1&&!(x>380&&x<540&&y>h*.46-60&&y<h*.46+130)&&!(y>h*.47&&y<h*.58&&x<rvx)&&!(x>520&&x<680&&y>h*.55)&&!(x>520&&x<720&&y<h*.3);
  for(let i=0,t=0;i<120&&t<4000;t++){const x=R()*w,y=40+R()*(h-40);if(!ok(x,y))continue;O.push({...(R()<.85?pine(.9+R()*.4):oak(.9)),x,y});i++}
  for(let i=0,t=0;i<40&&t<2000;t++){const x=R()*w,y=R()*h;if(!ok(x,y))continue;O.push({...bush(),x,y});i++}},
 army(M){const O=M.objs,w=M.w,h=M.h;
  for(let i=0;i<3;i++)O.push({...container(['#a8452e','#3a6a9a','#5f6b3f'][i]),x:w/2+150,y:h/2+40+i*38});
  O.push({...container('#a8452e'),x:w-170,y:h/2-60},{...container('#3a6a9a'),x:w-170,y:h/2-110});
  O.push({...atent(),x:360,y:h/2+120},{...atent(),x:470,y:h/2+120},{...atent(),x:360,y:h/2+200});
  for(let i=0;i<5;i++)O.push({...barrier(),x:w/2-110+i*46,y:h-70});
  O.push({...car('army',1),x:w/2+60,y:h/2+190},{...car('truck',0),x:300,y:h/2-60});
  for(let i=0;i<6;i++)O.push({...lamp(),x:120+i*190,y:h/2-34});},
 bunker(M){const q=M.ground.getContext('2d'),O=M.objs,w=M.w,h=M.h;
  pipesFloor(q,40,h/2-30,w/2-90,0);pipesFloor(q,w/2+50,h/2+8,w/2-90,0);
  O.push({...tankv('#5f6b7a'),x:w-80,y:h/2-110},{...tankv('#6a5a3f'),x:w-130,y:h/2-110});for(let i=0;i<4;i++)O.push({...rack(),x:300+i*34,y:150});
  M.lights.push([350,120,80,'#5fb0f0']);for(let i=0;i<6;i++)O.push({...crate(),x:w/2+150+(i%3)*20,y:h-130+(i/3|0)*16});
  O.push({...barrier(),x:w/2-90,y:h/2+60},{...barrier(),x:w/2+90,y:h/2+60})}};

/* ---------------- moods: the same places, painted differently ----------------
   each one re-paints the floor and every object, adds its own props, and tells the page what weather to draw */
function clone(c){const[d,q]=cnv(c.width,c.height);q.drawImage(c,0,0);return d}
function pxEach(c,fn){const q=c.getContext('2d'),id=q.getImageData(0,0,c.width,c.height),d=id.data,w=c.width;fn(d,w,c.height);q.putImageData(id,0,0)}
function grade(c,m){pxEach(c,(d)=>{for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;let r=d[i],g=d[i+1],b=d[i+2];const l=r*.3+g*.59+b*.11;
 r=l+(r-l)*m.sat;g=l+(g-l)*m.sat;b=l+(b-l)*m.sat;r=r*m.mul[0]+m.add[0];g=g*m.mul[1]+m.add[1];b=b*m.mul[2]+m.add[2];d[i]=r;d[i+1]=g;d[i+2]=b}})}
const isOL=(d,i)=>d[i+3]==0||(d[i]<40&&d[i+1]<40&&d[i+2]<46);
function snowCap(c,o){pxEach(c,(d,w,h)=>{const mark=new Uint8Array(w*h);for(let y=1;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(!d[i+3]||isOL(d,i))continue;if(isOL(d,i-w*4))mark[y*w+x]=1}
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(mark[y*w+x])for(let k=0;k<3;k++){const yy=y+k;if(yy>=h)break;const i=(yy*w+x)*4;if(!d[i+3]||isOL(d,i))break;const v=k==2?205:236+(Math.random()*14|0);d[i]=v;d[i+1]=v+4;d[i+2]=255}
 if(o&&o.roofD)for(let y=3;y<o.roofD-2;y++)for(let x=3;x<w-3;x++){const i=(y*w+x)*4;if(isOL(d,i))continue;const v=228+(Math.random()*20|0);d[i]=v;d[i+1]=v+3;d[i+2]=255}})}
function vines(c,o){const q=c.getContext('2d'),w=c.width,h=c.height,top=o.roofD||h*.4;for(let n=0;n<w/18;n++){let x=R()*w,y=h-2;const len=R()*(h-top)*.9;for(let k=0;k<len;k++){q.fillStyle=R()<.5?'#3c6a2a':'#55893a';q.fillRect(x|0,y|0,2,1);if(R()<.3)q.fillRect((x|0)+(R()<.5?-2:2),y|0,2,2);y-=1;x+=R()*2-1}}
 if(o.roofD)for(let n=0;n<w*o.roofD/160;n++){q.fillStyle=R()<.5?'#4f7d35':'#6a8f3a';q.fillRect(3+R()*(w-6),3+R()*(o.roofD-6),ri(2,5),ri(1,3))}}
function burn(c){pxEach(c,(d)=>{for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const l=(d[i]+d[i+1]+d[i+2])/3,rust=Math.random()<.35;d[i]=rust?l*.55+60:l*.45+18;d[i+1]=rust?l*.35+28:l*.42+14;d[i+2]=rust?l*.25+12:l*.4+14}})}
function lamp(){const[c,q]=cnv(26,72);F(q,11,14,4,58,OL);F(q,12,14,2,57,'#5c6068');F(q,4,8,18,8,OL);F(q,5,9,16,6,'#3a3d44');F(q,7,14,12,3,'#ffe6a0');return{c,ox:13,oy:71,solid:[-4,-6,8,6],lamp:1}}
function rubble(){const[c,q]=cnv(46,26);for(let i=0;i<14;i++){const x=6+R()*34,y=8+R()*14,r=2+R()*5;blob(q,x,y,r+1,r*.7+1,OL);blob(q,x,y-1,r,r*.7,['#7d7a74','#8e8a82','#6a5a4a','#9a6a4a'][ri(0,3)])}F(q,8,10,22,2,'#5a3a22');return{c,ox:23,oy:22}}
function puddle(q,x,y,rx,ry,c){blob(q,x,y,rx,ry,c||'#1c2a3caa');blob(q,x-rx*.3,y-ry*.3,rx*.4,ry*.25,'#5a7898aa')}
function splat(q,x,y){for(let i=0;i<8;i++)blob(q,x+(R()-.5)*14,y+(R()-.5)*8,1+R()*4,1+R()*2.5,'#5a161288')}
const MOODS={
 base:{n:'기본'},
 ruin:{n:'폐허',fn(M){const q=M.ground.getContext('2d'),w=M.w,h=M.h;
   for(let k=0;k<w*h/5000;k++){let x=R()*w,y=R()*h;for(let i=0;i<ri(10,40);i++){F(q,x,y,1,1,'#1c1d20');x+=R()*2-1;y+=R()*2-.6}}
   for(let k=0;k<w*h/9000;k++){const x=R()*w,y=R()*h,r=ri(10,34);q.save();q.beginPath();for(let i=0;i<9;i++)q.ellipse(x+(R()-.5)*r,y+(R()-.5)*r*.6,r*.5,r*.3,0,0,7);q.clip();const gx=Math.max(0,x-r*1.5|0),gy=Math.max(0,y-r|0);layer(q,t=>grass(t,gx,gy,Math.min(r*3|0,w-gx),Math.min(r*2|0,h-gy),1));q.restore()}
   for(let k=0;k<w*h/26000;k++)splat(q,R()*w,R()*h);for(let k=0;k<w*h/3000;k++)F(q,R()*w,R()*h,ri(1,3),ri(1,2),['#e8e2d0','#a33a2a','#4a6aa0','#c8a24a'][ri(0,3)]);
   for(const o of M.objs){o.c=clone(o.c);if(o.car)burn(o.c);else if(o.bld||o.tree)vines(o.c,o);if(o.bld){const qq=o.c.getContext('2d');for(let i=0;i<5;i++){const x=ri(4,o.c.width-12),y=ri(o.roofD+4,o.c.height-8);F(qq,x,y,ri(6,12),ri(4,8),'#1a1b1e');}}}
   const sm=[];for(const o of M.objs)if(o.car&&R()<.6)sm.push([o.x,o.y-18]);M.smoke=sm.slice(0,5);M.fires=M.smoke.slice(0,3);
   for(let i=0;i<22;i++){const x=40+R()*(w-80),y=60+R()*(h-90);M.objs.push({...rubble(),x,y})}
   M.grade={sat:.7,mul:[.97,1,.9],add:[6,6,0]};M.tint='rgba(120,110,70,.18)'}},
 snow:{n:'겨울',fn(M){const q=M.ground.getContext('2d'),w=M.w,h=M.h;
   pxEach(M.ground,(d)=>{for(let i=0;i<d.length;i+=4){const n=Math.random();const k=.72+n*.14;d[i]=d[i]*(1-k)+238*k;d[i+1]=d[i+1]*(1-k)+243*k;d[i+2]=d[i+2]*(1-k)+252*k}});
   for(let k=0;k<w*h/600;k++)F(q,R()*w,R()*h,ri(1,3),1,'#c9d4e2');for(let k=0;k<w*h/14000;k++){let x=R()*w,y=R()*h;for(let i=0;i<20;i++){F(q,x,y,2,2,'#b8c4d6');x+=4+R()*2;y+=R()*2-1}}
   if(M.water){const[x,y,ww,hh]=M.water;q.fillStyle='#a9cde6';q.fillRect(x,y,ww,hh);for(let i=0;i<ww*hh/80;i++)F(q,x+R()*ww,y+R()*hh,ri(3,9),1,R()<.5?'#d8ecfa':'#8db8d8')}
   for(const o of M.objs){o.c=clone(o.c);snowCap(o.c,o)}M.snow=1;M.grade={sat:.8,mul:[.96,.99,1.04],add:[0,2,8]};M.tint='rgba(170,200,240,.16)'}},
 rain:{n:'비 오는 밤',fn(M){const q=M.ground.getContext('2d'),w=M.w,h=M.h;
   for(let k=0;k<w*h/7000;k++)puddle(q,R()*w,R()*h,ri(8,26),ri(4,10));
   for(const o of M.objs){o.c=clone(o.c);if(o.bld){const qq=o.c.getContext('2d');pxEach(o.c,(d,ww,hh)=>{for(let y=o.roofD;y<hh;y++)for(let x=0;x<ww;x++){const i=(y*ww+x)*4;if(d[i]==0x2d&&d[i+1]==0x3d&&d[i+2]==0x5a&&Math.random()<.5){d[i]=255;d[i+1]=214;d[i+2]=130}}});M.lights.push([o.x,o.y-10,o.c.width*.5,'#ffcf7a'])}}
   const add=[];if(M.lights.length<4||1){for(let i=0;i<10;i++){const[x,y]=[60+R()*(w-120),60+R()*(h-100)];add.push({...lamp(),x,y});M.lights.push([x,y-60,70,'#ffe6a0'])}}
   M.objs.push(...add);M.rain=1;M.dark=Math.max(M.dark||0,.62);M.grade={sat:.7,mul:[.8,.86,1.05],add:[0,4,18]};M.tint='rgba(60,90,160,.22)';M.noShadow=1}},
 dusk:{n:'노을',fn(M){for(const o of M.objs){}M.grade={sat:1,mul:[1.04,.95,.86],add:[12,3,0]};M.tint='rgba(255,140,60,.14)';M.longShadow=1}}
};
function themed(k,th){const M=Z[k]();if(DECOR[k]){R=rng(k.length*7+5);DECOR[k](M)}R=rng(k.length*97+th.length*13);const m=MOODS[th]||MOODS.base;if(m.fn)m.fn(M);
 if(M.grade){grade(M.ground,M.grade);for(const o of M.objs){if(!m.fn||o.c._g)continue;o.c=o.c===o.c?o.c:o.c;grade(o.c,M.grade)}}M.mood=th;return M}
window.CMAP={T,ZONES:[['city','도시 지역'],['forest','숲 지역'],['army','군사 기지'],['bunker','지하 벙커']],MOODS:Object.entries(MOODS).map(([k,v])=>[k,v.n]),build:(k,th)=>themed(k,th||'base')};
})();
