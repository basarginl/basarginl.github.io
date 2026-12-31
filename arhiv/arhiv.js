{
const P={blue:"#b9d3e6",lilac:"#d6cfe6",kraft:"#cdbba8",yellow:"#f3ebc2",coral:"#eda9a1",cream:"#f2e7d2",pink:"#f3d6d5",mint:"#cbe5d5",sky:"#d3e2ec",sand:"#e9dcbc"};
const INK={r:"#b8392a",n:"#2c4170",g:"#245a49",k:"#17151a"};
const F=[
["Chekhonin-42","Чехонин 42","c",["Сегод","ня яс","но"],64,111,0,.8,.02,"sky"],
["Netyksa-19","Нетыкса 19","n",["Видно","море"],139,115,0,.95,.3,"blue"],
["Port-Artur","Порт-Артур","f",["Зонт","забыт"],54,109,0,.77,.02,"cream"],
["Netyksa-31","Нетыкса 31","n",["ПОС","ЛЕДНИЙ","СЕАНС"],168,168,1,.96,.26,"blue"],
["Chekhonin-50","Чехонин 50","c",["Ночью","был","шторм"],64,109,0,.8,.02,"lilac"],
["Renaissance","Ренессанс","f",["Нитки","игол","ки"],80,109,0,.77,.02,"pink"],
["Netyksa-23","Нетыкса 23","n",["Десять","минут","тиши","ны"],144,155,0,.84,.05,"kraft"],
["Italyansky-Zhirny","Итальянский Жирный","f",["Цирк","уехал"],144,109,0,.81,.02,"yellow"],
["Netyksa-20","Нетыкса 20","n",["Только","на юг"],80,115,0,.92,.3,"blue"],
["Chekhonin-43","Чехонин 43","c",["Лёд","тонкий"],62,111,0,.88,.02,"sky"],
["Rukopisny-Angliysky","Рукописный Английский","f",["Пишите","медленно"],270,109,1,.86,.24,"cream"],
["Grotesk-Zhirny","Гротеск Жирный","f",["Не бу","дить"],74,109,0,.79,.13,"mint"],
["Secession","Сецессион","f",["Не смо","три","в кадр"],42,109,0,.77,.06,"kraft"],
["Netyksa-04","Нетыкса 04","n",["Вечер","надолго"],371,159,1,.86,.3,"pink"],
["Herold","Герольд","f",["ХЛЕБ","УТРОМ"],148,109,1,.79,.2,"sand"],
["Chekhonin-44","Чехонин 44","c",["Поста","вить","в воду"],87,111,0,.81,.08,"mint"],
["Etienne","Этьен","f",["Дальше","пеш","ком"],85,109,0,.79,.02,"lilac"],
["Netyksa-17","Нетыкса 17","n",["Ещё","чаш","ку"],106,115,0,.9,.08,"sky"],
["Veronika","Вероника","f",["ЛОДКА","НА ЧАС"],233,109,1,.86,.2,"blue"],
["Marshal","Маршал","f",["Белые","начи","нают"],71,109,0,.77,.04,"cream"],
["Latinsky-Shiroky-1926","Латинский Широкий","f",["Скорый","поезд"],243,109,1,.86,.18,"yellow"],
["Belukha-04","Белуха 04","n",["Выход","в город"],78,109,0,.79,.06,"coral"],
["Netyksa-33","Нетыкса 33","n",["Горячий","чай"],95,167,0,.86,.06,"mint"],
["Netyksa-36","Нетыкса 36","n",["Тихая","улица"],217,167,0,1.02,.3,"pink"],
["Netyksa-18","Нетыкса 18","n",["Первый","снег"],161,115,0,.92,.24,"sky"],
["Netyksa-52","Нетыкса 52","n",["Билетов","нет"],117,115,0,.79,.08,"sand"],
["Moduli-26","Модули 26","n",["Дом","на углу"],32,115,0,.79,.04,"lilac"],
["Angliysky","Английский","f",["Танцы","до утра"],86,109,0,.79,.06,"cream"],
["Obyknovenny-Uzky","Обыкновенный Узкий","f",["Высокие","потолки"],75,109,0,.78,.04,"blue"],
["Kalligrafiya","Каллиграфия","f",["Весна","пришла"],244,109,1,.86,.2,"kraft"]];
// год издания, откуда снят алфавит. Где источник без года, года нет
const YEAR={1:1906,3:1906,4:1927,6:1906,8:1906,13:1906,17:1906,0:1925,9:1925,15:1925,7:1926,18:1926,20:1926,21:1927,22:1906,23:1906,24:1906,25:1906,26:1906,27:1926,28:1926,29:1926};
// знак: бумага, краска, часть ширины плитки
const B="#b24539",N="#33456f",G="#305c4d";
const Z={yug:["coral",B,.66],polden:["cream",0,.56],efir:["yellow",0,.7],dozhd:["blue",N,.62],shapito:["sand",B,.66],buhta:["coral",0,.56],knigi:["cream",0,.62],pisma:["sky",B,.6],orbita:["lilac",N,.5],zorkiy:["mint",0,.32],vishnya:["pink",B,.5],ladya:["kraft",0,.6],
moloko:["sky",N,.62],mimoza:["yellow",G,.48],vecher:["pink",B,.7],galantereya:["lilac",0,.66],chelka:["coral",0,.72],spicy:["mint",0,.62],kubiki:["yellow",0,.72],klyuchi:["sky",0,.72],shagat:["sand",B,.72],antrakt:["pink",B,.7],goroh:["mint",G,.78],prival:["cream",G,.74]};
// набор каждой фразы: s доля ширины плитки, m строй
// l по левому краю, c по центру, step лесенкой, fit строки в один формат, one в строку, air вразрядку
// p где стоит фраза: c середина, t b l r края
const SET={0:{s:.8,m:"l",p:"l"},1:{s:.62,m:"air",p:"c"},2:{s:.7,m:"fit",p:"c"},3:{s:.6,m:"l",p:"tl"},4:{s:.94,m:"step",p:"c"},5:{s:.2,m:"l",p:"tl"},6:{s:.52,m:"l",p:"c"},7:{s:.86,m:"l",p:"br"},8:{s:.8,m:"l",p:"c"},9:{s:.5,m:"fit",p:"c"},10:{s:.46,m:"step",p:"c"},11:{s:.13,m:"c",p:"c"},12:{s:.74,m:"l",p:"bl"},13:{s:.5,m:"step",p:"c"},14:{s:.98,m:"fit",p:"c"},15:{s:.62,m:"l",p:"bl"},16:{s:.72,m:"step",p:"br"},17:{s:.32,m:"l",p:"c"},18:{s:.98,m:"one",p:"c"},19:{s:.46,m:"l",p:"bl"},20:{s:.86,m:"l",p:"c"},21:{s:.96,m:"one",p:"c"},22:{s:.7,m:"l",p:"c"},23:{s:.66,m:"step",p:"c"},24:{s:.8,m:"step",p:"c"},25:{s:.8,m:"fit",p:"c"},26:{s:.5,m:"l",p:"tl"},27:{s:.86,m:"fit",p:"c"},28:{s:.66,m:"l",p:"c"},29:{s:.94,m:"one",p:"c"}};
const SLANT=new Set([1,4,10,13,24,29]),WS=[.12,0,.06,.04,.1,.04,.04,.1,.04,.06,0,.12,.08,0,.06,.1,.06,.04,.08,.06,.1,.08,.04,.02,.04,.06,.04,.04,.02,.06];
// ряды: высота в vw, дальше плитки: номер шрифта или знак, ширина в двенадцатых, i вывернутая
const ROWS=[[44.444,[8,8],["yug",4,"i"]],[33.333,["polden",3],[11,6],["dozhd",3,"i"]],[22.222,[1,12]],[66.667,[3,6],[2,6]],[33.333,["chelka",3],["spicy",3,"i"],["kubiki",3],["klyuchi",3,"i"]],
[44.444,[28,4],[20,8]],[44.444,["shapito",4],[7,8]],[66.667,[22,6],[23,6]],[44.444,[6,8],["knigi",4,"i"]],[26.667,[14,12]],[44.444,[0,8],["buhta",4,"i"]],[33.333,["pisma",3,"i"],[17,6],["vishnya",3]],[66.667,[12,6],[4,6]],[44.444,[21,12]],[33.333,["orbita",3],["zorkiy",3,"i"],["efir",3],["ladya",3,"i"]],[44.444,[25,8],[24,4]],[33.333,[10,12,"i"]],[66.667,[26,6],[27,6]],
[44.444,[9,12]],[44.444,[19,4],[16,8]],[33.333,["shagat",3,"i"],["antrakt",3],["goroh",3,"i"],["prival",3]],[44.444,[15,8],[13,4,"i"]],[33.333,[29,9],["galantereya",3,"i"]],[19.048,[18,12]],[33.333,[5,3],["moloko",3,"i"],["mimoza",3],["vecher",3,"i"]]];
// пары бумаги и краски
const DUO=[["sky","r"],["yellow","n"],["pink","g"],["blue","n"],["sand","r"],["mint","g"],["lilac","r"],["coral","n"],["kraft","g"],["cream","n"]];
// широкий блок получает свой баннер, собранный под его формат, остальные вертикальный плакат. На телефоне плакат у всех
const TINT={9:3,11:5,6:6};
const sheets=(k,n,h)=>{const[p,i]=DUO[TINT[k]??k*3%DUO.length],m='<img alt="" decoding="async">';return`<i style="--p:${P[p]};--i:${INK[i]}">${n/12*100/h>1.2?`<picture><source media="(max-width:760px)">${m}</picture>`:m}</i>`};
const TILES=ROWS.flatMap(([h,...t])=>t.map(([k,n,o=""])=>[k,n,o,h]));
const NEAR={8:"yug",1:"buhta",2:"dozhd",3:"efir",7:"shapito",6:"knigi",10:"pisma",0:"orbita",4:"dozhd",12:"zorkiy",17:"vishnya",19:"ladya",9:"spicy",14:"moloko",15:"mimoza",16:"shagat",13:"vecher",18:"buhta",5:"galantereya",11:"polden",20:"efir",21:"antrakt",22:"klyuchi",23:"mimoza",24:"goroh",25:"kubiki",26:"moloko",27:"vecher",28:"prival",29:"shagat"};
const KIND=["ж","нк","у","т","нк","у","т","ж","т","ж","р","ж","у","р","у","ж","у","т","к","у","ш","ж","ж","р","нк","к","т","у","у","р"];
const AX=[["wght",100,900,400],["wdth",60,150,100],["slnt",-20,20,0],["cntr",-100,100,0]],ZERO={wght:400,wdth:100,slnt:0,cntr:0};
const ST=[["Светлый","Light",{wght:100}],["Обычный","Regular",{}],["Жирный","Bold",{wght:700}],["Чёрный","Black",{wght:900}],["Узкий","Condensed",{wdth:60}],["Широкий","Extended",{wdth:150}]];
const RU={},EN={n5:"Postcard",vs:"make a postcard",otkh:"Postcard maker",self:"Archive",h1:"Archive, a collection of archival typefaces of the Soviet era",lead:"a collection of archival typefaces of the soviet era and the years before it: found in albums and catalogues, drawn again",n1:"Typefaces",n2:"Index",n3:"About",n4:"Contacts",kind:"Kinds",hs:"Sources",hr:"Drawing",hc:"Contents",ho:"Axes",hl:"Licence",
a0:"most of these letters were never typefaces. they were alphabets in albums for sign painters, engravers and draughtsmen, and headline type that was melted down long ago. here they are redrawn.",
b0:"each one holds the russian alphabet, figures, punctuation and four axes. every source holds a single style, the lighter, bolder, narrower and wider ones are computed from it. there is no latin yet.",
c0:"the licence is being written. until then the files are for testing only.",
a1:"Alphabets by Mikhail Netyksa from an album of 1906, alphabets by Sergey Chekhonin and Evgeny Belukha, and faces from type foundry catalogues that do not name the author. The full list is in <a class=\"act\" href=\"#credits\">credits</a>.",
k0:"we are brand designers¹ Sofia Goncharova and Leon Basargin. we keep an archive of old cyrillic: we find alphabets in albums and foundry catalogues, draw them again² and set them in posters, postcards and books. open for commissions and collaborations.",
k1:"practice: identities, books and magazines, packaging and interfaces for clothing brands, banks, museums and cafés. Leon works at <i>KIDZ Studio</i>, before that at <i>Tuman Studio</i>.",
k2:"we make typefaces and lettering in <i>Glyphs</i>: outlines, metrics, kerning, axes. in the archive we start from a scan, clean it and build the letters missing on the page.",
p1:"Sofia Goncharova",p2:"brand designer",p3:"Leon Basargin",p4:"brand designer",
k3:"What we do",k4:"identity, typefaces and lettering on commission, books and magazines, packaging, posters.",k5:"Write to us",k6:"if you need a typeface, lettering or an identity, want our letters in your project, would like to invite us to an exhibition, or have a page we have not seen.",k7:"e-mail",k8:"telegram",k9:"website",
c1:"every typeface of the archive: who drew it, where the page comes from and on what rights we scan and restore it¹. if you are an heir of an author or recognise an unsigned page, <a class=\"act\" href=\"#kontakty\">write to us</a> and we will correct it².",
c2:"terms are counted by article 1281 of the Civil Code of Russia: 70 years after the author’s death or, if the author is not named, 70 years after publication. authors who worked during the war get 4 more years, and we have added them at once.",
c3:"this is a restoration, not a scan: the outlines are drawn again and some letters are ours.",
c4:"Website",c5:"research, restoration and design:<br>Sofia Goncharova and Leon Basargin",c6:"Liberation Serif, Red Hat.<br>Jost, Owen Earl",c7:"interface typefaces are open, SIL OFL licence.<br>scans: Russian State Library and tehne.com.<br>self-portrait of Sergey Chekhonin, 1932.<br>views: Karl Bulla, Sergey Prokudin-Gorsky and others, Wikimedia Commons, public domain.<br>nine photographs: mos.ru, <a href=\"https://creativecommons.org/licenses/by/4.0/\" target=\"_blank\" rel=\"noopener\">CC BY 4.0</a>, cropped and processed.<br>source of four photographs to be confirmed",
a2:"Each alphabet was scanned, cleaned and redrawn as outlines. Letters missing on the page were built from the ones that survived."};
const S={ru:{wght:"Насыщенность",wdth:"Ширина",slnt:"Наклон",cntr:"Контраст",dl:"скачать",kb:"кб",word:"своё слово",type:"Слово, можно печатать",reset:"Сбросить",more:"Оси",pull:"узлы можно тянуть",back:"вернуть",otk:"открытка этим шрифтом",prb:"Проба шрифта",
k:{ж:["жирные","жирный"],у:["узкие","узкий"],ш:["широкие","широкий"],т:["тонкие","тонкий"],нк:["наклонные","наклонный"],р:["рукописные","рукописный"],к:["контурные","контурный"]},
saved:"Сохранено",wait:"Готовлю файл",no:"Здесь файл не сохранить, откройте страницу в браузере",decl:"Не сохранено"},
en:{wght:"Weight",wdth:"Width",slnt:"Slant",cntr:"Contrast",dl:"Download",kb:"KB",word:"your own word",type:"Word, type to edit",reset:"Reset",more:"Axes",pull:"pull the nodes",back:"undo",otk:"postcard in this typeface",prb:"Type trial",
k:{ж:["bold","bold"],у:["narrow","narrow"],ш:["wide","wide"],т:["thin","thin"],нк:["slanted","slanted"],р:["script","script"],к:["outline","outline"]},
saved:"Saved",wait:"Preparing the file",no:"This view cannot save files, open the page in a browser",decl:"Not saved"}};
const $=i=>document.getElementById(i),fam=i=>`"${F[i][0]}"`,slug=i=>F[i][0].toLowerCase(),fine=matchMedia("(hover:hover)").matches,calm=matchMedia("(prefers-reduced-motion:reduce)").matches,phone=()=>innerWidth<=760;
let lang="ru",one=-1,text="",ax={...ZERO},mine="",ownAx={...ZERO},ed=null,only="";
const name=i=>lang==="ru"?F[i][1]:F[i][0].replace(/-/g," "),esc=s=>s.replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
document.querySelectorAll("[data-t]").forEach(e=>RU[e.dataset.t]??=e.innerHTML);
{const s=document.createElement("style");s.textContent=F.map((f,i)=>`@font-face{font-family:${fam(i)};src:url(fonts/${f[0]}.woff2) format("woff2");font-weight:100 900;font-stretch:60% 150%;font-display:block}`).join("");document.head.append(s)}

self.ARHIV={F,P,INK,YEAR,CAP:[],UP:"АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ",SLANT:new Set([1,4,10,13,24,29]),WS:[],fam,slug,name:i=>name(i),phone,fine,calm,lang:()=>lang,own:()=>mine,phrase:i=>WHOLE[i]||F[i][3].join(" ")};
const word=(i,L)=>L.map(l=>`<span>${esc(l)}</span>`).join("");
const ONE={18:["ЛОДКА НА ЧАС"],1:["ВИДНО МОРЕ"],14:["ХЛЕБ УТРОМ"],21:["ВЫХОД В ГОРОД"],29:["Весна пришла"]};
const face=i=>`font-family:${fam(i)};line-height:${F[i][7]}`;
const lines=i=>text?text.split(/\s+/).slice(0,5):!phone()&&ONE[i]||F[i][3];
const get1=i=>`<button type="button" class="act" data-dl="${i}">${S[lang].dl.toLowerCase()} ${F[i][4]} ${S[lang].kb}</button>`;
const caption=i=>`<p><a href="#${slug(i)}">${name(i)}</a></p>${YEAR[i]?`<p class="tz">${YEAR[i]}</p>`:""}`;
const sign=(k,n,o="",h=0)=>{const z=Z[k];return`<div class="tile z ck ${o.includes("i")?"inv":""}" data-z="${k}" style="--n:${n};${h?`--h:${h};`:""}--p:${P[z[0]]};${z[1]?`--k:${z[1]}`:""}"></div>`};
const sheetOf=(k,n,o="",hide=true,h=0)=>`<article class="tile f ck ${o.includes("i")?"inv":""} ${hide&&!calm?"thin":""}" data-f="${k}" style="--n:${n};${h?`--h:${h};`:""}--p:${P[F[k][9]]}" data-p="${SET[k].p}">${hide?`<a class="pic" href="#${slug(k)}" tabindex="-1" aria-hidden="true">${sheets(k,n,h)}</a>`:""}<div class="box"${hide?' style="visibility:hidden"':""}><a class="ph" href="#${slug(k)}" style='${face(k)}'></a><div class="cap"></div></div></article>`;

// строки носителя: слово стоит по центру плитки, короткая последняя строка пускает подпись к себе.
// Меряется сама краска, поэтому росчерки не режутся и центр честный.
const pen=document.createElement("canvas").getContext("2d");
const GAP=.05,sheet=document.createElement("canvas"),sc=sheet.getContext("2d",{willReadFrequently:true}),prof=new Map();sheet.width=900;sheet.height=130;
const up1=(i,t)=>F[i][6]?t:t.toUpperCase();
// промежуток между словами уже, чем в шрифте: крупному набору столько воздуха не нужно
const put=(c,i,t,x,y,z)=>{let X=x;for(const w of t.split(" ")){c.fillText(w,X,y);X+=c.measureText(w+" ").width-WS[i]*z}};
const span=(c,i,t,z)=>{const m=c.measureText(t),n=t.split(" ").length-1;return{l:m.actualBoundingBoxLeft/z,r:m.actualBoundingBoxRight/z-n*WS[i],a:m.actualBoundingBoxAscent/z,d:m.actualBoundingBoxDescent/z}};
const profile=(i,t)=>{ // верх и низ краски в каждом столбце строки, в долях кегля
  const k=i+t;if(prof.has(k))return prof.get(k);const z=48,b=74;sc.clearRect(0,0,900,130);sc.font=`${z}px ${fam(i)}`;put(sc,i,t,60,b,z);
  const d=sc.getImageData(0,0,900,130).data,up=new Float32Array(900).fill(-9),lo=new Float32Array(900).fill(-9);
  for(let x=0;x<900;x++)for(let y=0;y<130;y++)if(d[(y*900+x)*4+3]>90){if(up[x]===-9)up[x]=(b-y)/z;lo[x]=(y+1-b)/z}
  const r={up,lo};prof.set(k,r);return r;
};
// шаг строк: насколько близко вторая строка может подойти к первой, если считать по краске
const pitch=(i,a,b,sa=1,sb=1,xa=0,xb=0)=>{const A=profile(i,a).lo,B=profile(i,b).up,Z=48;let m=.4*sb;
  for(let x=0;x<900;x+=1){const X=(x-60)/Z*sb+xb;if(B[x]<-8)continue;const c=Math.round((X-xa)/sa*Z)+60;for(let q=-2;q<3;q++)if(A[c+q]>-8)m=Math.max(m,A[c+q]*sa+B[x]*sb+GAP*Math.min(sa,sb))}
  return Math.min(m,F[i][7]*Math.max(sa,sb)*(sa===sb?1:1.1))};
// раскладка строк: у каждой кегль q, сдвиг x и линия шрифта y, всё в долях кегля первой
const lay=(i,L,mode="l")=>{
  pen.font=`200px ${fam(i)}`;const T=L.map(t=>up1(i,t)),M=T.map(t=>span(pen,i,t,200)),n=L.length,slant=SLANT.has(i),lm=Math.max(...M.map(m=>m.l));
  const W=M.map(m=>m.r+(slant?lm:m.l)),mw=Math.max(...W),q=W.map(w=>mode==="fit"?mw/w:1),qm=Math.min(...q),s=q.map(v=>v/qm),w=W.map((v,k)=>v*s[k]),mx=Math.max(...w);
  // левый край считается по краске, круглые буквы чуть свисают
  const x=M.map((m,k)=>(slant?lm:m.l)*s[k]-(!slant&&/^[СОЭЗФЮЕ]/.test(T[k])&&w[k]<mx*.999?.012:0)+(mode==="c"?(mx-w[k])/2:mode==="step"&&n>1?(mx-w[k])*k/(n-1):0)),y=[0];
  for(let k=1;k<n;k++)y[k]=y[k-1]+pitch(i,T[k-1],T[k],s[k-1],s[k],x[k-1],x[k]);
  return{x,y,s,w,mx,top:Math.max(...M.map((m,k)=>m.a*s[k]-y[k])),low:Math.max(...M.map((m,k)=>m.d*s[k]-(y[n-1]-y[k]))),d:M[n-1].d*s[n-1],end:x[n-1]-(slant?lm:M[n-1].l)*s[n-1]+w[n-1]};
};
const metr=i=>{const m=pen.measureText("Н"),lh=F[i][7],A=m.fontBoundingBoxAscent/200,D=m.fontBoundingBoxDescent/200;return(lh-A-D)/2+A};
// строки стоят абсолютно, каждая на своей линии
const set=(ph,i,W,H,a,mode)=>{
  const E=[...ph.children],K=lay(i,E.map(e=>e.textContent),mode),base=metr(i),lh=F[i][7],n=E.length;let k=1;
  if(a.wght!==400||a.wdth!==100||a.slnt||a.cntr){ph.style.fontSize="100px";E.forEach(e=>{e.style.fontSize="1em"});const real=Math.max(...E.map(e=>e.getBoundingClientRect().width/100));pen.font=`200px ${fam(i)}`;k=Math.max(.3,real/Math.max(...E.map(e=>pen.measureText(up1(i,e.textContent)).width/200)))}
  const lean=Math.tan(a.slnt*Math.PI/180)*.76,slip=Math.max(0,lean),wide=K.mx*k+Math.abs(lean),tall=K.y[n-1]+K.top+Math.max(0,K.low),z=Math.min(W/wide,H/tall);
  ph.style.fontSize=z.toFixed(2)+"px";ph.style.width=(wide*z).toFixed(1)+"px";ph.style.height=(tall*z).toFixed(1)+"px";
  E.forEach((e,j)=>{e.style.cssText=`position:absolute;font-size:${K.s[j].toFixed(4)}em;left:${((K.x[j]*k+slip)*z).toFixed(2)}px;top:${((K.top+K.y[j]-base*K.s[j])*z).toFixed(2)}px;--ws:${-WS[i]}em`});
  return{K,k,z,n,wide:wide*z,tall:tall*z};
};
const fit=c=>{
  const ph=c.querySelector(".ph");if(!ph||!ph.children.length)return;const i=+c.dataset.f,m=phone()?14:12,C=c.clientWidth,H=c.clientHeight,box=c.querySelector(".box"),cap=c.querySelector(".cap"),S1=SET[i],big=phone()&&C>innerWidth*.8;
  let mode=S1.m,p=S1.p,s=S1.s;if(text){mode="l";p="c";s=.84}else if(phone()){s=C>innerWidth*.8?Math.min(.93,Math.max(.3,s*1.25)):s;if(mode==="air")s=.88}
  c.dataset.p=p;box.classList.remove("tuck","mid");cap.style.left=cap.style.top=box.style.marginBottom="";const ch=cap.offsetHeight+10;
  if(mode==="air"){ // вразрядку: слово растянуто на формат, кегль мал
    const t=up1(i,F[i][3].join(" ")),z=C*(phone()?.066:.042),n=t.length;pen.font=`200px ${fam(i)}`;const w=span(pen,i,t,200),gap=(C*s-(w.r+w.l)*z)/(n-1);
    ph.innerHTML=`<span>${t}</span>`;const e=ph.firstChild;ph.style.cssText+=`;font-size:${z}px;width:${C*s}px;height:${(w.a+Math.max(0,w.d))*z}px`;e.style.cssText=`position:absolute;left:${w.l*z}px;top:${(w.a-metr(i))*z}px;letter-spacing:${gap}px`;box.classList.add("mid");return;
  }
  const{K,z,n,wide}=set(ph,i,Math.min(C*s,C-m*2),Math.max(60,H-m*2-ch*(p==="c"?2:1)),ax,mode);
  if(mode==="c"){box.classList.add("mid");return}
  // подпись встаёт рядом с короткой последней строкой, если там есть место, иначе под фразу
  const last=K.end*z,cw=cap.getBoundingClientRect().width,gap=Math.max(8,z*.07),x0=p.includes("l")?m:p.includes("r")?C-m-wide:(C-wide)/2;
  if(mode!=="step"&&x0+last+gap+cw<=C-m&&K.low<=K.d+.001&&z*.7*K.s[n-1]>cap.offsetHeight*.9){cap.style.left=last+gap+"px";box.classList.add("tuck");cap.style.top=(K.top+K.y[n-1])*z-cap.offsetHeight+2.5+"px"}
  else{if(p.includes("b"))box.style.marginBottom=ch+"px";if(mode==="step"&&p.includes("r"))cap.style.left=K.x[n-1]*z+"px"}
};
let cells=[];
const fitAll=()=>cells.forEach(c=>c.r&&fit(c));

const touch=new Map(); // плитка → оживить знак
const light=(c,on)=>{c.classList.toggle("on",on);touch.get(c)?.(on)};
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const c=e.target;seen.unobserve(c);const q=c.querySelector(".pic");if(q){const m=q.querySelector("img"),s=q.querySelector("source"),f=`/${slug(+c.dataset.f)}.webp`;m.onload=()=>m.decode().catch(()=>{}).then(()=>q.classList.add("ok"));if(s)s.srcset="primer"+f;m.src=(s?"baner":"primer")+f}document.fonts.load(`100px ${fam(+c.dataset.f)}`,"Да").then(()=>{c.r=true;fit(c);c.querySelector(".box").style.visibility="";if(!calm)requestAnimationFrame(()=>c.classList.remove("thin"))})}}),{rootMargin:"30% 0px"});
// при прокрутке плитки по очереди становятся цветными: линия чтения идёт сквозь ряд слева направо
let lead=null;
const sweep=()=>{
  if(one>=0)return;const L=innerHeight*.56,rows=[];
  for(const c of wall.children){if(c.matches(".tick"))continue;const b=c.getBoundingClientRect();if(b.bottom<0||b.top>innerHeight)continue;const w=rows.find(w=>Math.abs(w.top-b.top)<4);w?w.t.push(c):rows.push({top:b.top,h:b.height,t:[c]})}
  const w=rows.find(w=>w.top<=L&&w.top+w.h>L),n=w?w.t[Math.min(w.t.length-1,Math.floor((L-w.top)/w.h*w.t.length))]:null;
  if(n!==lead){const o=lead;lead=n;if(o&&!o.hot)light(o,false);if(n)light(n,true)}
};
const alive=c=>{
  if(fine){c.addEventListener("pointerenter",()=>{c.hot=true;light(c,true)});c.addEventListener("pointerleave",()=>{c.hot=false;light(c,c===lead)})}
  if(c.dataset.z)touch.set(c,Znaki.put(c,c.dataset.z,""));
};
const zfit=box=>box.querySelectorAll(".z").forEach(c=>{const z=Z[c.dataset.z],d=ZNAKI[c.dataset.z],w=c.clientWidth,q=w<innerWidth*.3||phone()&&w<innerWidth*.7;let x=w*Math.min(.8,z[2]*(q?1.12:.94)),y=x*d.h/d.w;const m=c.clientHeight*.58;if(y>m){x*=m/y;y=m}const s=c.querySelector("svg");s.style.width=x+"px";s.style.height=y+"px"});

const wall=$("shrifty");
wall.insertAdjacentHTML("beforeend",ROWS.map(([h,...t],r)=>t.map(([k,n,o=""])=>typeof k==="number"?sheetOf(k,n,o,true,h):sign(k,n,o,h)).join("")).join(""));
cells=[...wall.querySelectorAll(".f")];wall.querySelectorAll(".f,.z").forEach(alive);cells.forEach(c=>seen.observe(c));

// рост прописной в долях кегля: пример в списке у всех шрифтов набран в один рост
const CAP=[.7,.69,.7,.71,.7,.7,.7,.71,.71,.7,.71,.705,.7,.695,.705,.7,.7,.7,.715,.7,.7,.7,.7,.78,.72,.7,.7,.7,.7,.715];
ARHIV.CAP=CAP;ARHIV.WS=WS;const lit=F.map(()=>calm);
const own=i=>`<a class="own${i===20?" wide":""}" href="#${slug(i)}"${lang==="en"?` aria-label="${name(i)}"`:""} style='font-family:${fam(i)};--c:${(CAP[i]/(i===10||i===13?1.12:1)).toFixed(3)};word-spacing:${-WS[i]*.6}em'>${i===24?'НЕ<span style="letter-spacing:-.09em">Т</span>ЫКСА 18':esc(up1(i,F[i][1]))}</a>`;
const rows=()=>{
  const s=S[lang],n=k=>KIND.filter(x=>x===k).length;
  $("kinds").innerHTML=Object.entries(s.k).map(([k,v],j,a)=>`<li><button type="button" data-k="${k}">${v[0]}<sup>${n(k)}</sup></button>${j<a.length-1?",":""}</li>`).join(" ");
  $("osi").innerHTML=AX.map(([k,a,b])=>`<dt>${s[k]}</dt><dd>${(a+"–"+b).replace(/-/g,"−")}</dd>`).join("");
  $("rows").innerHTML=F.map((f,i)=>`<li data-i="${i}" class="${lit[i]?"in":""}"><span class="tz">${i+1}</span>${own(i)}<span class="tz kd">${lang==="en"?name(i):s.k[KIND[i]][1]}</span><span class="tz yr">${YEAR[i]||""}</span><span class="tz get">${get1(i).replace(s.dl.toLowerCase()+" ","")}</span></li>`).join("");
  act(-1);sift();follow();
};
// снимок с примером: на компьютере по наведению и по прокрутке, на телефоне по прокрутке
const shot=$("shot"),home=shot.parentNode,seat=()=>{const to=phone()?$("track"):home;if(shot.parentNode!==to)to.append(shot)};seat();shot.insertAdjacentHTML("beforeend",[...F,...F].map(()=>`<img alt="" decoding="sync">`).join(""));
// у каждого шрифта два снимка: чёрно-белый плакат и цветная вещь, они идут через один
const fetchShot=i=>{if(!F[i])return;[["primer",i],["mokap",i+F.length]].forEach(([d,k])=>{const m=shot.children[k];if(!m.src)m.src=`${d}/${slug(i)}.webp`})};
let at=-1,mk=0,over=-1;
const act=(i,m=0)=>{if(i===at&&m===mk)return;const row=$("rows").children;shot.children[at+mk*F.length]?.classList.remove("on");if(i!==at){row[at]?.classList.remove("on");row[i]?.classList.add("on")}at=i;mk=m;$("rows").classList.toggle("see",i>=0);if(i<0)return;shot.href="#"+slug(i);for(let k=-1;k<4;k++)fetchShot(i+k);shot.children[i+m*F.length].classList.add("on")};
// на компьютере снимки сменяют друг друга сами, наведение останавливает смену. На телефоне их листает прокрутка
let rest=0;
const follow=()=>{
  if(one>=0||fine&&!phone())return;
  const r=$("rows").getBoundingClientRect(),i=Math.floor((innerHeight*.36-r.top)/(r.height/F.length));
  const j=i<0||i>F.length+1?-1:Math.min(F.length-1,i);if(j!==at){act(j,j<0||at<0?0:1-mk);rest=performance.now()}
};
let near=false;new IntersectionObserver(e=>near=e[e.length-1].isIntersecting,{rootMargin:"-12% 0px -12% 0px"}).observe($("rows"));
setInterval(()=>{
  if(calm||one>=0||!near||document.hidden)return;
  if(!fine||phone()){if(at>=0&&performance.now()-rest>1800&&shot.children[at+(1-mk)*F.length].complete)act(at,1-mk);return}
  if(over>=0||self.KARTA?.live())return;let i=at,m=0;if(at>=0&&!mk)m=1;else do i=(i+1)%F.length;while(only&&KIND[i]!==only);
  const g=shot.children[i+m*F.length];if(g.complete&&g.src)act(i,m);else fetchShot(i)},2800);
addEventListener("scroll",()=>{follow();sweep()},{passive:true});
if(fine){$("rows").addEventListener("pointerover",e=>{const l=e.target.closest("li");if(l&&over!==+l.dataset.i){over=+l.dataset.i;act(over);self.KARTA?.go(over)}});$("rows").addEventListener("pointerleave",()=>over=-1);shot.addEventListener("pointerenter",()=>over=at);shot.addEventListener("pointerleave",()=>over=-1);
  addEventListener("load",()=>setTimeout(()=>F.forEach((f,i)=>setTimeout(()=>fetchShot(i),i*60)),700))}
$("rows").addEventListener("focusin",e=>{const l=e.target.closest("li");if(l&&e.target.matches(":focus-visible"))act(+l.dataset.i)});
const sift=()=>{[...$("rows").children].forEach((e,i)=>e.classList.toggle("off",!!only&&KIND[i]!==only));$("kinds").classList.toggle("some",!!only);self.KARTA?.sift(i=>!only||KIND[i]===only);$("kinds").querySelectorAll("[data-k]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===only))};
$("kinds").addEventListener("click",e=>{const b=e.target.closest("[data-k]");if(!b)return;only=only===b.dataset.k?"":b.dataset.k;sift()});
// имя выходит тонким и набирает вес, по очереди сверху вниз
const t0=performance.now();F.forEach((f,i)=>document.fonts.load(`100px ${fam(i)}`,"Да").catch(()=>{}).then(()=>setTimeout(()=>{lit[i]=true;$("rows").children[i]?.classList.add("in")},calm?0:Math.max(0,120+i*55-(performance.now()-t0)))));

const knobs=(box,a)=>box.innerHTML=AX.map(([k,x,y])=>`<label><span>${S[lang][k]}</span><input type="range" data-ax="${k}" min="${x}" max="${y}" value="${a[k]}" aria-label="${S[lang][k]}"></label>`).join("");
const setAx=(e,a)=>{for(const k in ZERO)e.style.setProperty("--"+k,a[k])};
const dirty=()=>{$("reset").hidden=!text&&AX.every(([k,,,d])=>ax[k]===d)};
// короткие слова не остаются в конце строки
const nb=t=>t.replace(/(^|[\s(«])([а-яёА-ЯЁa-zA-Z]{1,2})\s(?=\S)/g,"$1$2\u00a0").replace(/(\d)\s(?=года|г\.)/g,"$1\u00a0");
const words=()=>{wall.classList.toggle("typed",!!text);cells.forEach(c=>{const i=+c.dataset.f;c.querySelector(".ph").innerHTML=word(i,lines(i))});fitAll()};
const labels=()=>{
  const s=S[lang];document.documentElement.lang=lang;
  document.querySelectorAll("[data-t]").forEach(e=>e.innerHTML=nb((lang==="en"?EN:RU)[e.dataset.t]));
  $("lang").querySelectorAll("[data-l]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===lang));
  $("say").placeholder=s.word;$("say").setAttribute("aria-label",s.word);$("say").value=text;$("reset").textContent=s.reset;$("more").textContent=s.more;knobs($("knobs"),ax);
  cells.forEach(c=>c.querySelector(".cap").innerHTML=caption(+c.dataset.f));
  kred();rows();words();dirty();self.KARTA?.lang(lang);self.TSVET?.lang(lang);self.OTKRYTKA?.lang(lang);
};
// credits: автор, источник, шрифты с местом в книге, права. Названия с сайта ведут на страницу шрифта
const kred=()=>{const L=lang==="en"?1:0,w=v=>nb(v[L]);let q=0;
  $("kred").innerHTML=CREDITS.map(x=>`<section class="kh"><h2 class="hd"><span>${x.t[L]}</span><sup>${x.g.reduce((n,g)=>n+g.f.length,0)}</sup></h2><p class="tz">${w(x.n)}</p></section>`+x.g.map((g,j)=>{const same=x.g[j-1]?.a[0]===g.a[0]&&g.y;return`<section class="kg" data-g="${q++}"><h3${same?' class="sr"':""}>${g.a[L]}${g.y?`<span class="tz y">${g.y[L]}</span>`:""}</h3><div class="tz pro"><p>${w(g.s)}</p><p>${w(g.r)}</p></div><ul class="tz">${g.f.map(([n,o])=>`<li>${typeof n==="number"?`<a href="#${slug(n)}" data-n="${n}">${name(n)}</a>`:`<span>${n[L]}</span>`}${o?`<span>${o[L]}</span>`:""}</li>`).join("")}</ul></section>`}).join("")).join("");LG=[...$("kred").querySelectorAll("[data-g]")]};
// справа от текста идут сканы и плакаты тех шрифтов, до которых дошла прокрутка
let LG=[];
const CG=CREDITS.flatMap(x=>x.g),lico=$("ava").querySelector("img"),kadr=$("kadr"),shots=new Map();
const PICS=CG.map(g=>(g.i||"").split(" ").filter(Boolean).map(t=>{const[c,f]=t.split("/");if(/^[np]/.test(c))return[`skany/${c}.webp`,f?+f:-1];const n=+c.replace(/\D/g,"");return[`${{b:"baner",m:"mokap"}[c[0]]||"primer"}/${slug(n)}.webp`,n]}));
const pull=s=>{let m=shots.get(s);if(!m){m=new Image();m.alt="";m.src=s;shots.set(s,m);kadr.append(m)}return m};
let gi=-1,pi=0,gy=0,tick=0;
// слева портрет автора, а где его нет, вид или архивный снимок. Меняется, когда следующий снимок готов
const vid=(g,next)=>{const s=g.v;if(next)new Image().src=next.v;if(vid.now===s)return;vid.now=s;const m=new Image(),on=()=>{if(vid.now===s){lico.src=s;lico.hidden=false}};m.src=s;m.decode().then(on,on)};
const kadrTo=p=>{ // картинка меняется, только когда следующая загружена
  const m=p&&pull(p[0]),on=()=>{if(m!==kadr.now)return;for(const q of kadr.children)q.classList.toggle("on",q===m)};kadr.now=m||null;
  if(!m)for(const q of kadr.children)q.classList.remove("on");else m.complete&&m.naturalWidth?on():m.addEventListener("load",on,{once:true});
  const f=p?p[1]:-1;f>=0?kadr.href="#"+slug(f):kadr.removeAttribute("href")};
const step=(i,j)=>{gi=i;pi=j;tick=performance.now();vid(CG[i],CG[i+1]);const P=PICS[i],n=P.length;kadrTo(n?P[j%n]:null);if(n)for(let q=1;q<3;q++)pull(P[(j+q)%n][0]);const N=PICS[i+1];if(N?.[0])pull(N[0][0])};
const read=()=>{if(one!==F.length+1||!LG.length||kadr.held)return;const L=innerHeight*(phone()?.36:.4);let i=0;while(i<LG.length-1&&LG[i+1].getBoundingClientRect().top<=L)i++;
  if(i!==gi){gy=scrollY;step(i,0)}else if(Math.abs(scrollY-gy)>=84){gy=scrollY;if(PICS[i].length>1)step(i,pi+1)}};
addEventListener("scroll",read,{passive:true});
setInterval(()=>{if(calm||one!==F.length+1||document.hidden||kadr.held||gi<0||PICS[gi].length<2||performance.now()-tick<1100)return;step(gi,pi+1)},180);
if(fine){$("kred").addEventListener("pointerover",e=>{const l=e.target.closest("[data-n]");if(!l)return;kadr.held=true;const n=+l.dataset.n,g=CG[+l.closest("[data-g]").dataset.g];vid(g);kadrTo([`primer/${slug(n)}.webp`,n])});$("kred").addEventListener("pointerout",e=>{if(e.target.closest("[data-n]"))kadr.held=false})}

const axes=()=>{setAx(wall,ax);dirty();fitAll()};
$("bar").addEventListener("input",e=>{if(e.target.dataset.ax){ax[e.target.dataset.ax]=+e.target.value;axes()}else{text=e.target.value.trim();words();dirty()}});
$("bar").addEventListener("dblclick",e=>{const a=AX.find(a=>a[0]===e.target.dataset?.ax);if(a){e.target.value=ax[a[0]]=a[3];axes()}});
$("say").addEventListener("keydown",e=>{if(e.key==="Enter")e.target.blur()});
$("reset").onclick=()=>{text="";ax={...ZERO};$("say").value="";knobs($("knobs"),ax);words();axes()};
$("more").onclick=()=>$("more").setAttribute("aria-expanded",$("bar").classList.toggle("open"));
let under=false;const bar=()=>{const r=wall.getBoundingClientRect();$("bar").classList.toggle("up",one<0&&r.top<innerHeight*.35&&r.bottom>innerHeight*.75)};

// страница шрифта
const UP="АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ",NUM="0123456789.,:;!?«»“”—()+=";
const grow=()=>{
  const ph=$("one");if(!ph)return;const i=one,L=(ph.innerText.replace(/\n$/,"")||" ").split("\n"),n=L.length,K=lay(i,L,"l"),lh=n>1?Math.max(...K.y.slice(1).map((v,q)=>v-K.y[q])):F[i][7],W=innerWidth-(phone()?28:innerWidth*.12),l=Math.max(...K.x);
  ph.style.lineHeight=lh;ph.style.wordSpacing=-WS[i]+"em";ph.style.fontSize="100px";const w=Math.max(ph.getBoundingClientRect().width/100,.2);pen.font=`200px ${fam(i)}`;const k=w/Math.max(.2,...L.map(t=>pen.measureText(up1(i,t)).width/200-(t.split(" ").length-1)*WS[i]));
  const m=pen.measureText("Н"),A=m.fontBoundingBoxAscent/200,D=m.fontBoundingBoxDescent/200,base=(lh-A-D)/2+A,lean=Math.tan(ownAx.slnt*Math.PI/180)*.76,z=Math.min(W/(Math.max(K.mx,.2)*k+Math.abs(lean)),innerHeight*(phone()?.5:.6)/((n-1)*lh+K.top+Math.max(0,K.low)));
  ph.style.fontSize=z+"px";ph.style.marginLeft=(l+Math.max(0,lean))*z+"px";ph.style.marginTop=(K.top-base)*z+"px";ph.style.marginBottom=(Math.max(0,K.low)-(lh-base))*z+"px";
};
const plain=()=>$("one").innerText.replace(/\n+$/,"");
const WHOLE={0:"Сегодня ясно",3:"Последний сеанс",4:"Ночью был шторм",5:"Нитки, иголки",6:"Десять минут тишины",11:"Не будить",12:"Не смотри в кадр",15:"Поставить в воду",16:"Дальше пешком",17:"Ещё чашку",19:"Белые начинают"};
const page=i=>{
  const f=F[i],s=S[lang],g=[...UP,...(f[6]?UP.toLowerCase():""),...NUM],box=$("font"),nx=(i+1)%F.length,ff=`font-family:${fam(i)}`;
  ed?.drop();box.querySelectorAll(".z").forEach(c=>Znaki.drop(c));setAx(box,ownAx);
  box.innerHTML=`<div class="first"><div class="ph" id="one" contenteditable="plaintext-only" role="textbox" aria-multiline="true" aria-label="${s.type}" spellcheck="false" autocapitalize="off" style='${face(i)};white-space:pre;width:max-content;min-width:1em'></div></div>
  <div class="sub"><h1>${name(i)}</h1>${YEAR[i]?`<p class="tz">${YEAR[i]}</p>`:""}<p class="tz">${get1(i)}</p><p class="tz"><a class="act" href="#otkrytka" data-otk="${i}">${s.otk}</a></p></div>
  <div class="g"><div class="knobs" id="own"></div></div>
  <div class="edit"><div class="left"><canvas id="glyph" role="img" aria-label="${s.pull}"></canvas><p class="hint tz"><span>${s.pull}</span><button type="button" class="act" id="undo" hidden>${s.back}</button></p></div><div class="abc${i===20?" wide":""}" style='${ff}'>${g.map(c=>`<button type="button">${c}</button>`).join("")}</div></div>
  <section class="proba" id="proba" aria-label="${s.prb}"></section>
  <div id="nos"></div><div id="krug"></div>`;
  $("one").textContent=mine||f[3].join("\n");knobs($("own"),ownAx);
  const sty=()=>box.querySelectorAll(".st .w").forEach(e=>e.textContent=mine?mine.replace(/\s+/g," "):WHOLE[i]||f[3].join(" "));sty();
  const pose=v=>{ownAx={...ZERO,...v};setAx(box,ownAx);knobs($("own"),ownAx);grow();scrollTo({top:0})};self.NOSITELI?.mount(box,i,{ST,lang,mine,pose});
  // начертания: один кегль на все шесть, самое широкое доходит до края, левый край по краске
  const tier=()=>{const w=[...box.querySelectorAll(".st .w")];if(!w[0]?.offsetWidth)return;w.forEach(e=>{e.style.fontSize="100px";e.style.width="max-content"});const m=Math.max(...w.map(e=>e.getBoundingClientRect().width)),W=phone()?innerWidth-24:innerWidth*10/12-20;pen.font=`200px ${fam(i)}`;const l=pen.measureText(up1(i,w[0].textContent)).actualBoundingBoxLeft/200,z=Math.min(W/(m/100+Math.max(0,l)),innerWidth*(phone()?.2:.082));w.forEach(e=>{e.style.fontSize=z+"px";e.style.marginLeft=l*z+"px"})};box.tier=tier;
  $("one").addEventListener("input",()=>{mine=plain().trim()?plain():"";grow();sty();self.NOSITELI?.word(mine);self.TSVET?.slovo(i,mine,"vw")});
  $("one").addEventListener("blur",()=>{if(!mine){$("one").textContent=f[3].join("\n");grow()}});
  $("own").addEventListener("input",e=>{ownAx[e.target.dataset.ax]=+e.target.value;setAx(box,ownAx);grow()});
  $("own").addEventListener("dblclick",e=>{const a=AX.find(a=>a[0]===e.target.dataset?.ax);if(a){e.target.value=ownAx[a[0]]=a[3];setAx(box,ownAx);grow()}});
  box.querySelectorAll("[data-st]").forEach(b=>b.onclick=()=>{ownAx={...ZERO,...ST[b.dataset.st][2]};setAx(box,ownAx);knobs($("own"),ownAx);grow();scrollTo({top:0})});
  ed=new Uzly($("glyph"),{moved:v=>$("undo").hidden=!v});$("undo").onclick=()=>ed.back();
  const btn=[...box.querySelectorAll(".abc button")],pick=b=>{btn.forEach(x=>x.classList.toggle("on",x===b));ed.show(f[0],b.textContent)};pick(btn[UP.indexOf("ЖБЯДКРЛФЮЗ"[i%10])]);
  let t=0;box.querySelector(".abc").addEventListener("pointerover",e=>{const b=e.target.closest("button");clearTimeout(t);if(b&&fine&&$("undo").hidden)t=setTimeout(()=>pick(b),90)});
  box.querySelector(".abc").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;clearTimeout(t);pick(b);if(phone())$("glyph").scrollIntoView({block:"center"})});
  document.fonts.load(`100px ${fam(i)}`,"Да").then(()=>{if(one!==i)return;grow();tier();if(!calm){const e=$("one");e.style.transition="none";e.style.setProperty("--wght",100);e.getBoundingClientRect();e.style.transition="--wght .95s var(--spike)";e.style.setProperty("--wght",ownAx.wght);setTimeout(()=>{e.style.transition="";e.style.removeProperty("--wght");grow()},1000)}});
};

// нить: вверху над строкой по центру, при прокрутке уходит в левый угол
const mark=$("mark"),line=$("line");let small=null;
let high=0,p=0,lap=0;
const glide=()=>{
  // u сколько пикселей в единице рисунка: в углу остаётся знак, А и В в круге
  const w=mark.offsetWidth,h=mark.offsetHeight,top=one<0?high||=parseFloat(getComputedStyle(line).marginTop):0,want=top?Math.min(1,Math.max(0,scrollY/top)):1;
  // путь до угла короткий, поэтому лого догоняет прокрутку, а не скачет за ней
  if(!lap){lap=1;p=want}else if(Math.abs(want-p)>.002&&!calm){p+=(want-p)*.16;if(!glide.f)glide.f=requestAnimationFrame(()=>{glide.f=0;glide()})}else p=want;
  const u=phone()?.4:clampv(innerWidth*.00039,.46,.68),to=u*500/w,e=p*p*(3-2*p),s=1+(to-1)*e,f=Math.min(1,Math.max(0,(p-.3)/.6));
  const x0=(document.documentElement.clientWidth-w)/2,y0=top-h+4,m=phone()?10:12,x=x0*(1-e)+(m-22*u)*e,y=Math.max((y0-Math.min(scrollY,top))*(1-p),-6)+(m+4-22*u)*p;
  mark.style.transform=`translate(${x.toFixed(2)}px,${y.toFixed(2)}px) scale(${s.toFixed(4)})`;mark.style.clipPath=f?`inset(-12% ${(f*f*52).toFixed(1)}% -39% -12%)`:"";small?.thick((1.05-.05*f)/s);small?.fold(f);
  line.classList.toggle("stuck",want>.9);bar();
};
const clampv=(v,a,b)=>Math.min(b,Math.max(a,v));
addEventListener("scroll",glide,{passive:true});

let place=0;const SIDE=["kontakty","credits","otkrytka"];
const route=()=>{
  const h=decodeURIComponent(location.hash.slice(1)),i=F.findIndex((f,j)=>slug(j)===h),was=one,q=i<0?SIDE.indexOf(h):-1;
  one=i>=0?i:q>=0?F.length+q:-1;if(one>=0&&was<0)place=scrollY;high=0;$("home").hidden=one>=0;$("font").hidden=i<0;SIDE.forEach((s,j)=>$("p-"+s).hidden=j!==q);document.body.classList.toggle("in",one>=0);document.body.classList.toggle("text",q>=0);
  line.querySelectorAll("a").forEach(a=>a.hash===(q>=0?"#"+SIDE[q]:i<0?"#top":"-")?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
  if(i>=0){if(was!==i){mine="";ownAx={...ZERO}}page(i);scrollTo({top:0,behavior:"instant"})}
  else if(q>=0){ed?.drop();ed=null;$("font").innerHTML="";scrollTo({top:0,behavior:"instant"});gi=-1;kadr.held=false;read()}
  else{ed?.drop();ed=null;$("font").innerHTML="";const t=h&&h!=="top"&&$(h);
    if(was>=0){zfit(wall);fitAll();if(!h)scrollTo({top:place,behavior:"instant"});else t?t.scrollIntoView({behavior:"instant"}):scrollTo({top:0,behavior:"instant"})}else if(t)t.scrollIntoView();else if(h==="top")scrollTo({top:0})}
  self.NOSITELI?.leave(i>=0);self.OTKRYTKA?.show(q===2);self.TSVET?.page(one);glide();
};
addEventListener("hashchange",route);
document.addEventListener("click",e=>{const a=e.target.closest('a[href="#top"]');if(a&&one<0){e.preventDefault();history.replaceState(null,"","#top");scrollTo({top:0})}});
$("lang").onclick=e=>{const l=e.target.dataset.l;if(!l||l===lang)return;lang=l;try{localStorage.setItem("arhiv-lang",lang)}catch{}labels();if(one>=0&&one<F.length){const y=scrollY;page(one);scrollTo({top:y,behavior:"instant"})}};

// картотека на первом экране ведёт список: раскрылся носитель, внизу загорелся тот же шрифт
self.KARTA?.start({F,slug,name,YEAR,calm,fine,phone,home:()=>one<0,pick:i=>{if(fine&&!phone()&&over<0)act(i,0)}});

// скачивание
const files={},get=n=>files[n]??=fetch(`fonts/${n}.ttf`).then(r=>{if(!r.ok)throw 0;return r.blob()});
document.addEventListener("click",async e=>{
  const b=e.target.closest("[data-dl]");if(!b||b.busy)return;const n=F[b.dataset.dl][0],s=S[lang],old=b.innerHTML;b.busy=true;
  const say=t=>{$("note").textContent=t;b.textContent=t;setTimeout(()=>{b.innerHTML=old;b.busy=false},2600)};$("note").textContent=s.wait;
  try{const d=await get(n);
    if(self.claude?.use){const c=await self.claude.use("downloads");if(!c)return say(s.no);await c.save({filename:n+".ttf",data:d});say(s.saved);self.TSVET?.slovo(+b.dataset.dl,mine||F[+b.dataset.dl][3].join(" "),"vd",900)}
    else{const a=document.createElement("a");a.href=URL.createObjectURL(d);a.download=n+".ttf";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4e3);say(s.saved);self.TSVET?.slovo(+b.dataset.dl,mine||F[+b.dataset.dl][3].join(" "),"vd",900)}
  }catch(x){delete files[n];say(x?.code==="declined"?s.decl:s.no)}
});

try{if(localStorage.getItem("arhiv-lang")==="en")lang="en"}catch{}
const boot=d=>{if(d?.lang){lang=d.lang;text=d.text||"";ax={...ZERO,...d.ax};mine=d.mine||"";ownAx={...ZERO,...d.ownAx};if(d.o)self.OTKRYTKA?.state(d.o)}labels();setAx(wall,ax);zfit(wall);route()};
self.claude?.hot?.snapshot(()=>({lang,text,ax,mine,ownAx,o:self.OTKRYTKA?.state()}));
self.claude?.hot?.ready?self.claude.hot.ready(boot):boot(self.claude?.hot?.data);
let rz,ww=innerWidth;addEventListener("resize",()=>{high=0;seat();glide();clearTimeout(rz);rz=setTimeout(()=>{if(innerWidth===ww&&!fine)return;ww=innerWidth;zfit(document);fitAll();grow();rows();$("font").tier?.();glide();gi=-1;read()},80)});
document.fonts.ready.then(fitAll);

// подвал: та же вывернутая четверть, что на первом экране. Без курсора поднимается вместе с прокруткой

small=new Nit($("nit"),{line:1,sway:1.5,open:.12,every:2600,ink:"#fff",box:[-22,-130,500,250],sign:ZNAK_DATA});mark.classList.add("on");glide();
if(fine)mark.addEventListener("pointerenter",small.stir);
new Nit($("huge"),{line:1.15,sway:1.7,open:.7,every:3200});
}
