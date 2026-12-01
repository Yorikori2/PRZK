/* PROJECT LEGACY — concept sample backgrounds, drawn in code as a chunky 16px tile set (after the concept sheet).
   CMAP.build(zone, mood) → {w,h,ground,objs,lights,start,dark,zoom,water,bridge}
   objs: [{x,y,c,ox,oy,solid:[x,y,w,h]|null,...}] — y is the foot line used for depth sorting */
(function(){
const T=16;
function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let R=rng(1);const ri=(a,b)=>a+Math.floor(R()*(b-a+1)),pick=a=>a[ri(0,a.length-1)];
function cnv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const q=c.getContext('2d');q.imageSmoothingEnabled=false;return[c,q]}
function hx(c){c=c.replace('#','');return[parseInt(c.substr(0,2),16),parseInt(c.substr(2,2),16),parseInt(c.substr(4,2),16)]}
function sh(c,k){const a=hx(c).map(v=>Math.max(0,Math.min(255,Math.round(k>0?v+(255-v)*k:v*(1+k)))));return'#'+a.map(v=>v.toString(16).padStart(2,'0')).join('')}
function F(q,x,y,w,h,c){q.fillStyle=c;q.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
const P1=(q,x,y,c)=>F(q,x,y,1,1,c);
const OL='#16171d';
/* outline everything drawn on a canvas (1px dark ring), the way every sprite on the concept sheet is inked */
function ink(c){const q=c.getContext('2d'),w=c.width,h=c.height,id=q.getImageData(0,0,w,h),d=id.data,a=new Uint8Array(w*h);for(let i=0;i<w*h;i++)a[i]=d[i*4+3]>0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(a[y*w+x])continue;if((x>0&&a[y*w+x-1])||(x<w-1&&a[y*w+x+1])||(y>0&&a[(y-1)*w+x])||(y<h-1&&a[(y+1)*w+x])){const i=(y*w+x)*4;d[i]=22;d[i+1]=23;d[i+2]=29;d[i+3]=255}}q.putImageData(id,0,0);return c}
function spr(w,h,fn,o){const[c,q]=cnv(w+2,h+2);q.translate(1,1);fn(q,w,h);q.setTransform(1,0,0,1,0,0);ink(c);return Object.assign({c,ox:(w+2)/2,oy:h+1},o||{})}

/* ================= tiles ================= */
const GR=['#3e8a34','#4a9a3c','#357a2e','#58aa44'];
function tGrass(q,x,y,dark){F(q,x,y,T,T,dark?'#2f6a2a':GR[0]);for(let i=0;i<9;i++){const px=x+ri(0,15),py=y+ri(1,15);P1(q,px,py,dark?'#245a22':GR[2]);P1(q,px,py-1,dark?'#3e7a32':pick([GR[1],GR[3]]))}
 if(R()<.08){const px=x+ri(2,13),py=y+ri(2,13);F(q,px,py,2,2,pick(['#f2e06a','#f4f4f8','#e87aa0','#9ac0f0']));P1(q,px,py,'#ffffff')}if(R()<.06)F(q,x+ri(2,12),y+ri(4,12),3,2,'#2a5e26')}
function tDirt(q,x,y){F(q,x,y,T,T,'#9a7448');for(let i=0;i<6;i++)P1(q,x+ri(0,15),y+ri(0,15),pick(['#83603a','#b08858','#7a5634']));if(R()<.3){const px=x+ri(2,12),py=y+ri(2,12);F(q,px,py,2,1,'#c0a070');P1(q,px,py+1,'#6a4a2a')}}
function tRoad(q,x,y){F(q,x,y,T,T,'#3d4048');for(let i=0;i<10;i++)P1(q,x+ri(0,15),y+ri(0,15),pick(['#34373e','#474a52','#2e3036']));if(R()<.08){let px=x+ri(2,13),py=y+ri(2,13);for(let k=0;k<6;k++){P1(q,px,py,'#25272c');px+=ri(-1,1);py+=1}}}
function tWalk(q,x,y){F(q,x,y,T,T,'#9a96a0');F(q,x,y,T,1,'#7c7884');F(q,x,y,1,T,'#7c7884');F(q,x+8,y+1,1,7,'#86828e');F(q,x+1,y+8,T-1,1,'#86828e');F(q,x+1,y+1,6,1,'#aeaab4');for(let i=0;i<3;i++)P1(q,x+ri(1,15),y+ri(1,15),'#8a8692');if(R()<.06){P1(q,x+ri(2,13),y+ri(2,13),'#4f8a3a')}}
function tConc(q,x,y){F(q,x,y,T,T,'#7a7d85');F(q,x,y,T,1,'#666970');F(q,x,y,1,T,'#666970');for(let i=0;i<6;i++)P1(q,x+ri(1,15),y+ri(1,15),pick(['#6e7179','#868991']));if(R()<.06)F(q,x+ri(2,10),y+ri(2,12),ri(3,5),2,'#5e616888')}
function tMetal(q,x,y){F(q,x,y,T,T,'#4c525b');F(q,x,y,T,1,'#30343a');F(q,x,y,1,T,'#30343a');F(q,x+1,y+1,T-1,1,'#626872');F(q,x+1,y+1,1,T-1,'#5a606a');for(const[a,b]of[[3,3],[12,3],[3,12],[12,12]])P1(q,x+a,y+b,'#7a818b');if(R()<.12){F(q,x+4,y+5,8,6,'#2c3036');for(let k=5;k<12;k+=2)F(q,x+k,y+6,1,4,'#4a5058')}}
function tWater(q,x,y){F(q,x,y,T,T,'#2f6eb0');for(let i=0;i<4;i++){const px=x+ri(0,12),py=y+ri(1,14);F(q,px,py,ri(2,4),1,pick(['#4a8ad0','#5c9ade','#a8d4f2']))}}
function tPlank(q,x,y){F(q,x,y,T,T,'#8a5a36');for(let k=0;k<T;k+=4){F(q,x,y+k,T,1,'#6a4226');F(q,x,y+k+1,T,1,'#a8784e')}P1(q,x+3,y+2,'#4a2e1a');P1(q,x+12,y+10,'#4a2e1a')}
function tSoil(q,x,y){F(q,x,y,T,T,'#6e4e2e');for(let k=2;k<T;k+=5){F(q,x,y+k,T,2,'#58391f');for(let i=1;i<T;i+=4){F(q,x+i,y+k-2,2,2,'#3f8a33');P1(q,x+i,y+k-3,'#7cc850');if(R()<.2)F(q,x+i,y+k-1,2,1,pick(['#e0503a','#e8c84a','#e8e8f0']))}}}
const TILE={g:tGrass,G:(q,x,y)=>tGrass(q,x,y,1),d:tDirt,r:tRoad,s:tWalk,c:tConc,m:tMetal,w:tWater,b:tPlank,f:tSoil};
function paintGrid(g,q){const H=g.length,W=g[0].length;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const t=g[y][x];(TILE[t]||tGrass)(q,x*T,y*T)}
 /* edges: grass spills over neighbours, curbs, shore lines */
 const at=(x,y)=>(y<0||x<0||y>=H||x>=W)?null:g[y][x],isG=t=>t=='g'||t=='G';
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const t=g[y][x],px=x*T,py=y*T;
  if(!isG(t)&&t!='w'){for(const[dx,dy]of[[0,-1],[0,1],[-1,0],[1,0]])if(isG(at(x+dx,y+dy))){for(let i=0;i<T;i+=2){const k=ri(1,3);if(dy==-1)F(q,px+i,py,1,k,'#3e8a34');if(dy==1)F(q,px+i,py+T-k,1,k,'#357a2e');if(dx==-1)F(q,px,py+i,k,1,'#3e8a34');if(dx==1)F(q,px+T-k,py+i,k,1,'#357a2e')}}}
  if(t=='s'&&at(x,y+1)=='r')F(q,px,py+T-2,T,2,'#5a5d66');if(t=='s'&&at(x,y-1)=='r')F(q,px,py,T,1,'#c8c4cc');if(t=='s'&&at(x+1,y)=='r')F(q,px+T-2,py,2,T,'#5a5d66');if(t=='s'&&at(x-1,y)=='r')F(q,px,py,1,T,'#c8c4cc');
  if(t=='w')for(const[dx,dy]of[[0,-1],[0,1],[-1,0],[1,0]]){const n=at(x+dx,y+dy);if(n&&n!='w'&&n!='b'){if(dx==-1){F(q,px,py,2,T,'#d8eefa');F(q,px+2,py,1,T,'#7fb8e6')}if(dx==1){F(q,px+T-2,py,2,T,'#1e4e86')}if(dy==-1)F(q,px,py,T,2,'#d8eefa');if(dy==1)F(q,px,py+T-2,T,2,'#1e4e86')}}}}
function grid(W,H,c){return Array.from({length:H},()=>Array(W).fill(c))}
function rect(g,x,y,w,h,c){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(g[j]&&g[j][i]!=null)g[j][i]=c}

/* ================= objects ================= */
const TP=[['#14361c','#1f5a2a','#2f7a33','#4f9e3e','#8ccc5a'],['#16342a','#1d5236','#2a6e42','#43904c','#88c870'],['#203a18','#2e5a20','#43782a','#66a03a','#b0d870']];
function shadeBlobs(q,w,h,blobs,pal){const W=w+2,H=h+2,id=q.getImageData(0,0,W,H),d=id.data;const put=(x,y,c)=>{x+=1;y+=1;if(x<0||y<0||x>=W||y>=H)return;const i=(y*W+x)*4,v=hx(c);d[i]=v[0];d[i+1]=v[1];d[i+2]=v[2];d[i+3]=255};
 for(const[cx,cy,r,ry]of blobs){const yr=r*(ry||1);for(let y=Math.floor(cy-yr);y<=cy+yr;y++)for(let x=Math.floor(cx-r);x<=cx+r;x++){const dx=(x+.5-cx)/r,dy=(y+.5-cy)/yr,dd=Math.hypot(dx,dy);if(dd>1)continue;
  if(dd>1-1.1/r){put(x,y,pal[0]);continue}const l=.6-(dx*.45+dy*.6)*.6+(R()-.5)*.22;put(x,y,l>.9&&R()<.6?pal[4]:pal[1+Math.max(0,Math.min(2,Math.floor(l*3)))])}}q.putImageData(id,0,0)}
function pine(s){s=s||1;const w=Math.round(26*s),h=Math.round(40*s),pal=pick(TP);return spr(w,h,(q)=>{const cx=w/2;F(q,cx-2,h-7,4,7,'#5a3a22');F(q,cx-2,h-7,1,7,'#7a5232');
  const B=[];for(let t=0;t<4;t++){const k=1-t/4,ty=h-10-t*8*s,tw=(4+k*8)*s,r=(3+k*2)*s,m=Math.max(2,Math.round(tw*2/(r*1.25)));for(let i=0;i<m;i++)B.push([cx-tw+(i+.5)*(tw*2/m),ty,r,.9]);B.push([cx,ty-3*s,r,.95])}B.push([cx,5*s,3.5*s,1.1]);
  q.setTransform(1,0,0,1,0,0);shadeBlobs(q,w,h,B,pal);q.translate(1,1);F(q,cx-1,h-4,3,4,'#5a3a22')},{tree:1,solid:[-4,-4,8,4]})}
function oak(s){s=s||1;const w=Math.round(28*s),h=Math.round(32*s),pal=pick(TP);return spr(w,h,(q)=>{const cx=w/2;F(q,cx-2,h-10,4,10,'#5a3a22');F(q,cx-2,h-10,1,10,'#7a5232');
  const B=[];for(let i=0;i<7;i++){const a=i/7*6.28;B.push([cx+Math.cos(a)*7*s,12*s+Math.sin(a)*5*s,6*s,.85])}B.push([cx,11*s,7*s,.9],[cx-2*s,8*s,5*s,.9]);q.setTransform(1,0,0,1,0,0);shadeBlobs(q,w,h,B,pal)},{tree:1,solid:[-4,-4,8,4]})}
function bush(){return spr(18,12,(q)=>{q.setTransform(1,0,0,1,0,0);shadeBlobs(q,18,12,[[5,8,4.5,.8],[13,8,4.5,.8],[9,5,5,.85]],pick(TP));q.translate(1,1);if(R()<.4)for(let i=0;i<3;i++)F(q,ri(3,14),ri(3,8),1,1,pick(['#e86a8a','#f2e06a','#f4f4f8']))})}
function rock(s){s=s||1;const w=Math.round(12*s),h=Math.round(8*s);return spr(w,h,q=>{q.fillStyle='#7d8188';q.beginPath();q.ellipse(w/2,h/2+.5,w/2,h/2,0,0,7);q.fill();q.fillStyle='#a2a6ad';q.beginPath();q.ellipse(w/2-1,h/2-1,w/3,h/4,0,0,7);q.fill();F(q,1,h-2,w-2,1,'#5d6168')})}
function crate(){return spr(10,11,q=>{F(q,0,0,10,4,'#c09a5e');F(q,0,4,10,7,'#946c3c');F(q,0,4,10,1,'#6a4c28');F(q,1,6,1,4,'#6a4c28');F(q,8,6,1,4,'#6a4c28');F(q,1,8,8,1,'#6a4c28')},{solid:[-5,-4,10,4]})}
function barrel(col){return spr(8,11,q=>{F(q,0,1,8,10,col);F(q,0,1,2,10,sh(col,.3));F(q,6,1,2,10,sh(col,-.3));F(q,0,4,8,1,sh(col,-.45));F(q,0,8,8,1,sh(col,-.45));F(q,1,0,6,2,sh(col,.15));P1(q,3,0,sh(col,-.5))},{solid:[-4,-3,8,3]})}
function sandbags(n){return spr(n*7+2,9,q=>{for(let r=0;r<2;r++)for(let i=0;i<n-r;i++){const x=i*7+r*3.5,y=4-r*4;F(q,x+1,y,6,5,'#b29c66');F(q,x,y+1,8,3,'#b29c66');F(q,x+1,y,5,1,'#cfba84');F(q,x+1,y+4,6,1,'#8a7848')}},{solid:[-(n*7+2)/2,-4,n*7+2,4]})}
const CARP={civ:['#8d97a6','#c2cad6'],taxi:['#d9b13b','#f2d46a'],police:['#e8eaee','#ffffff'],army:['#56653a','#738450'],blue:['#3f6ea8','#6292cc'],red:['#a43a32','#cc5a4e'],amb:['#eef0f4','#ffffff'],truck:['#4f5c34','#6a7843']};
function car(kind,vert){const p=CARP[kind],L=kind=='truck'?40:30,Wd=kind=='truck'?18:16;
 const o=spr(Wd,L,q=>{F(q,0,0,Wd,L,p[0]);F(q,1,1,2,L-2,p[1]);F(q,Wd-2,1,1,L-2,sh(p[0],-.25));
  if(kind=='truck'){F(q,1,1,Wd-2,11,p[1]);F(q,2,3,Wd-4,4,'#22303e');F(q,3,4,3,1,'#6a8aa8');F(q,1,13,Wd-2,L-14,'#6b7350');for(let y=15;y<L-1;y+=3)F(q,1,y,Wd-2,1,'#535a3c')}
  else{F(q,2,5,Wd-4,5,'#22303e');F(q,3,6,3,1,'#6a8aa8');F(q,2,L-9,Wd-4,4,'#22303e');F(q,2,10,Wd-4,L-19,p[1]);F(q,3,11,Wd-6,1,'#ffffff66');
   if(kind=='police'){F(q,2,12,(Wd-4)/2,2,'#d8332b');F(q,Wd/2,12,(Wd-4)/2,2,'#2a62d6');F(q,0,16,Wd,4,'#1b1d22')}if(kind=='amb'){F(q,Wd/2-1,14,2,6,'#d23a32');F(q,Wd/2-3,16,6,2,'#d23a32')}if(kind=='taxi'){F(q,Wd/2-2,12,4,2,'#2a2a2a')}}
  F(q,1,0,3,1,'#f6eaa8');F(q,Wd-4,0,3,1,'#f6eaa8');F(q,1,L-1,3,1,'#c8322a');F(q,Wd-4,L-1,3,1,'#c8322a');F(q,-1,5,1,5,OL);F(q,Wd,5,1,5,OL);F(q,-1,L-10,1,5,OL);F(q,Wd,L-10,1,5,OL)});
 o.car=1;if(vert){o.solid=[-Wd/2,-L+4,Wd,L-4];return o}
 const[c,q]=cnv(o.c.height,o.c.width);q.translate(o.c.height,0);q.rotate(Math.PI/2);q.drawImage(o.c,0,0);return{c,ox:c.width/2,oy:c.height-1,car:1,solid:[-L/2,-Wd+3,L,Wd-3]}}
/* buildings in 3/4: roof seen from above (D tall) + front wall (H tall) */
function building(o){const W=o.w,D=o.d,H=o.h,roof=o.roof||'#6c707a',wall=o.wall||'#5b6787';
 return spr(W,D+H,q=>{F(q,0,0,W,D,sh(roof,.15));F(q,2,2,W-4,D-3,roof);F(q,2,2,W-4,1,sh(roof,-.3));F(q,2,2,1,D-3,sh(roof,-.25));for(let y=6;y<D-2;y+=5)F(q,3,y,W-6,1,sh(roof,-.07));F(q,0,0,W,1,sh(roof,.4));
  const used=[];const place=(w,h,fn)=>{for(let t=0;t<30;t++){const x=ri(4,W-4-w),y=ri(4,Math.max(4,D-3-h));if(!used.some(u=>x<u[0]+u[2]+2&&x+w+2>u[0]&&y<u[1]+u[3]+2&&y+h+2>u[1])){used.push([x,y,w,h]);fn(x,y);return}}};
  place(12,10,(x,y)=>{F(q,x+1,y+1,12,10,'#00000044');F(q,x,y,12,10,sh(wall,-.2));F(q,x,y,12,2,sh(wall,.15));F(q,x+4,y+5,4,5,'#2a2420')});
  if(o.solar??R()<.5)place(18,10,(x,y)=>{F(q,x+1,y+1,18,10,'#00000044');F(q,x,y,18,10,'#1c2a44');for(let i=0;i<3;i++)for(let j=0;j<2;j++){F(q,x+1+i*6,y+1+j*5,5,4,'#2a4a80');F(q,x+1+i*6,y+1+j*5,5,1,'#7aa8e0')}});
  for(let i=0;i<(o.ac??2)+1;i++)place(8,7,(x,y)=>{F(q,x+1,y+1,8,7,'#00000044');F(q,x,y,8,7,'#a9adb4');F(q,x,y,8,1,'#d0d4da');F(q,x+2,y+2,4,3,'#5a5e64');P1(q,x+3,y+3,'#8a8e94')});
  if(o.tank)place(10,10,(x,y)=>{q.fillStyle='#00000044';q.beginPath();q.arc(x+6,y+6,5,0,7);q.fill();q.fillStyle='#8b6a4a';q.beginPath();q.arc(x+5,y+5,5,0,7);q.fill();F(q,x+3,y+2,2,2,'#a8835e')});
  for(let i=0;i<3;i++)place(3,3,(x,y)=>{F(q,x,y,3,3,'#3a3d44');P1(q,x+1,y+1,'#7d8187')});
  for(let i=0;i<3;i++)F(q,ri(3,W-6),ri(3,D-4),ri(2,4),ri(1,2),R()<.5?sh(roof,-.2):'#4f7d35');
  /* front wall */F(q,0,D,W,H,wall);F(q,0,D,W,2,sh(wall,-.5));F(q,0,D+2,W,1,sh(wall,-.2));
  if(o.store){F(q,0,D+3,W,5,'#eef1f4');F(q,0,D+4,W,1,'#d23a32');F(q,0,D+6,W,1,'#2f9a5a');F(q,W/2-7,D+1,14,8,'#d23a32');F(q,W/2-7,D+1,14,1,'#ff6a5a');
   q.fillStyle='#fff';q.font='bold 7px monospace';q.textAlign='center';q.fillText('24',W/2,D+8);F(q,3,D+10,W-6,H-11,'#16202c');for(let x=4;x<W-6;x+=7){F(q,x,D+11,6,H-14,'#3f78ae');F(q,x,D+11,2,H-14,'#a6d2f2');F(q,x+3,D+15,2,2,pick(['#e6c15a','#d26a5a','#5ac87a']))}F(q,W/2-4,D+H-10,8,10,'#0e1620');F(q,W/2,D+H-10,1,10,'#5a6a7a')}
  else{const fl=Math.max(1,Math.floor((H-6)/11));for(let f=0;f<fl;f++){const y=D+4+f*11;for(let x=3;x<W-6;x+=8){const lit=R()<.15,br=R()<.1;F(q,x,y,6,7,sh(wall,.25));F(q,x+1,y+1,4,5,br?'#1e2126':lit?'#e8c86a':'#2b3b58');if(!br){F(q,x+1,y+1,4,1,'#6f9bd0');P1(q,x+2,y+2,'#9cc4ea')}F(q,x,y+7,6,1,sh(wall,-.35))}}
   const dx=o.door??Math.round(W/2-3);F(q,dx,D+H-9,7,9,'#3a2c22');F(q,dx,D+H-9,7,1,'#6a5038');P1(q,dx+5,D+H-5,'#c8a050');
   if(o.awn){for(let x=dx-4;x<dx+11;x+=2)F(q,x,D+H-12,2,3,(x/2|0)%2?o.awn:'#eef1f4')}if(o.sign){F(q,W/2-12,D+H-16,24,5,o.sign);for(let i=0;i<5;i++)F(q,W/2-10+i*4,D+H-15,3,2,'#f4f4f4')}}
  F(q,0,D+H-2,W,2,sh(wall,-.5));for(let i=0;i<W/6;i++)P1(q,ri(1,W-2),D+H-3,'#3d6a2a')},{solid:[-W/2,-(D+H)+4,W+2,D+H-4],roofD:D+1,bld:1})}
function cabin(){const W=52,D=22,H=20;return spr(W,D+H,q=>{for(let y=0;y<D;y++)F(q,0,y,W,1,sh('#4b5878',-.2+y/D*.3));for(let y=2;y<D;y+=3)for(let x=(y%6?0:3);x<W;x+=6)F(q,x,y,1,2,'#2f3850');F(q,W/2-1,0,2,D,'#6a789c');F(q,36,2,6,7,'#6a4a3a');F(q,36,2,6,2,'#8a6a5a');
  for(let y=D;y<D+H;y+=3){F(q,0,y,W,3,'#7a5234');F(q,0,y,W,1,'#9a6c46')}F(q,W/2-4,D+H-12,8,12,'#3b271a');for(const x of[7,W-15]){F(q,x,D+5,8,7,'#e2b85a');F(q,x+3,D+5,1,7,OL);F(q,x,D+8,8,1,OL)}},{solid:[-W/2,-(D+H)+5,W+2,D+H-5],roofD:D+1,bld:1})}
function tent(col){col=col||'#c49a5e';return spr(30,20,q=>{q.fillStyle=col;q.beginPath();q.moveTo(15,0);q.lineTo(30,20);q.lineTo(0,20);q.fill();q.fillStyle=sh(col,.25);q.beginPath();q.moveTo(15,0);q.lineTo(7,20);q.lineTo(0,20);q.fill();q.fillStyle='#2a1e14';q.beginPath();q.moveTo(15,7);q.lineTo(20,20);q.lineTo(10,20);q.fill()},{solid:[-13,-7,28,7]})}
function atent(){const W=40,D=16,H=11;return spr(W,D+H,q=>{F(q,0,0,W,D/2,'#7a8a52');F(q,0,D/2,W,D/2,'#56633a');F(q,0,D/2-1,W,1,'#9aac68');for(let x=6;x<W;x+=8)F(q,x,0,1,D,'#4a552f');F(q,0,D,W,H,'#4f5a32');F(q,W/2-5,D+1,10,H-1,'#1e2214');F(q,W/2,D+1,1,H-1,'#4f5a32')},{solid:[-W/2,-(D+H)+4,W+2,D+H-4],roofD:D+1,bld:1})}
function tower(){return spr(24,56,q=>{const L='#6b4429';F(q,3,20,3,36,L);F(q,18,20,3,36,L);q.strokeStyle='#4a2f1c';for(let y=24;y<54;y+=10){q.beginPath();q.moveTo(5,y);q.lineTo(19,y+9);q.moveTo(19,y);q.lineTo(5,y+9);q.stroke()}
  F(q,0,15,24,6,'#8a5a36');F(q,0,15,24,1,'#a8784e');F(q,2,5,20,11,'#7a5234');F(q,4,7,16,4,'#1e2430');F(q,0,0,24,6,'#4b5878');F(q,0,0,24,1,'#69769a')},{solid:[-9,-4,18,4]})}
function fence(len,vert,kind){if(kind=='wood')return vert?spr(4,len+10,q=>{F(q,1,0,2,len+10,'#7a5234')},{solid:[-3,-len,6,len]}):spr(len,11,q=>{for(let x=0;x<len;x+=6)F(q,x,0,2,11,'#7a5234');F(q,0,3,len,2,'#8a5a36');F(q,0,7,len,2,'#8a5a36')},{ox:1,solid:[0,-4,len,4]});
 return vert?spr(3,len+12,q=>{F(q,0,0,3,len+12,'#6a6e76');for(let y=0;y<len+12;y+=8)F(q,0,y,3,2,'#3a3d44')},{solid:[-3,-len,6,len]}):
  spr(len,13,q=>{q.globalAlpha=.75;for(let y=2;y<12;y+=2)for(let x=(y%4?0:1);x<len;x+=2)P1(q,x,y,'#a8aeb6');q.globalAlpha=1;F(q,0,1,len,1,'#8a9098');for(let x=0;x<len;x+=12)F(q,x,0,2,13,'#7a8088');for(let x=0;x<len;x+=3)P1(q,x,0,'#c8ccd2')},{ox:1,solid:[0,-4,len,4]})}
function hangar(){const W=100,D=34,H=42;return spr(W,D+H,q=>{for(let x=0;x<W;x++){const k=Math.sin(x/W*Math.PI);F(q,x,0,1,D,sh('#56628a',-.35+k*.45));if(x%8==0)F(q,x,0,1,D,'#2a3048')}
  q.fillStyle='#4a5576';q.beginPath();q.moveTo(0,D+H);q.lineTo(0,D+10);q.quadraticCurveTo(W/2,D-16,W,D+10);q.lineTo(W,D+H);q.fill();F(q,20,D+10,W-40,H-10,'#2b3040');for(let y=D+12;y<D+H;y+=3)F(q,20,y,W-40,1,'#3e4558');F(q,W/2,D+10,1,H-10,'#1c2030');F(q,W/2-8,D+2,16,6,'#d9dde4');F(q,W/2-6,D+4,12,2,'#2a3048')},{solid:[-W/2,-(D+H)+8,W+2,D+H-8],roofD:D,bld:1})}
function heli(){const[c,q]=cnv(64,64);q.translate(32,32);q.rotate(-.5);q.fillStyle='#556340';q.beginPath();q.ellipse(0,-2,7,14,0,0,7);q.fill();q.fillStyle='#6f7f52';q.beginPath();q.ellipse(-2,-5,3,6,0,0,7);q.fill();q.fillStyle='#1e2a36';q.beginPath();q.ellipse(0,-11,4,3,0,0,7);q.fill();F(q,-1,11,3,19,'#556340');F(q,-5,28,10,2,'#3e4a2e');q.setTransform(1,0,0,1,0,0);ink(c);return{c,ox:32,oy:44,solid:[-10,-24,20,20],rotor:1}}
function dish(){return spr(22,32,q=>{F(q,10,15,2,17,'#8c929a');q.fillStyle='#d9dde4';q.beginPath();q.ellipse(11,10,10,8,0,0,7);q.fill();q.fillStyle='#f2f4f7';q.beginPath();q.ellipse(9,8,4,3,0,0,7);q.fill();F(q,10,9,2,2,'#5c6068')},{solid:[-4,-3,8,3]})}
function tankw(){return spr(26,30,q=>{F(q,0,8,26,22,'#c9ccd2');F(q,0,8,6,22,'#e4e6ea');F(q,20,8,6,22,'#9da1a8');q.fillStyle='#e4e6ea';q.beginPath();q.ellipse(13,8,13,6,0,0,7);q.fill();F(q,21,10,2,19,'#6c7078');for(let y=11;y<29;y+=3)F(q,20,y,4,1,'#4a4d54')},{solid:[-12,-12,26,12]})}
function campfire(){return Object.assign(spr(22,12,q=>{for(let i=0;i<8;i++){const a=i/8*6.28;F(q,11+Math.cos(a)*8-2,6+Math.sin(a)*4-1,4,3,'#8a8e96')}F(q,6,5,10,2,'#5a3a22');F(q,9,4,2,4,'#6b4429')}),{fire:1,solid:[-7,-4,14,4]})}
function log(){return spr(18,6,q=>{F(q,0,0,18,6,'#6b4429');F(q,0,0,18,2,'#87593a');F(q,15,0,3,6,'#b08a5a');P1(q,16,2,'#7a5a3a')})}
function lamp(){return Object.assign(spr(10,36,q=>{F(q,4,6,2,30,'#5c6068');F(q,0,3,10,4,'#3a3d44');F(q,1,6,8,1,'#ffe6a0');F(q,3,34,4,2,'#3a3d44')},{solid:[-2,-2,4,2]}),{lamp:1})}
function bench(){return spr(16,8,q=>{F(q,0,0,16,2,'#8a5a36');F(q,0,3,16,2,'#7a4c2c');F(q,1,5,2,3,'#3a3d44');F(q,13,5,2,3,'#3a3d44')},{solid:[-8,-3,16,3]})}
function cone(){return spr(6,8,q=>{q.fillStyle='#e8642a';q.beginPath();q.moveTo(3,0);q.lineTo(6,7);q.lineTo(0,7);q.fill();F(q,1,3,4,1,'#f4f4f4');F(q,0,7,6,1,'#c4501e')})}
function planter(){return spr(18,14,q=>{const b=bush();q.drawImage(b.c,-1,-2);F(q,0,8,18,6,'#8a8e96');F(q,0,8,18,1,'#b0b4bc')},{solid:[-9,-5,18,5]})}
function trash(){return spr(14,8,q=>{for(let i=0;i<3;i++){q.fillStyle='#2a2d33';q.beginPath();q.ellipse(3+i*4,5-(i%2)*2,3.2,2.8,0,0,7);q.fill();P1(q,2+i*4,3-(i%2)*2,'#5a5f68')}})}
function hydrant(){return spr(6,9,q=>{F(q,1,2,4,7,'#c8322a');F(q,0,4,6,2,'#a8281f');F(q,1,0,4,2,'#e04a3a');P1(q,2,3,'#ff8a7a')},{solid:[-3,-2,6,2]})}
function container(col){const W=46,D=14,H=16;return spr(W,D+H,q=>{F(q,0,0,W,D,sh(col,.15));for(let x=2;x<W;x+=3)F(q,x,0,1,D,sh(col,-.1));F(q,0,D,W,H,col);for(let x=1;x<W;x+=3)F(q,x,D+1,1,H-2,sh(col,-.25));F(q,0,D,W,1,sh(col,-.5));for(let i=0;i<5;i++)F(q,ri(1,W-4),ri(D+1,D+H-3),2,1,'#6a4a32')},{solid:[-W/2,-(D+H)+4,W+2,D+H-4],roofD:D+1,bld:1})}
function barrier(){return spr(22,8,q=>{F(q,0,0,22,8,'#a8acb2');F(q,0,0,22,2,'#c8ccd2');for(let x=2;x<20;x+=6)F(q,x,4,3,3,'#d23a32')},{solid:[-11,-4,22,4]})}
function tankv(col){return Object.assign(spr(18,28,q=>{F(q,0,4,18,24,col);F(q,0,4,4,24,sh(col,.3));F(q,14,4,4,24,sh(col,-.3));q.fillStyle=sh(col,.2);q.beginPath();q.ellipse(9,4,9,4,0,0,7);q.fill();for(let y=9;y<27;y+=6)F(q,0,y,18,1,'#d9a62a');F(q,6,14,6,4,'#1e2a36');F(q,7,15,4,1,'#5fb0f0')},{solid:[-9,-10,18,10]}),{glow:1})}
function rack(){return spr(14,26,q=>{F(q,0,0,14,26,'#20242b');F(q,0,0,14,5,'#2a2e36');for(let y=7;y<25;y+=3){F(q,1,y,12,2,'#2e333c');P1(q,2,y,R()<.6?'#4ae06a':'#5fb0f0');P1(q,4,y,R()<.3?'#e04a3a':'#4ae06a')}},{solid:[-7,-6,14,6]})}
function locker(){return spr(20,22,q=>{for(let x=0;x<20;x+=7){F(q,x,0,6,22,'#56657a');F(q,x+1,2,4,1,'#2e3644');F(q,x+1,4,4,1,'#2e3644');P1(q,x+4,10,'#a8b0bc')}},{solid:[-10,-6,20,6]})}
function gen(){return spr(28,20,q=>{F(q,0,3,28,17,'#5f6b3f');F(q,0,3,28,3,'#76844e');for(let x=3;x<25;x+=3)F(q,x,8,1,8,'#3c4428');F(q,21,0,4,5,'#3a3d44');P1(q,3,5,'#e04a3a')},{solid:[-14,-8,28,8]})}
function consoleB(){return Object.assign(spr(32,18,q=>{F(q,0,0,32,9,'#2c3440');for(let x=2;x<30;x+=10){F(q,x,1,8,6,'#2f78c8');F(q,x+1,2,4,1,'#9fd4ff');F(q,x+1,4,6,1,'#5fb0f0')}F(q,0,9,32,9,'#4a525e');for(let x=3;x<29;x+=3)P1(q,x,12,pick(['#e04a3a','#4ac86a','#e6c14a']))},{solid:[-16,-7,32,7]}),{glow:1})}
function bwall(W,D){const H=16;return spr(W,D+H,q=>{F(q,0,0,W,D,'#252930');for(let y=2;y<D-1;y+=5){F(q,1,y,W-2,2,'#3c434d');F(q,1,y,W-2,1,'#5a636e')}
  F(q,0,D,W,H,'#3d434c');for(let x=0;x<W;x+=12){F(q,x,D,1,H,'#2a2e35');P1(q,x+2,D+3,'#6a717a');P1(q,x+2,D+H-4,'#6a717a')}F(q,0,D,W,1,'#596069');F(q,0,D+H-2,W,2,'#23272e');
  for(let x=6;x<W-10;x+=40){F(q,x,D+5,8,2,'#d9a62a');F(q,x,D+7,8,1,'#1e1f22')}},{ox:1,solid:[0,-(D+H)+3,W,D+H-3],roofD:D+1,wall:1})}
function vault(){return spr(42,40,q=>{q.fillStyle='#8a929c';q.beginPath();q.arc(21,20,19,0,7);q.fill();q.fillStyle='#6a727c';q.beginPath();q.arc(21,20,14,0,7);q.fill();q.fillStyle='#a6aeb8';q.beginPath();q.arc(21,20,12,0,7);q.fill();q.fillStyle='#3d434c';q.beginPath();q.arc(21,20,4,0,7);q.fill();
  q.strokeStyle='#4a5058';q.lineWidth=2;for(let i=0;i<6;i++){const a=i/6*6.28;q.beginPath();q.moveTo(21+Math.cos(a)*4,20+Math.sin(a)*4);q.lineTo(21+Math.cos(a)*11,20+Math.sin(a)*11);q.stroke()}for(let i=0;i<10;i++){const a=i/10*6.28;F(q,21+Math.cos(a)*16-1,20+Math.sin(a)*16-1,2,2,'#4a5058')}})}
function hpad(q,cx,cy){const c=(r,col)=>{q.fillStyle=col;q.beginPath();q.arc(cx,cy,r,0,7);q.fill()};c(24,'#5b5e65');c(22,'#e9ecf0');c(20,'#5b5e65');F(q,cx-8,cy-10,4,20,'#e9ecf0');F(q,cx+4,cy-10,4,20,'#e9ecf0');F(q,cx-4,cy-2,8,4,'#e9ecf0')}
function hazard(q,x,y,w,h){q.save();q.beginPath();q.rect(x,y,w,h);q.clip();F(q,x,y,w,h,'#d9a62a');q.fillStyle='#1e1f22';for(let i=-h;i<w;i+=8){q.beginPath();q.moveTo(x+i,y+h);q.lineTo(x+i+4,y+h);q.lineTo(x+i+4+h,y);q.lineTo(x+i+h,y);q.fill()}q.restore()}
function rubble(){return spr(22,12,q=>{for(let i=0;i<9;i++){const x=2+R()*16,y=4+R()*6,r=1+R()*3;q.fillStyle=pick(['#7d7a74','#8e8a82','#6a5a4a','#9a6a4a']);q.beginPath();q.ellipse(x,y,r+1,r*.7+1,0,0,7);q.fill()}F(q,3,5,10,1,'#5a3a22')})}

/* ================= zones ================= */
const put=(O,o,x,y)=>{O.push(Object.assign({},o,{x,y}));return o};
function free(O,x,y,r){return !O.some(o=>Math.abs(o.x-x)<r&&Math.abs(o.y-y)<r*.7)}
const Z={};
Z.city=function(){R=rng(101);const W=60,H=44,g=grid(W,H,'s');
 const rows=[[10,4],[28,4]],cols=[[22,4],[44,4]];for(const[y,h]of rows)rect(g,0,y,W,h,'r');for(const[x,w]of cols)rect(g,x,0,w,H,'r');
 rect(g,4,36,12,6,'g');rect(g,30,16,8,6,'g');rect(g,50,2,8,6,'g');
 const[ground,q]=cnv(W*T,H*T);paintGrid(g,q);
 /* lane lines + crosswalks */for(const[y]of rows)for(let x=0;x<W*T;x+=20){const tx=Math.floor(x/T);if(cols.some(([c,w])=>tx>=c-1&&tx<c+w+1))continue;F(q,x,(y+2)*T-1,10,2,'#d9b13b')}
 for(const[x]of cols)for(let y=0;y<H*T;y+=20){const ty=Math.floor(y/T);if(rows.some(([r,h])=>ty>=r-1&&ty<r+h+1))continue;F(q,(x+2)*T-1,y,2,10,'#d9b13b')}
 for(const[ry,rh]of rows)for(const[cx,cw]of cols){for(let i=0;i<cw*T;i+=6){F(q,cx*T+i+1,ry*T-12,3,10,'#dfe2e6');F(q,cx*T+i+1,(ry+rh)*T+2,3,10,'#dfe2e6')}for(let i=0;i<rh*T;i+=6){F(q,cx*T-12,ry*T+i+1,10,3,'#dfe2e6');F(q,(cx+cw)*T+2,ry*T+i+1,10,3,'#dfe2e6')}}
 for(let i=0;i<12;i++){const x=ri(0,W*T-1),y=ri(0,H*T-1);if(g[y/T|0][x/T|0]=='r'){q.fillStyle='#2a2c31';q.beginPath();q.arc(x,y,4,0,7);q.fill();F(q,x-3,y,6,1,'#45484f')}}
 const O=[],lights=[];
 /* blocks: building rows sit on the sidewalk, facing the road below them */
 const B=(x,y,o)=>put(O,building(o),x,y);
 B(5*T+30,10*T-6,{w:64,d:26,h:36,roof:'#6c707a',wall:'#5b6787',tank:1});B(14*T+20,10*T-6,{w:50,d:22,h:30,roof:'#77736c',wall:'#a8927a',awn:'#c84a3a'});
 B(30*T+10,10*T-6,{w:72,d:28,h:34,store:1,roof:'#6e7280',wall:'#e2e4e8'});lights.push([30*T+10,10*T-20,40,'#ffe6a0']);B(39*T,10*T-6,{w:44,d:24,h:46,roof:'#666a75',wall:'#c8b8a0'});
 B(52*T,10*T-6,{w:56,d:26,h:40,roof:'#6c6f79',wall:'#8a94a8',sign:'#2a62b8'});
 B(6*T,28*T-6,{w:60,d:26,h:40,roof:'#5f636e',wall:'#6e7a96'});B(15*T+6,28*T-6,{w:52,d:24,h:30,roof:'#72767f',wall:'#b79a86',awn:'#3a8a5a'});
 B(29*T+20,28*T-6,{w:56,d:24,h:52,roof:'#6a6c74',wall:'#b2a48e',tank:1});B(39*T+6,28*T-6,{w:48,d:24,h:32,roof:'#6c707a',wall:'#9aa3b6',sign:'#c8322a'});B(53*T,28*T-6,{w:60,d:26,h:36,roof:'#666a75',wall:'#5b6787'});
 B(8*T,H*T-8,{w:64,d:24,h:30,roof:'#6c707a',wall:'#a8927a'});B(32*T,H*T-8,{w:56,d:24,h:36,roof:'#5f636e',wall:'#7a6a8a'});B(52*T,H*T-8,{w:60,d:24,h:30,roof:'#72767f',wall:'#c8b8a0'});
 for(const[x,y]of[[6*T,40*T],[10*T,38*T],[13*T,41*T],[32*T,19*T],[35*T,21*T],[53*T,6*T],[56*T,4*T]])put(O,R()<.5?oak():pine(),x,y);
 for(const[x,y]of[[8*T,39*T],[31*T,21*T],[55*T,7*T]])put(O,bush(),x,y);
 /* curb-side clutter */for(let x=2*T;x<W*T;x+=7*T){for(const[ry,rh]of rows){if(cols.some(([c,w])=>x/T>c-2&&x/T<c+w+1))continue;put(O,lamp(),x,ry*T-3);put(O,lamp(),x+3*T,(ry+rh)*T+8);lights.push([x,ry*T-30,22,'#ffe6a0'])}}
 const sw=[[3,(10)*T-3],[19,(14)*T+10],[27,(10)*T-3],[48,(14)*T+10],[9,(32)*T+10],[36,(28)*T-3]];for(const[i,y]of sw){const x=i*T;put(O,pick([bench(),planter(),trash(),hydrant()]),x,y)}
 for(const[o,x,y]of[[car('taxi',0),8*T,12*T+4],[car('civ',0),36*T,13*T+10],[car('police',1),23*T,20*T],[car('blue',0),50*T,30*T+4],[car('red',1),46*T,40*T],[car('amb',0),14*T,31*T+10],[car('civ',1),24*T+10,4*T]])put(O,o,x,y);
 for(const[x,y]of[[24*T-4,19*T],[25*T,18*T],[23*T,21*T+4]])put(O,cone(),x,y);put(O,barrier(),45*T,9*T);put(O,barrier(),47*T,9*T);put(O,sandbags(4),18*T,26*T);
 for(const[x,y]of[[20*T,9*T-4],[41*T,9*T-4],[3*T,27*T-4]])put(O,barrel(pick(['#b8322a','#2f5fa8','#5f6b3f'])),x,y);put(O,crate(),26*T+6,26*T);put(O,crate(),27*T+4,26*T+2);
 return{w:W*T,h:H*T,ground,objs:O,lights,start:[24*T,16*T],dark:0}};
Z.forest=function(){R=rng(202);const W=60,H=44,g=grid(W,H,'g');for(let i=0;i<120;i++)rect(g,ri(0,W-1),ri(0,H-1),1,1,'G');
 const rv=46;for(let y=0;y<H;y++){const e=Math.round(Math.sin(y*.35)*1);rect(g,rv+e,y,5,1,'w')}rect(g,rv-1,20,7,3,'b');
 const pathPts=[[0,21],[10,20],[18,22],[26,19],[34,21],[45,21]],path2=[[30,43],[30,34],[28,26],[30,14],[32,0]];
 const stamp=(P,wd)=>{for(let i=0;i<P.length-1;i++){const[a,b]=[P[i],P[i+1]],n=Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1]))*2;for(let k=0;k<=n;k++){const x=Math.round(a[0]+(b[0]-a[0])*k/n),y=Math.round(a[1]+(b[1]-a[1])*k/n);rect(g,x-(wd>>1),y-(wd>>1),wd,wd,'d')}}};
 stamp(pathPts,2);stamp(path2,2);for(let y=-4;y<=4;y++)for(let x=-7;x<=7;x++)if(x*x/49+y*y/16<=1)g[20+y][30+x]='d';rect(g,18,25,7,4,'f');
 const[ground,q]=cnv(W*T,H*T);paintGrid(g,q);for(let y=0;y<5*T;y++)for(let x=(rv)*T+12;x<(rv+4)*T;x+=2)P1(q,x+(y%2),y,R()<.5?'#e8f6fe':'#8cc4ea');
 const O=[],lights=[];put(O,campfire(),30*T,20*T+6);lights.push([30*T,20*T,60,'#ffb050']);
 put(O,cabin(),22*T,17*T);put(O,tent(),35*T,19*T);put(O,tent('#5f6b3f'),37*T,23*T);put(O,tower(),38*T,16*T);put(O,cabin(),20*T,36*T);
 put(O,log(),27*T,23*T);put(O,log(),33*T,23*T+4);put(O,crate(),36*T,16*T);put(O,crate(),36*T+11,16*T+2);put(O,barrel('#5f6b3f'),37*T+6,17*T);put(O,car('civ',0),8*T,23*T);
 for(let x=17*T;x<26*T;x+=12)put(O,fence(12,0,'wood'),x,29*T+4);for(let y=0;y<H*T;y+=9){const e=Math.sin(y/T*.35)*T;put(O,rock(.6+R()*.5),rv*T+e-4,y);put(O,rock(.6+R()*.5),(rv+5)*T+e+4,y+5)}
 const ok=(x,y)=>{const r=g[y/T|0],t=r&&r[x/T|0];return(t=='g'||t=='G')&&free(O,x,y,14)&&!(x>15*T&&x<41*T&&y>14*T&&y<27*T)&&!(x>17*T&&x<26*T&&y>24*T&&y<31*T)};
 for(let i=0,t=0;i<260&&t<9000;t++){const x=R()*W*T,y=10+R()*(H*T-10);if(!ok(x,y))continue;put(O,R()<.8?pine(.85+R()*.4):oak(.9+R()*.3),x,y);i++}
 for(let i=0,t=0;i<50&&t<3000;t++){const x=R()*W*T,y=R()*H*T;if(!ok(x,y))continue;put(O,R()<.6?bush():rock(.7+R()*.5),x,y);i++}
 return{w:W*T,h:H*T,ground,objs:O,lights,start:[28*T,24*T],dark:0,water:[(rv-1)*T,0,7*T,H*T],bridge:[(rv-1)*T,20*T,7*T,3*T]}};
Z.army=function(){R=rng(303);const W=60,H=44,g=grid(W,H,'G');rect(g,3,4,W-6,H-7,'c');rect(g,3,20,W-6,4,'r');rect(g,27,H-3,6,3,'r');rect(g,27,20,6,H-20,'r');
 const[ground,q]=cnv(W*T,H*T);paintGrid(g,q);for(let x=4*T;x<(W-4)*T;x+=20)F(q,x,22*T-1,10,2,'#d9b13b');hpad(q,48*T,31*T);hazard(q,20*T,17*T,20*T,4);
 const O=[],lights=[];
 for(let x=3*T;x<(W-3)*T;x+=48)put(O,fence(Math.min(48,(W-3)*T-x),0),x,4*T);for(let x=3*T;x<27*T;x+=48)put(O,fence(Math.min(48,27*T-x),0),x,(H-3)*T);for(let x=33*T;x<(W-3)*T;x+=48)put(O,fence(Math.min(48,(W-3)*T-x),0),x,(H-3)*T);
 put(O,fence((H-8)*T,1),3*T,(H-3)*T);put(O,fence((H-8)*T,1),(W-3)*T,(H-3)*T);
 for(const[x,y]of[[5*T,6*T],[(W-5)*T,6*T],[25*T,(H-2)*T],[35*T,(H-2)*T]])put(O,tower(),x,y);
 put(O,hangar(),30*T,16*T);put(O,building({w:72,d:24,h:28,roof:'#4f5f8a',wall:'#d8c4a2',ac:2}),12*T,14*T);put(O,building({w:72,d:24,h:28,roof:'#4f5f8a',wall:'#d8c4a2',ac:2}),12*T,34*T);
 put(O,building({w:56,d:22,h:26,roof:'#3f6fa8',wall:'#c9ccd2',ac:1}),48*T,15*T);put(O,heli(),48*T,33*T);put(O,dish(),8*T,9*T);put(O,tankw(),7*T,30*T);put(O,tankw(),10*T,30*T);
 for(let i=0;i<3;i++)put(O,container(['#a8452e','#3a6a9a','#5f6b3f'][i]),40*T,(28+i*3)*T);put(O,container('#a8452e'),52*T,26*T);
 put(O,atent(),18*T,29*T);put(O,atent(),22*T,29*T);put(O,atent(),18*T,32*T);
 put(O,car('truck',1),35*T,30*T);put(O,car('army',1),37*T,31*T);put(O,car('army',0),24*T,26*T);put(O,car('truck',0),44*T,26*T);
 put(O,sandbags(5),30*T,(H-5)*T);put(O,sandbags(3),22*T,19*T);put(O,sandbags(3),38*T,19*T);for(let i=0;i<4;i++)put(O,barrier(),(25+i*3)*T,(H-6)*T);
 for(let i=0;i<6;i++)put(O,crate(),(44+i%3)*T,(34+(i/3|0))*T);for(let i=0;i<4;i++)put(O,barrel('#5f6b3f'),(14+i)*T,26*T);
 for(let x=6*T;x<(W-6)*T;x+=9*T){put(O,lamp(),x,20*T-3);lights.push([x,20*T-30,24,'#ffe6a0'])}
 for(let i=0;i<24;i++){const x=R()*W*T,y=R()*H*T;if(g[y/T|0][x/T|0]=='G'&&free(O,x,y,16))put(O,R()<.7?pine(.9):bush(),x,y)}
 return{w:W*T,h:H*T,ground,objs:O,lights,start:[30*T,(H-6)*T],dark:0}};
Z.bunker=function(){R=rng(404);const W=52,H=36,g=grid(W,H,'m');const[ground,q]=cnv(W*T,H*T);paintGrid(g,q);
 F(q,24*T,0,4*T,H*T,'#454a52');F(q,0,17*T,W*T,3*T,'#454a52');F(q,24*T+2,0,2,H*T,'#d9a62a');F(q,28*T-4,0,2,H*T,'#d9a62a');F(q,0,17*T+2,W*T,2,'#d9a62a');F(q,0,20*T-4,W*T,2,'#d9a62a');
 hazard(q,24*T,8*T,4*T,4);hpad(q,44*T,29*T);for(let i=0;i<14;i++){let x=ri(20,W*T-20),y=ri(30,H*T-20);for(let k=0;k<40;k++){F(q,x,y,1,1,'#1c1e22');x+=ri(-1,1);y+=R()<.7?1:0}}
 const O=[],lights=[];const Wl=(x,y,w,d)=>put(O,bwall(w*T,d*T),x*T,(y+d)*T+16);
 Wl(0,0,W,2);Wl(0,H-2,24,2);Wl(28,H-2,24,2);Wl(0,2,1,12);Wl(W-1,2,1,12);Wl(0,21,1,11);Wl(W-1,21,1,11);
 Wl(1,13,22,1);Wl(29,13,22,1);Wl(1,22,20,1);Wl(31,22,8,1);Wl(22,2,1,9);Wl(29,2,1,9);
 put(O,vault(),26*T,6*T);lights.push([26*T,4*T,40,'#9fd4ff']);
 put(O,consoleB(),6*T,8*T);put(O,consoleB(),11*T,8*T);lights.push([8*T,7*T,40,'#5fb0f0']);for(let i=0;i<4;i++)put(O,rack(),(15+i)*T,8*T);
 put(O,locker(),33*T,7*T);put(O,locker(),35*T,7*T);put(O,locker(),37*T,7*T);for(let i=0;i<6;i++)put(O,crate(),(40+i%3)*T,(9+(i/3|0))*T);put(O,tankv('#5f6b7a'),48*T,9*T);put(O,tankv('#6a5a3f'),45*T,9*T);
 put(O,gen(),6*T,30*T);put(O,gen(),10*T,30*T);lights.push([8*T,28*T,40,'#ff5040']);put(O,car('army',0),36*T,30*T);for(let i=0;i<5;i++)put(O,barrel(['#b8322a','#5f6b3f'][i%2]),(16+i)*T,31*T);
 lights.push([26*T,18*T,70,'#e8eef8'],[44*T,29*T,50,'#e8eef8']);for(const x of[6,20,32,46])lights.push([x*T,3*T,22,'#ff3a2a']);
 return{w:W*T,h:H*T,ground,objs:O,lights,start:[26*T,19*T],dark:.45,noShadow:1}};

/* ================= moods ================= */
function clone(c){const[d,q]=cnv(c.width,c.height);q.drawImage(c,0,0);return d}
function pxEach(c,fn){const q=c.getContext('2d'),id=q.getImageData(0,0,c.width,c.height);fn(id.data,c.width,c.height);q.putImageData(id,0,0)}
function grade(c,m){pxEach(c,d=>{for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const l=d[i]*.3+d[i+1]*.59+d[i+2]*.11;for(let k=0;k<3;k++)d[i+k]=(l+(d[i+k]-l)*m.sat)*m.mul[k]+m.add[k]}})}
const isOL=(d,i)=>d[i+3]==0||(d[i]<40&&d[i+1]<40&&d[i+2]<46);
function snowCap(c,o){pxEach(c,(d,w,h)=>{const mk=new Uint8Array(w*h);for(let y=1;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(!isOL(d,i)&&isOL(d,i-w*4))mk[y*w+x]=1}
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(mk[y*w+x])for(let k=0;k<2;k++){const i=((y+k)*w+x)*4;if(y+k>=h||isOL(d,i))break;const v=k?212:240;d[i]=v;d[i+1]=v+4;d[i+2]=255}
 if(o.roofD&&!o.wall)for(let y=2;y<o.roofD-1;y++)for(let x=2;x<w-2;x++){const i=(y*w+x)*4;if(isOL(d,i))continue;const v=230+(Math.random()*18|0);d[i]=v;d[i+1]=v+3;d[i+2]=255}})}
function vines(c,o){const q=c.getContext('2d'),w=c.width,h=c.height,top=o.roofD||h*.4;for(let n=0;n<w/10;n++){let x=R()*w,y=h-2;const len=R()*(h-top)*.9;for(let k=0;k<len;k++){F(q,x,y,1,1,R()<.5?'#3c6a2a':'#55893a');y-=1;x+=R()*2-1}}if(o.roofD)for(let n=0;n<w*o.roofD/60;n++)F(q,2+R()*(w-4),2+R()*(o.roofD-4),ri(1,3),1,R()<.5?'#4f7d35':'#6a8f3a')}
function burn(c){pxEach(c,d=>{for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const l=(d[i]+d[i+1]+d[i+2])/3,r=Math.random()<.35;d[i]=r?l*.55+60:l*.45+18;d[i+1]=r?l*.35+28:l*.42+14;d[i+2]=r?l*.25+12:l*.4+14}})}
const MOODS={base:{n:'기본'},
 ruin:{n:'폐허',fn(M){const q=M.ground.getContext('2d'),w=M.w,h=M.h;for(let k=0;k<w*h/1500;k++){let x=R()*w,y=R()*h;for(let i=0;i<ri(6,20);i++){P1(q,x,y,'#1c1d20');x+=ri(-1,1);y+=R()<.6?1:0}}
   for(let k=0;k<w*h/2200;k++){const x=R()*w|0,y=R()*h|0;for(let i=0;i<14;i++)F(q,x+ri(-6,6),y+ri(-4,4),ri(1,3),1,pick(['#3e8a34','#4a9a3c','#2f6a2a']))}
   for(let k=0;k<w*h/9000;k++){const x=R()*w,y=R()*h;for(let i=0;i<6;i++)F(q,x+ri(-5,5),y+ri(-3,3),ri(1,3),1,'#6a1a16')}
   for(const o of M.objs){o.c=clone(o.c);if(o.car)burn(o.c);else if(o.bld||o.tree)vines(o.c,o);if(o.bld&&!o.wall){const qq=o.c.getContext('2d');for(let i=0;i<4;i++)F(qq,ri(3,o.c.width-8),ri(o.roofD+3,o.c.height-5),ri(3,6),ri(2,4),'#1a1b1e')}}
   M.smoke=M.objs.filter(o=>o.car).slice(0,4).map(o=>[o.x,o.y-8]);M.fires=M.smoke.slice(0,2);for(let i=0;i<26;i++)M.objs.push(Object.assign(rubble(),{x:30+R()*(w-60),y:30+R()*(h-50)}));
   M.grade={sat:.72,mul:[.97,1,.9],add:[6,6,0]};M.tint='rgba(120,110,70,.16)'}},
 snow:{n:'겨울',fn(M){const q=M.ground.getContext('2d'),w=M.w,h=M.h;pxEach(M.ground,d=>{for(let i=0;i<d.length;i+=4){const k=.7+Math.random()*.12;d[i]=d[i]*(1-k)+238*k;d[i+1]=d[i+1]*(1-k)+243*k;d[i+2]=d[i+2]*(1-k)+252*k}});
   for(let k=0;k<w*h/300;k++)F(q,R()*w,R()*h,ri(1,2),1,'#c9d4e2');if(M.water){const[x,y,ww,hh]=M.water;q.save();q.globalAlpha=.75;F(q,x+T,y,ww-2*T,hh,'#a9cde6');q.restore()}
   for(const o of M.objs){o.c=clone(o.c);snowCap(o.c,o)}M.snow=1;M.grade={sat:.8,mul:[.96,.99,1.04],add:[0,2,8]};M.tint='rgba(170,200,240,.16)'}},
 rain:{n:'비 오는 밤',fn(M){const q=M.ground.getContext('2d'),w=M.w,h=M.h;for(let k=0;k<w*h/2500;k++){const x=R()*w,y=R()*h,rx=ri(4,10),ry=ri(2,4);q.fillStyle='#1c2a3caa';q.beginPath();q.ellipse(x,y,rx,ry,0,0,7);q.fill();F(q,x-rx/2,y-1,rx/2,1,'#5a7898')}
   for(const o of M.objs){if(o.bld&&!o.wall){o.c=clone(o.c);pxEach(o.c,(d,ww,hh)=>{for(let y=o.roofD;y<hh;y++)for(let x=0;x<ww;x++){const i=(y*ww+x)*4;if(d[i]==0x2b&&d[i+1]==0x3b&&d[i+2]==0x58&&Math.random()<.45){d[i]=255;d[i+1]=214;d[i+2]=130}}});M.lights.push([o.x,o.y-8,o.c.width*.4,'#ffcf7a'])}}
   if(!M.objs.some(o=>o.lamp))for(let i=0;i<10;i++){const x=40+R()*(w-80),y=40+R()*(h-60);M.objs.push(Object.assign(lamp(),{x,y}));M.lights.push([x,y-30,30,'#ffe6a0'])}
   M.rain=1;M.dark=Math.max(M.dark||0,.6);M.grade={sat:.7,mul:[.8,.86,1.05],add:[0,4,18]};M.tint='rgba(60,90,160,.22)';M.noShadow=1}},
 dusk:{n:'노을',fn(M){M.grade={sat:1,mul:[1.04,.95,.86],add:[12,3,0]};M.tint='rgba(255,140,60,.14)';M.longShadow=1}}};
function themed(k,th){const M=Z[k]();R=rng(k.length*97+th.length*13);const m=MOODS[th]||MOODS.base;if(m.fn)m.fn(M);
 if(M.grade){grade(M.ground,M.grade);const seen=new Set();for(const o of M.objs){if(seen.has(o.c))continue;seen.add(o.c);grade(o.c,M.grade)}}M.zoom=2.4;M.mood=th;return M}
window.CMAP={T,ZONES:[['city','도시 지역'],['forest','숲 지역'],['army','군사 기지'],['bunker','지하 벙커']],MOODS:Object.entries(MOODS).map(([k,v])=>[k,v.n]),build:(k,th)=>themed(k,th||'base')};
})();
