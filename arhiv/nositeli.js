// Страница шрифта: носители только в этом шрифте и барабан архива.
// nos/<шрифт>-1,2,3 листы, a и b плёнки с кадрами двух гифок сверху вниз, f1.. листы из Figma, где заголовок проверен по контурам.
const NOSITELI=(()=>{
const SET={"chekhonin-42":{"a":7,"b":"1234","f":0,"w":1,"x":[]},"netyksa-19":{"a":5,"b":"123432","f":0,"w":1,"x":["reel/s31"]},"port-artur":{"a":4,"b":"1234","f":0,"w":0,"x":[]},"netyksa-31":{"a":5,"b":"123432","f":0,"w":0,"x":["reel/v7"]},"chekhonin-50":{"a":5,"b":"1234","f":0,"w":0,"x":[]},"renaissance":{"a":5,"b":"123432","f":2,"w":0,"x":[]},"netyksa-23":{"a":4,"b":"1234","f":1,"w":1,"x":[]},"italyansky-zhirny":{"a":4,"b":"123432","f":0,"w":1,"x":["reel/s26"]},"netyksa-20":{"a":6,"b":"1234","f":0,"w":1,"x":["reel/s1","reel/v3","reel/v5"]},"chekhonin-43":{"a":5,"b":"1234","f":0,"w":1,"x":[]},"rukopisny-angliysky":{"a":5,"b":"123432","f":0,"w":1,"x":["reel/s20"]},"grotesk-zhirny":{"a":5,"b":"1234","f":4,"w":1,"x":[]},"secession":{"a":4,"b":"1234","f":0,"w":0,"x":[]},"netyksa-04":{"a":5,"b":"123432","f":0,"w":0,"x":[]},"herold":{"a":4,"b":"1234","f":0,"w":1,"x":[]},"chekhonin-44":{"a":5,"b":"123432","f":0,"w":1,"x":[]},"etienne":{"a":6,"b":"1234","f":1,"w":1,"x":[]},"netyksa-17":{"a":5,"b":"123432","f":0,"w":1,"x":[]},"veronika":{"a":5,"b":"1234","f":0,"w":1,"x":[]},"marshal":{"a":7,"b":"1234","f":0,"w":0,"x":[]},"latinsky-shiroky-1926":{"a":5,"b":"1234","f":1,"w":1,"x":[]},"belukha-04":{"a":5,"b":"1234","f":1,"w":1,"x":[]},"netyksa-33":{"a":5,"b":"123432","f":0,"w":0,"x":[]},"netyksa-36":{"a":5,"b":"1234","f":0,"w":0,"x":[]},"netyksa-18":{"a":4,"b":"1234","f":0,"w":0,"x":[]},"netyksa-52":{"a":5,"b":"1234","f":0,"w":1,"x":[]},"moduli-26":{"a":4,"b":"1234","f":0,"w":0,"x":[]},"angliysky":{"a":5,"b":"123432","f":3,"w":0,"x":[]},"obyknovenny-uzky":{"a":4,"b":"1234","f":1,"w":0,"x":[]},"kalligrafiya":{"a":5,"b":"123432","f":0,"w":1,"x":[]}};
const TINT=["sky","yellow","pink","mint","sand","lilac","coral","blue","cream","kraft"];
const spike=t=>t<=0?0:t>=1?1:t<.5?16*t**5:1-((-2*t+2)**5)/2,clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const pen=document.createElement("canvas").getContext("2d");
let host=null,at=-1,on=false,raf=0,io=null,timers=[],L=null,O={},text="";

/* носители */
const pic=s=>`<img alt="" decoding="async" loading="lazy" src="${s}.webp">`;
const roll=(f,n,b,ms)=>({f,n,b,ms});
// порядок и места в восьми колонках: левый край, ширина
const PLACE=[[1,5],[6,3],[1,3],[4,5],[1,4],[5,4],[1,5],[6,3],[1,3],[4,5],[1,4],[5,4],[1,5],[6,3]];
const items=(i,s)=>{const q=SET[s],n=`nos/${s}-`,A=[`primer/${s}`,roll(n+"a",q.a,"1234567890".slice(0,q.a),640),n+"2",n+"1"];
  const F=Array.from({length:q.f},(_,k)=>`${n}f${k+1}`),B=[roll(n+"b",4,q.b,q.b.length>4?460:780),n+"3"];
  return[...A,...F.slice(0,2),...B,...q.x,...F.slice(2)]};
const nos=(i,s)=>{const q=SET[s],I=items(i,s);if(I.length%2)I.push("*");let n=0;const num=()=>`<p class="tz inv">${i+1}.<b>${String(++n).padStart(2,"0")}</b></p>`;
  const cell=(x,k)=>{const[c,w]=PLACE[k%PLACE.length],st=`style="grid-column:${c}/span ${w}"`;
    if(x==="*")return`<figure class="own-card" ${st}>${num()}<a class="ck" href="#otkrytka" data-otk="${i}" style="--p:${ARHIV.P[TINT[i%10]]}"><span style='font-family:${ARHIV.fam(i)}'></span></a></figure>`;
    if(x.f)return`<figure ${st}>${num()}<div class="ck gif" data-ms="${x.ms}" data-b="${x.b}" style="--n:${x.n}">${pic(x.f)}</div></figure>`;
    return`<figure ${st}>${num()}<div class="ck">${pic(x)}</div></figure>`};
  const C=I.map(cell);if(q.w)C.splice(4,0,`<figure class="wide">${num()}<div class="ck">${pic("baner/"+s)}</div></figure>`);
  // номера идут подряд, как стоят на странице
  let k=0;const html=C.join("").replace(/<b>\d\d<\/b>/g,()=>`<b>${String(++k).padStart(2,"0")}</b>`);
  return`<section class="nos" id="nositeli"><div class="lit" aria-hidden="true"><span style='font-family:${ARHIV.fam(i)}'></span></div><div class="nl">${html}</div></section>`};
const play=g=>{const m=g.firstElementChild,b=[...g.dataset.b].map(n=>n-1);let k=0,live=false;
  new IntersectionObserver(e=>{live=e[e.length-1].isIntersecting},{rootMargin:"20% 0px"}).observe(g);
  if(!ARHIV.calm)timers.push(setInterval(()=>{if(!live||document.hidden||!m.complete||!m.naturalWidth)return;k=(k+1)%b.length;g.style.setProperty("--k",b[k])},+g.dataset.ms))};

/* буква стоит на месте, носители идут мимо. По ходу прокрутки меняется знак, внутри знака ходит вес */
const letter=()=>{const w=L.el,b=L.box.getBoundingClientRect(),vh=innerHeight;if(b.bottom<0||b.top>vh)return;const p=clamp(-b.top/Math.max(1,b.height-vh),0,.9999)*L.S.length,k=Math.floor(p),u=p-k,ch=L.S[k];
  if(ch!==L.ch){L.ch=ch;w.textContent=ch;fitL()}
  const wg=Math.round(100+800*(.5-.5*Math.cos(u*6.2832)));w.style.fontVariationSettings=`"wght" ${wg},"wdth" 100`};
const fitL=()=>{if(!L)return;const f=ARHIV.fam(at),ph=ARHIV.phone();pen.font=`200px ${f}`;const m=pen.measureText(L.ch||"А"),w=(m.actualBoundingBoxLeft+m.actualBoundingBoxRight)/200,h=(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent)/200;
  const W=innerWidth*(ph?.24:.19),H=innerHeight*(ph?.17:.30),z=Math.min(W/w,H/h),A=m.fontBoundingBoxAscent/200,D=m.fontBoundingBoxDescent/200;
  L.el.style.fontSize=z+"px";L.el.style.lineHeight=1;const base=(1-A-D)/2+A;
  // по центру своей колонки, по краске
  L.el.style.transform=`translate(${(-(m.actualBoundingBoxRight-m.actualBoundingBoxLeft)/400*z).toFixed(1)}px,${((-(base)+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/400)*z).toFixed(1)}px)`};

const words=()=>text?text.split("\n").flatMap(l=>l.trim().split(/\s+/)).slice(0,5):ARHIV.F[at][3];

/* барабан: весь архив по кругу. Посередине следующий шрифт по списку, рядом носитель только с ним */
let K=null;
const krug=i=>`<section class="krug" id="dalshe"><h2 class="hd"><span>${O.lang==="en"?"Next in the archive":"Дальше по архиву"}</span></h2><div class="dr-g"><a class="dr-c ck" tabindex="-1" aria-hidden="true"><img alt=""><img alt=""></a><div class="dr-d">${ARHIV.F.map((f,j)=>`<a class="dr-n" href="#${ARHIV.slug(j)}" aria-label="${ARHIV.name(j)}"><span class="tz">${j+1}</span><b lang="ru" style='font-family:${ARHIV.fam(j)}'>${f[6]?f[1]:f[1].toUpperCase()}</b></a>`).join("")}</div></div></section>`;
const card=j=>{if(!K||K.c===j)return;K.c=j;const[a,b]=K.I,n=K.on===a?b:a,o=K.on;n.src=`lico/${ARHIV.slug(j)}.webp`;K.card.href="#"+ARHIV.slug(j);const go=()=>{if(!K||K.c!==j)return;K.on=n;n.classList.add("on");o?.classList.remove("on")};n.decode?n.decode().then(go,go):go()};
const fitK=()=>{if(!K)return;const h=K.d.clientHeight,W=K.d.clientWidth-(ARHIV.phone()?30:46);K.R=h/2;const cap=K.R*Math.sin(TH)*.80;K.N.forEach((a,j)=>{const b=a.lastElementChild;b.style.fontSize="100px";const w=b.offsetWidth/100;pen.font=`200px ${ARHIV.fam(j)}`;const m=pen.measureText("Н"),A=m.fontBoundingBoxAscent/200,D=m.fontBoundingBoxDescent/200,H=m.actualBoundingBoxAscent/200||.7,z=Math.min(cap/H,W/w);b.style.fontSize=z+"px";b.style.top=-((1-A-D)/2+A-H/2)*z+"px";a.style.setProperty("--h",K.R*Math.sin(TH)*.98+"px")});turn()};
const TH=.40,wrap30=d=>((d+15)%30+30)%30-15;
const turn=()=>{if(!K)return;const mid=((Math.round(K.p)%30)+30)%30;K.N.forEach((a,j)=>{const d=wrap30(j-K.p),x=d*TH,v=Math.abs(x)<1.5;a.style.visibility=v?"":"hidden";if(!v)return;const c=Math.cos(x);a.style.transform=`translateY(${(K.R*Math.sin(x)).toFixed(2)}px) scaleY(${c.toFixed(4)})`;a.style.opacity=K.h===j?1:(.17+.83*Math.exp(-((d/.42)**2))).toFixed(3);a.style.zIndex=Math.round(c*9)});if(K.h<0)card(mid)};
// шаг на одно имя: мягко тронулся, мягко встал
const spin=()=>{if(!K)return;const a=K.p,b=K.t+K.s,t0=performance.now(),T=ARHIV.calm?0:1300,me=++K.r;const f=now=>{if(!K||me!==K.r)return;const u=T?Math.min(1,(now-t0)/T):1,e=u<.5?4*u*u*u:1-((-2*u+2)**3)/2;K.p=a+(b-a)*e;turn();if(u<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const near=()=>{if(!K)return;const b=K.box.getBoundingClientRect(),s=b.top+b.height/2>innerHeight*1.02?-1:0;const v=b.top<innerHeight*.8&&b.bottom>innerHeight*.2;if(v&&!K.live||s!==K.s)K.rest=performance.now()+4200;K.live=v;if(s!==K.s){K.s=s;spin()}};

const tick=()=>{raf=0;if(L)letter();near()};
addEventListener("scroll",()=>{if(on&&!raf)raf=requestAnimationFrame(tick)},{passive:true});
let rz=0;addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(()=>{if(on){fitL();fitK();tick()}},120)});

return{SET,
  mount(box,i,o){O=o;at=i;text=o.mine||"";on=true;timers.forEach(clearInterval);timers=[];const s=ARHIV.slug(i);
    box.querySelector("#nos").outerHTML=nos(i,s);box.querySelector("#krug").outerHTML=krug(i);
    const nb=box.querySelector(".nos"),el=nb.querySelector(".lit span");
    // знаки: буквы самого слова, потом остальные
    const W=[...new Set(ARHIV.F[i][3].join("").toUpperCase().replace(/[^А-ЯЁ]/g,""))],rest=[..."ЖФЯДЩБЮЭКЗ"].filter(c=>!W.includes(c));L={box:nb,el,S:[...W,...rest].slice(0,ARHIV.phone()?10:15),ch:""};
    const kb=box.querySelector(".krug"),kd=kb.querySelector(".dr-d"),kc=kb.querySelector(".dr-c");K={box:kb,d:kd,card:kc,I:[...kc.children],N:[...kd.children],on:null,c:-1,h:-1,t:i+1,s:-1,p:i,r:0,R:1,live:false,rest:0};
    if(ARHIV.fine){kd.addEventListener("pointerover",e=>{const a=e.target.closest(".dr-n");K.h=a?K.N.indexOf(a):-1;if(K.h>=0)card(K.h);turn()});kb.addEventListener("pointerenter",()=>K&&(K.hold=true));kb.addEventListener("pointerleave",()=>{if(K){K.hold=false;K.h=-1;turn()}})}
    if(!ARHIV.calm)timers.push(setInterval(()=>{if(!K||!K.live||K.hold||K.s||document.hidden||performance.now()<K.rest)return;K.t++;spin()},4800));
    nb.querySelectorAll(".gif").forEach(play);
    const c=nb.querySelector(".own-card span");if(c)this.card(c);
    document.fonts.load(`100px ${ARHIV.fam(i)}`,"Да").then(()=>{if(at!==i||!on)return;L.ch="";tick();fitL();fitK();tick();if(c)this.card(c)});
    // номера докручиваются, когда носитель появляется
    io?.disconnect();io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const b=e.target,n=+b.textContent;if(ARHIV.calm)return;let v=Math.max(0,n-7);const t=setInterval(()=>{b.textContent=String(++v).padStart(2,"0");if(v>=n)clearInterval(t)},55)}));nb.querySelectorAll(".inv b").forEach(b=>io.observe(b));
    Promise.all(ARHIV.F.map((f,j)=>document.fonts.load(`100px ${ARHIV.fam(j)}`,"Да").catch(()=>{}))).then(()=>{if(at===i&&on)fitK()});self.TSVET?.watch()},
  card(c){const i=at,W=words();c.innerHTML="";for(const l of W){const e=document.createElement("b");e.textContent=ARHIV.F[i][6]?l:l.toUpperCase();c.append(e)}c.style.lineHeight=ARHIV.F[i][7];c.style.fontSize="100px";const r=c.getBoundingClientRect(),p=c.parentNode.getBoundingClientRect();if(r.width)c.style.fontSize=Math.min(p.width*.84/r.width,p.height*.7/r.height)*100+"px"},
  word(t){text=t;const c=document.querySelector(".own-card span");if(c)this.card(c)},
  leave(keep){if(keep)return;on=false;L=K=null;timers.forEach(clearInterval);timers=[]}};
})();
self.NOSITELI=NOSITELI;
