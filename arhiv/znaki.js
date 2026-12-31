// Слова-знаки оживают: у каждого своё движение. Живут только те, что на экране.
const Znaki=(()=>{
  const NS="http://www.w3.org/2000/svg",TAU=Math.PI*2,sin=Math.sin,still=matchMedia("(prefers-reduced-motion:reduce)");
  const ease=t=>t<=0?0:t>=1?1:t<.5?16*t**5:1-((-2*t+2)**5)/2;
  const step=(T,per,dur)=>{const k=Math.floor(T/per);return k+ease((T-k*per)/dur)};
  // туда и обратно: a секунд путь, b пауза
  const there=(t,a,b=0)=>t<a+b?ease(t/a):1-ease((t-a-b)/a);
  const el=(n,a,p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);p?.append(e);return e};
  const rnd=i=>{const v=sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
  const at=(e,s)=>e.setAttribute("transform",s);
  const spin=(cx,cy)=>(e,a)=>at(e,`rotate(${a.toFixed(2)} ${cx} ${cy})`);
  let uid=0;
  // p части знака, w h размеры, s корень svg. Возвращает кадр: T секунды знака
  const LIFE={
    yug({p,w,s}){const id="z"+uid++,c=el("clipPath",{id},el("defs",{},s));el("rect",{x:-500,y:-2000,width:w+1000,height:6270},c);const g=el("g",{"clip-path":`url(#${id})`});p[0].e.before(g);g.append(p[0].e);
      return T=>{at(p[0].e,`translate(0 ${there(T%6.4,1.5,.5)*4300})`);p.slice(2).forEach((l,i)=>{const k=1+.09*sin(T*1.7+i*1.4)*(i+.4);at(l.e,`translate(${w/2} 0) scale(${k.toFixed(4)} 1) translate(${-w/2} 0)`)})}},
    buhta({p}){const a=p.slice(1),cx=(a[4].x0+a[4].x1)/2,cy=a[4].y0;
      return T=>a.forEach((q,i)=>{const t=T%3.4-i*.16,b=there(Math.max(0,t),.8)*(t>0),k=1+b*(.17-i*.024);at(q.e,`translate(${cx} ${cy}) scale(${k.toFixed(4)}) translate(${-cx} ${-cy})`)})},
    vecher({p}){return T=>p.slice(1).forEach((l,i)=>{const c=(l.x0+l.x1)/2,k=1+(.03+.05*i)*sin(T*1.9-i*1.05);at(l.e,`translate(${c} 0) scale(${k.toFixed(4)} 1) translate(${-c} 0)`)})},
    chelka({p}){const a=p.slice(1),y=a[0].y0;return T=>{const t=T%7;a.forEach((q,i)=>{const grow=Math.min(t,5.4)/5.4*(.35+rnd(i)*.75),cut=1-ease((t-5.4-i*.012)/.7);at(q.e,`translate(0 ${y}) scale(1 ${(1+grow*cut).toFixed(4)}) translate(0 ${-y})`)})}},
    knigi({p}){return T=>{const t=T%1.9,k=[2,0,4,1,3][Math.floor(T/1.9)%5];p.forEach((q,i)=>at(q.e,`translate(0 ${i===k?-720*there(t,.8,.1):0})`))}},
    dozhd({p,w,s}){const id="z"+uid++,c=el("clipPath",{id},el("defs",{},s));el("rect",{x:-1500,y:-300,width:w+3000,height:5080},c);const g=el("g",{"clip-path":`url(#${id})`},s),d=p.slice(1);d.forEach(q=>g.append(q.e));
      return T=>d.forEach((q,i)=>{const H=5600,v=5200+rnd(i)*2600;let y=(q.y0+T*v)%H-500;at(q.e,`translate(${(-(y-q.y0)*.262).toFixed(0)} ${(y-q.y0).toFixed(0)})`)})},
    vishnya({p}){const r=spin(2230,480);return T=>r(p[0].e,8*sin(T*2)*(.55+.45*sin(T*.37)))},
    spicy({p,w,h}){const r=spin(w/2,h/2);return T=>r(p[0].e,72*step(T,2.5,1.6))},
    galantereya({p,w,h}){const r=spin(w/2,h/2);return T=>{const a=step(T,3,1.7);r(p[0].e,60*a);r(p[1].e,-90*a)}},
    mimoza({p,w,h}){const r=spin(w/2,h/2);return T=>r(p[0].e,60*step(T,2.2,1.3))},
    orbita({p,w,h,s}){
      const id="z"+uid++,m=el("mask",{id,maskUnits:"userSpaceOnUse",x:-600,y:-600,width:w+1200,height:h+1200},el("defs",{},s));
      el("rect",{x:-600,y:-600,width:w+1200,height:h+1200,fill:"#fff"},m);el("rect",{x:1130,y:3700,width:6540,height:1980,fill:"#000"},m);
      const g=el("g",{mask:`url(#${id})`,fill:"none",stroke:"currentColor","stroke-width":48},s),cx=4405,cy=4695,rx=1650,ry=4650;
      [0,68,-68].forEach(a=>el("ellipse",{cx,cy,rx,ry,transform:`rotate(${a} ${cx} ${cy})`},g));
      const q=el("circle",{r:270,fill:"currentColor",stroke:"none"},g);
      return T=>{const u=step(T,1.9,1.9),k=Math.floor(u),a=[0,68,-68][k%3]*TAU/360,f=(u-k+T*.12)*TAU,X=rx*sin(f),Y=-ry*Math.cos(f);q.setAttribute("cx",cx+X*Math.cos(a)-Y*sin(a));q.setAttribute("cy",cy+X*sin(a)+Y*Math.cos(a))}},
    shapito({p}){const f=p[0],c=p.slice(2);return T=>{at(f.e,`translate(${f.x0} ${f.y0}) skewY(${(9*sin(T*5)).toFixed(2)}) scale(${(1-.12*(.5+.5*sin(T*5+1))).toFixed(3)} 1) translate(${-f.x0} ${-f.y0})`);c.forEach((q,i)=>at(q.e,`translate(0 ${(110*Math.max(0,sin(T*4-i*.55))).toFixed(0)})`))}},
    ladya({p}){const q=p[0],r=spin((q.x0+q.x1)/2,(q.y0+q.y1)/2);return T=>{const t=T%3,b=there(t,.75,.1);at(q.e,`translate(0 ${-1900*b*.35}) rotate(${(14*sin(b*3.14)).toFixed(2)} ${(q.x0+q.x1)/2} ${(q.y0+q.y1)/2})`)}},
    moloko({p}){return T=>p.slice(1).forEach((q,i)=>{const t=(T+9-i*.9)%5.4,k=1-there(t,.9,.6),x=(q.x0+q.x1)/2,y=(q.y0+q.y1)/2;at(q.e,`translate(${x} ${y}) scale(${Math.max(.0001,k).toFixed(4)}) translate(${-x} ${-y})`)})},
    shagat({p}){const up=["up","dn"];return T=>{const s=step(T,1.15,.95),k=Math.floor(s),e=s-k,m=k%2?1-e:e;p.forEach((q,i)=>{const x=(q.x0+q.x1)/2,y=(q.y0+q.y1)/2,u=q.tag==="up",a=u?-(i===5?27:14)*m:14*m,d=u?(1890-q.y1)*m:-800*m;at(q.e,`translate(0 ${d.toFixed(0)}) rotate(${a.toFixed(2)} ${x} ${y})`)})}},
    kubiki({p}){return T=>{const k=[1,0,2][Math.floor(T/1.4)%3],b=there(T%1.4,.6);p.forEach((q,i)=>at(q.e,`translate(0 ${i===k?(-950*b).toFixed(0):0})`))}},
    klyuchi({p}){const r=spin(1080,1080);return T=>r(p[0].e,10*there(T%3.2,.9,.2)-4)},
    zorkiy({p,s}){return T=>{const t=T%5.5,b=t<1.4?1-ease(t/1.4):t>4.6?ease((t-4.6)/1.6):0;s.style.filter=b>.01?`blur(${(b*7).toFixed(2)}px)`:""}},
    pisma({p,w,h}){return T=>{const t=T%4.6,a=ease(t/1.3),x=a<.5?a*2*1.9*w:-(1-(a-.5)*2)*1.9*w;at(p[0].e,`translate(${x.toFixed(0)} ${(-700*sin(a*Math.PI)).toFixed(0)}) rotate(${(9*sin(a*TAU)).toFixed(2)} ${w/2} ${h/2})`)}},
    efir({p}){return T=>{const t=T%2.7,A=t<.62?sin(t/.62*Math.PI):0,f=Math.floor(T*14);p.forEach((q,i)=>at(q.e,`translate(${A?((rnd(f*13+i)-.5)*1900*A).toFixed(0):0})`))}},
    antrakt({p}){const y=p[0].y1;return T=>p.slice(1).forEach((q,i)=>{const t=T%5-Math.abs(i-3)*.09,k=1-.8*(t>0?there(t,1.1,.5):0);at(q.e,`translate(0 ${y}) scale(1 ${k.toFixed(4)}) translate(0 ${-y})`)})},
    goroh({p}){return T=>[0,1,2].forEach(i=>{const t=T%2.6-i*.2;at(p[i].e,`translate(0 ${t>0?(-880*there(t,.62)).toFixed(0):0})`)})},
    prival({p,h,w}){return T=>{const b=.5-.5*Math.cos(T*1.5),k=1+.045*b*b;at(p[1].e,`translate(0 ${h}) scale(1 ${(1-.12*b*b).toFixed(4)}) translate(0 ${-h})`)}},
    volna({p}){return T=>p.forEach((q,i)=>at(q.e,`translate(${(260*sin(T*1.1+i*.9)).toFixed(0)} ${(70*sin(T*1.7+i)).toFixed(0)})`))},
    polden({w,h,s}){ // показывает время того, кто смотрит
      const c=w/2;el("circle",{cx:c,cy:c,r:c-55,fill:"none",stroke:"currentColor","stroke-width":100},s);
      const H=el("path",{d:`M${c-150} ${c+230}V${c-1950}H${c+150}V${c+230}z`},s),M=el("path",{d:`M${c-90} ${c+230}V${c-2900}H${c+90}V${c+230}z`},s);el("circle",{cx:c,cy:c,r:225},s);
      let hot=0;return(T,on)=>{const d=new Date(),m=d.getMinutes()+d.getSeconds()/60,q=on?ease((T%4)/2.2):0;spin(c,c)(M,m*6+360*q);spin(c,c)(H,(d.getHours()%12+m/60)*30+30*q)}}
  };
  const all=[];let raf=0,prev=0;
  const loop=now=>{
    raf=0;const dt=Math.min(.05,(now-prev)/1e3);prev=now;let any=false;
    for(const z of all)if(z.on){any=true;z.pace+=((z.hot?1.9:1)-z.pace)*.08;z.T+=dt*z.pace;z.life(z.T,z.hot)}
    if(any)raf=requestAnimationFrame(loop);
  };
  const io=new IntersectionObserver(es=>{for(const e of es){const z=all.find(z=>z.box===e.target);if(z)z.on=e.isIntersecting&&!still.matches}if(!raf&&all.some(z=>z.on)){prev=performance.now();raf=requestAnimationFrame(loop)}},{rootMargin:"60px"});
  return{put(box,key,label){
    const Z=ZNAKI[key],s=el("svg",{viewBox:`0 0 ${Z.w} ${Z.h}`,role:"img","aria-label":label,fill:"currentColor","fill-rule":"evenodd"});
    const p=Z.g.map(([tag,d,x0,y0,x1,y1])=>({tag,x0,y0,x1,y1,e:el("path",{d},s)}));
    box.prepend(s);const z={box,on:false,hot:false,pace:1,T:rnd(all.length+3)*2,life:LIFE[key]({p,w:Z.w,h:Z.h,s})};
    z.life(key==="zorkiy"?2.5:key==="polden"?0:.0001,false);all.push(z);io.observe(box);
    return on=>{if(on&&!z.hot&&key!=="dozhd"&&key!=="orbita")z.T=0;z.hot=on};
  },drop(box){const i=all.findIndex(z=>z.box===box);if(i>=0){io.unobserve(box);all.splice(i,1)}}};
})();
