// Буква в узлах. Контур можно тянуть за узлы и плечи, заливка затекает следом.
const Uzly=(()=>{
  const ease=t=>t<=0?0:t>=1?1:t<.5?16*t**5:1-((-2*t+2)**5)/2;
  const wait={},load=n=>wait[n]??=new Promise((ok,no)=>{if(self.GLYPHS?.[n])return ok(self.GLYPHS[n]);const s=document.createElement("script");s.src=`glyphs/${n}.js`;s.onload=()=>ok(self.GLYPHS[n]);s.onerror=()=>{delete wait[n];no()};document.head.append(s)});
  return function(cv,{moved}={}){
    const g=cv.getContext("2d"),still=matchMedia("(prefers-reduced-motion:reduce)");
    let W=0,H=0,D=1,q=null,base,ink,S=1,ox=0,oy=0,adv=0,on=false,raf=0,grab=null,hover=null,born=0,busy=0,idle=null,next=0,key="",dead=false;
    const X=x=>ox+x*S,Y=y=>oy-y*S;
    const frame=()=>{
      if(!q)return;let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const k of base)for(let i=0;i<k.length;i+=2){a=Math.min(a,k[i]);b=Math.max(b,k[i]);c=Math.min(c,k[i+1]);d=Math.max(d,k[i+1])}
      a=Math.min(a,0);b=Math.max(b,adv);c=Math.min(c,-120);d=Math.max(d,760);const m=22;S=Math.min((W-m*2)/(b-a),(H-m*2)/(d-c));ox=(W-(b-a)*S)/2-a*S;oy=(H+(d+c)*S)/2;
    };
    const trace=Q=>{g.beginPath();for(const c of Q){const n=c.length;g.moveTo(X(c[0]),Y(c[1]));for(let i=0;i<n;i+=6){const j=(i+6)%n;g.bezierCurveTo(X(c[i+4]),Y(c[i+5]),X(c[j+2]),Y(c[j+3]),X(c[j]),Y(c[j+1]))}g.closePath()}};
    const paint=now=>{
      g.setTransform(D,0,0,D,0,0);g.globalCompositeOperation="source-over";g.fillStyle="#fff";g.fillRect(0,0,W,H);if(!q)return;
      g.lineWidth=1;g.strokeStyle="#c9c7c4";g.beginPath();for(const y of[0,700]){g.moveTo(0,Math.round(Y(y))+.5);g.lineTo(W,Math.round(Y(y))+.5)}for(const x of[0,adv]){g.moveTo(Math.round(X(x))+.5,0);g.lineTo(Math.round(X(x))+.5,H)}g.stroke();
      const e=still.matches?1:ease((now-born-160)/900);
      g.save();g.beginPath();g.rect(0,H*(1-e),W,H);g.clip();g.fillStyle="#17151a";trace(ink);g.fill("evenodd");g.restore();
      g.globalCompositeOperation="difference";g.strokeStyle=g.fillStyle="#fff";g.lineWidth=1.1;trace(q);g.stroke();
      g.beginPath();for(const c of q)for(let i=0;i<c.length;i+=6)for(const k of[2,4])if(c[i+k]!==c[i]||c[i+k+1]!==c[i+1]){g.moveTo(X(c[i]),Y(c[i+1]));g.lineTo(X(c[i+k]),Y(c[i+k+1]))}g.stroke();
      const s=W<460?6:7;
      for(const c of q)for(let i=0;i<c.length;i+=6){for(const k of[2,4])if(c[i+k]!==c[i]||c[i+k+1]!==c[i+1]){g.beginPath();g.arc(X(c[i+k]),Y(c[i+k+1]),s*.42,0,7);g.fill()}
        const h=hover&&hover[0]===c&&hover[1]===i&&hover[2]===0,z=h?s+4:s;g.fillRect(X(c[i])-z/2,Y(c[i+1])-z/2,z,z)}
    };
    const near=(x,y,r)=>{let b=r*r,o=null;for(const k of[0,2,4])for(const c of q||[])for(let i=0;i<c.length;i+=6){if(k&&c[i+k]===c[i]&&c[i+k+1]===c[i+1])continue;const dx=X(c[i+k])-x,dy=Y(c[i+k+1])-y,d=dx*dx+dy*dy;if(d<b*(k?.8:1)){b=d;o=[c,i,k]}}return o};
    const move=([c,i,k],dx,dy)=>{if(k){c[i+k]+=dx;c[i+k+1]+=dy}else for(let j=0;j<6;j+=2){c[i+j]+=dx;c[i+j+1]+=dy}};
    const loop=now=>{
      raf=0;if(!on||dead)return;let live=now-born<1150;
      if(q&&!still.matches&&!grab&&now>busy&&now>next&&!idle){ // узел сам выходит и возвращается
        const c=q[Math.random()*q.length|0],i=(Math.random()*(c.length/6)|0)*6,a=Math.random()*6.28,r=70+Math.random()*80;idle={n:[c,i,0],t:now,x:Math.cos(a)*r,y:Math.sin(a)*r,p:0};
      }
      if(idle){const t=(now-idle.t)/1e3,p=t<1?ease(t):1-ease((t-1.05)/.95);move(idle.n,idle.x*(p-idle.p),idle.y*(p-idle.p));idle.p=p;if(t>2.05){idle=null;next=now+900}live=true}
      if(q){let d=0;for(let k=0;k<q.length;k++)for(let i=0;i<q[k].length;i++){const v=q[k][i]-ink[k][i];ink[k][i]+=v*.13;d+=Math.abs(v)}if(d>1)live=true}
      if(live||grab)paint(now);raf=requestAnimationFrame(loop);
    };
    const size=()=>{D=Math.min(devicePixelRatio||1,2.5);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*D;cv.height=H*D;frame();paint(performance.now())};
    const pos=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
    cv.addEventListener("pointerdown",e=>{const[x,y]=pos(e),n=near(x,y,e.pointerType==="touch"?26:14);if(!n)return;if(idle){move(idle.n,-idle.x*idle.p,-idle.y*idle.p);idle=null}grab={n,x,y};cv.setPointerCapture(e.pointerId);e.preventDefault()});
    cv.addEventListener("touchstart",e=>{const t=e.touches[0],r=cv.getBoundingClientRect();if(near(t.clientX-r.left,t.clientY-r.top,26))e.preventDefault()},{passive:false});
    cv.addEventListener("pointermove",e=>{const[x,y]=pos(e);if(grab){move(grab.n,(x-grab.x)/S,-(y-grab.y)/S);grab.x=x;grab.y=y;busy=performance.now()+9e3;moved?.(true);return}const n=near(x,y,14);cv.style.cursor=n?"grab":"";hover=n;paint(performance.now())});
    const off=()=>{grab=null};cv.addEventListener("pointerup",off);cv.addEventListener("pointercancel",off);
    const ro=new ResizeObserver(size);ro.observe(cv);
    const io=new IntersectionObserver(e=>{on=e[e.length-1].isIntersecting;if(on&&!raf)raf=requestAnimationFrame(loop)});io.observe(cv);
    this.show=async(font,ch,again)=>{
      const k=font+ch;if(k===key&&!again)return;key=k;let G;try{G=await load(font)}catch{return}
      if(key!==k||!G[ch]&&!G[ch.toUpperCase()])return;const r=G[ch]||G[ch.toUpperCase()];
      adv=r[0];base=r[1];q=base.map(c=>c.slice());ink=base.map(c=>c.slice());idle=null;hover=null;born=performance.now();next=born+2400;busy=0;moved?.(false);frame();paint(born);
    };
    this.back=()=>{idle=null;for(let k=0;k<q.length;k++)for(let i=0;i<q[k].length;i++)q[k][i]=base[k][i];busy=0;moved?.(false);next=performance.now()+2500;paint(performance.now())};
    this.drop=()=>{dead=true;ro.disconnect();io.disconnect()};
  };
})();
