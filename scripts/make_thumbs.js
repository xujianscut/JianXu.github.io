// Draws the small illustration beside each paper: node scripts/make_thumbs.js
const fs=require('fs'),out=__dirname+'/../images/pub/';
let s=7;const U=()=>{s=(s*1664525+1013904223)%4294967296;return s/4294967296};
const N=()=>Math.sqrt(-2*Math.log(U()+1e-12))*Math.cos(6.283185*U());
const W=320,H=220,f=v=>v.toFixed(1);
const C={ink:'#0f2f50',deep:'#1d557f',mid:'#5d9fbb',pale:'#b5d8df',sky:'#dcedf0',blush:'#f9d8c8',red:'#e2432d',white:'#ffffff'};
const line=(p,c,w=1.6,o=1,x='')=>`<path d="M${p.map(q=>f(q[0])+' '+f(q[1])).join('L')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-opacity="${o}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
const area=(p,c,o=1)=>`<path d="M${p.map(q=>f(q[0])+' '+f(q[1])).join('L')}Z" fill="${c}" fill-opacity="${o}"/>`;
const dot=(x,y,r,c,o=1)=>`<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${c}" fill-opacity="${o}"/>`;
const range=(n,g)=>Array.from({length:n},(_,i)=>g(i));
const save=(n,bg,b)=>fs.writeFileSync(out+n+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="${bg}"/>${b}</svg>\n`);

// Quantum circuits: same rotations, two entangling structures
{ let b=`<rect x="160" width="160" height="${H}" fill="${C.deep}"/>`;
  const ys=[44,88,132,176];
  for(const [x0,links] of [[0,[[0,1]]],[160,[[0,1],[1,2],[2,3]]]]){
    ys.forEach(y=>b+=line([[x0,y],[x0+160,y]],C.pale,1.6,.8));
    ys.forEach(y=>[34,126].forEach(x=>b+=`<rect x="${x0+x-13}" y="${y-13}" width="26" height="26" rx="4" fill="${C.sky}"/><path d="M${x0+x-6} ${y+4}a7 7 0 1 1 11 0" fill="none" stroke="${C.ink}" stroke-width="2" stroke-linecap="round"/>`));
    links.forEach(([a,c],i)=>{const x=x0+(links.length>1?64+i*16:80);b+=line([[x,ys[a]],[x,ys[c]]],C.red,2.6)+dot(x,ys[a],5,C.red)+`<circle cx="${x}" cy="${ys[c]}" r="7" fill="${x0?C.deep:C.ink}" stroke="${C.red}" stroke-width="2.6"/>`}); }
  save('pacbayes',C.ink,b); }

// Diffusion bridges between data-anchored starts and one terminal point
{ let b='';const n=90;
  range(26,k=>{const y0=[70,150][k%2]+N()*9,w=[0];for(let i=1;i<=n;i++)w.push(w[i-1]+N());
    b+=line(range(n+1,i=>{const t=i/n;return[24+272*t,y0*(1-t)+110*t+5.2*(w[i]-t*w[n])]}),k%2?C.deep:C.mid,1.3,.6)+dot(24,y0,2.6,C.ink)});
  save('dbvi',C.sky,b+dot(296,110,8,C.red)); }

// Student-t against Gaussian: the heavy tail still covers the outliers
{ const X=x=>160+x*25,Y=(d,k)=>182-d*k,xs=range(161,i=>-6.4+i*.08);
  const g=x=>Math.exp(-x*x/2)*.3989,t=x=>.3676*Math.pow(1+x*x/3,-2);
  let b=area([[0,182],...xs.map(x=>[X(x),Y(t(x),370)]),[W,182]],C.mid,.95)+line(xs.map(x=>[X(x),Y(g(x),370)]),C.ink,2.2,1,'stroke-dasharray="5 5"');
  b+=`<rect y="182" width="${W}" height="38" fill="${C.deep}"/>`;
  range(44,()=>{b+=dot(X(N()*.95),201+N()*4,2.6,C.pale)});[-5.1,4.3,5.5].forEach(x=>b+=dot(X(x),201,5,C.red));
  save('svtp-heavy',C.blush,b); }

// Learned vector field with trajectories (Van der Pol)
{ const F=(x,y)=>[y,.9*(1-x*x)*y-x],X=x=>160+x*47,Y=y=>110-y*30;let b='';
  for(let i=0;i<16;i++)for(let j=0;j<11;j++){const px=10+i*20,py=10+j*20,x=(px-160)/47,y=(110-py)/30,v=F(x,y),l=Math.hypot(v[0]*47,v[1]*30)||1,a=v[0]*47/l*6.5,c=-v[1]*30/l*6.5;b+=line([[px-a,py-c],[px+a,py+c]],C.mid,1.5,.75)}
  const run=(x,y,n)=>range(n,()=>{for(let k=0;k<4;k++){const v=F(x,y);x+=v[0]*.01;y+=v[1]*.01}return[X(x),Y(y)]});
  b+=line(run(.2,.1,330),C.white,2)+line(run(-3,3,150),C.pale,2)+line(run(2,0,175),C.red,3);
  save('gpode',C.ink,b); }

// Function whose length scale itself evolves, with its uncertainty band
{ const n=200,ph=[0];for(let i=1;i<=n;i++)ph.push(ph[i-1]+.03+.17*Math.pow(i/n,2));
  const m=i=>110-34*Math.sin(ph[i]+.6)-12*Math.sin(1.7*ph[i]),w=i=>10+30*Math.pow(Math.sin(i/n*9.42),2),X=i=>i/n*W;let b='';
  [[1,.35],[.5,.55]].forEach(([k,o])=>b+=area([...range(n+1,i=>[X(i),m(i)-w(i)*k]),...range(n+1,i=>[X(n-i),m(n-i)+w(n-i)*k])],C.mid,o));
  b+=line(range(n+1,i=>[X(i),m(i)]),C.ink,2.6);[0,67,133,200].forEach(i=>b+=dot(X(i)+(i?i==200?-7:0:7),m(i),5,C.red));
  save('fbdiffgp',C.sky,b); }

// Operator carrying Gaussian noise to a curved, non-Gaussian posterior
{ let b=`<path d="M0 0H138Q176 110 138 220H0Z" fill="${C.pale}"/>`;
  range(120,k=>{const a=N(),c=N(),p=[70+a*20,110+c*24],q=[228+a*27,86+a*a*20+c*8-8];if(k%9==0)b+=`<path d="M${f(p[0])} ${f(p[1])}Q150 ${f((p[1]+q[1])/2-26)} ${f(q[0])} ${f(q[1])}" fill="none" stroke="${C.white}" stroke-opacity=".7" stroke-width="1.2"/>`;b+=dot(p[0],p[1],2.6,C.ink)+dot(q[0],q[1],2.9,C.red)});
  save('novi',C.mid,b); }

// Reverse diffusion: one Gaussian splits into two modes (exact score of the mixture)
{ let b='';const n=110,T=3.2,mu=1.6,v0=.03;
  const score=(x,t)=>{const a=Math.exp(-t/2),v=a*a*v0+1-a*a,h=Math.tanh(x*a*mu/v);return(-x+a*mu*h)/v};
  range(46,k=>{let x=N(),p=[[0,110-x*42]];for(let i=0;i<n;i++){const t=T*Math.pow(1-i/n,2)+.002,dt=t-(T*Math.pow(1-(i+1)/n,2)+.002);x+=(x/2+score(x,t))*dt+Math.sqrt(dt)*N();p.push([W*.94*(i+1)/n,110-x*42])}
    b+=line(p,k%3?C.pale:C.mid,1.1,.6)+dot(p[n][0],p[n][1],3.2,C.red)});
  save('ddvi',C.ink,b); }

// Robust regression: the fit ignores the outliers
{ const g=x=>128-38*Math.sin(x/46)-x*.06;let b=area([...range(65,i=>[i*5,g(i*5)-17]),...range(65,i=>[320-i*5,g(320-i*5)+17])],C.white,.75);
  b+=line(range(65,i=>[i*5,g(i*5)]),C.deep,3);range(46,i=>{const x=8+i*6.7;b+=dot(x,g(x)+N()*7,2.8,C.ink)});
  [[70,186],[138,30],[214,46],[262,200]].forEach(([x,y])=>b+=line([[x,y],[x,g(x)]],C.red,1.2,.7,'stroke-dasharray="2 4"')+dot(x,y,5.5,C.red));
  save('svtp',C.blush,b); }

const G=(x,m,s)=>Math.exp(-(((x-m)/s)**2)/2)/s;
// Few coarse steps along a flow path, each with a small local noise cloud
{ const c=t=>[26+268*t,170-120*t*t*(3-2*t)-34*Math.sin(3.1416*t)];let b='';
  range(9,k=>b+=line(range(41,i=>{const p=c(i/40);return[p[0],p[1]+(k-4)*(15-7*i/40)]}),C.white,1.3,.55));
  const st=[0,.2,.4,.6,.8,1].map(c);
  st.forEach((p,i)=>{if(i&&i<5)range(26,()=>{b+=dot(p[0]+N()*7,p[1]+N()*10,1.9,C.ink,.65)})});
  b+=line(st,C.red,3);st.forEach(p=>b+=dot(p[0],p[1],5.5,C.red));save('sadrift',C.mid,b); }

// Rejection sampling: keep the proposal's samples that fall under the target
{ const X=x=>160+x*36,Y=d=>200-d*350,q=x=>.46*Math.exp(-x*x/7),p=x=>.4*(.55*G(x,-1.5,.62)*.9+.45*G(x,1.6,.8)),xs=range(181,i=>-4.5+i*.05);
  let b=area([[0,200],...xs.map(x=>[X(x),Y(q(x))]),[W,200]],C.deep)+area([[0,200],...xs.map(x=>[X(x),Y(p(x))]),[W,200]],C.pale,.95);
  range(300,()=>{const x=N()*1.87,u=U()*q(x);if(Math.abs(x)<4.3)b+=u<p(x)?dot(X(x),Y(u),2.8,C.red):dot(X(x),Y(u),2,C.mid,.9)});
  save('ivrs',C.ink,b+line(xs.map(x=>[X(x),Y(q(x))]),C.white,2,1,'stroke-dasharray="5 5"')); }

// Annealing: densities proportional to prior^(1-b) * target^b
{ const xs=range(161,i=>-4+i*.05),pr=x=>G(x,0,1.7),tg=x=>.3*G(x,-2,.32)+.42*G(x,.2,.36)+.28*G(x,2.2,.3);let b='';
  const cs=[C.pale,C.pale,C.mid,C.mid,C.deep,C.deep,C.ink,C.red];
  range(8,k=>{const be=(k/7)**1.6,d=xs.map(x=>pr(x)**(1-be)*(tg(x)+1e-9)**be),z=d.reduce((s,v)=>s+v)*.05,y0=74+k*19;
    const pts=xs.map((x,i)=>[20+i*1.75,y0-d[i]/z*92]);b+=area([[20,y0],...pts,[300,y0]],cs[k])+line(pts,C.white,1.6)});
  save('vais',C.sky,b); }

// Continuous flow from one Gaussian to two modes, with a shorter evolution time
{ const inv=u=>{let l=-6,h=6;for(let i=0;i<40;i++){const m=(l+h)/2;let s=0;for(let x=-6;x<m;x+=.02)s+=.5*(G(x,-1.7,.32)+G(x,1.7,.32))*.3989*.02;s<u?l=m:h=m}return l};
  const cdf=z=>{let s=0;for(let x=-6;x<z;x+=.02)s+=G(x,0,1)*.3989*.02;return s};let b=`<rect x="232" width="88" height="${H}" fill="${C.white}" fill-opacity=".45"/>`;
  range(27,k=>{const z=-2.1+k*4.2/26,e=inv(cdf(z)),P=range(41,i=>{const t=i/40,s=t*t*(3-2*t);return[22+210*t,110-38*(z*(1-s)+e*s)]});b+=line(P,k%2?C.deep:C.mid,1.8,.85)+dot(22,P[0][1],2.8,C.ink)+dot(232,P[40][1],3.4,C.red)});
  b+=line([[232,14],[232,206]],C.red,2.4)+line([[300,14],[300,206]],C.ink,2,.6,'stroke-dasharray="5 6"')+line([[294,110],[244,110]],C.red,2.4)+line([[252,103],[244,110],[252,117]],C.red,2.4);
  save('toflow',C.blush,b); }
