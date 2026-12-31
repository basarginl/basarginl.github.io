// Общие приёмы сайта: цвет и чб, курсор, ход страницы, строка с живой шириной, бегущая строка, всплывающая открытка.
const TSVET=(()=>{
const R=document.documentElement,$=i=>document.getElementById(i),fine=matchMedia("(hover:hover) and (pointer:fine)").matches,calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const spike=t=>t<=0?0:t>=1?1:t<.5?16*t**5:1-((-2*t+2)**5)/2,clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const W={ru:{bw:"чб",cl:"цвет",swap:"другой текст",vs:"собрать открытку",vw:"отправить открыткой",vd:"проверить на открытке",tick:["открытка вашими словами","отправьте слово"],aria:"Носители чёрно-белые или цветные"},en:{bw:"b/w",cl:"colour",swap:"another text",vs:"make a postcard",vw:"send it as a postcard",vd:"try it on a postcard",tick:["открытка вашими словами","отправьте слово"],aria:"Specimens in black and white or colour"}};
let lang="ru",where=-1;

/* цвет и чб */
if(store.get("arhiv-tsvet")==="bw")R.classList.add("bw");
const isBw=()=>R.classList.contains("bw");
let busy=false;
const flip=(x,y)=>{if(busy)return;const to=!isBw();store.set("arhiv-tsvet",to?"bw":"cl");
  const done=()=>{R.classList.toggle("bw",to);tell()};
  const V=[...document.querySelectorAll(".ck")].filter(e=>{const b=e.getBoundingClientRect();return b.width&&b.bottom>-80&&b.top<innerHeight+80&&b.right>0&&b.left<innerWidth});
  drop();if(calm||!V.length)return done();busy=true;
  for(const e of V){const b=e.getBoundingClientRect();e.style.setProperty("--x",x-b.left+"px");e.style.setProperty("--y",y-b.top+"px");e.style.setProperty("--r","0px")}
  R.classList.add("flip");V[0].getBoundingClientRect();const far=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))+160;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{for(const e of V)e.style.setProperty("--r",far+"px")}));
  setTimeout(()=>{R.classList.remove("flip");done();for(const e of V)e.style.removeProperty("--r");busy=false},1230)};
const tell=()=>{document.querySelectorAll(".cv").forEach(b=>b.setAttribute("aria-pressed",isBw()));dispatchEvent(new CustomEvent("tsvet",{detail:isBw()}))};
const mark=()=>{document.querySelectorAll(".cv").forEach(b=>{b.setAttribute("aria-label",W[lang].aria);b.innerHTML=`<span class="tz"><i class="a">${W[lang].bw}</i>, <i class="b">${W[lang].cl}</i></span>`;b.setAttribute("aria-pressed",isBw())})};
document.addEventListener("click",e=>{const b=e.target.closest(".cv");if(!b)return;const r=b.getBoundingClientRect();flip(e.clientX||r.left+8,e.clientY||r.top+8)});

/* курсор. Над носителем это лупа: в круге видна соседняя версия */
let px=-99,py=-99,rx=0,ry=0,hot=null,mode="",lens=0,raf=0;const cur=$("cur");
const drop=()=>{if(hot){hot.classList.remove("lens");hot.style.removeProperty("--r");hot=null}lens=0};
const LR=()=>clamp(innerWidth*.062,56,104);
const what=t=>{if(!t?.closest)return["",""];const o=t.closest("[data-cur]");if(o)return[o.dataset.cur,o.dataset.say||""];
  if(t.closest(".proba"))return["a",W[lang].swap];if(t.closest("input[type=range]"))return["r",""];if(t.closest("input,textarea,[contenteditable]"))return["t",""];
  if(t.closest("button,.lang a,.line a,label,summary,select"))return["a",""];const c=t.closest(".ck");if(c)return["l",isBw()?W[lang].cl:W[lang].bw];if(t.closest("a"))return["a",""];return["",""]};
const aim=t=>{const[m,s]=what(t),c=m==="l"?t.closest(".ck"):null;if(c!==hot){drop();if(c){hot=c;c.classList.add("lens")}}if(m!==mode){mode=m;cur.dataset.m=m}
  cur.classList.toggle("lab",!!s);if(s)cur.lastElementChild.textContent=s;
  if(m==="t"){const h=t.closest("input,textarea,[contenteditable]"),f=parseFloat(getComputedStyle(h.isContentEditable?h:h).fontSize)||20;cur.style.setProperty("--tall",clamp(f/27,.8,11))}};
const run=()=>{raf=0;const k=1;rx+=(px-rx)*k;ry+=(py-ry)*k;cur.style.transform=`translate(${rx.toFixed(1)}px,${ry.toFixed(1)}px)`;
  const L=LR();cur.style.setProperty("--lr",Math.max(8,lens)+"px");
  if(hot&&!busy){lens+=(L-lens)*.2;const b=hot.getBoundingClientRect();if(!b.width){drop();return}hot.style.setProperty("--x",rx-b.left+"px");hot.style.setProperty("--y",ry-b.top+"px");hot.style.setProperty("--r",lens.toFixed(1)+"px");if(L-lens>.4)raf=requestAnimationFrame(run)}};
const go=()=>{if(!raf)raf=requestAnimationFrame(run)};
if(fine){
  addEventListener("pointermove",e=>{if(e.pointerType==="touch")return;if(px<-90){rx=e.clientX;ry=e.clientY}px=e.clientX;py=e.clientY;R.classList.add("cur");aim(e.target);go()},{passive:true});
  addEventListener("pointerdown",()=>cur.classList.add("press"));addEventListener("pointerup",()=>cur.classList.remove("press"));
  R.addEventListener("pointerleave",()=>{R.classList.remove("cur");drop()});addEventListener("blur",()=>R.classList.remove("cur"));
  // страница едет под неподвижным курсором
  addEventListener("scroll",()=>{if(px<-90||!R.classList.contains("cur"))return;clearTimeout(aim.t);aim.t=setTimeout(()=>{aim(document.elementFromPoint(px,py));go()},40);go()},{passive:true})}

/* ход страницы, лестница, бегущие строки: всё от прокрутки */
const hod=$("hod");let T=[],line=0,sy=scrollY,drift=0;
const frame=()=>{line=0;const h=R.scrollHeight-innerHeight;hod.style.transform=`scaleY(${h>40?clamp(scrollY/h,0,1).toFixed(4):0})`;
  if(where<0)stairs();else proba.move();
  drift+=(scrollY-sy)*.55;sy=scrollY;shift()};
addEventListener("scroll",()=>{if(!line)line=requestAnimationFrame(frame)},{passive:true});
// строки указателя входят лесенкой и встают в край
const stairs=()=>{if(innerWidth<=760||calm)return;const L=$("rows").children,vh=innerHeight;if(!L.length)return;const b=$("rows").getBoundingClientRect();if(b.bottom<0||b.top>vh)return;const s=b.height/L.length;
  for(let i=0;i<L.length;i++){const u=clamp((b.top+s*i-vh*.62)/(vh*.38),0,1),k=Math.round(u*u*innerWidth*.16);if(L[i].k!==k){L[i].k=k;L[i].style.setProperty("--k",k)}}};
const shift=()=>{for(const t of T){const w=t.w||=t.e.firstElementChild.offsetWidth;if(!w)continue;const x=((drift*t.d+t.x)%w+w)%w;t.e.style.transform=`translateX(${(-x).toFixed(1)}px)`}};
let last=0;const idle=now=>{const d=Math.min(60,now-last);last=now;for(const t of T)if(t.on)t.x+=d*.03*t.d;if(T.some(t=>t.on))shift();requestAnimationFrame(idle)};if(!calm)requestAnimationFrame(idle);
const TICK={6:["Port-Artur","yellow",0],17:["Netyksa-33","pink",1]};
const tick=r=>{const t=TICK[r];if(!t)return"";const s=W.ru.tick[t[2]].toUpperCase();return`<a class="tick ck" href="#otkrytka" data-tk="${r}" style="--p:${ARHIV.P[t[1]]}" aria-label="${s.toLowerCase()}"><span aria-hidden="true" style='font-family:"${t[0]}"'>${`<b>${`${s} `.repeat(3)}</b>`.repeat(4)}</span></a>`};
const ticks=()=>{T=[...document.querySelectorAll(".tick")].map((a,i)=>{const t={e:a.firstElementChild,d:i%2?-1:1,x:0,w:0,on:false};new IntersectionObserver(e=>t.on=e[e.length-1].isIntersecting).observe(a);return t});document.fonts.ready.then(()=>{T.forEach(t=>t.w=0);shift()})};

/* проба шрифта: живая строка на странице каждого шрифта. Буквы делят ширину листа, одна тянется, остальные уступают.
   Ход у шрифтов разный: волна, провал, лестница. Своё слово из заголовка попадает и сюда, клик меняет текст */
const wait={},glyphs=n=>wait[n]??=new Promise((ok,no)=>{if(self.GLYPHS?.[n])return ok(self.GLYPHS[n]);const s=document.createElement("script");s.src=`glyphs/${n}.js`;s.onload=()=>ok(self.GLYPHS[n]);s.onerror=()=>{delete wait[n];no()};document.head.append(s)});
const proba=(()=>{let box=null,io=null,at=-1,own="",v=0,rows=[],hx=null,hy=null,c=.1,r=.5,near=false,q=0,job=0;
  const path=C=>{let a=1e9,b=-1e9,t=1e9,u=-1e9,d="";for(const k of C){const n=k.length;d+=`M${k[0]} ${-k[1]}`;for(let i=0;i<n;i+=6){const j=(i+6)%n;d+=`C${k[i+4]} ${-k[i+5]} ${k[j+2]} ${-k[j+3]} ${k[j]} ${-k[j+1]}`;for(let z=0;z<12;z++){const w=z/12,g=1-w,A=g*g*g,B=3*g*g*w,D=3*g*w*w,E=w*w*w,x=A*k[i]+B*k[i+4]+D*k[j+2]+E*k[j],y=-(A*k[i+1]+B*k[i+5]+D*k[j+3]+E*k[j+1]);a=Math.min(a,x);b=Math.max(b,x);t=Math.min(t,y);u=Math.max(u,y)}}d+="Z"}return{d,b:[a,t,Math.max(1,b-a),Math.max(1,u-t)]}};
  // до трёх строк, предлог держится следующего слова
  const split=(t,raw)=>{const W=[];let pre="";for(const w of(raw?t:t.toUpperCase().replace(/[^А-ЯЁ0-9 ]/g," ")).split(/\s+/).filter(Boolean)){if(w.length<3&&!/\d/.test(w)){pre+=w+" ";continue}W.push(pre+w);pre=""}if(pre)W.length?W[W.length-1]+=" "+pre.trim():W.push(pre.trim());if(!W.length)return[];
    const n=Math.min(3,W.length),R=[],all=W.join("").length;let acc=0;W.forEach((w,i)=>{const r=Math.min(n-1,Math.max(Math.floor((acc+w.length/2)/all*n),n-(W.length-i)));R[r]=R[r]?R[r]+" "+w:w;acc+=w.length});return R.filter(Boolean).map(x=>x.slice(0,18).trim())};
  const texts=()=>[...(split(own).length?[own]:[]),"проба шрифта",ARHIV.phrase(at),"12345 67890"];
  const set=async jump=>{const me=++job,i=at;let G;try{G=await glyphs(ARHIV.F[i][0])}catch{return}if(me!==job||!box)return;const X=texts();v%=X.length;
    box.innerHTML="";rows=split(X[v]).map(t=>{const e=document.createElement("div");const L=[...t].filter(ch=>ch===" "||G[ch]?.[1]?.length).map(ch=>{if(ch===" "){e.append(document.createElement("i"));return{w:.16,s:e.lastChild}}const p=path(G[ch][1]);e.insertAdjacentHTML("beforeend",`<svg preserveAspectRatio="none" aria-hidden="true" viewBox="${p.b.map(z=>z.toFixed(1)).join(" ")}"><path fill="currentColor" fill-rule="evenodd" d="${p.d}"/></svg>`);return{w:(p.b[2]/p.b[3])**.75,s:e.lastChild}});box.append(e);return{e,L}}).filter(o=>o.L.length);
    if(jump){c=1-c;ask()}else draw(true)};
  const M=[(u,at)=>.42+2.5*Math.exp(-((u-at)**2)/.022),(u,at)=>.3+1.9*(1-Math.exp(-((u-at)**2)/.05)),(u,at)=>Math.exp((u-.5)*(at-.5)*-7)];
  const draw=now=>{q=0;if(!rows.length||!box)return;const b=box.getBoundingClientRect(),p=clamp((innerHeight-b.top)/(innerHeight+b.height),0,1),N=rows.length;const tc=hx!==null?clamp((hx-b.left)/b.width,0,1):p,tr=hy!==null?clamp((hy-b.top)/b.height,0,1):1-p,m=now||calm?1:.075;c+=(tc-c)*m;r+=(tr-r)*m;
    box.style.gridTemplateRows=rows.map((_,j)=>`minmax(0,${(N<2?1:.34+1.1*Math.exp(-(((j+.5)/N-(.12+.76*r))**2)/(.34/N))).toFixed(4)}fr)`).join(" ");
    const f=M[at%3];rows.forEach(({L},j)=>{const z=j%2?1-c:c;L.forEach((l,k)=>{l.s.style.flexGrow=(l.w*f((k+.5)/L.length,z)).toFixed(3)})});
    if(Math.abs(tc-c)>.0015||Math.abs(tr-r)>.0015)ask()};
  const ask=()=>{if(!q)q=requestAnimationFrame(()=>draw(false))};
  addEventListener("resize",()=>near&&draw(true));
  return{split,move(){if(near&&rows.length)ask()},word(t){if(!box)return;own=t||"";v=0;if(near||rows.length)set()},
    mount(i){io?.disconnect();job++;rows=[];hx=hy=null;v=0;at=i;near=false;box=i>=0?$("proba"):null;own=i>=0?ARHIV.own():"";if(!box)return;
      io=new IntersectionObserver(e=>{near=e[e.length-1].isIntersecting;if(near&&!rows.length)set()},{rootMargin:"40% 0px"});io.observe(box);
      if(fine){box.onpointermove=e=>{if(e.pointerType==="touch")return;hx=e.clientX;hy=e.clientY;ask()};box.onpointerleave=()=>{hx=hy=null;ask()}}
      box.onclick=()=>{v++;set(true)}}}})();

/* открытка выглядывает из угла один раз, крестик убирает её насовсем */
const vsp=$("vsp"),VS=["otkrytka","nos/chekhonin-44-2","nos/italyansky-zhirny-1","nos/netyksa-20-3","nos/port-artur-2","nos/etienne-3"];let seen=!!store.get("arhiv-vsp"),vt=0;
const hide=(ever)=>{vsp.classList.remove("up");clearInterval(vt);if(ever){seen=true;store.set("arhiv-vsp","1")}};
const lab=t=>{const e=vsp.querySelector(".hd2");if(e)e.textContent=t};
const show=()=>{if(seen||where>=0)return;seen=true;const a=vsp.querySelector("a");for(const e of vsp.querySelectorAll("a"))delete e.dataset.otk;lab(W[lang].vs);a.innerHTML=VS.slice(1).map(s=>`<img alt="" src="${s}.webp">`).join("");let k=0;const I=[...a.children];I[0].classList.add("on");I[0].decode().catch(()=>{}).then(()=>vsp.classList.add("up"));if(!calm)vt=setInterval(()=>{const n=(k+1)%I.length;if(!I[n].complete)return;I[k].classList.remove("on");I[n].classList.add("on");k=n},2400)};
vsp.querySelector("button").onclick=e=>{e.stopPropagation();hide(true)};vsp.querySelector("a").addEventListener("click",()=>hide(true));
// на странице шрифта: набрали своё слово или скачали шрифт, и из угла выглядывает карточка с ним
let mute=false,wt=0;const slovo=(i,t,key,ms=1500)=>{clearTimeout(wt);if(key==="vw")proba.word(t);if(mute)return;t=(t||"").trim();if(t.length<2){if(key==="vw")hide(false);return}wt=setTimeout(()=>{if(where!==i)return;const a=vsp.querySelector("a"),A=ARHIV;clearInterval(vt);for(const e of vsp.querySelectorAll("a"))e.dataset.otk=i;lab(W[lang][key]);
  a.innerHTML=`<span class="ks" style='background:${["#ebe0ca","#bfd2e0","#f0e3b6","#e3c4c0","#c6dccd"][i%5]};font-family:${A.fam(i)}'><b lang="ru"></b></span>`;const b=a.querySelector("b"),w=proba.split(t,true);b.innerText=w.map(x=>A.F[i][6]?x:x.toUpperCase()).join("\n");b.style.fontSize="40px";b.style.lineHeight=A.F[i][7];const r=vsp.offsetWidth;b.style.fontSize=40*Math.min((r-18)/b.offsetWidth,(r*4/3-22)/b.offsetHeight)+"px";vsp.classList.add("up")},ms)};
vsp.querySelector("button").addEventListener("click",()=>{if(where>=0)mute=true});
let t0=performance.now();addEventListener("scroll",()=>{if(!seen&&performance.now()-t0>9000&&scrollY>innerHeight*2.2)show()},{passive:true});

return{tick,bw:isBw,flip,watch(){mark()},
  lang(l){lang=l;mark();ticks();lab(W[l].vs)},slovo,
  page(i){where=i;proba.mount(i<ARHIV.F.length?i:-1);drop();clearTimeout(wt);hide(false);sy=scrollY;frame()},
  start(){mark();frame()}};
})();
self.TSVET=TSVET;
