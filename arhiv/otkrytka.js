// Конструктор почтовой открытки. Всё считается в браузере: снимок никуда не отправляется.
// Размеры в миллиметрах. Формы (две краски и просвет до бумаги) рисуются на холсте, оттиск на бумаге собирает видеокарта.
const OTKRYTKA=(()=>{
const $=i=>document.getElementById(i),host=$("p-otkrytka"),mk=(w,h)=>{const c=document.createElement("canvas");c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),spike=t=>t<=0?0:t>=1?1:t<.5?16*t**5:1-((-2*t+2)**5)/2,calm=matchMedia("(prefers-reduced-motion:reduce)").matches,phone=()=>innerWidth<=760;
// бумага, первая краска, вторая
const PAL=[["#ebe0ca","#23211f","#a8402f"],["#bfd2e0","#33457a","#a8402f"],["#f0e3b6","#23211f","#a8402f"],["#e3c4c0","#a8402f","#23211f"],["#c6dccd","#24584a","#a8402f"],["#cbc4d8","#33457a","#23211f"],["#dd9a90","#23211f","#7c2f24"],["#c3a98a","#23211f","#a8402f"],["#ebe6dc","#33457a","#a8402f"],["#ebe6dc","#24584a","#dfb12a"],["#ebe6dc","#a8402f","#33457a"],["#34467a","#efe9dc","#d98a86"]],BW=["#eae8e3","#23211f","#7d7974"];
const FOTO="nevsky suna prudy nab neva birzha passazh larinsky konka skver most luzhniki avtobusy gorka gagarina zastava kanal-1 strastnaya senatskaya kama".split(" ");
const W={ru:{fmt:"Формат",v:"вертикальная",h:"горизонтальная",ph:"Снимок",own:"загрузить свой",no:"без снимка",safe:"снимок остаётся в вашем браузере, на сайт не загружается",pr:"Печать",P:["снимок","растр","две краски","цвет"],fn:"Шрифт",wg:"Насыщенность",cl:"Краска",pp:"Бумага",K:["хлопок","верже","картон"],age:"Возраст",dr:"Рисунок",pero:"перо",nib:"плакатное перо",kar:"карандаш",wd:"толщина",sm:"сглаживание",ink:["первая краска","вторая","бумага"],undo:"назад",redo:"вперёд",clr:"стереть рисунок",ob:"Оборот",O:{net:"цифровая, без оборота",kart:"почтовая карточка",marka:"марка и штемпель",pismo:"письмо"},sg:"Наш знак",G:["строкой по краю","только знаком"],letter:"текст письма",to:"куда",who:"кому",ix:"индекс",city:"город и дата на штемпеле",
  t1:"главное слово",t2:"вторая строка",M:{foto:"двигать снимок",slovo:"двигать слово",pero:"рисовать"},rnd:"наугад",back:"оборот",face:"лицо",print:"PDF в печать",story:"сторис",net1:"латиницы в архивных шрифтах пока нет, такие буквы набраны Timezone",drop:"бросьте снимок на стол",bad:"этот файл не открылся, подойдёт JPG, PNG или WebP",wait:"печатаю",ok:"сохранено",err:"не получилось сохранить",decl:"не сохранено",nosave:"здесь файл не сохранить, откройте страницу в браузере",pdf:"111 × 154 мм с вылетами, лицо и оборот",pdf1:"111 × 154 мм с вылетами",komp:"Композиция",zoom:"Крупнее или мельче",hint:"рисуйте пальцем, мышью или тачпадом"},
en:{fmt:"Format",v:"portrait",h:"landscape",ph:"Photograph",own:"upload your own",no:"no photograph",safe:"the photograph stays in your browser and is not uploaded",pr:"Printing",P:["photograph","halftone","two inks","colour"],fn:"Typeface",wg:"Weight",cl:"Ink",pp:"Paper",K:["cotton","laid","board"],age:"Age",dr:"Drawing",pero:"pen",nib:"broad nib",kar:"pencil",wd:"width",sm:"smoothing",ink:["first ink","second","paper"],undo:"undo",redo:"redo",clr:"erase the drawing",ob:"Back",O:{net:"digital, no back",kart:"postal card",marka:"stamp and postmark",pismo:"letter"},sg:"Our mark",G:["a line on the edge","the sign only"],letter:"your letter",to:"address",who:"name",ix:"postcode",city:"city and date on the postmark",
  t1:"main word",t2:"second line",M:{foto:"move the photograph",slovo:"move the word",pero:"draw"},rnd:"surprise me",back:"back",face:"front",print:"PDF for print",story:"story",net1:"the archive has no latin yet, such letters are set in Timezone",drop:"drop a photograph on the table",bad:"this file did not open, use JPG, PNG or WebP",wait:"printing",ok:"saved",err:"could not save",decl:"not saved",nosave:"this view cannot save files, open the page in a browser",pdf:"111 × 154 mm with bleed, front and back",pdf1:"111 × 154 mm with bleed",komp:"Layout",zoom:"Larger or smaller",hint:"draw with a finger, a mouse or a trackpad"}};
let lang="ru",on=false,made=false;
const KEY="arhiv-otkrytka-2",S={ori:"v",comp:"plakat",t1:"Привет",t2:"тут тепло и вас не хватает",f:21,wg:400,ph:"nevsky",px:0,py:0,pz:1,pr:0,pal:0,kind:0,age:.45,seed:3,rot:-.7,side:0,ob:"kart",mail:null,sg:0,tx:0,ty:0,tz:1,pen:{k:"pero",w:1.1,s:.65,c:1},st:[[],[]]};
try{const q=JSON.parse(localStorage.getItem(KEY)||"null");if(q){Object.assign(S,q);if(S.ph==="own")S.ph="nevsky"}}catch{}
if(!S.mail){const d=new Date(),z=n=>String(n).padStart(2,"0");S.mail=["Привет! Мы доехали. Тут тепло, море рядом, чайки орут с шести утра. Приезжай хотя бы на выходные.","","","",`Ленинград, ${z(d.getDate())}.${z(d.getMonth()+1)}.${z(d.getFullYear()%100)}`]}
const keep=()=>{clearTimeout(keep.t);keep.t=setTimeout(()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}},400)};
let hand="foto",img=null,lv=[0,1],redo=[[],[]];

/* ——— набор ——— */
const mp=mk(8,8).getContext("2d"),fam=()=>`"${ARHIV.F[S.f][0]}",Timezone,serif`,css=(wg=S.wg)=>`${Math.round(wg)} 100px ${fam()}`,cs=t=>ARHIV.F[S.f][6]?t:t.toUpperCase();
const HANDF='"Rukopisny-Angliysky",Timezone,serif',SMALL='Old,Futura,sans-serif';
const met=(t,f=css())=>{mp.font=f;const m=mp.measureText(t);return{l:m.actualBoundingBoxLeft,r:m.actualBoundingBoxRight,a:m.actualBoundingBoxAscent,d:m.actualBoundingBoxDescent,w:m.width}};
const VOW=/[АЕЁИОУЫЭЮЯ]/i,syl=w=>{const o=[];let s="";for(let i=0;i<w.length;i++){s+=w[i];const r=w.slice(i+1);if(s.length>1&&r.length>1&&VOW.test(s)&&VOW.test(r)&&(VOW.test(w[i])&&!/[ЬЪЙ]/i.test(w[i+1])&&(VOW.test(w[i+2]||"")||VOW.test(w[i+1])||!VOW.test(w[i+2]||"")&&/[РЛСТП]/i.test(w[i+1]))||!VOW.test(w[i])&&!/[ЬЪЙ]/i.test(w[i+1]))){o.push(s);s=""}}if(s)o.push(s);return o};
const clean=t=>(t||"").replace(/\s+/g," ").trim();
// строки, которые лучше всего заполнят поле w × h
const rows=(t,w,h,o={})=>{t=t||"";if(t.trim().includes("\n"))return t.split("\n").map(clean).filter(Boolean).map(cs);let P=clean(t).split(" ").filter(Boolean).map(x=>[x,1]);if(o.syl)P=P.flatMap(([x])=>x.length>5||P.length===1&&x.length>3?syl(x).map((y,i)=>[y,i?0:1]):[[x,1]]);if(!P.length)return[];{const Q=[];for(let i=0;i<P.length;i++){const q=P[i];if(q[0].length<3&&q[1]&&P[i+1]?.[1]&&/^[а-яё]+$/i.test(q[0]))P[i+1][0]=q[0]+" "+P[i+1][0];else Q.push(q)}P=Q}
  let best=null;for(let n=1;n<=Math.min(P.length,o.max||7);n++){const len=P.reduce((a,p)=>a+p[0].length+p[1]*.5,0),L=[];let cur="",z=0,left=len;P.forEach(([x,sp],i)=>{const add=x.length+sp*.5;if(cur&&L.length<n-1&&(z+add/2>left/(n-L.length)||P.length-i<=n-1-L.length)){L.push(cur);left-=z;cur="";z=0}cur+=(sp&&cur?" ":"")+x;z+=add});if(cur)L.push(cur);const R=L.map(cs),sum=R.reduce((a,l)=>{const q=met(l);return a+(q.a+q.d)/(q.l+q.r)*w},0),k=sum/h,bad=Math.abs(Math.log(k))+(n>1&&!o.syl?.02*n:0);if(!best||bad<best.bad)best={bad,R}}return best.R};

/* ——— лист с формами ——— */
const pool={};
class List{
  constructor(W,H,s,key){this.W=W;this.H=H;this.s=s;this.R=[];const k=key||"m",w=Math.round(W*s),h=Math.round(H*s);let p=pool[k];if(!p||p[0].width!==w||p[0].height!==h)p=pool[k]=[mk(w,h),mk(w,h)];[this.t,this.f]=p;this.g=this.t.getContext("2d",{willReadFrequently:key!==undefined&&key!=="m"});this.p=this.f.getContext("2d");
    for(const c of[this.g,this.p]){c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation="source-over";c.globalAlpha=1}this.g.fillStyle="#000";this.g.fillRect(0,0,w,h);this.p.clearRect(0,0,w,h);for(const c of[this.g,this.p])c.setTransform(w/W,0,0,h/H,0,0)}
  // k 0 и 1 краски, 2 просвет до бумаги
  ink(k,fn,wipe){const g=this.g,go=(m,c)=>{g.globalCompositeOperation=m;g.fillStyle=g.strokeStyle=c;fn(g)};g.save();if(k===2||wipe)go("multiply","#00f");go("lighter",["#f00","#0f0","#00f"][k]);g.restore()}
  hole(fn){const g=this.g;g.save();g.globalCompositeOperation="multiply";g.fillStyle=g.strokeStyle="#00f";fn(g);g.restore()}
  rect(x,y,w,h,k=0){this.ink(k,g=>g.fillRect(x,y,w,h))}
  // строка в поле: по краске, без искажений, mx насколько можно тянуть
  line(t,x,y,w,h,{k=0,al=.5,va=.5,mx=1,f=css(),wipe,to}={}){if(!t)return null;const q=met(t,f),bw=q.l+q.r||1,bh=q.a+q.d||1;let sx=w/bw,sy=h/bh;const s=Math.min(sx,sy);sx=Math.min(sx,s*mx);sy=Math.min(sy,s*mx);const X=x+(w-bw*sx)*al+q.l*sx,Y=y+(h-bh*sy)*va+q.a*sy,dr=g=>{g.save();g.translate(X,Y);g.scale(sx,sy);g.font=f;g.fillText(t,0,0);g.restore()};to?dr(to):this.ink(k,dr,wipe);return{x:x+(w-bw*sx)*al,y:y+(h-bh*sy)*va,w:bw*sx,h:bh*sy}}
  // слово, которое человек двигает и увеличивает
  main(cx,cy,fn,g=this.g){g.save();g.translate(cx+S.tx,cy+S.ty);g.scale(S.tz,S.tz);g.translate(-cx,-cy);fn();g.restore()}
  // столбик строк ровно в ширину
  stack(L,x,y,w,h,{k=[0],gap=1.7,mx=1.5,va=1,to,wipe}={}){if(!L.length)return y+h;const q=L.map(t=>met(t)),nat=q.map(m=>(m.a+m.d)/(m.l+m.r)*w),G=gap*(L.length-1),sum=nat.reduce((a,b)=>a+b,0),fit=(h-G)/sum;let ky=clamp(fit,1/mx,mx),kx=1;if(ky>fit){kx=fit/ky}const hh=nat.map(n=>n*ky*kx),tot=hh.reduce((a,b)=>a+b,0)+G;const Y0=y+(h-tot)*va;let Y=Y0;
    this.main(x+w/2,y+h/2,()=>L.forEach((t,i)=>{this.line(t,x+w*(1-kx)/2,Y,w*kx,hh[i],{k:k[i%k.length],mx:9,to,wipe});Y+=hh[i]+gap}),to||this.g);return Y0}
  // снимок в поле. Без снимка на его месте плашка второй краски
  photo(x,y,w,h,shape,u=0){this.R.push([x,y,w,h]);if(!img){this.ink(1,g=>{g.beginPath();shape?shape(g):g.rect(x,y,w,h);g.fill()});return}const p=this.p;p.save();p.beginPath();shape?shape(p):p.rect(x,y,w,h);p.clip();this.cover(p,x,y,w,h,u);p.restore()}
  cover(p,x,y,w,h,u=0){const iw=img.width,ih=img.height,z=Math.max(w/iw,h/ih)*S.pz,ex=(iw*z-w)/2,ey=(ih*z-h)/2;p.imageSmoothingQuality="high";p.drawImage(img,x-ex-clamp(S.px+u,-1,1)*ex,y-ey-clamp(S.py,-1,1)*ey,iw*z,ih*z)}
  // чем писать поверх снимка: светлым просветом или тёмной краской, решает тон под словом
  on(x,y,w,h){if(!this.over(x+w/2,y+h/2))return 0;const s=this.f.width/this.W,q=List.eye||=mk(8,8).getContext("2d",{willReadFrequently:true});q.clearRect(0,0,8,8);q.drawImage(this.f,x*s,y*s,Math.max(1,w*s),Math.max(1,h*s),0,0,8,8);const d=q.getImageData(0,0,8,8).data;let a=0;for(let i=0;i<256;i+=4)a+=.3*d[i]+.59*d[i+1]+.11*d[i+2];a=(a/64/255-lv[0])/(lv[1]-lv[0]);return(lum(pal()[1])>lum(pal()[0]))===(a<.56)?0:2}
  over(x,y){return img&&this.R.some(r=>x>=r[0]&&x<=r[0]+r[2]&&y>=r[1]&&y<=r[1]+r[3])}
}
const perf=(g,x,y,w,h,r)=>{const nx=Math.round(w/(r*3)),ny=Math.round(h/(r*3)),P=[];for(let i=0;i<=nx;i++)P.push([x+w*i/nx,y],[x+w*i/nx,y+h]);for(let i=1;i<ny;i++)P.push([x,y+h*i/ny],[x+w,y+h*i/ny]);for(const[a,b]of P){g.moveTo(a+r,b);g.arc(a,b,r,0,7)}};
const M=6;
/* готовые композиции. c лист, W H размер, t1 t2 слова */
const COMP={
plakat:(c,W,H,a,b)=>{const th=H*.36,L=rows(a,W-2*M,th),y=c.stack(L,M,H-M-th,W-2*M,th,{va:1}),bh=b?9.4:0;c.photo(0,0,W,Math.max(H*.3,y-4.2-bh));if(b)c.line(cs(b),M,y-4.2-bh+4,W-2*M,4.8,{k:1,al:0,va:0})},
verh:(c,W,H,a,b)=>{const th=H*.36,L=rows(a,W-2*M,th);let S0=0;const q=L.map(t=>met(t)),nat=q.reduce((s,m)=>s+(m.a+m.d)/(m.l+m.r)*(W-2*M),0)+1.7*(L.length-1),h=Math.min(th,nat*1.0);c.stack(L,M,M,W-2*M,h,{va:0});const y=M+h+4.2,bh=b?11:0;c.photo(0,y,W,H-y-bh);if(b)c.line(cs(b),M,H-bh+3,W-2*M,bh-6,{al:0,k:1})},
kray:(c,W,H,a,b)=>{c.photo(0,0,W,H);const th=H*.42;const L=rows(a,W-2*M,th);c.stack(L,M,H-M-th,W-2*M,th,{k:[c.on(M,H-M-th*.7,W-2*M,th*.7)],va:1});if(b)c.line(cs(b),M,M,W-2*M,5.4,{k:c.on(M,M,W-2*M,5.4),al:0,va:0})},
mezhdu:(c,W,H,a,b)=>{const hh=H*.21,L=rows(a,W-2*M,hh,{max:2}),K=rows(b||a,W-2*M,hh,{max:2});c.stack(L,M,M,W-2*M,hh,{va:.5,mx:1.8});c.photo(0,M+hh+4,W,H-2*(M+hh+4));c.stack(K,M,H-M-hh,W-2*M,hh,{va:.5,mx:1.8,k:[1]})},
stolbec:(c,W,H,a,b)=>{const l=[...clean(a).replace(/ /g,"")].slice(0,9).map(cs),w=W*.34,g=2,h=(H-2*M-g*(l.length-1))/Math.max(1,l.length);c.photo(0,0,W-w-M-3.5,H);c.main(W-M-w/2,H/2,()=>l.forEach((t,i)=>c.line(t,W-M-w,M+i*(h+g),w,h,{mx:2.2})));if(b)c.line(cs(b),M,H-M-4.6,W-w-M-3.5-2*M,4.6,{k:c.on(M,H-M-4.6,(W-w)*.7,4.6),al:0,va:1})},
bukvy:(c,W,H,a,b)=>{const bh=b?10:0,L=rows(a,W-2*M,H-2*M-bh,{syl:1,max:6});if(!img){c.stack(L,M,M,W-2*M,H-2*M-bh,{mx:2.6,va:0})}else{const p=c.p;c.R.push([0,0,0,0]);p.fillStyle="#000";c.stack(L,M,M,W-2*M,H-2*M-bh,{mx:2.6,va:0,to:p});p.save();p.globalCompositeOperation="source-in";c.cover(p,0,0,W,H);p.globalCompositeOperation="source-atop";p.fillStyle=lum(pal()[1])>lum(pal()[0])?"rgba(255,255,255,.2)":"rgba(0,0,0,.24)";p.fillRect(0,0,W,H);p.restore()}if(b)c.line(cs(b),M,H-M-5,W-2*M,5,{al:0,va:1})},
krug:(c,W,H,a,b)=>{const v=H>W,r=v?W*.40:H*.40,x=v?W/2:M+r,y=v?M+r+1:H/2;c.photo(x-r,y-r,2*r,2*r,g=>g.arc(x,y,r,0,7));const X=v?M:x+r+5,Y=v?y+r+5:M,w=W-M-X,h=H-M-Y-(b?9:0);c.stack(rows(a,w,h),X,Y,w,h,{va:v?.5:.5,mx:1.4});if(b)c.line(cs(b),X,H-M-4.6,w,4.6,{al:.5,va:1,k:1})},
marka:(c,W,H,a,b)=>{const w=Math.min(W*.6,H*.5),h=w*1.24,v=H>W,x=v?(W-w)/2:M+4,y=v?H*.13:(H-h)/2;c.ink(1,g=>{g.fillRect(x-3.4,y-3.4,w+6.8,h+6.8)});c.hole(g=>{g.beginPath();perf(g,x-3.4,y-3.4,w+6.8,h+6.8,.95);g.fill()});c.hole(g=>g.fillRect(x,y,w,h));c.photo(x,y,w,h);if(!img)c.hole(g=>g.fillRect(x+2,y+2,w-4,h-4));const X=v?W*.13:x+w+12,Y=v?y+h+12:M,ww=W-(v?W*.26:X+M),hh=H-Y-M-(b?8:0);c.stack(rows(a,ww,hh),X,Y,ww,hh,{va:v?.35:.5,mx:1.25});if(b)c.line(cs(b),X,H-M-4.4,ww,4.4,{al:.5,va:1})},
povtor:(c,W,H,a,b)=>{const t=cs(clean(a)),q=met(t),w=W-2*M,nat=(q.a+q.d)/(q.l+q.r)*w,n=clamp(Math.round((H-2*M+2)/(nat+2)),2,14),h=(H-2*M-2*(n-1))/n;for(let i=0;i<n;i++)c.line(t,M+(i?0:0),M+i*(h+2),w,h,{mx:2.4,k:i%2})},
lesenka:(c,W,H,a,b)=>{const L=rows(a,W*.6,H*.8,{syl:1,max:6}),n=L.length,h=Math.min((H-2*M-(b?9:0)-2*(n-1))/Math.max(1,n),H*.3),q=L.map(t=>met(t)),k=Math.min(...q.map(m=>h/(m.a+m.d)),(W-2*M)*.72/Math.max(...q.map(m=>m.l+m.r)));const hh=q.map(m=>(m.a+m.d)*k),tot=hh.reduce((x,y)=>x+y,0)+2.4*(n-1);let y=(H-tot)/2;c.main(W/2,H/2,()=>L.forEach((t,i)=>{const w=(q[i].l+q[i].r)*k,x=M+(W-2*M-w)*(n>1?i/(n-1):.5);c.line(t,x,y,w,hh[i],{k:i%2});y+=hh[i]+2.4}));if(b)c.line(cs(b),M,H-M-4.6,W-2*M,4.6,{al:1,va:1})},
tablica:(c,W,H,a,b)=>{const t=[...cs(clean([a,b].filter(Boolean).join(" ")))],R=[];let i=0,n=1;const cnt=s=>[...s].filter(x=>x!==" ").length;while(i<t.length&&R.length<7){let s="";const left=cnt(t.slice(i).join("")),need=R.length>=6?99:Math.max(n,left<n*1.5?left:n);while(i<t.length&&cnt(s)<need)s+=t[i++];if(s.trim())R.push(s.trim());n=[1,2,3,5,7,10,14][R.length]||20}const K=[1,.66,.46,.32,.23,.17,.13].slice(0,R.length),u=(H-2*M-8)/(K.reduce((x,y)=>x+y,0)+.13*(R.length-1)),hs=Math.min(u,W*.62);let y=(H-hs*(K.reduce((x,y)=>x+y,0)+.13*(R.length-1)))/2;c.main(W/2,H/2,()=>R.forEach((s,j)=>{c.line(s,M+4,y,W-2*M-8,hs*K[j],{mx:1.15});y+=hs*(K[j]+.13)}))},
etiketka:(c,W,H,a,b)=>{const r=(d,lw)=>c.ink(0,g=>{g.lineWidth=lw;const k=7-d*.3;g.beginPath();const x=d,y=d,w=W-2*d,h=H-2*d;g.moveTo(x+k,y);g.lineTo(x+w-k,y);g.arc(x+w,y,k,Math.PI,Math.PI/2,true);g.lineTo(x+w,y+h-k);g.arc(x+w,y+h,k,-Math.PI/2,Math.PI,true);g.lineTo(x+k,y+h);g.arc(x,y+h,k,0,-Math.PI/2,true);g.lineTo(x,y+k);g.arc(x,y,k,Math.PI/2,0,true);g.closePath();g.stroke()});r(6.4,1.1);r(8.6,.32);const x=15,w=W-30,ph=H>W?H*.42:H*.44;c.photo(x,15,w,ph-6);const Y=15+ph,h=H-Y-15-(b?9:0);c.stack(rows(a,w,h),x,Y,w,h,{va:.5,mx:1.35,k:[img?1:0]});if(b)c.line(cs(b),x+3,H-15-4.6,w-6,4.6,{al:.5,va:1})},
kadry:(c,W,H,a,b)=>{const v=H>W,n=3,p=3.6,s=v?W*.52:H*.42;if(v){const h=(H-2*2.4)/n;c.rect(M,0,s+2*p*1.5,H);for(let i=0;i<n;i++){const y=i*(h+2.4)+(i?0:0);c.hole(g=>g.fillRect(M+p*1.5,y+1.2,s,h-2.4));c.photo(M+p*1.5,y+1.2,s,h-2.4,null,(i-1)*.55)}c.hole(g=>{for(let y=1.6;y<H;y+=4.6){g.fillRect(M+1.3,y,2.5,2);g.fillRect(M+s+p*3-3.8,y,2.5,2)}});const x=M+s+p*3+4,w=W-M-x,l=[...clean(a).replace(/ /g,"")].slice(0,10).map(cs),g=1.8,hh=(H-2*M-g*(l.length-1))/Math.max(1,l.length);c.main(x+w/2,H/2,()=>l.forEach((t,i)=>c.line(t,x,M+i*(hh+g),w,hh,{mx:2})))}else{const w=(W-2*2.4)/n;c.rect(0,M,W,s+p*3);for(let i=0;i<n;i++){const x=i*(w+2.4);c.hole(g=>g.fillRect(x+1.2,M+p*1.5,w-2.4,s));c.photo(x+1.2,M+p*1.5,w-2.4,s,null,(i-1)*.55)}c.hole(g=>{for(let x=1.6;x<W;x+=4.6){g.fillRect(x,M+1.3,2,2.5);g.fillRect(x,M+s+p*3-3.8,2,2.5)}});const y=M+s+p*3+4;c.stack(rows(a,W-2*M,H-M-y),M,y,W-2*M,H-M-y,{va:.5,mx:1.6})}},
chisto:(c,W,H)=>{if(img)c.photo(0,0,W,H)}};
const ORDER="plakat kray bukvy mezhdu stolbec verh krug marka kadry etiketka povtor lesenka tablica chisto".split(" ");

/* ——— знак и кредит: наша микрострока вдоль правого края ——— */
let sign=null;const signP=()=>{if(sign)return sign;const P=(d)=>{const o=[];let x=0,y=0;for(let i=0;i<d.length;i+=2){x+=d[i];y+=d[i+1];o.push([x/10*.88/100,y/10*.88/100])}return o};return sign=["А","В"].map(k=>P(ZNAK_DATA[k][0]))};
const znak=(g,x,y,r)=>{g.lineWidth=Math.max(.17,r*.072);g.lineJoin=g.lineCap="round";g.beginPath();g.arc(x,y,r*.88,0,7);for(const p of signP())p.forEach(([a,b],i)=>i?g.lineTo(x+a*r,y+b*r):g.moveTo(x+a*r,y+b*r));g.stroke()};
const CRED=()=>`АРХИВ   ARCHIVAL TYPEFACES   STUDY BY SOFIA GONCHAROVA AND LEON BASARGIN   ${ARHIV.name(S.f).toUpperCase()}`;
const kredit=(c,W,H)=>{const x=W-2.7,k=c.on(W-4.6,H-6.2,4,4),r=1.95;c.ink(k,g=>znak(g,x,H-4.2,r));if(S.sg)return;const h=1.06,f=`100px ${SMALL}`;mp.font=f;const m=mp.measureText("Н"),s=h/m.actualBoundingBoxAscent;// по отрезкам: на тёмном снимке строка светлая, на бумаге краской
const N=Math.round(H/7);for(let i=0;i<N;i++){const y=H*i/N,q=H/N;c.ink(c.on(W-3.6,y,2.2,q),g=>{g.save();g.beginPath();g.rect(W-6,y,6,q);g.clip();g.translate(x+h/2,H-8.2);g.rotate(-Math.PI/2);g.scale(s,s);g.font=f;if("letterSpacing"in g)g.letterSpacing="9px";g.fillText(CRED(),0,0);g.restore()})}};

/* ——— оборот ——— */
const smallT=(c,t,x,y,h,o={})=>{const f=`100px ${SMALL}`;mp.font=f;const s=h/mp.measureText("Н").actualBoundingBoxAscent;c.ink(o.k||0,g=>{g.save();g.translate(x,y);if(o.rot)g.rotate(o.rot);g.scale(s,s);g.font=f;if("letterSpacing"in g)g.letterSpacing="7px";g.textAlign=o.al||"left";g.fillText(t,0,0);g.restore()})};
const wrap=(t,w,s,f)=>{mp.font=f;const o=[];for(const par of(t||"").split("\n")){let cur="";for(const x of par.split(/\s+/).filter(Boolean)){const q=cur?cur+" "+x:x;if(cur&&mp.measureText(q).width*s>w){o.push(cur);cur=x}else cur=q}o.push(cur)}while(o.length&&!o[o.length-1])o.pop();return o};
const ruka=(c,t,x,y,w,st,n,k=0)=>{const f=`640 100px ${HANDF}`;let s=st*.0098,L=wrap(t,w,s,f),m=1;while(L.length>n*m&&m<2.6){m+=.1;L=wrap(t,w,s/m,f)}c.ink(k,g=>{g.font=f;L.slice(0,Math.floor(n*m)).forEach((q,i)=>{g.save();g.translate(x,y+st*(i+1)/m-st*.2/m);g.scale(s/m,s/m);g.fillText(q,0,0);g.restore()})})};
const micro=(c,x,y,w,h,k=0)=>{const f=`100px ${SMALL}`,s=.0098;c.ink(k,g=>{g.save();g.beginPath();g.rect(x,y,w,h);g.clip();for(let j=0;j*1.28<h+2;j++){g.save();g.translate(x-(j%2)*3.1,y+1+j*1.28);g.scale(s,s);g.font=f;g.fillText("АРХИВ ".repeat(Math.ceil(w/5)+2),0,0);g.restore()}g.restore()})};
const liney=(c,L,k=0,lw=.2)=>c.ink(k,g=>{g.lineWidth=lw;g.beginPath();for(const[a,b,d,e]of L){g.moveTo(a,b);g.lineTo(d,e)}g.stroke()});
const mail=i=>S.mail[i]||"";
const indeks=(c,x,y)=>{const t=(S.mail[3]||"").replace(/\D/g,"").slice(0,6),SEG={0:"abcdef",1:"bcg",2:"abhe",3:"agjk",4:"fibc",5:"afidc",6:"gecdi",7:"agk",8:"abcdefi",9:"abfij"};c.ink(0,g=>{for(let q=0;q<6;q++){const X=x+q*6.4,a=3.9,b=4;for(const[u,v,p,z]of[[0,0,a,0],[0,0,0,b],[a,0,a,b],[0,b,a,b],[0,b,0,2*b],[a,b,a,2*b],[0,2*b,a,2*b],[a,0,0,b],[a,b,0,2*b]]){const m=Math.round(Math.hypot(p-u,z-v)/.62);for(let i=0;i<m;i++){g.beginPath();g.arc(X+u+(p-u)*i/m,y+v+(z-v)*i/m,.13,0,7);g.fill()}}}});
  const C={a:[0,0,1,0],b:[1,0,1,1],c:[1,1,1,2],d:[1,2,0,2],e:[0,2,0,1],f:[0,1,0,0],i:[0,1,1,1],g:[1,0,0,1],h:[1,1,0,2],j:[1,1,0,2],k:[0,1,0,2]};c.ink(Math.abs(lum(pal()[2])-lum(pal()[0]))>78?1:0,g=>{g.lineWidth=.62;g.lineCap="round";[...t].forEach((n,q)=>{g.beginPath();for(const s of SEG[n]){const[u,v,p,z]=C[s];g.moveTo(x+q*6.4+u*3.9,y+v*4);g.lineTo(x+q*6.4+p*3.9,y+z*4)}g.stroke()})})};
const adres=(c,x,y,w,h)=>{const st=h/4,L=[];for(let i=1;i<=4;i++)L.push([x+(i===1||i===3?11:0),y+st*i,x+w,y+st*i]);liney(c,L);smallT(c,"КУДА",x,y+st,1.5);smallT(c,"КОМУ",x,y+st*3,1.5);const k=Math.abs(lum(pal()[2])-lum(pal()[0]))>78?1:0,a=(t,Y)=>{const f=`640 100px ${HANDF}`;let s=st*.0096,q=wrap(t,w-13,s,f);while(q.length>2&&s>st*.004){s*=.95;q=wrap(t,w-13,s,f)}c.ink(k,g=>{g.font=f;q.slice(0,2).forEach((v,i)=>{g.save();g.translate(x+(i?0:12),Y+st*i-st*.17);g.scale(s,s);g.fillText(v,0,0);g.restore()})})};a(mail(1),y+st);a(mail(2),y+st*3)};
const stamp=(c,x,y,w,h)=>{const l=[...cs(clean(S.t1))].find(q=>/[А-ЯЁа-яё0-9]/.test(q))||"А";c.rect(x,y,w,h,1);c.hole(g=>{g.beginPath();perf(g,x,y,w,h,.78);g.fill()});c.hole(g=>{g.lineWidth=.28;g.strokeRect(x+2.2,y+2.2,w-4.4,h-4.4)});c.line(l,x+4.4,y+4.4,w-8.8,h-12.4,{k:2,wipe:1,mx:1.2});c.hole(g=>{const f=`100px ${SMALL}`,s=.0205;g.save();g.translate(x+w/2,y+h-3.9);g.scale(s,s);g.font=f;g.textAlign="center";g.fillText("АРХИВ 2026",0,0);g.restore()})};
const shtemp=(c,x,y,r)=>{const [p,d]=(()=>{const t=mail(4),i=t.search(/[\d]/);return i<0?[t,""]:[t.slice(0,i).replace(/[,\s]+$/,""),t.slice(i).trim()]})();c.ink(0,g=>{g.lineWidth=.32;for(const q of[r,r*.63]){g.beginPath();g.arc(x,y,q,0,7);g.stroke()}const f=`100px ${SMALL}`,s=r*.0026;g.font=f;const ring=(t,up)=>{t=t.toUpperCase();let tot=0;const A=[...t].map(q=>{const w=(g.measureText(q).width+9)*s;tot+=w;return w});const R=up?r*.715:r*.905;let an=-tot/2/R;[...t].forEach((q,i)=>{const z=an+A[i]/2/R;g.save();g.translate(x,y);g.rotate(up?z:-z);g.translate(0,up?-R:R);g.scale(s,s);g.textAlign="center";g.fillText(q,0,0);g.restore();an+=A[i]/R})};ring(p,true);ring("АРХИВ",false);g.save();g.translate(x,y+s*36);g.scale(s,s);g.textAlign="center";g.fillText(d,0,0);g.restore();for(let i=0;i<5;i++){g.beginPath();for(let q=0;q<=40;q++){const X=x+r+1+q*.72,Y=y-r*.62+i*r*.31+Math.sin(q*.5)*.7;q?g.lineTo(X,Y):g.moveTo(X,Y)}g.stroke()}})};
const BACK={
kart:c=>{const W=148,H=105;c.line(cs("Почтовая карточка"),M,M+1,86,9,{al:0,va:0,mx:1.3});liney(c,[[74,24,74,H-7]],0,.35);ruka(c,mail(0),M,20,74-M-5,7.6,9);liney(c,Array.from({length:9},(_,i)=>[M,20+7.6*(i+1),70,20+7.6*(i+1)]),0,.1);const x=W-M-22;micro(c,x,M,20,24);c.ink(0,g=>{g.lineWidth=.35;g.strokeRect(x,M,20,24)});adres(c,79,46,W-79-M-2,36);indeks(c,79,H-M-9)},
marka:c=>{const W=148,H=105;ruka(c,mail(0),M,M+2,66,7.8,11);stamp(c,W-M-26,M,24,29);shtemp(c,W-M-41,M+17,12.2);adres(c,79,48,W-79-M-2,34);indeks(c,79,H-M-9);micro(c,74.2,M,1.6,H-2*M)},
pismo:c=>{const W=148,H=105;c.line(cs(lang==="en"?"Открытое письмо":"Открытое письмо"),M,M+1,W-2*M-32,12,{al:0,va:0,mx:1.4});const x=W-M-22;micro(c,x,M,20,24);c.ink(0,g=>{g.lineWidth=.35;g.strokeRect(x,M,20,24)});ruka(c,mail(0),M,24,W-2*M-28,8,5);liney(c,Array.from({length:5},(_,i)=>[M,24+8*(i+1),W-M-(i<1?28:3),24+8*(i+1)]),0,.1);c.rect(M,69.5,W-2*M-2,1.6,1);adres(c,M+44,75,W-2*M-46,24);indeks(c,M,82)}};

/* ——— линия рукой ——— */
const nibA=-.62,stroke=(c,s)=>{const p=s.p,n=p.length/3;if(!n)return;c.ink(s.c,g=>{g.lineCap=g.lineJoin="round";
  if(s.k==="kar"){g.globalAlpha=.66;g.lineWidth=s.w*.8;g.beginPath();for(let i=0;i<n;i++)i?g.lineTo(p[i*3],p[i*3+1]):g.moveTo(p[0],p[1]);if(n===1)g.lineTo(p[0]+.01,p[1]);g.stroke();return}
  if(s.k==="nib"){const dx=Math.cos(nibA)*s.w*1.5,dy=Math.sin(nibA)*s.w*1.5;g.beginPath();for(let i=1;i<n;i++){const a=p[i*3-3],b=p[i*3-2],x=p[i*3],y=p[i*3+1],f=(x-a)*dy-(y-b)*dx>0;const Q=[[a-dx,b-dy],[a+dx,b+dy],[x+dx,y+dy],[x-dx,y-dy]];if(f)Q.reverse();Q.forEach(([u,v],j)=>j?g.lineTo(u,v):g.moveTo(u,v));g.closePath()}g.fill();g.lineWidth=s.w*.22;g.beginPath();for(let i=0;i<n;i++)i?g.lineTo(p[i*3],p[i*3+1]):g.moveTo(p[0],p[1]);g.stroke();return}
  if(n===1){g.beginPath();g.arc(p[0],p[1],s.w*p[2]/2,0,7);g.fill();return}
  for(let i=1;i<n;i++){g.lineWidth=Math.max(.1,s.w*(p[i*3-1]+p[i*3+2])/2);g.beginPath();g.moveTo(p[i*3-3],p[i*3-2]);g.lineTo(p[i*3],p[i*3+1]);g.stroke()}},s.c===2)};
// после отрыва: равный шаг, сглаживание вдоль линии, концы на месте, у пера сход на нет
const finish=(s,sm)=>{let p=s.p,n=p.length/3;if(n<3)return s;const q=[p[0],p[1],p[2]];let ax=p[0],ay=p[1],acc=0;const st=.34;for(let i=1;i<n;i++){let bx=p[i*3],by=p[i*3+1],bw=p[i*3+2],d=Math.hypot(bx-ax,by-ay);while(acc+d>=st){const u=(st-acc)/d;ax+=(bx-ax)*u;ay+=(by-ay)*u;q.push(ax,ay,bw);d=Math.hypot(bx-ax,by-ay);acc=0}acc+=d;ax=bx;ay=by}q.push(p[n*3-3],p[n*3-2],p[n*3-1]);n=q.length/3;
  const R=Math.round(1+sm*sm*15);let a=q;for(let k=0;k<2;k++){const b=a.slice();for(let i=1;i<n-1;i++){const r=Math.min(R,i,n-1-i);let x=0,y=0,w=0,z=0;for(let j=-r;j<=r;j++){const v=1-Math.abs(j)/(r+1);x+=a[(i+j)*3]*v;y+=a[(i+j)*3+1]*v;w+=a[(i+j)*3+2]*v;z+=v}b[i*3]=x/z;b[i*3+1]=y/z;b[i*3+2]=w/z}a=b}
  if(s.k==="pero"){const t=Math.min(9,n/3);for(let i=0;i<n;i++){const e=Math.min(1,(i+1.4)/t,(n-i+.4)/t);a[i*3+2]*=.22+.78*e}}s.p=a.map(v=>Math.round(v*100)/100);return s};

/* ——— сборка ——— */
const size=(side=S.side)=>side?[148,105]:S.ori==="v"?[105,148]:[148,105];
const compose=(side,s,key,comp=S.comp,st=true)=>{const[W,H]=size(side),c=new List(W,H,s,key);if(side)(BACK[S.ob]||BACK.kart)(c);else(COMP[comp]||COMP.plakat)(c,W,H,S.t1||" ",clean(S.t2));kredit(c,W,H);if(st)for(const q of S.st[side])stroke(c,q);return c};
const pal=()=>self.TSVET?.bw()?BW:PAL[S.pal]||PAL[0],rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),lum=h=>{const[r,g,b]=rgb(h);return .3*r+.59*g+.11*b};
// та же открытка без видеокарты: для маленьких композиций и на случай, если WebGL нет
const flat=(c,cv)=>{const w=c.t.width,h=c.t.height,T=c.g.getImageData(0,0,w,h),F=c.p.getImageData(0,0,w,h).data,d=T.data,[A,I,J]=pal().map(rgb),inv=lum(pal()[1])>lum(pal()[0]);for(let i=0;i<d.length;i+=4){const a=F[i+3]/255*(1-d[i+2]/255);let L=(.3*F[i]+.59*F[i+1]+.11*F[i+2])/255;L=clamp((L-lv[0])/(lv[1]-lv[0]),0,1);const t=(inv?L:1-L)*a,r=d[i]/255,g=d[i+1]/255;for(let k=0;k<3;k++){let v=A[k]*(1-t)+I[k]*t;if(S.pr===3&&!self.TSVET?.bw())v=inv?255-(255-A[k])*(1-F[i+k]*a/283):A[k]/255*(F[i+k]*a+255*(1-a));v=v*(1-g)+J[k]*g;d[i+k]=v*(1-r)+I[k]*r}d[i+3]=255}cv.width=w;cv.height=h;cv.getContext("2d").putImageData(T,0,0)};

/* ——— оттиск ——— */
const VS=`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
const FS=`#version 300 es
precision highp float;precision highp sampler2D;out vec4 O;
uniform sampler2D T,F,C,K;uniform vec2 V,Q,B,Lv;uniform float Z,M,G,D,E,X,P,N;uniform vec3 A,I0,I1;uniform vec4 J;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
vec3 lin(vec3 c){return pow(c,vec3(2.2));}vec3 srgb(vec3 c){return pow(max(c,0.),vec3(1./2.2));}
float rel(vec2 m){float r=(texture(C,m*18.43/1024.).r-.502)*11.6;return clamp(r,-3.,3.);}
float laid(vec2 m,float px){float w=n(vec2(m.y*.7,3.))*.5+n(vec2(m.x*.18,m.y*2.))*.35;float l=cos(6.2832*(m.y/1.05+w*.35));l=sign(l)*pow(abs(l),.8)*(1.+(n(m*vec2(.5,3.))-.5)*1.4);float c=exp(-pow(mod(m.x+7.,25.)-12.5,2.)/.10);return(l*.62-c*.75)*smoothstep(.62,.25,px);}
float box(vec2 p,vec2 b){vec2 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,q.y),0.);}
// растровая точка под углом a, l линий на миллиметр
float dots(vec2 m,float a,float l,float t,float px){float c=cos(a),s=sin(a);vec2 q=vec2(c*m.x+s*m.y,-s*m.x+c*m.y)*l;float g=.5+.25*(cos(6.2832*q.x)+cos(6.2832*q.y)),w=max(.09,px*l*2.6);return smoothstep(-w,w,t*1.1-.05-g);}
void main(){
  vec2 f=vec2(gl_FragCoord.x,V.y-gl_FragCoord.y);float px=Z;vec2 p=(f-V*.5)*px;float cs=cos(E),sn=sin(E);vec2 r=vec2(cs*p.x+sn*p.y,-sn*p.x+cs*p.y),m=r+B,uv=m/(B*2.);
  // бумага и её возраст: желтеет от краёв, редкие пятна
  float re=rel(m+Q)*(G>.5&&G<1.5?.75:1.);if(G>.5&&G<1.5)re+=laid(m,px);vec3 paper;
  if(G>1.5){vec3 t=texture(K,(m+Q)*18.43/1024.).rgb;paper=srgb(lin(A)*lin(t)/lin(vec3(.571)));re*=.25;}else paper=A*(1.+re*.0100)+vec3(.004,.0,-.004)*(n(m*.6)-.5);
  paper*=1.+(n(m*.05+Q)-.5)*.02;float ed=max(0.,min(min(m.x,2.*B.x-m.x),min(m.y,2.*B.y-m.y)));
  paper*=mix(vec3(1.),vec3(.945,.895,.80),X*(.22+.78*exp(-ed/(5.+7.*n(m*.07+Q)))*(.55+.7*n(m*.21))));
  vec2 ci=floor(m/15.+Q);if(h(ci+7.)>.72){vec2 cc=(ci+.2+.6*vec2(h(ci+1.),h(ci+2.))-Q)*15.;float rr=.25+1.3*h(ci+3.)*h(ci+4.);float sp=smoothstep(rr,rr*.2,length(m-cc)+(n(m*2.2)-.5)*.6);paper*=mix(vec3(1.),vec3(.89,.80,.66),sp*X*.7);}
  float t=clamp(dot(uv-J.xy,J.zw-J.xy)/dot(J.zw-J.xy,J.zw-J.xy),0.,1.),bl=.035+(.35+.65*X)*t*t*.55,fade=smoothstep(.42,.09,px);
  vec2 d=(vec2(n(m*9.),n(m*9.+41.))-.5)*.085+(vec2(n(m*3.1+9.),n(m*3.1+71.))-.5)*.07,u=(m+d*fade)/(B*2.);
  vec2 S=vec2(textureSize(T,0));float lod=max(0.,log2(bl*S.x/(2.*B.x)*1.1));vec2 o=vec2(bl)/(B*2.);
  vec3 c=textureLod(T,u,lod).rgb*.28;for(int i=0;i<6;i++){float a=float(i)*1.0472+.4;c+=textureLod(T,u+vec2(cos(a),sin(a))*o*.95,lod).rgb*.12;}
  float soft=clamp(bl/.5,0.,1.),g=(n(m*15.)*.6+n(m*29.+5.)*.4-.5),gr=g*fade,w=mix(.16,.46,soft);vec3 en=min(vec3(1.),c*(1.-c)*5.5),a=smoothstep(vec3(.46-w),vec3(.46+w),c+gr*en*mix(.30,.95,soft));
  float v=smoothstep(.845-.035*X,.89-.02*X,n(m*5.3+17.)*.5+n(m*11.+3.)*.5-re*.014)*fade*(.45+.4*X);a.rg*=1.-v;float s=1.+g*.13*fade+re*.012;
  vec3 k0=I0*s+(I0.r+I0.g+I0.b<.6?.010+.022*X:0.),k1=I1*s;vec3 col=paper;
  // снимок
  if(P>-.5){vec2 fs=vec2(textureSize(F,0));float fl=max(0.,log2(max(px,bl*.8+.02+.05*X)*fs.x/(2.*B.x)));vec4 q=textureLod(F,u,fl);if(q.a>.004){vec3 rg=q.rgb;
    float L=dot(rg,vec3(.3,.59,.11));L=clamp((L-Lv.x)/(Lv.y-Lv.x),0.,1.);float to=N>.5?L:1.-L;to=mix(to,to*to*(3.-2.*to),.4);
    float gp=(n(m*5.6+3.)*.40+n(m*11.7)*.34+h(floor(m*19.))*.26-.5)*mix(.35,1.,fade);vec3 pc;
    if(P<.5){float cv=clamp(to*.965+gp*(.15+.20*X)*smoothstep(-.05,.22,to)*smoothstep(1.2,.72,to)-re*.012*(1.-to),0.,1.);cv*=1.-v*.7*to;pc=mix(paper,k0,cv);}
    else if(P<1.5){float cv=dots(m,.785,1.85,to+gp*.07,px)*(1.-v);pc=mix(paper,k0,cv*.975);}
    else if(P<2.5){float c1=dots(m,1.31,1.85,clamp(to*1.12+.06,0.,1.)+gp*.05,px),c0=dots(m+vec2(.16,-.1)*(.4+X),.785,1.85,smoothstep(.34,1.02,to)+gp*.05,px);pc=mix(paper,k1,c1*.93*(1.-v));pc=mix(pc,k0,c0*.97*(1.-v));}
    else{vec2 mr=vec2(.13,.05)*(.5+X)/(B*2.);vec3 z=vec3(textureLod(F,u+mr,fl).r,rg.g,textureLod(F,u-mr,fl).b);z=clamp((z-Lv.x)/(Lv.y-Lv.x),0.,1.);float zl=dot(z,vec3(.3,.59,.11));z=mix(vec3(zl),z,.86-.30*X);z=mix(z,z*z*(3.-2.*z),.25);z=mix(vec3(.135,.12,.118)+vec3(.05,.028,.0)*X,vec3(1.,.992,.965),z);z+=gp*(.055+.06*X);float ht=dots(m,.26,2.6,1.-zl,px)-(1.-zl);z*=1.-ht*.055*fade;pc=N>.5?1.-(1.-paper)*(1.-z*.9):paper*z;}
    // пыль и волоски на негативе
    float ds=step(.9972-.002*X,h(floor(m*2.1+Q)))*smoothstep(.24,.08,length(fract(m*2.1+Q)-.5));pc=mix(pc,paper,ds*.75*X);float hr=smoothstep(.045,.0,abs(n(m*vec2(.22,.05)+Q)-.5)*.6)*step(.965,n(m*vec2(.9,.02)+31.))*.5;pc=mix(pc,paper,hr*X*.6);
    col=mix(paper,pc,q.a*(1.-a.b));}}
  col=mix(col,k1,a.g*.985);col=mix(col,k0,a.r*.985);
  // потёртые углы
  float cr=length(max(B-vec2(5.)-abs(r)*-1.-2.*B+vec2(5.)*0.,0.));vec2 cq=B-abs(r);float co=smoothstep(3.6,.2,cq.x+cq.y+(n(m*2.7)-.5)*2.4)*X;col=mix(col,paper*1.03+.015,co*.7);
  if(M<.5){float e=box(r,B),edge=smoothstep(.0,-.16,e);col*=1.-.10*(1.-edge)*step(0.,r.y+r.x*.7);col+=.03*(1.-edge)*step(r.y+r.x*.7,0.);
    vec2 l1=vec2(cs*.12+sn*.18,-sn*.12+cs*.18),l2=vec2(.45,.75),l3=vec2(.8,2.);float sd=.34*exp(-max(box(r-l1,B),0.)/.16)+.17*exp(-max(box(r-l2,B),0.)/.75)+.12*exp(-max(box(r-l3,B),0.)/3.4);
    vec3 tb=vec3(D)*vec3(1.,.996,.992);tb*=1.+rel(f*px+vec2(31.,77.))*.0045;tb*=1.-sd*vec3(.62,.63,.60);col=mix(tb,col,smoothstep(px*.6,-px*.6,e));}
  col+=(h(f)-.5)/255.;O=vec4(col,1.);}`;
const pics={},pic=s=>pics[s]??=new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>{delete pics[s];no(Error(s))};i.src=s});
class Print{constructor(cv){this.cv=cv;const gl=this.gl=cv.getContext("webgl2",{preserveDrawingBuffer:true,antialias:false});if(!gl)throw Error("webgl2");const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o},p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(p,"a");gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);this.u={};for(const n of"T F C K V Q B Lv Z M G D E X P N A I0 I1 J".split(" "))this.u[n]=gl.getUniformLocation(p,n);
    this.t=["T","F","C","K"].map((n,i)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(i>1?[128,128,128,255]:[0,0,0,0]));gl.uniform1i(this.u[n],i);return t})}
  put(i,src,wrap){const gl=this.gl;gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,this.t[i]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);gl.generateMipmap(gl.TEXTURE_2D);for(const s of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,s,wrap?gl.REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}
  draw(o){const{gl,u,cv}=this,c=h=>rgb(h).map(v=>v/255),q=pal(),s=S.seed,sz=size(o.side);gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(u.V,cv.width,cv.height);gl.uniform1f(u.Z,o.mm/cv.width);gl.uniform2f(u.Q,(s*37.7)%55,(s*23.3)%55);gl.uniform2f(u.B,sz[0]/2,sz[1]/2);gl.uniform2f(u.Lv,lv[0],lv[1]);gl.uniform1f(u.M,o.press?1:0);gl.uniform1f(u.G,S.kind);gl.uniform1f(u.D,.914);gl.uniform1f(u.E,(o.rot||0)*Math.PI/180);gl.uniform1f(u.X,S.age);gl.uniform1f(u.P,o.side||!img?-1:self.TSVET?.bw()&&S.pr===3?0:S.pr);gl.uniform1f(u.N,lum(q[1])>lum(q[0])?1:0);gl.uniform3fv(u.A,c(q[0]));gl.uniform3fv(u.I0,c(q[1]));gl.uniform3fv(u.I1,c(q[2]));gl.uniform4fv(u.J,o.side?[.3,.3,2.6,2.6]:[[.55,.5,.98,.03],[.5,.5,.03,.97],[.5,.5,.97,.98],[.5,.5,.03,.03]][s%4]);gl.drawArrays(gl.TRIANGLES,0,3)}}

/* ——— стол ——— */
let cv,P=null,base=null,cur=null,dirty=0,wantF=true,live=null,spin=0,rotNow=S.rot;
const sc=()=>phone()?8:10,mmOf=()=>{const[w,h]=size();return Math.max(h/((phone()?.80:.84)*cv.height),w/((phone()?.86:.80)*cv.width))*cv.width};
const fitCv=()=>{const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2),w=Math.max(1,Math.round(r.width*d)),h=Math.max(1,Math.round(r.height*d));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}};
const paint=()=>{if(!on||!cur)return;fitCv();if(P)P.draw({side:S.side,rot:rotNow,mm:mmOf()});else{const z=mk(1,1);flat(cur,z);const g=cv.getContext("2d");g.fillStyle="#eae9e8";g.fillRect(0,0,cv.width,cv.height);const k=cv.width/mmOf(),[w,h]=size();g.save();g.translate(cv.width/2,cv.height/2);g.rotate(rotNow*Math.PI/180);g.shadowColor="rgba(0,0,0,.28)";g.shadowBlur=18;g.shadowOffsetY=7;g.drawImage(z,-w*k/2,-h*k/2,w*k,h*k);g.restore()}};
// base хранит лист без текущей линии, чтобы рисовать без задержки
const build=()=>{dirty=0;if(!on)return;cur=compose(S.side,sc(),"m");if(!base||base.width!==cur.t.width||base.height!==cur.t.height)base=mk(cur.t.width,cur.t.height);base.getContext("2d").drawImage(cur.t,0,0);if(P){P.put(0,cur.t);P.put(1,cur.f)}paint();cv.setAttribute("aria-label",(S.side?W[lang].back:clean(S.t1)))};
const ask=()=>{if(!dirty)dirty=requestAnimationFrame(build);keep()};
const go=()=>{ask();clearTimeout(go.t);go.t=setTimeout(thumbs,220)};
const turnTo=(to,from)=>{const me=++turnTo.n,a=from??rotNow,t0=performance.now();if(calm){rotNow=to;paint();return}const f=now=>{if(me!==turnTo.n)return;const t=Math.min(1,(now-t0)/640);rotNow=a+(to-a)*spike(t);paint();if(t<1)requestAnimationFrame(f)};requestAnimationFrame(f)};turnTo.n=0;
const lie=()=>hand==="pero"?0:S.rot;

const levels=i=>{const c=mk(96,96),g=c.getContext("2d",{willReadFrequently:true});g.drawImage(i,0,0,96,96);const d=g.getImageData(0,0,96,96).data,H=[];for(let k=0;k<d.length;k+=4)H.push(.3*d[k]+.59*d[k+1]+.11*d[k+2]);H.sort((a,b)=>a-b);const a=H[H.length*.012|0]/255,b=H[H.length*.985|0]/255;lv=[Math.max(0,a-.01),Math.max(a+.25,b)]};
const take=async(src,own)=>{const me=take.n=(take.n||0)+1;try{let i;if(own){let m,u="";try{try{m=await createImageBitmap(src,{imageOrientation:"from-image"})}catch{u=URL.createObjectURL(src);m=new Image();m.src=u;await m.decode()}const w0=m.naturalWidth||m.width,h0=m.naturalHeight||m.height,k=Math.min(1,2600/Math.max(w0,h0)),c=mk(w0*k,h0*k),g=c.getContext("2d");g.imageSmoothingQuality="high";g.drawImage(m,0,0,c.width,c.height);i=c}finally{if(u)URL.revokeObjectURL(u);m?.close?.()}}else if(src){const m=await pic(`vidy/${src}.webp`);await m.decode?.();const q=.045,W0=m.naturalWidth,H0=m.naturalHeight;i=mk(W0*(1-2*q),H0*(1-2*q));i.getContext("2d").drawImage(m,-W0*q,-H0*q)}
    if(me!==take.n)return;img=i||null;if(img)levels(img);S.ph=own?"own":src||"";S.px=S.py=0;S.pz=1;if(own){take.own=img;if(!S.side&&hand==="slovo")setHand("foto")}sync();go()}catch(e){console.warn(e);say(W[lang].bad)}};

/* ——— руки на столе ——— */
const toMm=e=>{const r=cv.getBoundingClientRect(),k=mmOf()/cv.width,d=cv.width/r.width,x=((e.clientX-r.left)*d-cv.width/2)*k,y=((e.clientY-r.top)*d-cv.height/2)*k,a=rotNow*Math.PI/180,[w,h]=size();return[Math.cos(a)*x+Math.sin(a)*y+w/2,-Math.sin(a)*x+Math.cos(a)*y+h/2]};
const setHand=h=>{hand=h;const s=host.querySelector(".stol");s.dataset.cur=h==="pero"?"p":"a";s.dataset.say=h==="pero"?"":W[lang].M[h];ruki();nib();turnTo(lie())};
const nib=()=>{const c=$("cur");if(!cv||!c)return;const k=cv.getBoundingClientRect().width/mmOf();c.style.setProperty("--pn",Math.max(5,S.pen.w*(S.pen.k==="nib"?3:1)*k)+"px")};
const PT=new Map();let hold=null,sw=0;
const follow=()=>{ // кисть догоняет руку: чем больше сглаживание, тем длиннее поводок
  sw=0;if(!live)return;const L=live,k=1-.93*S.pen.s**.7,q=L.p,n=q.length;let x=q[n-3],y=q[n-2],w=q[n-1];const N=L.in.length?L.in.splice(0):[L.at];for(const[tx,ty,pr]of N){const nx=x+(tx-x)*k,ny=y+(ty-y)*k,v=Math.hypot(nx-x,ny-y);if(v<.012)continue;const to=pr>0?.35+pr*1.1:clamp(1.22-v*.42,.42,1.22);w+=(to-w)*.22;x=nx;y=ny;q.push(x,y,w)}
  show();if(Math.hypot(L.at[0]-x,L.at[1]-y)>.05)sw=requestAnimationFrame(follow)};
const show=()=>{const g=cur.g;g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation="source-over";g.drawImage(base,0,0);g.restore();if(live)stroke(cur,live);if(P)P.put(0,cur.t);paint()};
const hands=()=>{const s=host.querySelector(".stol");
  s.addEventListener("pointerdown",e=>{if(e.target.closest("button,input"))return;e.preventDefault();s.setPointerCapture(e.pointerId);PT.set(e.pointerId,[e.clientX,e.clientY]);const m=toMm(e);
    if(hand==="pero"&&PT.size===1){live={k:S.pen.k,w:S.pen.w,c:S.pen.c,p:[m[0],m[1],e.pointerType==="pen"?.35+e.pressure:.8],in:[],at:[m[0],m[1],0]};show()}
    else{live=null;const A=[...PT.values()];hold={m,px:S.px,py:S.py,pz:S.pz,tx:S.tx,ty:S.ty,tz:S.tz,d:A.length>1?Math.hypot(A[0][0]-A[1][0],A[0][1]-A[1][1]):0}}});
  s.addEventListener("pointermove",e=>{if(!PT.has(e.pointerId))return;PT.set(e.pointerId,[e.clientX,e.clientY]);
    if(live){const E=e.getCoalescedEvents?.()||[e];for(const q of E.length?E:[e]){const m=toMm(q);live.at=[m[0],m[1],e.pointerType==="pen"?q.pressure:0];live.in.push(live.at)}if(!sw)sw=requestAnimationFrame(follow);return}
    if(!hold)return;const A=[...PT.values()];if(A.length>1&&hold.d){const z=Math.hypot(A[0][0]-A[1][0],A[0][1]-A[1][1])/hold.d;zoom(hand==="foto"?hold.pz*z:hold.tz*z);return}
    const m=toMm(e),dx=m[0]-hold.m[0],dy=m[1]-hold.m[1];if(hand==="foto"&&img){const[w,h]=size(0),r=img.width/img.height,sx=Math.max(w,h*r)*S.pz,sy=Math.max(h,w/r)*S.pz;const ex=Math.max(6,(sx-w)/2),ey=Math.max(6,(sy-h)/2);S.px=clamp(hold.px-dx/ex,-1,1);S.py=clamp(hold.py-dy/ey,-1,1);ask()}else if(hand==="slovo"){S.tx=clamp(hold.tx+dx,-120,120);S.ty=clamp(hold.ty+dy,-120,120);ask()}});
  const up=e=>{PT.delete(e.pointerId);if(live){const L=live;live=null;cancelAnimationFrame(sw);sw=0;for(let i=0;i<40;i++){const n=L.p.length,k=.5,x=L.p[n-3],y=L.p[n-2];if(Math.hypot(L.at[0]-x,L.at[1]-y)<.08)break;L.p.push(x+(L.at[0]-x)*k,y+(L.at[1]-y)*k,L.p[n-1])}delete L.in;delete L.at;S.st[S.side].push(finish(L,S.pen.s));redo[S.side]=[];ask();sync()}if(!PT.size){if(hold){hold=null;go()}}else hold=null};
  s.addEventListener("pointerup",up);s.addEventListener("pointercancel",up);
  s.addEventListener("wheel",e=>{if(hand==="pero"||S.side)return;if(!e.ctrlKey&&!e.altKey&&Math.abs(e.deltaY)>0&&!e.shiftKey)return;e.preventDefault();zoom((hand==="foto"?S.pz:S.tz)*Math.exp(-e.deltaY*.004))},{passive:false});
  s.addEventListener("dragover",e=>{e.preventDefault();s.classList.add("over")});s.addEventListener("dragleave",()=>s.classList.remove("over"));s.addEventListener("drop",e=>{e.preventDefault();s.classList.remove("over");const f=e.dataTransfer.files[0];if(f)take(f,true)})};
const zoom=z=>{if(hand==="foto")S.pz=clamp(z,1,4);else S.tz=clamp(z,.3,2);const r=host.querySelector(".mashtab input");if(r)r.value=hand==="foto"?S.pz:S.tz;ask()};
const undo=()=>{const q=S.st[S.side].pop();if(q)redo[S.side].push(q);ask();sync()},redoIt=()=>{const q=redo[S.side].pop();if(q)S.st[S.side].push(q);ask();sync()};
addEventListener("keydown",e=>{if(!on||!(e.metaKey||e.ctrlKey)||!/^[zя]$/i.test(e.key)||e.target.closest?.("input,textarea"))return;e.preventDefault();e.shiftKey?redoIt():undo()});

/* ——— опись настроек ——— */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const sp=(id,L)=>`<div class="sp tz" data-g="${id}" role="group">${L.map(([v,t])=>`<button type="button" data-v="${v}"><span>${t}</span></button>`).join("")}</div>`;
const rng=(id,t,a,b,s,v)=>`<label class="pl"><span class="tz">${t}</span><input type="range" data-r="${id}" min="${a}" max="${b}" step="${s}" value="${v}" aria-label="${t}"></label>`;
const ruki=()=>{const w=W[lang],e=host.querySelector(".ruki");if(!e)return;const L=S.side?["pero"]:["foto","slovo","pero"];if(!L.includes(hand)){hand=L[0]}e.innerHTML=L.map(k=>`<button type="button" class="tz" data-h="${k}" aria-pressed="${k===hand}"><span>${w.M[k]}</span></button>`).join("");const m=host.querySelector(".mashtab");m.hidden=hand==="pero"||S.side||hand==="foto"&&!img;const r=m.firstElementChild;r.min=hand==="foto"?1:.3;r.max=hand==="foto"?4:2;r.value=hand==="foto"?S.pz:S.tz};
const view=()=>{const w=W[lang],F=ARHIV.F;host.innerHTML=`<section class="stol" aria-label="${w.komp}"><canvas role="img"></canvas><label class="mashtab"><input type="range" step=".01" aria-label="${w.zoom}"></label><div class="ruki"></div></section>
<section class="pult"><h1 class="sr" data-t="otkh">${lang==="en"?"Postcard maker":"Конструктор открытки"}</h1>
<div class="komp" role="group" aria-label="${w.komp}">${ORDER.map(k=>`<button type="button" data-k="${k}" aria-label="${w.komp} ${ORDER.indexOf(k)+1}"><canvas></canvas></button>`).join("")}</div>
<div class="slova"><textarea id="ot1" rows="1" maxlength="90" placeholder="${w.t1}" aria-label="${w.t1}" spellcheck="false" autocomplete="off">${esc(S.t1)}</textarea><textarea id="ot2" class="two" rows="1" maxlength="80" placeholder="${w.t2}" aria-label="${w.t2}" spellcheck="false" autocomplete="off">${esc(S.t2)}</textarea><p class="net tz" id="onet" hidden>${w.net1}</p></div>
<dl class="op">
<dt>${w.fn}</dt><dd><div class="gar" data-g="f" role="group">${F.map((f,i)=>`<button type="button" data-v="${i}" aria-label="${esc(ARHIV.name(i))}" style='font-family:${ARHIV.fam(i)};--c:${(ARHIV.CAP[i]*(f[4]>200?1.25:1)).toFixed(3)}'>${esc(f[6]?f[1]:f[1].toUpperCase())}</button>`).join("")}</div></dd><dd>${rng("wg",w.wg.toLowerCase(),100,900,10,S.wg)}</dd>
<dt>${w.ph}</dt><dd><div class="sp tz"><label>${w.own}<input type="file" id="ofile" accept="image/*" class="sr"></label><button type="button" id="onet2" data-no><span>${w.no}</span></button></div><p class="tz" style="padding-top:4px">${w.safe}</p><div class="foto">${FOTO.map(n=>`<button type="button" data-ph="${n}" aria-label="${n}"><img src="vidy/${n}.webp" alt="" loading="lazy"></button>`).join("")}</div></dd>
<dt>${w.pr}</dt><dd>${sp("pr",w.P.map((t,i)=>[i,t]))}</dd><dd>${rng("age",w.age.toLowerCase(),0,1,.01,S.age)}</dd>
<dt>${w.cl}</dt><dd class="kras" data-g="pal" role="group">${PAL.map((p,i)=>`<button type="button" data-v="${i}" aria-label="${w.cl} ${i+1}" style="--p:${p[0]};--a:${p[1]};--b:${p[2]}"><i></i><i></i></button>`).join("")}</dd><dd><button type="button" class="cv"></button></dd>
<dt>${w.pp}</dt><dd>${sp("kind",w.K.map((t,i)=>[i,t]))}</dd>
<dt>${w.fmt}</dt><dd>${sp("ori",[["v",w.v],["h",w.h]])}</dd>
<dt>${w.dr}</dt><dd>${sp("pk",[["pero",w.pero],["nib",w.nib],["kar",w.kar]])}</dd><dd>${rng("pw",w.wd,.3,5,.1,S.pen.w)}${rng("ps",w.sm,0,1,.01,S.pen.s)}</dd><dd>${sp("pc",w.ink.map((t,i)=>[i,t]))}</dd><dd>${sp("do",[["undo",w.undo],["redo",w.redo],["clr",w.clr]])}</dd>
<dt>${w.ob}</dt><dd>${sp("ob",Object.entries(w.O))}</dd><dd class="pole" ${S.ob==="net"?"hidden":""}><textarea rows="2" data-m="0" maxlength="420" placeholder="${w.letter}" aria-label="${w.letter}" spellcheck="false">${esc(S.mail[0])}</textarea>${[[1,w.to],[2,w.who],[3,w.ix],[4,w.city]].map(([i,t])=>`<input type="text" data-m="${i}" maxlength="${i===3?6:90}" ${i===3?'inputmode="numeric"':""} placeholder="${t}" aria-label="${t}" value="${esc(S.mail[i])}" autocomplete="off" spellcheck="false">`).join("")}</dd>
<dt>${w.sg}</dt><dd>${sp("sg",w.G.map((t,i)=>[i,t]))}</dd>
</dl>
<div class="delo"><button type="button" data-d="rnd">${w.rnd}</button><button type="button" data-d="side"></button><button type="button" data-d="png">PNG</button><button type="button" data-d="jpg">JPG</button><button type="button" data-d="pdf">${w.print}</button><button type="button" data-d="story">${w.story}</button><p class="tz" id="osay" role="status" style="margin:0"></p></div></section>`;
  cv=host.querySelector(".stol canvas");P=null;cur=null;hands();wire();ruki();setHand(hand);sync();self.TSVET?.watch();document.fonts.ready.then(names);setTimeout(names,1500)};
const names=()=>host.querySelectorAll(".gar button").forEach(b=>{b.style.fontSize="";const k=b.clientWidth/(b.scrollWidth+2);if(k<1)b.style.fontSize=parseFloat(getComputedStyle(b).fontSize)*k+"px"});
const say=t=>{const e=$("osay");if(e)e.textContent=t||""};
const sync=()=>{const p=(g,f)=>{const e=host.querySelector(`[data-g="${g}"]`);if(e)for(const b of e.querySelectorAll("[data-v]"))b.setAttribute("aria-pressed",f(b.dataset.v))};
  p("f",v=>+v===S.f);p("pr",v=>+v===S.pr);p("pal",v=>+v===S.pal);p("kind",v=>+v===S.kind);p("ori",v=>v===S.ori);p("pk",v=>v===S.pen.k);p("pc",v=>+v===S.pen.c);p("ob",v=>v===S.ob);p("sg",v=>+v===S.sg);p("do",()=>false);
  host.querySelectorAll("[data-ph]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.ph===S.ph));host.querySelector("[data-no]").setAttribute("aria-pressed",!S.ph);host.querySelectorAll("[data-k]").forEach(b=>{b.setAttribute("aria-pressed",b.dataset.k===S.comp);b.style.setProperty("--a",S.ori==="v"?105/148:148/105)});
  const d=host.querySelector('[data-d="side"]');d.hidden=S.ob==="net";d.textContent=S.side?W[lang].face:W[lang].back;host.querySelector(".pole").hidden=S.ob==="net";$("onet").hidden=!/[A-Za-z]/.test(S.t1+S.t2);grow()};
const grow=()=>host.querySelectorAll("textarea").forEach(t=>{t.style.height="auto";t.style.height=t.scrollHeight+"px"});
// маленькие композиции: настоящие, с вашим словом и снимком
const thumbs=()=>{if(!on)return;const d=Math.min(2,devicePixelRatio||1),[w]=size(0),B=[...host.querySelectorAll(".komp button")],k=Math.max(1.0,(B[0]?.clientWidth||70)*d/w);let i=0;const me=thumbs.n=(thumbs.n||0)+1;const f=()=>{if(me!==thumbs.n||!on)return;for(let q=0;q<3&&i<B.length;q++,i++)flat(compose(0,k,"s",B[i].dataset.k,false),B[i].firstElementChild);if(i<B.length)requestAnimationFrame(f)};f()};
const side=v=>{if(S.side===v)return;S.side=v;if(v&&hand!=="pero")hand="pero";ruki();sync();ask();turnTo(lie(),-lie()+(v?6:-6));if(!v&&hand==="pero")ruki()};
const wire=()=>{host.oninput=e=>{const t=e.target;if(t.id==="ot1"||t.id==="ot2"){S[t.id==="ot1"?"t1":"t2"]=t.value;if(S.side)side(0);sync();go()}
    else if(t.dataset.m){S.mail[+t.dataset.m]=t.value;if(!S.side)side(1);grow();ask()}
    else if(t.dataset.r){const v=+t.value,k=t.dataset.r;if(k==="wg"){S.wg=v;go()}else if(k==="age"){S.age=v;paint();keep()}else if(k==="pw"){S.pen.w=v;nib();keep()}else if(k==="ps"){S.pen.s=v;keep()}}
    else if(t.closest(".mashtab"))zoom(+t.value)};
  host.onchange=e=>{if(e.target.id==="ofile"&&e.target.files[0]){take(e.target.files[0],true);e.target.value=""}else if(e.target.closest?.(".mashtab"))go()};
  host.onclick=e=>{const b=e.target.closest("button");if(!b)return;if(!save.b)say("");if(b.dataset.h){setHand(b.dataset.h);return}if(b.dataset.k){S.comp=b.dataset.k;S.tx=S.ty=0;S.tz=1;if(S.side)side(0);ruki();sync();ask();turnTo(lie(),(S.rot>0?-1:1)*3);return}
    if("no"in b.dataset){take("");return}if(b.dataset.ph){take(b.dataset.ph);if(S.side)side(0);return}
    const g=b.closest("[data-g]")?.dataset.g,v=b.dataset.v;if(g==="f"){S.f=+v;sync();font().then(go)}else if(g==="pr"){S.pr=+v;sync();paint();thumbs();keep()}else if(g==="kind"){S.kind=+v;sync();paint();keep()}else if(g==="sg"){S.sg=+v;sync();go()}
    else if(g==="pal"){S.pal=+v;sync();if(self.TSVET?.bw())TSVET.flip(e.clientX,e.clientY);else{paint();thumbs()}keep()}
    else if(g==="ori"){S.ori=v;S.tx=S.ty=0;if(S.side)side(0);sync();go()}else if(g==="pk"||g==="pc"){g==="pk"?S.pen.k=v:S.pen.c=+v;if(hand!=="pero")setHand("pero");nib();sync();keep()}
    else if(g==="do"){v==="undo"?undo():v==="redo"?redoIt():(S.st[S.side]=[],redo[S.side]=[],ask())}
    else if(g==="ob"){S.ob=v;sync();if(v==="net")side(0);else if(!S.side)side(1);else ask();keep()}
    const d=b.dataset.d;if(d==="rnd")random();else if(d==="side")side(S.side?0:1);else if(d)save(d)}};
const WORDS=[["Привет","тут тепло и вас не хватает"],["Приезжай","место у окна занято тобой"],["С Новым годом","тысяча девятьсот какой-то"],["Скучаю","обратный адрес прежний"],["Видно море","и немного вас"],["Целую","ответ не обязателен"],["Спасибо","за всё сразу"],["Гуляем","до последнего трамвая"],["Обнимаю","крепко, но аккуратно"],["Пишите чаще","марки я купил"]];
const random=()=>{const r=n=>Math.floor(Math.random()*n),o=S.comp;do S.comp=ORDER[r(13)];while(S.comp===o);S.f=r(30);S.pal=r(PAL.length);S.kind=[0,0,1,2][r(4)];S.pr=[0,0,1,2][r(4)];S.seed=r(900);S.rot=(r(2)?1:-1)*(.4+Math.random()*.7);S.tx=S.ty=0;S.tz=1;if(WORDS.some(w=>w[0]===S.t1)||!S.t1){const w=WORDS[r(WORDS.length)];S.t1=w[0];S.t2=w[1];$("ot1").value=S.t1;$("ot2").value=S.t2}if(S.side)side(0);const n=S.ph==="own"?null:FOTO[r(20)];sync();Promise.all([font(),n?take(n):0]).then(()=>{go();turnTo(lie(),(r(2)?1:-1)*5)})};
const font=()=>{const w=ARHIV.F[S.f][0];return Promise.all([document.fonts.load(`400 100px "${w}"`,"Да"),document.fonts.load("400 100px Old","A"),document.fonts.load("400 100px Timezone","A"),document.fonts.load('400 100px "Rukopisny-Angliysky"',"Да")]).catch(()=>{})};

/* ——— сохранение ——— */
const shoot=(sd,w,h,mm,o={})=>{ // отпечатать в размер и вернуть холст
  const out=mk(w,h),big=phone()?13:18,c=compose(sd,Math.min(big,w/mm*1.35),"x");if(P){const a=cv.width,b=cv.height;P.put(0,c.t);P.put(1,c.f);cv.width=w;cv.height=h;P.draw({side:sd,rot:o.rot||0,mm,press:o.press});out.getContext("2d").drawImage(cv,0,0);cv.width=a;cv.height=b;P.put(0,cur.t);P.put(1,cur.f);paint()}else{const z=mk(1,1);flat(c,z);const g=out.getContext("2d"),k=w/mm,[W0,H0]=size(sd);g.fillStyle=o.press?pal()[0]:"#eae9e8";g.fillRect(0,0,w,h);g.drawImage(z,(w-W0*k)/2,(h-H0*k)/2,W0*k,H0*k)}return out};
const blob=(c,t,q)=>new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(Error("blob")),t,q));
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^c>>>1:c>>>1;t[n]=c}return t})();
const dpi=async(b,ppm)=>{const a=new Uint8Array(await b.arrayBuffer()),q=new Uint8Array(21),d=new DataView(q.buffer);d.setUint32(0,9);q.set([112,72,89,115],4);d.setUint32(8,ppm);d.setUint32(12,ppm);q[16]=1;let c=~0;for(let i=4;i<17;i++)c=CRC[(c^q[i])&255]^c>>>8;d.setUint32(17,~c>>>0);return new Blob([a.slice(0,33),q,a.slice(33)],{type:"image/png"})};
// PDF руками: страница 111 × 154 мм, обрез 105 × 148, снимок страницы внутри
const pdf=async L=>{const E=new TextEncoder(),B=[],off=[];let n=0;const w=x=>{const u=typeof x==="string"?E.encode(x):x;B.push(u);n+=u.length},pt=v=>(v*72/25.4).toFixed(2),obj=(i,x)=>{off[i]=n;w(`${i} 0 obj\n${x}\nendobj\n`)};w("%PDF-1.5\n%\u00e2\u00e3\u00cf\u00d3\n");const N=L.length;obj(1,"<</Type/Catalog/Pages 2 0 R>>");obj(2,`<</Type/Pages/Count ${N}/Kids[${L.map((_,i)=>3+i*3+" 0 R").join(" ")}]>>`);
  for(let i=0;i<N;i++){const p=3+i*3,c=L[i],j=new Uint8Array(await(await blob(c,"image/jpeg",.93)).arrayBuffer()),s=`q ${pt(111)} 0 0 ${pt(154)} 0 0 cm /I Do Q`;obj(p,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${pt(111)} ${pt(154)}]/BleedBox[0 0 ${pt(111)} ${pt(154)}]/TrimBox[${pt(3)} ${pt(3)} ${pt(108)} ${pt(151)}]/Resources<</XObject<</I ${p+1} 0 R>>>>/Contents ${p+2} 0 R>>`);off[p+1]=n;w(`${p+1} 0 obj\n<</Type/XObject/Subtype/Image/Width ${c.width}/Height ${c.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.length}>>\nstream\n`);w(j);w("\nendstream\nendobj\n");obj(p+2,`<</Length ${s.length}>>\nstream\n${s}\nendstream`)}
  const x=n,T=3+N*3;w(`xref\n0 ${T}\n0000000000 65535 f \n${Array.from({length:T-1},(_,i)=>String(off[i+1]).padStart(10,"0")+" 00000 n \n").join("")}trailer\n<</Size ${T}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);return new Blob(B,{type:"application/pdf"})};
// лежачий лист встаёт на страницу боком
const stand=c=>{if(c.height>=c.width)return c;const o=mk(c.height,c.width),g=o.getContext("2d");g.translate(o.width,0);g.rotate(Math.PI/2);g.drawImage(c,0,0);return o};
const make=async k=>{const sd=S.side,[w,h]=size(sd);
  if(k==="png")return dpi(await blob(shoot(sd,w*15,h*15,w,{press:1}),"image/png"),15000);
  if(k==="jpg")return blob(shoot(sd,w*15,h*15,w,{press:1}),"image/jpeg",.92);
  if(k==="story")return blob(shoot(sd,1080,1920,w/.86,{rot:S.rot||-.7}),"image/jpeg",.93);
  const q=phone()?12:18,pg=s=>{const[a,b]=size(s);return stand(shoot(s,(a+6)*q,(b+6)*q,a+6,{press:1}))};return pdf(S.ob==="net"?[pg(0)]:[pg(0),pg(1)])};
const save=async k=>{if(save.b||!cur)return;save.b=true;const w=W[lang],B=host.querySelectorAll(".delo button");B.forEach(b=>b.disabled=true);say(w.wait);await new Promise(r=>setTimeout(r,40));
  try{const f=await make(k),nm=("открытка "+clean(S.t1).toLowerCase().replace(/[^а-яёa-z0-9 ]/gi,"").slice(0,40)+(k==="story"?" сторис":k!=="pdf"&&S.side?" оборот":"")).replace(/\s+/g," ").trim()+(k==="png"?".png":k==="pdf"?".pdf":".jpg");
    if(self.claude?.use){const c=await self.claude.use("downloads");if(!c){say(w.nosave);return}await c.save({filename:nm,data:f})}else{const a=document.createElement("a"),u=URL.createObjectURL(f);a.href=u;a.download=nm;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2e4)}
    say(w.ok+(k==="pdf"?". "+(S.ob==="net"?w.pdf1:w.pdf):""))}catch(x){console.warn(x);say(x?.code==="declined"?w.decl:w.err)}finally{B.forEach(b=>b.disabled=false);save.b=false}};

/* ——— вход и выход ——— */
// с любой страницы шрифта сюда приходят с этим шрифтом и своим словом
document.addEventListener("click",e=>{const a=e.target.closest("[data-otk],[data-tk]");if(!a)return;if(a.dataset.otk){S.f=+a.dataset.otk;const t=ARHIV.own();S.t1=t||ARHIV.phrase(S.f);S.side=0;S.tx=S.ty=0;S.tz=1;made=false}});
addEventListener("tsvet",()=>{if(on){paint();thumbs();sync()}});addEventListener("resize",()=>{if(on){paint();nib();grow();names()}});
const start=async()=>{view();rotNow=lie();await font();if(!img&&S.ph&&S.ph!=="own")await take(S.ph);else if(S.ph==="own"&&take.own)img=take.own;ask();thumbs();
  try{if(!P){P=new Print(cv);const[a,b]=await Promise.all([pic("bumaga/hlopok.webp"),pic("bumaga/karton.webp")]);P.put(2,a,1);P.put(3,b,1)}}catch(e){console.warn(e);P=null;const n=cv.cloneNode();cv.replaceWith(n);cv=n}
  build();turnTo(lie(),-5);new ResizeObserver(()=>{if(on)paint()}).observe(cv)};
return{show(v){if(v===on&&(!v||made))return;on=v;if(v){if(!made){made=true;start()}else{ask();thumbs()}}},lang(l){if(l===lang&&made)return;lang=l;if(made){made=false;if(on){made=true;start()}}},
  state(d){if(!d)return JSON.parse(JSON.stringify({...S,ph:S.ph==="own"?"nevsky":S.ph}));Object.assign(S,d)},debug:{S,compose,make,flat}};
})();
self.OTKRYTKA=OTKRYTKA;
