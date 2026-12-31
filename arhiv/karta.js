// Картотека на первом экране: десять корешков, за каждым три шрифта подряд из списка. Носитель в корешке
// сменяется, когда тот закрылся, поэтому за три круга проходят все тридцать и ни один не стоит дважды.
// Корешки через один: покадровая лента (nos/…-b, четыре кадра столбиком) и неподвижный лист (nos/…-2 или -3).
// Новых файлов нет: это носители со страниц шрифтов, поля листа срезаны увеличением. При смене
// корешок меняет и формат, а шрифт из своей тройки берёт тот, чья бумага не совпадает по цвету с соседями.
// Раскрыт один, соседи приоткрыты. Каждый корешок сам плавно идёт к своей ширине, поэтому ничего не пробегает через экран.
const KARTA=(()=>{
const $=i=>document.getElementById(i),box=$("kb"),lab=$("kl"),near=d=>Math.exp(-d*d/.87),I=[],G=[],N=10,src=(f,g)=>`nos/${o.slug(f)}-${g?"b":f===10||f===13||f===23||f===29?3:2}.webp`,
  hex=s=>s.match(/.{6}/g).map(h=>[0,2,4].map(i=>parseInt(h.substr(i,2),16))),PS=hex("eae1cac6ddccc2a98aa5473bebe6dcf0e3b6cac4d8ebe7dcd9c8abc0d2e0dc9b90dd9b90344779e9e0caebe6dcc6ddccc4aa8aa5473bebe6dcf0e3b6cbc5d8ebe6dcd9c8abe3c4bfe3c4bfdd9b903447795e92a3e9e0c9c2a98a"),PG=hex("e2c4bfdd9b913447795e92a3eae0cac6ddccc4aa8aa5473bebe6dcf0e3b6cbc4d8e9e4dad9c8abc0d2e0e3c4bfdc9a903447795e92a3eae0cac6dcccc3a98aa5473beae6dcf0e3b6cbc4d8eae6dcd9c7abbfd2e0e3c4c0dd9b90"),
  ink=k=>(G[k]?PG:PS)[I[k]],far=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
let o=null,C=[],t=0,w=[],v=[],raf=0,last=0,seen=true,held=0,over=false,per=N,W=0,H=0,flt=()=>true,first=true;
const ok=k=>[0,1,2].some(j=>flt(k*3+j));
// сменить носитель в корешке: новый снимок проявляется поверх старого
const face=(a,f,g)=>{const im=new Image();im.alt="";im.draggable=false;im.decoding="async";if(g){im.style.cssText="width:calc(var(--h)*.8411);height:448.6%;transform:translate(-50.42%,-1.525%)";im._k=0}else im.style.cssText="width:calc(var(--h)*.8389);height:111.85%;transform:translate(-50.42%,-5.99%)";a._s=g?im:null;im.src=src(f,g);return im};
const put=(k,f,ms=900,g=G[k])=>{if(I[k]===f&&G[k]===g)return;I[k]=f;G[k]=g;const a=C[k],old=[...a.children],im=face(a,f,g);a.href="#"+o.slug(f);a.setAttribute("aria-label",o.name(f));im.className="nw";im.style.transitionDuration=ms+"ms";a.append(im);const on=()=>{if(im.parentNode!==a)return;im.getBoundingClientRect();im.classList.remove("nw");setTimeout(()=>old.forEach(e=>e.remove()),ms+60)};im.decode?im.decode().then(on,on):on();if(k===t&&!first)word()};
// соседи по строке, на телефоне ещё и корешок над или под
const side=k=>[k-1,k+1,...(o.phone()?[k-5,k+5]:[])].filter(i=>i>=0&&i<N&&I[i]!==undefined);
// листы с одним и тем же словом или приёмом рядом не ставим
const TW={11:14,14:11,23:26,26:23,6:22,22:6};
const best=(k,g,from)=>{let b=-1,bs=-1;for(let j=0;j<3;j++){const f=k*3+(from+j)%3;if(!flt(f))continue;const c=(g?PG:PS)[f],s=Math.min(999,...side(k).map(i=>G[i]===g&&TW[f]===I[i]?0:far(c,ink(i))));if(s>44)return f;if(s>bs){bs=s;b=f}}return b};
const turn=k=>{const g=!G[k],f=best(k,g,I[k]-k*3+1);if(f>=0)put(k,f,900,g)};
const lay=()=>{const n=o.phone()?2:1;per=N/n;if(box.children.length!==n){box.innerHTML="";for(let r=0;r<n;r++){const e=document.createElement("div");e.className="kr";e.append(...C.slice(r*per,(r+1)*per));box.append(e)}}W=box.clientWidth;H=box.firstElementChild.clientHeight;draw()};
// ширина: раскрытый ровно 3:4, остаток строки поровну между корешками
const draw=()=>{const g=3,O=H*.75;let X=0;for(let r=0;r<N/per;r++){let S=0;for(let k=0;k<per;k++)S+=w[r*per+k];const s=(W-g*(per-1)-O*S)/(per-S);let x=0;for(let k=0;k<per;k++){const i=r*per+k,z=s+(O-s)*w[i];C[i].style.width=z.toFixed(2)+"px";if(i===t)X=x;x+=z+g}}
  const m=o.phone()?0:Math.min(X,W-lab.offsetWidth-130);lab.style.transform=`translateX(${Math.max(0,m).toFixed(1)}px)`};
const step=now=>{raf=0;const d=Math.min(.034,(now-last)/1000||.016);last=now;const k=over?5.2:3;let go=false;for(let i=0;i<N;i++){const G=Math.floor(i/per)===Math.floor(t/per)?near(i-t):0;v[i]+=(k*k*(G-w[i])-2*k*v[i])*d;w[i]+=v[i]*d;if(Math.abs(G-w[i])>.0012||Math.abs(v[i])>.0012)go=true}draw();if(go)raf=requestAnimationFrame(step)};
const run=()=>{if(o.calm){for(let i=0;i<N;i++)w[i]=Math.floor(i/per)===Math.floor(t/per)?near(i-t):0;draw();return}if(!raf){last=performance.now();raf=requestAnimationFrame(step)}};
const word=()=>{const f=I[t];lab.href="#"+o.slug(f);lab.innerHTML=`<span class="tz">${f+1}</span><span>${o.name(f)}</span>${o.YEAR[f]?`<span class="tz">${o.YEAR[f]}</span>`:""}`};
const to=(i,lead=true)=>{if(i===t&&!first)return;first=false;t=i;word();run();if(lead)o.pick(I[i])};
const at=e=>{const b=box.getBoundingClientRect(),n=N/per,r=Math.min(n-1,Math.max(0,Math.floor((e.clientY-b.top)/b.height*n))),x=(e.clientX-b.left)/b.width*per-.5;let k=Math.round(x);if(Math.floor(t/per)===r&&Math.abs(x-t%per)<.72)k=t%per;return r*per+Math.min(per-1,Math.max(0,k))};
return{
  start(q){o=q;const A=[0,1,1,1,2,0,1,0,2,1];for(let k=0;k<N;k++){G[k]=k%2===0;I[k]=k===3||k===5?k*3+A[k]:best(k,G[k],A[k])}
    C=I.map((f,i)=>{const a=document.createElement("a");a.href="#"+o.slug(f);a.draggable=false;a.setAttribute("aria-label",o.name(f));a.append(face(a,f,G[i]));a.onfocus=()=>{if(a.matches(":focus-visible")){held=performance.now();to(i)}};return a});w=C.map(()=>0);v=C.map(()=>0);
    let was=-1,down=false;
    box.addEventListener("pointerenter",e=>{if(e.pointerType!=="touch")over=true});box.addEventListener("pointerleave",()=>{over=false;down=false;held=performance.now()});
    box.addEventListener("pointerdown",e=>{was=t;down=true;held=performance.now();to(at(e))});addEventListener("pointerup",()=>down=false);
    box.addEventListener("pointermove",e=>{if(e.pointerType==="touch"&&!down)return;held=performance.now();to(at(e))});
    // щелчок открывает то, что раскрыто. На телефоне первое касание раскрывает, второе открывает шрифт
    box.addEventListener("click",e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;if(e.detail){e.preventDefault();if(o.fine||was===t)location.hash=o.slug(I[t])}});
    new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting}).observe(box);new ResizeObserver(()=>{if(box.clientWidth)lay()}).observe(box);
    lay();setTimeout(()=>to(1),700);
    if(!o.calm){let tk=0;setInterval(()=>{if(!seen||document.hidden||!o.home())return;tk++;C.forEach((a,k)=>{const s=a._s;if(s&&(tk+k)%2===0){s._k=(s._k+1)%4;s.style.transform=`translate(-50.42%,${-s._k*25-1.525}%)`}})},430)}
    if(!o.calm)setInterval(()=>{if(!seen||over||down||document.hidden||!o.home()||performance.now()-held<9000)return;let i=t;do i=(i+1)%N;while(!ok(i)&&i!==t);const p=t;to(i);if(p!==i)setTimeout(()=>{if(t!==p&&!over&&!down)turn(p)},1700)},5200)},
  go(i){const k=Math.floor(i/3);held=performance.now();put(k,i,320);to(k,false)},live:()=>seen&&!!o?.home(),lang(){if(o){word();if(!first)o.pick(I[t]);C.forEach((a,i)=>a.setAttribute("aria-label",o.name(I[i])))}},
  sift(f){flt=f;C.forEach((a,k)=>{if(!f(I[k])){const j=[0,1,2].find(j=>f(k*3+j));if(j!==undefined)put(k,k*3+j,320)}a.classList.toggle("off",!ok(k))})}}
})();
self.KARTA=KARTA;
