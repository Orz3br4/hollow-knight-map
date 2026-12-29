'use strict';
// 分類：id, 名稱, 顏色, 圖示(24x24 路徑), 是否預設顯示, 是否計入蒐集進度
const G=[
['蒐集要素','collect',[
 ['charm','護符','#ffd27a','M12 3 20 9 17 20H7L4 9Zm0 4.500L8.500 10 10 16h4l1.500-6Z',1,1],
 ['mask','面具碎片','#f4f1e6','M6 3l3 4h6l3-4 1 9c0 5-3.500 9-7 9s-7-4-7-9Zm3 8.500a1.800 2.500 0 1 0 0 .1Zm6 0a1.800 2.500 0 1 0 0 .1Z',1,1],
 ['vessel','容器碎片','#bfe2ff','M12 3a9 9 0 1 0 9 9h-4a5 5 0 1 1-5-5Z',1,1],
 ['notch','護符凹槽','#e7b7ff','M12 4a8 8 0 1 0 .01 0Zm0 4a4 4 0 1 1-.01 0Z',1,1],
 ['grub','幼蟲','#a9e57f','M12 4c5 0 8 3.500 8 8s-3 8-8 8-8-3.500-8-8 3-8 8-8ZM8.500 10a1.700 1.700 0 1 0 .01 0Zm7 0a1.700 1.700 0 1 0 .01 0Z',1,1],
 ['root','低語之根','#ff9fd0','M11 21V13C7 13 5 10 5 6c3.500 0 5.500 1.500 7 4.500C13.500 7 16 5 20 5c0 5-3 8-7 8v8Z',1,1],
 ['ore','蒼白礦石','#dfe8f2','M8 4h8l5 7-9 10L3 11Zm1.500 2.500L7 10.500h10L14.500 6.500Z',1,1],
 ['key','鑰匙與重要道具','#ffb36b','M8 3a5 5 0 1 0 1.700 9.700L11 14v2h2v2h2v2h5v-4l-7.300-7.300A5 5 0 0 0 8 3Zm-1 3.500a1.500 1.500 0 1 1-.01 0Z',1,1],
 ['journal','漫遊者日誌','#c9b79a','M5 3h12l2 2v16H7l-2-2Zm3 5h8V6.500H8Zm0 4h8v-1.500H8Zm0 4h5v-1.500H8Z',1,1],
 ['seal','聖巢印章','#9fc0ff','M12 2l3 4 5 1-1 5 1 5-5 1-3 4-3-4-5-1 1-5-1-5 5-1Zm0 6a4 4 0 1 0 .01 0Z',1,1],
 ['idol','國王神像','#e8e3c4','M7 2l2 5h6l2-5 1 9-3 3 2 7H7l2-7-3-3Z',1,1],
 ['arcane','神祕蛋','#9aa3b5','M12 2c4 0 7 6 7 11a7 7 0 1 1-14 0C5 8 8 2 12 2Zm-1 6v8h2V8Z',1,1],
 ['rancid','腐臭蛋','#e0a05a','M12 3c4 0 7 5.500 7 10.500a7 7 0 1 1-14 0C5 8.500 8 3 12 3Z',1,1],
 ['flame','格林眷屬的火焰','#ff5a63','M12 2c1 4 6 6.500 6 12a6 6 0 1 1-12 0c0-3 2-4.500 2.500-7C11 8 12 5 12 2Zm0 11a3 3 0 1 0 .01 0Z',1,1],
]],
['能力與強化','collect',[
 ['ability','移動能力與夢之釘','#8fd6ff','M3 6c5 0 8 2 9 6 1-4 4-6 9-6-1 7-4 10-7 11l-2 4-2-4C7 16 4 13 3 6Z',1,1],
 ['spell','法術','#cfeaff','M12 2l2.200 7.800L22 12l-7.800 2.200L12 22l-2.200-7.800L2 12l7.800-2.200Z',1,1],
 ['nailart','骨釘技藝','#ffe3a8','M20 3 9.500 13.500l1.500 1.500L21 4ZM7 13l4 4-1.500 1.500-1.500-1L4 21l-1-1 3.500-4-1-1.500Z',1,1],
 ['nail','骨釘強化','#d4d9e2','M12 2l2.500 5v8H17v2h-3.500v5h-3v-5H7v-2h2.500V7Z',1,1],
]],
['人物','people',[
 ['merchant','商人與服務','#ffcf5c','M4 9h16l-1.500 12h-13ZM8 9a4 4 0 0 1 8 0h-2a2 2 0 0 0-4 0Z',1,0],
 ['npc','其他角色','#7fe0b8','M12 3a5 5 0 1 0 .01 0ZM4 21c0-5 3-7.500 8-7.500s8 2.500 8 7.500Z',1,0],
 ['wander','旅人的每次出沒','#5fd0d6','M9 3a4 4 0 1 0 .01 0ZM2.500 20c0-4.500 2.500-7 6.500-7 1.500 0 2.700.3 3.700 1V20Zm12-9 7 5-7 5v-3.500h-1v-3h1Z',1,0],
 ['cornifer','地圖與柯尼法','#e9d3a0','M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2Zm6 0v12l1 .3v-12Zm5 1.700v12l1 .3V7Z',1,0],
 ['ghost','亡魂','#c5b8ff','M12 3c5 0 7 4 7 8v10l-2.500-2-2.200 2-2.300-2-2.300 2-2.200-2L5 21V11c0-4 2-8 7-8ZM9.500 9a1.500 2 0 1 0 .01 0Zm5 0a1.500 2 0 1 0 .01 0Z',0,0],
]],
['戰鬥','fight',[
 ['boss','頭目','#ff6b5e','M12 2l3 5 6-3-2 8 1 5-5 1-3 4-3-4-5-1 1-5-2-8 6 3Zm-3 9.500 2 2.500V12Zm6 0-2 .5v2Z',1,0],
 ['dboss','夢境頭目','#ff9ad5','M12 2l3 5 6-3-2 8 1 5-5 1-3 4-3-4-5-1 1-5-2-8 6 3Zm-3 9.500 2 2.500V12Zm6 0-2 .5v2Z',1,0],
 ['warrior','戰士之夢','#d9a5ff','M5 3l7 7 7-7 2 2-7 7 5 5-2 2-5-5-5 5-2-2 5-5-7-7Z',1,0],
 ['dreamer','守夢人','#fff0b8','M12 3c5 0 8 4 8 9s-3 9-8 9-8-4-8-9 3-9 8-9ZM7 11c1 2 3 2 4 0Zm6 0c1 2 3 2 4 0Z',1,0],
 ['enemy','敵人（獵手筆記）','#d58a72','M8 3l1.500 4h5L16 3l2 1-1 4a7 7 0 0 1 2 5c0 4-3 8-7 8s-7-4-7-8a7 7 0 0 1 2-5L6 4Zm1 8 2 2.500V12Zm6 0-2 1v1.500Z',0,0],
 ['mimic','假幼蟲（陷阱）','#7f9a5a','M12 4c5 0 8 3.500 8 8s-3 8-8 8-8-3.500-8-8 3-8 8-8ZM7 9l3 3 1-1Zm10 0-4 2 1 1ZM8 16h8l-1-2-1 1-1-1-1 1-1-1-1 1-1-1Z',0,0],
]],
['設施','explore',[
 ['bench','長椅','#e8edf4','M3 9h18v3H3Zm2 4h2v6H5Zm12 0h2v6h-2ZM5 5h14v3H5Z',1,0],
 ['stag','鹿角蟲站','#d9b48a','M4 3c0 4 2 6 5 6.500V12h6V9.500c3-.5 5-2.500 5-6.500h-2c0 2-1 3.500-3 4V4h-2v5h-2V4H9v3C7 6.500 6 5 6 3Zm4 11h8l-2 7h-4Z',1,0],
 ['tram','軌道車站','#8ea2b8','M5 4h14v12H5Zm2 2v5h4V6Zm6 0v5h4V6ZM3 18h18v2H3Z',1,0],
 ['spa','溫泉','#7ad3e6','M4 14h16c0 4-3 7-8 7s-8-3-8-7ZM8 3c2 2-2 4 0 8h1.500c-2-4 2-5 0-8Zm5 0c2 2-2 4 0 8h1.500c-2-4 2-5 0-8Z',1,0],
 ['place','重要地點','#ffe08a','M4 21V10l8-7 8 7v11h-6v-6h-4v6Z',1,0],
 ['cocoon','生命血繭','#4fb2ff','M12 2c5 4 7 8 7 12a7 7 0 1 1-14 0c0-4 2-8 7-12Z',1,0],
 ['totem','靈魂圖騰','#b9c4d2','M8 2h8l1 7-2 3 1 10H8l1-10-2-3Zm4 3a2 2 0 1 0 .01 0Z',0,0],
]],
['探索','explore',[
 ['wall','可破壞的牆','#b89f7c','M3 4h8l-2 4 2 4-2 4 2 4H3Zm12 0h6v16h-6l2-4-2-4 2-4Z',0,0],
 ['floor','可砸穿的地板','#a98de0','M10 2h4v8h4l-6 6-6-6h4ZM3 18h6l1 3H3Zm12 0h6v3h-7Z',0,0],
 ['lever','拉桿與機關','#9fb0a0','M14 3a3 3 0 1 1-1.500 5.600L10 16h8v4H4v-4h4l3-8.500A3 3 0 0 1 14 3Z',0,0],
 ['toll','收費機','#e0c060','M6 3h12v18H6Zm3 3v3h6V6Zm3 6a2.500 2.500 0 1 0 .01 0Z',0,0],
 ['lore','碑文','#93b5a0','M6 21V8a6 6 0 0 1 12 0v13Zm3-11h6V8.500H9Zm0 4h6v-1.500H9Z',0,0],
 ['chest','吉歐寶箱','#f0b860','M4 10c0-4 2-6 4-6h8c2 0 4 2 4 6Zm0 2h6v3h4v-3h6v8H4Z',1,0],
 ['rock','吉歐礦石','#cfd6dd','M9 5l6-1 5 7-2 8H6l-3-6Zm1 3-3 5 3-1Zm5-1 1 6 1-2Z',0,0],
]]];
const C={},ORDER=[];
for(const [g,p,L] of G)for(const [id,name,col,path,on,prog] of L){C[id]={id,name,col,path,on,prog,g,p};ORDER.push(id)}
const $=s=>document.querySelector(s),KEY='hk-map-v1';
const el=(t,o={},...k)=>{const e=document.createElement(t);for(const a in o)a in e?e[a]=o[a]:e.setAttribute(a,o[a]);e.append(...k);return e};
let store={};try{store=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
const found=new Set(store.found||[]),on=new Set((store.on||ORDER.filter(i=>C[i].on)).filter(i=>C[i]));
const opt=Object.assign({hideFound:false,showNames:true,showTerrain:true,zone:''},store.opt);
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({found:[...found],on:[...on],opt}))}catch{}};

// ---- 圖示
const ICON=30,img={},svgURL=(c,dim)=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="-6 -6 36 36"><circle cx="12" cy="12" r="16" fill="#0c1017" stroke="${c.col}" stroke-width="2"/><g transform="translate(2.200 2.200) scale(.82)"><path fill="${c.col}" fill-rule="evenodd" d="${c.path}"/></g></svg>`);
const cv=$('#map'),cx=cv.getContext('2d');let W=0,H=0,dpr=1,M,T,base=new Image,items=[],byId={},stacks=[],sel=null,hov=null;
const v={x:0,y:0,k:.2};let kmin=.1;const kmax=6;
const ZC={'遺忘十字路':'#a9cfe8','淚水之城':'#a3aef5','真菌荒地':'#e0dc9a','蒼綠之徑':'#a5dd94','王國邊緣':'#cdbfae','蜂巢':'#ecd76a','深邃巢穴':'#a5b6ce','水晶山峰':'#edbfe8','王后花園':'#94b597','皇家水道':'#79dcd2','安息之地':'#efb18a','古老盆地':'#b9b9b9','深淵':'#8d8d95','霧之峽谷':'#f0b4d2','呼嘯懸崖':'#9c9c9c','德特茅斯':'#c4c4c4','國王山道':'#9c9c9c'};
const norm=s=>s.toLowerCase().replace(/[’'\s·・]/g,'');

Promise.all([fetch('data/markers.json').then(r=>r.json()),fetch('data/terrain.json').then(r=>r.json()),new Promise((a,b)=>{base.onload=a;base.onerror=b;base.src='assets/map.webp'}),...ORDER.map(i=>new Promise(r=>{const m=img[i]=new Image;m.onload=r;m.onerror=r;m.src=svgURL(C[i])}))]).then(([m,t])=>{
 M=m;T=t;items=m.items;
 for(const i of items){byId[i.i]=i;i.k=norm([i.n,i.e,i.z,C[i.c].name,i.d||''].join('|'));i.kn=norm(i.n+'|'+i.e)}
 for(const r of T){r.path=new Path2D;let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const poly of r.p)for(const ring of poly){for(let i=0;i<ring.length;i+=2){const x=ring[i],y=ring[i+1];i?r.path.lineTo(x,y):r.path.moveTo(x,y);a=Math.min(a,x);c=Math.max(c,x);b=Math.min(b,y);d=Math.max(d,y)}r.path.closePath()}r.b=[a,b,c,d]}
 buildUI();$('#load').remove();resize();fit();restack();
 const h=decodeURIComponent(location.hash.slice(1));if(byId[h])go(byId[h]);
}).catch(e=>{console.error(e);$('#load').textContent='地圖載入失敗，請重新整理頁面。'});

// ---- 顯示哪些圖標
const shown=i=>on.has(i.c)&&(!opt.zone||i.z===opt.zone)&&!(opt.hideFound&&found.has(i.i));
function restack(){const m=new Map;for(const i of items)if(shown(i)||i===sel){const k=i.in?Math.round(i.x)+','+Math.round(i.y):i.i;m.has(k)?m.get(k).push(i):m.set(k,[i])}
 stacks=[...m.values()].map(L=>({x:L[0].x,y:L[0].y,L})).sort((a,b)=>a.y-b.y);draw()}
const sx=x=>x*v.k+v.x,sy=y=>y*v.k+v.y,rad=()=>Math.max(6.500,Math.min(17,5.500+v.k*8));
let raf=0;const draw=()=>{raf||=requestAnimationFrame(paint)};
function paint(){raf=0;if(!M)return;cx.setTransform(dpr,0,0,dpr,0,0);cx.fillStyle='#080a0f';cx.fillRect(0,0,W,H);
 cx.save();cx.translate(v.x,v.y);cx.scale(v.k,v.k);cx.imageSmoothingQuality='high';cx.drawImage(base,0,0,M.w,M.h);
 if(opt.showTerrain&&v.k>.45){const a=Math.min(1,(v.k-.45)/.5);cx.lineWidth=1.100/v.k;cx.lineJoin='round';
  for(const r of T){const b=r.b;if(sx(b[2])<0||sy(b[3])<0||sx(b[0])>W||sy(b[1])>H)continue;const c=ZC[r.z]||'#bbb';cx.fillStyle=c;cx.globalAlpha=.07*a;cx.fill(r.path,'evenodd');cx.strokeStyle=c;cx.globalAlpha=.42*a;cx.stroke(r.path)}cx.globalAlpha=1}
 cx.restore();
 cx.textAlign='center';cx.textBaseline='middle';cx.lineJoin='round';
 for(const [n,x,y,big] of M.labels){if(!big&&v.k<.42||v.k>2.200)continue;const s=big?Math.max(12,Math.min(26,40*v.k)):Math.max(11,Math.min(17,20*v.k));cx.font=`600 ${s}px "Noto Serif TC","Songti TC","PMingLiU",serif`;cx.globalAlpha=v.k>1.200?.45:.85;cx.strokeStyle='#080a0f';cx.lineWidth=4;cx.strokeText(n,sx(x),sy(y));cx.fillStyle=ZC[n]||'#e8e4d8';cx.fillText(n,sx(x),sy(y))}cx.globalAlpha=1;
 const r=rad(),names=opt.showNames&&v.k>1.300,taken=[];
 for(const s of stacks){const x=sx(s.x),y=sy(s.y);if(x<-40||y<-40||x>W+40||y>H+40)continue;
  const act=s.L.includes(sel),done=s.L.every(i=>found.has(i.i)),R=act?r*1.350:r;s.r=R;
  if(act){cx.beginPath();cx.arc(x,y,R+5,0,7);cx.strokeStyle='#ff9b45';cx.lineWidth=3;cx.stroke()}
  cx.globalAlpha=done&&!act?.38:1;const top=act?sel:s.L[0];cx.drawImage(img[top.c],x-R*1.060,y-R*1.060,R*2.120,R*2.120);cx.globalAlpha=1;
  if(done&&r>8){cx.strokeStyle='#ff9b45';cx.lineWidth=2.500;cx.beginPath();cx.moveTo(x-R*.45,y);cx.lineTo(x-R*.1,y+R*.38);cx.lineTo(x+R*.5,y-R*.42);cx.stroke()}
  if(s.L.length>1){const t=s.L.length+'';cx.font='600 11px system-ui';const w=Math.max(16,cx.measureText(t).width+8);cx.fillStyle='#ff9b45';cx.beginPath();cx.roundRect(x+R*.4,y-R-6,w,16,8);cx.fill();cx.fillStyle='#14100a';cx.fillText(t,x+R*.4+w/2,y-R+2.500)}
  if(names||act){const t=s.L.length>1&&!act?`${s.L[0].n} 等 ${s.L.length} 項`:top.n;cx.font='500 13px "Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif';const w=cx.measureText(t).width/2+4,ty=y+R+11,b=[x-w,ty-8,x+w,ty+8];
   if(act||!taken.some(q=>q[0]<b[2]&&q[2]>b[0]&&q[1]<b[3]&&q[3]>b[1])){taken.push(b);cx.strokeStyle='#080a0f';cx.lineWidth=4;cx.strokeText(t,x,ty);cx.fillStyle=done?'#9aa1ac':'#ece8dc';cx.fillText(t,x,ty)}}
 }}
function resize(){const b=cv.parentElement.getBoundingClientRect();dpr=Math.min(3,devicePixelRatio||1);const ox=b.width-W,oy=b.height-H;if(W){v.x+=ox/2;v.y+=oy/2}W=b.width;H=b.height;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);if(M)kmin=Math.min(W/M.w,H/M.h)*.8;draw();place()}
new ResizeObserver(resize).observe($('#stage'));
function clamp(){const m=80;v.x=Math.min(W-m,Math.max(m-M.w*v.k,v.x));v.y=Math.min(H-m,Math.max(m-M.h*v.k,v.y))}
function fit(){v.k=Math.min(W/M.w,H/M.h)*.97;v.x=(W-M.w*v.k)/2;v.y=(H-M.h*v.k)/2;draw();place()}
function zoom(f,x=W/2,y=H/2){const k=Math.max(kmin,Math.min(kmax,v.k*f));v.x=x-(x-v.x)*k/v.k;v.y=y-(y-v.y)*k/v.k;v.k=k;clamp();draw();place();tip()}
function go(i){if(!on.has(i.c)){on.add(i.c);save();syncCats()}if(opt.zone&&opt.zone!==i.z){opt.zone='';$('#zone').value='';save();counts()}
 if(matchMedia('(max-width:760px)').matches)shut(true);
 requestAnimationFrame(()=>{const b=$('#stage').getBoundingClientRect();if(b.width!==W)resize();v.k=Math.max(v.k,1.500);v.x=W/2-i.x*v.k;v.y=H*(W<700?.32:.5)-i.y*v.k;pick([i])})}

// ---- 點選與拖曳
function near(x,y,pad=3){const L=[];for(const s of stacks){const d=Math.hypot(sx(s.x)-x,sy(s.y)-y);if(d<=(s.r||rad())+pad)L.push([d,s])}return L.sort((a,b)=>a[0]-b[0]).map(a=>a[1])}
const pts=new Map;let moved=0,pinch=0;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.offsetX,e.offsetY]);if(pts.size===1)moved=0;pinch=0;tip()});
cv.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);
 if(!p){const s=near(e.offsetX,e.offsetY)[0];cv.classList.toggle('over',!!s);if(s!==hov||s)tip(s);hov=s;return}
 const dx=e.offsetX-p[0],dy=e.offsetY-p[1];
 if(pts.size===1){moved+=Math.hypot(dx,dy);if(moved>5){cv.classList.add('drag');v.x+=dx;v.y+=dy;clamp();draw();place()}p[0]=e.offsetX;p[1]=e.offsetY}
 else{p[0]=e.offsetX;p[1]=e.offsetY;moved=99;const [a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;if(pinch){v.x+=mx-pinch[1];v.y+=my-pinch[2];zoom(d/pinch[0],mx,my)}pinch=[d,mx,my]}});
const up=e=>{if(!pts.delete(e.pointerId))return;pinch=0;cv.classList.remove('drag');if(e.type==='pointerup'&&moved<=5&&!pts.size){const L=near(e.offsetX,e.offsetY,e.pointerType==='touch'?9:3);pick(L.flatMap(s=>s.L))}};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('pointerleave',()=>tip());
cv.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*(e.deltaMode?.05:.0016)),e.offsetX,e.offsetY)},{passive:false});
cv.addEventListener('dblclick',e=>{if(!near(e.offsetX,e.offsetY).length)zoom(1.800,e.offsetX,e.offsetY)});
cv.addEventListener('keydown',e=>{const s=70,m={ArrowLeft:[s,0],ArrowRight:[-s,0],ArrowUp:[0,s],ArrowDown:[0,-s]}[e.key];if(m){v.x+=m[0];v.y+=m[1];clamp();draw();place()}else if(e.key==='+'||e.key==='=')zoom(1.300);else if(e.key==='-')zoom(1/1.300);else if(e.key==='0')fit();else return;e.preventDefault()});
addEventListener('keydown',e=>{if(e.key==='Escape')pick([]);if(e.key==='/'&&document.activeElement!==$('#q')){e.preventDefault();shut(false);$('#q').focus()}});
function tip(s){const t=$('#tip');if(!s){t.hidden=true;return}t.textContent=s.L.length>1?`${s.L[0].n} 等 ${s.L.length} 項`:s.L[0].n;t.hidden=false;const x=sx(s.x),y=sy(s.y),w=t.offsetWidth;t.style.left=Math.max(4,Math.min(W-w-4,x-w/2))+'px';t.style.top=(y-s.r-38<4?y+s.r+8:y-s.r-38)+'px'}

// ---- 說明卡
let list=[];
function pick(L){list=L;sel=L.length===1?L[0]:null;card();restack();if(sel)history.replaceState(null,'','#'+encodeURIComponent(sel.i));else history.replaceState(null,'',location.pathname+location.search)}
function icon(c){return el('img',{src:img[c].src,alt:''})}
function hit(i,f){const b=el('button',{className:'hit'+(found.has(i.i)?' done':'')},icon(i.c),el('span',{},el('b',{textContent:i.n+(i.q>1?` ×${i.q}`:'')}),el('small',{textContent:[C[i.c].name,i.z].filter(Boolean).join('，')})));b.onclick=()=>f(i);return b}
function card(){const p=$('#pop');p.replaceChildren();p.hidden=!list.length;document.body.classList.toggle('pop',!!list.length);if(!list.length)return;
 const x=el('button',{className:'icon x','aria-label':'關閉',textContent:'✕'});x.onclick=()=>pick([]);p.append(x);p.classList.toggle('many',!sel);
 if(!sel){p.append(el('h3',{textContent:`這裡有 ${list.length} 項`}));const all=list;for(const i of all)p.append(hit(i,j=>{back=all;list=[j];sel=j;card(all);restack();history.replaceState(null,'','#'+encodeURIComponent(j.i))}))}
 else{const i=sel;p.append(el('h3',{textContent:i.n+(i.q>1?` ×${i.q}`:'')}),el('p',{className:'en',textContent:i.e}));if(i.d)p.append(el('p',{textContent:i.d}));
  p.append(el('p',{className:'meta',textContent:[C[i.c].name,i.z,i.in?'位於室內或特殊區域，圖標標在入口':''].filter(Boolean).join('，')}));
  const c=el('input',{type:'checkbox',checked:found.has(i.i),id:'done'});c.onchange=()=>{c.checked?found.add(i.i):found.delete(i.i);save();counts();restack()};
  const cp=el('button',{textContent:'複製連結'});cp.onclick=()=>navigator.clipboard.writeText(location.href).then(()=>toast('已複製連結'),()=>toast('無法複製，請從網址列複製'));
  p.append(el('div',{className:'act'},el('label',{},c,'已完成'),cp));
  if(back&&back.includes(i)){const b=el('button',{textContent:'返回清單'});b.onclick=()=>pick(back);p.append(b)}else back=null}
 p.scrollTop=0;place()}
let back=null;
function place(){const p=$('#pop');if(p.hidden||!list.length||W<700&&matchMedia('(max-width:760px)').matches)return;const i=list[0],x=sx(i.x),y=sy(i.y),w=p.offsetWidth,h=p.offsetHeight;let l=x+28;if(l+w>W-12)l=x-w-28;p.style.left=Math.max(12,Math.min(W-w-12,l))+'px';p.style.top=Math.max(12,Math.min(H-h-12,y-h/3))+'px'}
let tt;function toast(t){const e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,2200)}

// ---- 側邊面板
const shut=b=>{document.body.classList.toggle('shut',b)};
function buildUI(){
 const root=$('#cats');
 for(const [g,,L] of G){const b=el('button',{textContent:'全開／全關'});b.onclick=()=>{const all=L.every(c=>on.has(c[0]));for(const c of L)all?on.delete(c[0]):on.add(c[0]);upd()};root.append(el('h2',{},g,b));
  for(const [id] of L){const c=C[id],t=el('button',{className:'t'},icon(id),el('span',{textContent:c.name}),el('span',{className:'n'})),l=el('button',{className:'l',textContent:'清單','aria-label':c.name+'清單'});
   t.onclick=()=>{on.has(id)?on.delete(id):on.add(id);upd()};l.onclick=()=>{listing=id;$('#q').value='';search()};c.row=el('div',{className:'cat'},t,l);root.append(c.row)}}
 const zs=[...new Set(items.map(i=>i.z).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'zh-Hant'));for(const z of zs)$('#zone').append(el('option',{value:z,textContent:z}));
 if(!zs.includes(opt.zone))opt.zone='';$('#zone').value=opt.zone;$('#zone').onchange=e=>{opt.zone=e.target.value;save();counts();restack();if(opt.zone){const L=items.filter(i=>i.z===opt.zone);frame(L)}else fit();if(!$('#results').hidden)search()};
 for(const k of['hideFound','showNames','showTerrain']){$('#'+k).checked=opt[k];$('#'+k).onchange=e=>{opt[k]=e.target.checked;save();restack()}}
 for(const b of document.querySelectorAll('[data-p]'))b.onclick=()=>{const p=b.dataset.p;on.clear();if(p==='all')ORDER.forEach(i=>on.add(i));else if(p!=='none')ORDER.filter(i=>C[i].p===p).forEach(i=>on.add(i));upd()};
 $('#q').oninput=()=>{listing=null;search()};
 $('#q').onkeydown=e=>{if(e.key==='Enter'){const b=$('#results .hit');b&&b.click()}};
 $('#close').onclick=()=>shut(true);$('#open').onclick=()=>shut(false);$('#zin').onclick=()=>zoom(1.500);$('#zout').onclick=()=>zoom(1/1.500);$('#zfit').onclick=fit;
 $('#exp').onclick=()=>{const a=el('a',{href:URL.createObjectURL(new Blob([JSON.stringify({app:KEY,found:[...found]})],{type:'application/json'})),download:'空洞騎士進度.json'});a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1e3)};
 $('#imp').onclick=()=>$('#file').click();
 $('#file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const d=JSON.parse(await f.text());if(d.app!==KEY||!Array.isArray(d.found))throw 0;const L=d.found.filter(i=>byId[i]);if(found.size&&!confirm(`匯入的檔案有 ${L.length} 項，會取代目前的 ${found.size} 項進度。確定嗎？`))return;found.clear();L.forEach(i=>found.add(i));save();counts();card();restack();toast(`已匯入 ${L.length} 項`)}catch{toast('這不是本地圖匯出的進度檔')}};
 $('#reset').onclick=()=>{if(found.size&&confirm(`確定清除 ${found.size} 項已完成的紀錄？這無法復原。`)){found.clear();save();counts();card();restack()}};
 if(matchMedia('(max-width:760px)').matches)shut(true);syncCats();counts()}
const upd=()=>{save();syncCats();restack()};
function syncCats(){for(const i of ORDER){const r=C[i].row;if(!r)continue;r.classList.toggle('off',!on.has(i));r.firstChild.setAttribute('aria-pressed',on.has(i))}}
function counts(){let a=0,b=0;const n={},d={};for(const i of items){if(C[i.c].prog){b++;found.has(i.i)&&a++}if(opt.zone&&i.z!==opt.zone)continue;n[i.c]=(n[i.c]||0)+1;if(found.has(i.i))d[i.c]=(d[i.c]||0)+1}
 $('#ptext').textContent=`${a} / ${b}`;$('#pbar').style.width=a/b*100+'%';
 for(const i of ORDER){const e=C[i].row.querySelector('.n');e.textContent=`${d[i]||0} / ${n[i]||0}`;e.classList.toggle('full',n[i]>0&&d[i]===n[i])}}
function frame(L){if(!L.length)return;const xs=L.map(i=>i.x),ys=L.map(i=>i.y),a=Math.min(...xs),b=Math.max(...xs),c=Math.min(...ys),d=Math.max(...ys);v.k=Math.max(kmin,Math.min(2,Math.min(W/(b-a+160),H/(d-c+160))));v.x=W/2-(a+b)/2*v.k;v.y=H/2-(c+d)/2*v.k;draw();place()}
let listing=null;
function search(){const q=norm($('#q').value),R=$('#results'),F=$('#filters');if(!q&&!listing){R.hidden=true;F.hidden=false;R.replaceChildren();return}
 let L=listing?items.filter(i=>i.c===listing&&(!opt.zone||i.z===opt.zone)):items.filter(i=>i.k.includes(q)).map(i=>[i.kn.startsWith(q)?0:i.kn.includes(q)?1:2,i]).sort((a,b)=>a[0]-b[0]||ORDER.indexOf(a[1].c)-ORDER.indexOf(b[1].c)).map(a=>a[1]);
 const hd=el('div',{className:'hd'},el('span',{textContent:listing?`${C[listing].name}，共 ${L.length} 個`:L.length?`找到 ${L.length} 個`:'找不到符合的項目，試試較短的關鍵字'})),bk=el('button',{textContent:'返回篩選'});bk.onclick=()=>{listing=null;$('#q').value='';search()};hd.append(bk);
 R.replaceChildren(hd,...L.slice(0,300).map(i=>hit(i,go)));if(L.length>300)R.append(el('p',{className:'hd',textContent:'只列出前 300 個，請輸入更完整的關鍵字。'}));R.hidden=false;F.hidden=true;$('#panel').scrollTop=0}
addEventListener('hashchange',()=>{const h=decodeURIComponent(location.hash.slice(1));if(byId[h]&&byId[h]!==sel)go(byId[h])});
