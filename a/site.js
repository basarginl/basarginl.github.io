/* full-page version: the opening "gifs", films, header, list and the falling letters */
(function(){
var root=document.documentElement,DPR=Math.min(window.devicePixelRatio||1,2),slow=matchMedia('(prefers-reduced-motion: reduce)').matches;
var $=function(q,e){return [].slice.call((e||document).querySelectorAll(q))};
function seen(els,f,margin){var o=new IntersectionObserver(function(es){es.forEach(function(e){f(e.target,e.isIntersecting)})},{rootMargin:margin||'0px'});els.forEach(function(e){o.observe(e)})}

/* near: calls f once for each element that comes within k screens. Read from the scroll position, because an observer's margin does nothing inside another site's frame */
function near(els,f,k){var L=els.slice(),w=0;
 function look(){w=0;var h=innerHeight;L=L.filter(function(e){if(!e.offsetWidth)return true;var b=e.getBoundingClientRect();if(b.top<h*(1+k)&&b.bottom>-h*k){f(e);return false}return true});if(!L.length){removeEventListener('scroll',q);removeEventListener('resize',q)}}
 function q(){if(!w){w=1;requestAnimationFrame(look)}}
 addEventListener('scroll',q,{passive:true});addEventListener('resize',q);look()}
/* still pictures load in the background, six at a time and ahead of the films, always the nearest one next */
function fill(){var L=$('img[loading=lazy]').filter(function(m){return (!m.complete||!m.naturalWidth)&&(m.offsetWidth||!m.closest('.cw,.cu'))}),busy=0;
 function next(){while(busy<6&&L.length){var h=innerHeight,n=0,d=1e9;L.forEach(function(m,x){var b=m.getBoundingClientRect(),v=b.top>=0?b.top:-b.bottom*2;v=b.bottom>0&&b.top<h?-1:v;if(v<d){d=v;n=x}});take(L.splice(n,1)[0])}}
 function take(m){busy++;var end=function(){if(m){m=0;busy--;next()}};m.addEventListener('load',end);m.addEventListener('error',end);m.fetchPriority='high';m.loading='eager';if(m.complete&&m.naturalWidth)end();else setTimeout(end,8000)}
 next()}

/* opening: a second and a half of the scribble, counted from the moment it can be seen; a slow first picture may hold it for up to 3 s in all */
var gate=new Promise(function(go){
 if(!root.classList.contains('ld'))return go();
 var s=new Image(),t0=0,done=false;
 function open(){if(done)return;done=true;root.classList.remove('ld');go()}
 function run(){if(t0)return;t0=Date.now();setTimeout(function(){var m=$('.hero .gif').filter(function(g){return g.offsetWidth})[0];m=m&&m.querySelector('img.on');
  if(!m||(m.complete&&m.naturalWidth))open();else{m.addEventListener('load',open);setTimeout(open,1500)}},1500)}
 s.onload=s.onerror=run;s.src=(document.querySelector('script[src$="site.js"]').src).replace(/site\.js.*$/,'scribble.webp');setTimeout(run,1200)});
/* from page to page the scribble does not play again */
addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(a&&a.origin===location.origin&&a.target!=='_blank'&&!/^#/.test(a.getAttribute('href')))try{sessionStorage.lbIn=1}catch(x){}});

/* gif: hard cuts from frame to frame; a frame joins in once it has loaded */
var MS=1400;
$('.gif').forEach(function(g){
 var im=$('img',g),ok=[],i=0,on=false,t=0,ms=slow?3000:+(g.dataset.ms||MS);
 function ready(m){(m.decode?m.decode():Promise.resolve()).catch(function(){}).then(function(){ok[im.indexOf(m)]=1})}
 function show(n){im[i].classList.remove('on');i=n;im[i].classList.add('on');g.dispatchEvent(new CustomEvent('cut',{detail:im[i]}))}
 im[0].classList.add('on');
 function first(){ok[0]=1;g.dispatchEvent(new CustomEvent('cut',{detail:im[i]}));im.slice(1).forEach(function(m){m.onload=function(){ready(m)};m.src=m.dataset.src})}
 var started=false;function start(){if(started)return;started=true;im[0].fetchPriority='high';im[0].src=im[0].dataset.src;if(im[0].complete&&im[0].naturalWidth)first();else im[0].addEventListener('load',first)}
 function tick(){if(!on)return;for(var k=1;k<=im.length;k++){var n=(i+k)%im.length;if(ok[n]){if(n!==i)show(n);break}}t=setTimeout(tick,ms)}
 near([g],start,1);gate.then(function(){if(g.offsetWidth)start()});
 seen([g],function(e,v){clearTimeout(t);on=v;if(v)gate.then(function(){clearTimeout(t);if(on)t=setTimeout(tick,ms+(+g.dataset.lag||0))})});
});

/* films load most of a screen ahead and play only while they can be seen */
var films=$('video[data-src]');
films.forEach(function(v){v.muted=v.defaultMuted=true;v.addEventListener('canplay',function(){if(v._v)v.play().catch(function(){})})});
/* films come after the still pictures: from half a screen away */
near(films,function(v){v.preload='auto';v.src=v.dataset.src;if(v._v)v.play().catch(function(){})},.5);
gate.then(fill);
seen(films,function(v,s){v._v=s;if(s){if(v.src)v.play().catch(function(){})}else v.pause()});
function kick(){films.forEach(function(v){if(v._v&&v.paused&&v.src)v.play().catch(function(){})})}
addEventListener('touchend',kick,{passive:true});addEventListener('click',kick);

/* header: away on the way down, back on the way up, never over another text */
var hd=document.querySelector('.hd'),hero=document.querySelector('.hero'),tx=$('.out .tx,.in .tx'),last=scrollY,up=true,bits=[].slice.call(hd.children),bio=hd.querySelector('.bi'),words=bio?[[bio,hd.querySelector('.me')]].concat(bits.filter(function(e){return e!==bio&&!e.classList.contains('me')})):bits;
/* reads the picture behind the words. Difference stays wherever it can be read; where the picture is mid-toned or restless it turns into plain white or plain black, whichever reads better */
var tc=document.createElement('canvas');tc.width=12;tc.height=4;var tg=tc.getContext('2d',{willReadFrequently:true});
function lum(r,g,b){function f(v){v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)}return .2126*f(r)+.7152*f(g)+.0722*f(b)}
function ratio(a,b){return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)}
function low(L){return L.sort(function(a,b){return a-b})[L.length*.06|0]}
/* els: words, or groups of words that must share one colour */
function tone(m,els){if(!m)return;var b=m.getBoundingClientRect(),iw=m.naturalWidth||m.videoWidth,ih=m.naturalHeight||m.videoHeight;if(!iw)return;var s=Math.max(b.width/iw,b.height/ih),p=getComputedStyle(m).objectPosition.split(' ').map(parseFloat);
 els.forEach(function(g){g=[].concat(g);var D=[],W=[],K=[],c='';
  try{g.forEach(function(e){var r=e.getBoundingClientRect();if(!r.width)return;tg.clearRect(0,0,12,4);tg.drawImage(m,(r.left-b.left-(b.width-iw*s)*p[0]/100)/s,(r.top-b.top-(b.height-ih*s)*(p[1]||50)/100)/s,r.width/s,r.height/s,0,0,12,4);
   var d=tg.getImageData(0,0,12,4).data;for(var i=0;i<d.length;i+=4){var l=lum(d[i],d[i+1],d[i+2]);D.push(ratio(l,lum(255-d[i],255-d[i+1],255-d[i+2])));W.push(ratio(l,1));K.push(ratio(l,0))}});
   if(D.length){var q=low(D),w=low(W),k=low(K);if(q<3.4&&Math.max(w,k)>q+.3)c=w>=k?'w':'k'}}catch(x){}
  g.forEach(function(e){e.classList.toggle('w',c==='w');e.classList.toggle('k',c==='k')})})}
var now=null,hg=hero&&hero.querySelector('.gif'),hc=hero&&hero.querySelector('.cap');
function tones(){if(!now)return;if(scrollY<hero.offsetHeight*.3)tone(now,words);else bits.forEach(function(e){e.classList.remove('w','k')});if(hc)tone(now,[hc])}
if(hg)$('.gif',hero).forEach(function(g){g.addEventListener('cut',function(e){now=e.detail;tones()})});
var nx=document.querySelector('.next');if(nx)$('.gif',nx).forEach(function(g){g.addEventListener('cut',function(e){tone(e.detail,[nx.querySelector('.cap')])})});
var tiles=$('.tile');seen(tiles,function(t,s){t._s=s;if(s)cap1(t)});
function cap1(t){var m=t.querySelector('img.on,video,.c img');if(!m)return;if(m.tagName==='VIDEO'&&m.readyState<2)return;tone(m,[t.querySelector('.cap')])}
if(tiles.length)setInterval(function(){tiles.forEach(function(t){if(t._s)cap1(t)})},500);
function head(){var y=Math.max(0,scrollY),h=60;if(Math.abs(y-last)>4){up=y<last;last=y}
 var hit=tx.some(function(e){var r=e.getBoundingClientRect();return r.top<h&&r.bottom>0});
 hd.classList.toggle('off',hit||(y>innerHeight*.35&&!up));hd.classList.toggle('low',y>innerHeight*.35);if(now)tones()}
if(hero){addEventListener('scroll',head,{passive:true});addEventListener('resize',head);head()}
var cb=document.querySelector('.co button'),cs=document.getElementById('cs');
cb.addEventListener('click',function(){cs.hidden=!cs.hidden;cb.setAttribute('aria-expanded',String(!cs.hidden))});

if(!document.body.classList.contains('home'))return;

/* home: the name and the link follow the frame */
var go=document.querySelector('.go'),cap=go.querySelector('.cap'),names={};
$('.tx a[data-k]').forEach(function(a){names[a.dataset.k]=a.textContent});
$('.gif',go).forEach(function(g){g.addEventListener('cut',function(e){var k=e.detail.dataset.k;go.href=k+'/';cap.textContent=names[k]||k;tones()})});
if(now){go.href=now.dataset.k+'/';cap.textContent=names[now.dataset.k]};
var box=document.querySelector('.in');
$('a[href="#list"]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();scrollTo({top:box.offsetTop,behavior:slow?'auto':'smooth'})})});
$('[data-top]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();scrollTo({top:0,behavior:slow?'auto':'smooth'})})});

/* ---------- falling letters (from the Type Scatter tool) ---------- */
var PRE=[
 {p:['#E9412F','#E8479B','#F6C743','#4FB65A','#2C3FE3','#3E9DEB','#8B44F0','#F08A2A','#4EC5B1'],ink:'#111111'},
 {p:['#6BAF6B','#9C6FD6','#C9B23A','#D9473B','#2E3F95','#7FA6DB','#E37FA5'],ink:'#1c1c1c'},
 {p:['#9B9B9B','#3BA7DB','#A9A3E8','#6B62CC','#F29A2E','#F0A9D6','#E24E4B','#8ED93C','#7FA2DF','#2EA84F'],ink:'#2a2a2a'},
 {p:['#E8489A','#8D9CF3','#2E6FD8','#FF2FA6','#6CD3FF','#C9CCD2'],ink:'#141414'},
 {p:['#F28A2C','#F26CC0','#6E8B2C','#C9271F','#E9B52A','#2C6FD8','#1F7A3A'],ink:'#121212'},
 {p:['#C0C0C0','#000080','#1084D0','#FFFF00','#008080','#808080'],ink:'#000000',w95:1},
 {p:['#0000FF','#008000','#FF0000','#000080','#800000','#008080'],ink:'#000000',w95:1},
 {p:['#000000'],ink:'#000000'}];
var SYM=['★','✦','●','■','▲','✳','✚','◆','☺','✿','⌘','♥'];
function rnd(a,b){return a+Math.random()*(b-a)}function pick(a){return a[Math.random()*a.length|0]}
function wpick(o){var t=0,k;for(k in o)t+=o[k];var r=Math.random()*t;for(k in o){if((r-=o[k])<=0)return k}return k}
var FONT='"Arimo","Arial","Helvetica Neue",Helvetica,sans-serif';
function cascade(drop,host,pre,ph,out){
 var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 var cv=document.createElement('canvas');cv.className='fall';host.appendChild(cv);cv.style.top=(drop.offsetTop-pre)+'px';
 var ctx=cv.getContext('2d');var W=root.clientWidth,BIG=W>900?2.4:1,H=pre+drop.offsetHeight;
 var EX=160;cv.width=W*DPR;cv.height=(H+EX)*DPR;cv.style.height=(H+EX)+'px';ctx.scale(DPR,DPR);
 var floor=H-6;
 var phrase=ph||(Math.random()<.5?'hire me!':"i'm leon!");
 if(Math.random()<.5)phrase=phrase.toUpperCase();
 var pr=pick(PRE),bold=Math.random()<.75?'700 ':'400 ',italic=Math.random()<.2?'italic ':'';
 var W8={solid:rnd(.5,1),outline:rnd(0,.5),box:rnd(0,.5),dots:rnd(0,.45),pixels:rnd(0,.4),ghost:rnd(0,.3),bevel:pr.w95?rnd(.4,1):rnd(0,.15)};
 var G=rnd(1400,2600),BOUNCE=rnd(.15,.55),LAUNCH=rnd(.05,.28),spinMax=rnd(0,7),tiltMax=rnd(0,.5),order=Math.random()<.6;
 var res=Math.round(rnd(7,14)),dotK=rnd(.55,.95);
 var chars=phrase.split('').filter(function(c){return c!==' '});
 var gaps=phrase.split('').map(function(c){return c===' '});
 var sizes=chars.map(function(){return rnd(.7,1.35)});
 ctx.font=bold+'100px '+FONT;
 var spaceW=rnd(18,40),tot=0,ws=chars.map(function(c,i){var w=Math.max(ctx.measureText(c).width,55)*sizes[i];tot+=w;return w});
 var spaces=gaps.filter(Boolean).length;var avail=W*rnd(.82,.94)-spaces*spaceW-chars.length*4;var sc=Math.min(avail/tot,1.25*BIG);
 var maxH=Math.max.apply(null,sizes)*100*sc;if(maxH>floor*.55){sc*=floor*.55/maxH}
 var x=(W-(tot*sc+spaces*spaceW+chars.length*4))/2,ci=0,B=[];
 phrase.split('').forEach(function(c){if(c===' '){x+=spaceW;return}
  var s=sizes[ci]*100*sc,w=ws[ci]*sc,st=wpick(W8);
  B.push({c:c,s:s,w:w,h:(st==='box'||st==='bevel')?s*.98:s*.78,x:x+w/2,y:-s-rnd(0,H*.4),vx:0,vy:rnd(0,200),a:rnd(-1,1)*Math.PI*rnd(0,1),va:rnd(-spinMax,spinMax),ta:rnd(-tiltMax,tiltMax),
   col:pick(pr.p),col2:pick(pr.p),st:st,t0:(order?ci:Math.random()*chars.length)*LAUNCH,rest:0,b:BOUNCE*rnd(.7,1.3)});
  x+=w+4;ci++});
 // a few symbols that land on top
 var ns=Math.round(rnd(3,9)),avgS=B.reduce(function(a,b){return a+b.s},0)/B.length,x0=B[0].x-B[0].w/2,x1=B[B.length-1].x+B[B.length-1].w/2;
 for(var k=0;k<ns;k++){var s=avgS*rnd(.32,.7);B.push({c:pick(SYM),sym:1,s:s,w:s*.9,h:s*.9,x:Math.max(s,Math.min(W-s,rnd(x0,x1))),y:-s-rnd(0,H*.3),vx:rnd(-30,30),vy:0,a:rnd(0,6.28),va:rnd(-spinMax,spinMax)*1.5,ta:rnd(-.6,.6),
  col:pick(pr.p),col2:pick(pr.p),st:wpick({solid:1,outline:.4,dots:.3,bevel:pr.w95?.6:0}),t0:chars.length*LAUNCH+.3+k*rnd(.12,.3),rest:0,b:BOUNCE*.8,on:null})}
 // glyph rasters for dots/pixels
 function grid(b){if(b.g)return b.g;var n=res,c=document.createElement('canvas');c.width=c.height=n*4;var x=c.getContext('2d');x.font=bold+(n*3.2)+'px '+FONT;x.textAlign='center';x.textBaseline='middle';x.fillText(b.c,n*2,n*2.1);
  var d=x.getImageData(0,0,n*4,n*4).data,cells=[];for(var j=0;j<n*4;j+=2)for(var i=0;i<n*4;i+=2){if(d[(j*n*4+i)*4+3]>110)cells.push([i/(n*4)-.5,j/(n*4)-.5])}b.g=cells;return cells}
 function draw(b){ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.a);if(b.k!=null)ctx.scale(b.k,b.k);
  var s=b.s,f=italic+bold+s+'px '+FONT;ctx.font=f;ctx.textAlign='center';ctx.textBaseline='middle';
  if(b.st==='solid'){ctx.fillStyle=b.col;ctx.fillText(b.c,0,0)}
  else if(b.st==='outline'){ctx.lineWidth=Math.max(1.2,s*.035);ctx.strokeStyle=b.col;ctx.lineJoin='round';ctx.strokeText(b.c,0,0)}
  else if(b.st==='ghost'){ctx.globalAlpha=.25;ctx.fillStyle=b.col2;ctx.fillText(b.c,-s*.08,-s*.06);ctx.globalAlpha=.5;ctx.fillText(b.c,-s*.04,-s*.03);ctx.globalAlpha=1;ctx.fillStyle=b.col;ctx.fillText(b.c,0,0)}
  else if(b.st==='box'){var bw=b.w+s*.12,bh=s*.95;ctx.fillStyle=b.col;ctx.fillRect(-bw/2,-bh/2,bw,bh);ctx.lineWidth=Math.max(1,s*.025);ctx.strokeStyle=pr.ink;ctx.strokeRect(-bw/2,-bh/2,bw,bh);ctx.fillStyle=(b.col.toLowerCase()==='#ffff00'||b.col.toLowerCase()==='#c0c0c0')?pr.ink:'#fff';ctx.fillText(b.c,0,s*.03)}
  else if(b.st==='bevel'){var bw=b.w+s*.16,bh=s*.98,e=Math.max(2,s*.05);ctx.fillStyle='#C0C0C0';ctx.fillRect(-bw/2,-bh/2,bw,bh);ctx.fillStyle='#fff';ctx.fillRect(-bw/2,-bh/2,bw,e);ctx.fillRect(-bw/2,-bh/2,e,bh);ctx.fillStyle='#808080';ctx.fillRect(-bw/2,bh/2-e,bw,e);ctx.fillRect(bw/2-e,-bh/2,e,bh);ctx.fillStyle='#000';ctx.fillRect(-bw/2,bh/2,bw+1,1);ctx.fillRect(bw/2,-bh/2,1,bh+1);ctx.fillStyle=pr.w95?(b.ic=b.ic||pick(['#000080','#000000'])):b.col;ctx.fillText(b.c,0,s*.03)}
  else {var cells=grid(b),z=s*1.25,cs=z/(res*2);ctx.fillStyle=b.col;cells.forEach(function(p){if(b.st==='dots'){ctx.beginPath();ctx.arc(p[0]*z,p[1]*z,cs*dotK*.5,0,6.283);ctx.fill()}else ctx.fillRect(p[0]*z-cs*.45,p[1]*z-cs*.45,cs*.9,cs*.9)})}
  ctx.restore()}
 function settle(b){b.y=floor-b.h/2;b.a=b.ta;b.rest=1}
 var t=0,last=0,running=true;
 /* out = after that many ms the letters pop away one by one, left to right; cv._pop() does it at once */
 function pop(){if(pop.on||!cv.isConnected)return;pop.on=1;running=false;if(reduce){cv.remove();return}var t1=performance.now();
  B.filter(function(b){return b.rest||(t>=b.t0&&b.y+b.s>0)}).sort(function(a,b){return a.x-b.x}).forEach(function(b,i){b.o=i});
  (function f(n){if(!cv.isConnected)return;var left=0;ctx.clearRect(0,0,W,H+EX);
   B.forEach(function(b){if(b.o==null)return;var p=Math.max(0,(n-t1-b.o*95)/340);if(p>=1)return;left++;b.k=p<.35?1+.2*Math.sin(p/.35*Math.PI/2):1.2*(1-Math.pow((p-.35)/.65,2));draw(b)});
   if(left)requestAnimationFrame(f);else cv.remove()})(t1)}
 cv._pop=pop;
 if(reduce){B.forEach(function(b){if(b.sym)return;settle(b)});B.forEach(draw);if(out)setTimeout(pop,out);return}
 function step(ts){if(!running||!cv.isConnected)return;var dt=last?Math.min(.033,(ts-last)/1000):0;last=ts;t+=dt;var moving=0;
  ctx.clearRect(0,0,W,H+EX);
  B.forEach(function(b){if(t<b.t0){moving++;return}
   if(!b.rest){b.vy+=G*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.va*dt;
    var fl=floor;
    if(b.sym){B.forEach(function(o){if(o===b||!o.rest)return;if(Math.abs(o.x-b.x)<(o.w+b.w)*.4){var tp=o.y-o.h/2;if(tp-b.h>H-drop.offsetHeight*.92)fl=Math.min(fl,tp)}})}
    if(b.y+b.h/2>=fl){b.y=fl-b.h/2;if(Math.abs(b.vy)>120){b.vy=-b.vy*b.b;b.va*=.5;b.vx*=.6}else{b.vy=0;b.rest=1}}
    if(b.x<b.w/2){b.x=b.w/2;b.vx=Math.abs(b.vx)}if(b.x>W-b.w/2){b.x=W-b.w/2;b.vx=-Math.abs(b.vx)}
    moving++}
   else{var d=b.ta-b.a;d=Math.atan2(Math.sin(d),Math.cos(d));if(Math.abs(d)>.002){b.a+=d*Math.min(1,dt*9);moving++}}
   if(b.rest&&!b.sym&&b.y+b.h/2<floor-1)b.y=floor-b.h/2;
   draw(b)});
  if(moving||t<1)requestAnimationFrame(step);else{running=false;if(out)setTimeout(pop,out)}}
 requestAnimationFrame(step)}

/* the scribble: back to the top, where the words fall on the projects and pop away after 2 seconds */
document.querySelector('.scrib').addEventListener('click',function(){scrollTo(0,0);setTimeout(function(){
 $('canvas.fall',hero).forEach(function(x){x.remove()});cascade(hero,hero,0,null,2000);
 var c=hero.querySelector('canvas.fall'),h=function(){if(c.isConnected&&scrollY<=24)return;removeEventListener('scroll',h);if(c.isConnected)c._pop()};addEventListener('scroll',h,{passive:true})},120)});
var bye=document.querySelector('.bye'),done=false;
new IntersectionObserver(function(es){if(es[0].isIntersecting&&!done){done=true;cascade(bye,bye.parentNode,0,'bye bye!')}},{threshold:.6}).observe(bye);
})();
