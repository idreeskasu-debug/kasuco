/* Kasu & Co: the site's behaviour. Sections are marked with banner comments.
   Content is in js/data.js, styles in css/site.css, page markup in index.html. */
(()=>{
'use strict';
// All project content lives in js/data.js. Edit it there.
const {GROUPS:G,WORKS,SPAN,PROJECTS:PROJ,PRESS}=window.KASU;
const cv=document.getElementById('cell'), ctx=cv.getContext('2d'), orgBox=document.getElementById('orgs'), hit=document.getElementById('hit'), lead=document.getElementById('lead');let cvL=0,cvT=0,cvS=0;
const $=id=>document.getElementById(id);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse=matchMedia('(pointer: coarse)').matches;
const TAU=Math.PI*2;
let W=0,H=0,DPR=1,baseR=200,S=1,layout='sides';
let INK='#141414',MUTED='#6f6f6f',BG='#e6e6e4',PAPER='#f6f6f4',WASH='#d2d2d0',DARK=false;

let seed=11;const rnd=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646};const rr=(a,b)=>a+(b-a)*rnd();

/* ================= pen renderer: draws each organelle once, shaded and cut open ================= */
const LIGHT=(()=>{const v=[-.55,.62,.56],l=Math.hypot(...v);return v.map(x=>x/l)})();
function View(yaw,pitch){const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
  return (x,y,z)=>{const x1=x*cy-z*sy,z1=x*sy+z*cy;return [x1,y*cp-z1*sp,y*sp+z1*cp];};}
function Scene(yaw,pitch){return {view:View(yaw,pitch),prims:[]};}

function surface(sc,f,nu,nv,o){o=o||{};const cu=o.cu!==false;const nx=nu+1,P=[],M=[];
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const m=f(i/nu,j/nv);M.push(m);P.push(sc.view(m[0],m[1],m[2]));}
  const id=(i,j)=>j*nx+i,K=new Uint8Array(nu*nv),F=new Uint8Array(nu*nv),SH=new Float32Array(nu*nv);
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=M[id(i,j)],b=M[id(i+1,j)],c=M[id(i+1,j+1)],d=M[id(i,j+1)];
    const keep=!o.keep||o.keep((a[0]+b[0]+c[0]+d[0])/4,(a[1]+b[1]+c[1]+d[1])/4,(a[2]+b[2]+c[2]+d[2])/4);K[j*nu+i]=keep?1:0;if(!keep)continue;
    const p0=P[id(i,j)],p1=P[id(i+1,j)],p2=P[id(i+1,j+1)],p3=P[id(i,j+1)];
    const ux=p1[0]-p0[0]+p2[0]-p3[0],uy=p1[1]-p0[1]+p2[1]-p3[1],uz=p1[2]-p0[2]+p2[2]-p3[2];
    const vx=p3[0]-p0[0]+p2[0]-p1[0],vy=p3[1]-p0[1]+p2[1]-p1[1],vz=p3[2]-p0[2]+p2[2]-p1[2];
    let nxn=uy*vz-uz*vy,nyn=uz*vx-ux*vz,nzn=ux*vy-uy*vx;const l=Math.hypot(nxn,nyn,nzn)||1;nxn/=l;nyn/=l;nzn/=l;
    if(o.flip){nxn=-nxn;nyn=-nyn;nzn=-nzn;}
    const front=nzn>0;F[j*nu+i]=front?1:0;if(!front){nxn=-nxn;nyn=-nyn;nzn=-nzn;}
    SH[j*nu+i]=Math.max(0,nxn*LIGHT[0]+nyn*LIGHT[1]+nzn*LIGHT[2]);}
  const nb=(i,j)=>{if(j<0||j>=nv)return -1;if(i<0||i>=nu){if(!cu)return -1;i=(i+nu)%nu;}return j*nu+i;};
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const q=j*nu+i;if(!K[q])continue;
    const p=[P[id(i,j)],P[id(i+1,j)],P[id(i+1,j+1)],P[id(i,j+1)]];const e=[];
    const N=[nb(i,j-1),nb(i+1,j),nb(i,j+1),nb(i-1,j)];
    for(let k=0;k<4;k++){const n=N[k];const a=p[k],b=p[(k+1)%4];if(Math.hypot(a[0]-b[0],a[1]-b[1])<.05)continue;
      if(n<0){if(o.openEnds!==false)e.push(k,1.5);}else if(!K[n])e.push(k,1.5);else if(F[q]!==F[n])e.push(k,1.15);}
    sc.prims.push({t:0,p,z:(p[0][2]+p[1][2]+p[2][2]+p[3][2])/4+(o.bias||0),sh:SH[q],inn:o.inner===false?false:(!F[q]||!!o.inner),cut:false,e,h:o.hatch!==false,tone:o.tone||0});}
  return {P,K,nu,nv,id,nb,cu};}
function cutQuad(sc,p){sc.prims.push({t:0,p,z:(p[0][2]+p[1][2]+p[2][2]+p[3][2])/4+.6,sh:1,inn:false,cut:true,e:[0,1.3,2,1.0],h:false,tone:0});}
function rim(sc,A,B,ends){ // closes the wall between two shells along every cut edge
  for(let j=0;j<A.nv;j++)for(let i=0;i<A.nu;i++){if(!A.K[j*A.nu+i])continue;
    const c=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]],N=[A.nb(i,j-1),A.nb(i+1,j),A.nb(i,j+1),A.nb(i-1,j)];
    for(let k=0;k<4;k++){const n=N[k];if(n<0?!ends:A.K[n])continue;const ia=A.id(c[k][0],c[k][1]),ib=A.id(c[(k+1)%4][0],c[(k+1)%4][1]);
      const p=[A.P[ia],A.P[ib],B.P[ib],B.P[ia]];if(Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1])<.05)continue;cutQuad(sc,p);}}}
function line3(sc,pts,w,al){for(let i=1;i<pts.length;i++){const a=sc.view(pts[i-1][0],pts[i-1][1],pts[i-1][2]),b=sc.view(pts[i][0],pts[i][1],pts[i][2]);sc.prims.push({t:1,a,b,z:(a[2]+b[2])/2+.5,w:w||.9,al:al||.9});}}
function dot3(sc,x,y,z,r,sh){const c=sc.view(x,y,z);sc.prims.push({t:2,c,r,z:c[2]+r,sh:sh==null?.5:sh});}
const sph=(R,ox,oy,oz)=>(u,v)=>{const a=u*TAU,b=v*Math.PI,s=Math.sin(b);return [(ox||0)+R*s*Math.cos(a),(oy||0)+R*Math.cos(b),(oz||0)+R*s*Math.sin(a)];};
function tube(sc,path,r,sides,o){
  const n=path.length-1;const f=(u,v)=>{const t=v*n,i=Math.min(n-1,t|0),k=t-i,a=path[i],b=path[i+1];
    const px=a[0]+(b[0]-a[0])*k,py=a[1]+(b[1]-a[1])*k,pz=a[2]+(b[2]-a[2])*k;let dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2];const l=Math.hypot(dx,dy,dz)||1;dx/=l;dy/=l;dz/=l;
    const ux=Math.abs(dy)<.9?0:1,uy=Math.abs(dy)<.9?1:0,uz=0;let ax=dy*uz-dz*uy,ay=dz*ux-dx*uz,az=dx*uy-dy*ux;const al=Math.hypot(ax,ay,az)||1;ax/=al;ay/=al;az/=al;
    const bx=dy*az-dz*ay,by=dz*ax-dx*az,bz=dx*ay-dy*ax;const an=u*TAU,c=Math.cos(an)*r,s=Math.sin(an)*r;return [px+ax*c+bx*s,py+ay*c+by*s,pz+az*c+bz*s];};
  return surface(sc,f,sides,n,o);}

function render(sc,k){ // k = device px per model unit
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;const ext=(x,y)=>{if(x<x0)x0=x;if(x>x1)x1=x;if(-y<y0)y0=-y;if(-y>y1)y1=-y;};
  for(const p of sc.prims){if(p.t===0){for(const q of p.p)ext(q[0],q[1]);}else if(p.t===1){ext(p.a[0],p.a[1]);ext(p.b[0],p.b[1]);}else{ext(p.c[0]-p.r,p.c[1]-p.r);ext(p.c[0]+p.r,p.c[1]+p.r);}}
  const bw=x1-x0,bh=y1-y0,shadow=false;const pad=3;x0-=pad;y0-=pad;x1+=pad+(shadow?bw*.1:0);y1+=pad+(shadow?bh*.14:0);
  const c=document.createElement('canvas');c.width=Math.ceil((x1-x0)*k);c.height=Math.ceil((y1-y0)*k);const g=c.getContext('2d');
  g.setTransform(k,0,0,k,-x0*k,-y0*k);g.lineCap='round';g.lineJoin='round';
  sc.prims.sort((a,b)=>a.z-b.z);
  let s2=977;const r=()=>{s2=(s2*16807)%2147483647;return (s2-1)/2147483646};const j=a=>(r()-.5)*a;
  const grey=v=>{v=Math.max(0,Math.min(1,v));const n=Math.round(v*255);return 'rgb('+n+','+n+','+n+')';};
  const u=1/k;
  if(shadow){const mx=x0+pad+bw*.56,my=y0+pad+bh*.6,rx=bw*.5,ry=bh*.5;g.strokeStyle=INK;g.lineWidth=u*.6;g.beginPath();
    for(let t=-1;t<1;t+=3.2/(bw+bh)){const hx=mx+t*rx*1.4,span=Math.sqrt(Math.max(0,1-t*t));const a=span*ry*(.92+j(.12));g.moveTo(hx+a*.75+j(1),my-a+j(1));g.lineTo(hx-a*.75+j(1),my+a+j(1));}
    g.globalAlpha=DARK?.16:.2;g.stroke();g.globalAlpha=1;}
  for(const p of sc.prims){
    if(p.t===0){const q=p.p;let tone;
      if(DARK) tone = p.cut ? .24 : p.inn ? .07+.07*p.sh : .1+.1*p.sh+p.tone*.3;
      else tone = p.cut ? .995 : p.inn ? .8+.13*p.sh+p.tone : .9+.085*p.sh+p.tone;
      const col=grey(tone);g.fillStyle=col;g.strokeStyle=col;g.lineWidth=u*1.1;g.globalAlpha=1;
      g.beginPath();g.moveTo(q[0][0],-q[0][1]);g.lineTo(q[1][0],-q[1][1]);g.lineTo(q[2][0],-q[2][1]);g.lineTo(q[3][0],-q[3][1]);g.closePath();g.fill();g.stroke();
      if(p.h&&!p.cut){ // contour hatching: more strokes where the form turns from the light
        const d=DARK?p.sh*(p.inn?.6:1):1-p.sh+(p.inn?.2:0);const n=d>.84?4:d>.66?3:d>.46?2:d>.26?1:0;
        g.strokeStyle=INK;
        for(let i=0;i<n;i++){if(r()<.08)continue;const f=(i+.5)/n+j(.12);
          const ax=q[0][0]+(q[3][0]-q[0][0])*f,ay=q[0][1]+(q[3][1]-q[0][1])*f,bx=q[1][0]+(q[2][0]-q[1][0])*f,by=q[1][1]+(q[2][1]-q[1][1])*f;
          const ex=(bx-ax)*.12,ey=(by-ay)*.12;g.globalAlpha=.3+r()*.25;g.lineWidth=u*(.45+r()*.25);
          g.beginPath();g.moveTo(ax-ex+j(u),-(ay-ey)+j(u));g.lineTo(bx+ex+j(u),-(by+ey)+j(u));g.stroke();}
        if(d>.72&&r()<.85){const f=.5+j(.3);const ax=q[0][0]+(q[1][0]-q[0][0])*f,ay=q[0][1]+(q[1][1]-q[0][1])*f,bx=q[3][0]+(q[2][0]-q[3][0])*f,by=q[3][1]+(q[2][1]-q[3][1])*f;
          g.globalAlpha=.3;g.lineWidth=u*.5;g.beginPath();g.moveTo(ax+j(u),-ay+j(u));g.lineTo(bx+j(u),-by+j(u));g.stroke();}
      }
      if(p.cut&&r()<0){g.strokeStyle=INK;g.globalAlpha=.22;g.lineWidth=u*.5;const f=r();g.beginPath();g.moveTo(q[0][0]+(q[1][0]-q[0][0])*f,-(q[0][1]+(q[1][1]-q[0][1])*f));g.lineTo(q[3][0]+(q[2][0]-q[3][0])*f,-(q[3][1]+(q[2][1]-q[3][1])*f));g.stroke();}
      const e=p.e;if(e.length){g.strokeStyle=INK;
        for(let i=0;i<e.length;i+=2){const a=q[e[i]],b=q[(e[i]+1)%4];g.globalAlpha=.95;g.lineWidth=u*e[i+1]*(p.cut?1.3:1.75-.9*p.sh);
          g.beginPath();g.moveTo(a[0]+j(u*.3),-a[1]+j(u*.3));g.lineTo(b[0]+j(u*.3),-b[1]+j(u*.3));g.stroke();}}
    }else if(p.t===1){g.strokeStyle=INK;g.globalAlpha=p.al;g.lineWidth=u*p.w*1.1;g.beginPath();g.moveTo(p.a[0]+j(u*.6),-p.a[1]+j(u*.6));g.lineTo(p.b[0],-p.b[1]);g.stroke();}
    else{g.globalAlpha=1;g.fillStyle=grey(DARK?.5+.3*p.sh:.12+.5*p.sh);g.beginPath();g.arc(p.c[0],-p.c[1],p.r,0,TAU);g.fill();
      }
  }
  return {cv:c,x:x0,y:y0,w:x1-x0,h:y1-y0};}

/* ================= organelle models (model units, y up) ================= */
const wedge=(R,lo)=>(x,y,z)=>!(x>0&&z>0&&y>lo*R);
function mNucleus(){const R=58,sc=Scene(.52,.4),kp=wedge(R,-.3);
  const A=surface(sc,sph(R),40,22,{keep:kp}),B=surface(sc,sph(R*.9),40,22,{keep:kp,inner:true});rim(sc,A,B);
  surface(sc,sph(21,2,-6,2),20,12,{tone:-.2}); // nucleolus
  for(let i=0;i<34;i++){const a=rr(0,TAU),b=rr(.2,2.6),s=Math.sin(b),x=R*s*Math.cos(a),y=R*Math.cos(b),z=R*s*Math.sin(a);if(!kp(x*.98,y*.98,z*.98))continue;
    const pts=[];const l=Math.hypot(x,y,z),n=[x/l,y/l,z/l];let ux=-n[2],uy=0,uz=n[0];const ul=Math.hypot(ux,uz)||1;ux/=ul;uz/=ul;const vx=n[1]*uz-n[2]*uy,vy=n[2]*ux-n[0]*uz,vz=n[0]*uy-n[1]*ux;
    for(let k=0;k<=10;k++){const t=k/10*TAU,c=Math.cos(t)*2.6,d=Math.sin(t)*2.6;pts.push([x*1.01+ux*c+vx*d,y*1.01+uy*c+vy*d,z*1.01+uz*c+vz*d]);}
    const v=sc.view(n[0],n[1],n[2]);if(v[2]>.12)line3(sc,pts,.8,.8);}
  for(let i=0;i<9;i++){const pts=[];let x=rr(-30,30),y=rr(-40,10),z=rr(-30,30),dx=rr(-1,1),dy=rr(-1,1),dz=rr(-1,1);
    for(let k=0;k<26;k++){dx+=rr(-.7,.7);dy+=rr(-.7,.7);dz+=rr(-.7,.7);const l=Math.hypot(dx,dy,dz);dx/=l;dy/=l;dz/=l;x+=dx*4;y+=dy*4;z+=dz*4;const d=Math.hypot(x,y,z);if(d>46){x*=46/d;y*=46/d;z*=46/d;dx=-dx;dy=-dy;dz=-dz;}pts.push([x,y,z]);}
    line3(sc,pts,1.0,.75);}
  return sc;}
function offs(C,d){const L=[],Rr=[];for(let i=0;i<C.length;i++){const a=C[Math.max(0,i-1)],b=C[Math.min(C.length-1,i+1)];let nx=-(b[1]-a[1]),ny=b[0]-a[0];const l=Math.hypot(nx,ny)||1;nx/=l;ny/=l;L.push([C[i][0]+nx*d,C[i][1]+ny*d]);Rr.push([C[i][0]-nx*d,C[i][1]-ny*d]);}
  const cap=(c,p)=>{const o=[];const a0=Math.atan2(p[1]-c[1],p[0]-c[0]);for(let i=1;i<5;i++){const a=a0-i/5*Math.PI;o.push([c[0]+Math.cos(a)*d,c[1]+Math.sin(a)*d]);}return o;};
  const Rv=Rr.slice().reverse();return [...L,...cap(C[C.length-1],L[L.length-1]),...Rv,...cap(C[0],Rv[Rv.length-1])];}
function extr(O,map){const n=O.length;return (u,v)=>{const s=u*n,i=(s|0)%n,k=s-(s|0),a=O[i],b=O[(i+1)%n];return map(a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,v);};}
const MITO={pts:[],floor:null};
function mMito(){const Lh=50,r=27,sc=Scene(.5,.6),TOP=7;
  const prof=[];for(let i=0;i<=9;i++){const a=Math.PI-i/9*Math.PI/2;prof.push([-Lh+r*Math.cos(a),r*Math.sin(a)]);}
  for(let i=1;i<=18;i++)prof.push([-Lh+i/18*2*Lh,r]);for(let i=1;i<=9;i++){const a=Math.PI/2-i/9*Math.PI/2;prof.push([Lh+r*Math.cos(a),r*Math.sin(a)]);}
  const n=prof.length-1,IN=.82;
  const sh=k=>(u,v)=>{const t=v*n,i=Math.min(n-1,t|0),f=t-i,x=prof[i][0]+(prof[i+1][0]-prof[i][0])*f,q=(prof[i][1]+(prof[i+1][1]-prof[i][1])*f)*k,a=u*TAU;
    const xx=k<1?(Math.abs(x)>Lh?Math.sign(x)*(Lh+(Math.abs(x)-Lh)*k):x):x;return [xx,q*Math.cos(a),q*Math.sin(a)];};
  const kp=(x,y,z)=>y<TOP;
  const A=surface(sc,sh(1),36,n,{keep:kp}),B=surface(sc,sh(IN),36,n,{keep:kp,inner:true,tone:-.06});rim(sc,A,B);
  const rho=x=>{const ax=Math.abs(x);return IN*(ax<=Lh?r:Math.sqrt(Math.max(0,r*r-(ax-Lh)*(ax-Lh))));};
  const yb=(x,z)=>{const q=rho(x);return -Math.sqrt(Math.max(0,q*q-z*z));};
  MITO.floor=yb;
  // cristae: one continuous folded wall standing on the floor, sliced level with the cut
  const C=[],x0=-Lh-r*.42,x1=Lh+r*.42,m=170,th=Math.tanh(2.4);
  for(let i=0;i<=m;i++){const x=x0+(x1-x0)*i/m,z=rho(x)*.93*Math.tanh(2.4*Math.sin((x-x0)*.3))/th;C.push([x,z]);}
  MITO.pts=C;
  const O=offs(C,2.1),map=(a,b,v)=>{const q=rho(a)*.985,bb=Math.max(-q,Math.min(q,b)),y=yb(a,bb)*.98;return [a,y+(TOP-y)*v,bb];};
  surface(sc,extr(O,map),O.length,4,{inner:false,openEnds:false,tone:-.07});
  const M=C.length,L=i=>O[i],R=i=>O[M+4+(M-1-i)],V3=(p)=>{const q=map(p[0],p[1],1);return sc.view(q[0],q[1]+.05,q[2]);};
  for(let i=0;i<M-1;i++)cutQuad(sc,[V3(L(i)),V3(L(i+1)),V3(R(i+1)),V3(R(i))]);
  // matrix: granules, ribosomes and DNA rings on the floor
  for(let i=0;i<120;i++){const x=rr(-Lh-r*.5,Lh+r*.5),q=rho(x)*.9,z=rr(-q,q);dot3(sc,x,yb(x,z)+.8,z,rr(.45,1.15),.1);}
  for(let i=0;i<7;i++){const x=rr(-Lh,Lh),q=rho(x)*.7,z=rr(-q,q),pts=[];for(let k=0;k<=12;k++){const t=k/12*TAU;pts.push([x+Math.cos(t)*3.2,yb(x,z)+1,z+Math.sin(t)*2.2]);}line3(sc,pts,.9,.9);}
  return sc;}
function mGolgi(){const sc=Scene(-.42,.44);
  for(let k=0;k<5;k++){const y0=(k-2)*13.5,a=52-Math.abs(k-2)*6-(k===4?5:0),b=a*.52,th=3.9;
    const f=s=>(u,v)=>{const an=u*TAU,bb=v*Math.PI,sv=Math.sin(bb),x=(a-(1-s)*7)*sv*Math.cos(an),z=(b-(1-s)*7)*sv*Math.sin(an),t=th*s*(1+1.5*Math.pow(sv,10))*(s<1?.9:1);
      return [x,y0+t*Math.cos(bb)+13*(x/a)*(x/a),z];};
    const kp=(x,y,z)=>z<3;
    const A=surface(sc,f(1),34,12,{keep:kp}),B=surface(sc,f(.52),34,12,{keep:kp,inner:true});rim(sc,A,B);}
  for(let i=0;i<10;i++){const sx=i%2?-1:1;surface(sc,sph(rr(3.2,5),sx*rr(58,72),rr(-22,40),rr(-16,6)),10,7,{});}
  return sc;}
const ER={pts:[],Z:26};
function mER(){const sc=Scene(.5,.36),Z=ER.Z,t=4,ti=2;
  const C=[];const rows=[27,9,-9,-27],X=38;
  rows.forEach((y,ri)=>{const dir=ri%2?-1:1;for(let i=0;i<=14;i++){const x=dir*(-X+i/14*2*X);C.push([x,y+2.2*Math.sin(x*.12+ri)]);}
    if(ri<rows.length-1){const xe=dir*X,ym=(y+rows[ri+1])/2,rad=(y-rows[ri+1])/2;for(let i=1;i<8;i++){const a=i/8*Math.PI;C.push([xe+dir*Math.sin(a)*rad,ym+Math.cos(a)*rad]);}}});
  ER.pts=C;
  const O=offs(C,t),I=offs(C,ti),D=offs(C,t+1.1),n=O.length,map=(a,b,v)=>{const z=-Z+v*2*Z;return [a,b+5*Math.sin(z*.07),z];};
  const A=surface(sc,extr(O,map),n,7,{inner:false,openEnds:true}),B=surface(sc,extr(I,map),n,7,{inner:true,openEnds:false});
  for(const j of [0,7])for(let i=0;i<n;i++)cutQuad(sc,[A.P[A.id(i,j)],A.P[A.id(i+1,j)],B.P[B.id(i+1,j)],B.P[B.id(i,j)]]);
  const fd=extr(D,map);for(let i=0;i<170;i++){const p=fd(rnd()*.999,rr(.03,.97));dot3(sc,p[0],p[1],p[2],1.0,.15);}
  return sc;}
const VAC={dirs:[]};
function mVacuole(){const R=30,sc=Scene(.5,.42),kp=wedge(R,-.25);
  const A=surface(sc,sph(R),30,16,{keep:kp}),B=surface(sc,sph(R*.88),30,16,{keep:kp,inner:true,tone:.12});rim(sc,A,B);
  VAC.dirs=[];
  for(let i=0;i<8;i++){const a=i/8*TAU+.3,b=(i%2?-.35:.3);const d=[Math.cos(a)*Math.cos(b),Math.sin(b),Math.sin(a)*Math.cos(b)];VAC.dirs.push(d);
    const path=[];for(let s=0;s<=6;s++){const q=R*.96+s/6*24;path.push([d[0]*q+Math.sin(s*.9)*2*d[2],d[1]*q+Math.sin(s*.7)*2,d[2]*q-Math.sin(s*.9)*2*d[0]]);}
    tube(sc,path,2.7,7,{openEnds:false});surface(sc,sph(5.2,d[0]*(R+27),d[1]*(R+27),d[2]*(R+27)),10,7,{});}
  return sc;}
function mCentro(){const R=29,sc=Scene(.62,.42),kp=wedge(R,-.3);
  const lump=k=>(u,v)=>{const a=u*TAU,b=v*Math.PI,sb=Math.sin(b),r=R*k*(1+.2*sb*Math.sin(3*a+.6)*Math.sin(2*b+.4)+.1*sb*Math.sin(5*a-1.1)+.07*Math.sin(4*b));return [r*sb*Math.cos(a)*1.15,r*Math.cos(b)*.92,r*sb*Math.sin(a)];};
  const A=surface(sc,lump(1),30,16,{keep:kp}),B=surface(sc,lump(.84),30,16,{keep:kp,inner:true,tone:.1});rim(sc,A,B);
  surface(sc,sph(9,3,-1,4),16,10,{tone:-.06});surface(sc,sph(4.6,-8,6,10),10,7,{});surface(sc,sph(3.6,10,8,-3),10,7,{});
  for(let i=0;i<9;i++)dot3(sc,rr(-11,12),rr(-11,10),rr(-8,12),rr(1.1,2),.2);return sc;}
function mLyso(){const R=10,sc=Scene(rr(.2,.8),rr(.2,.6)),kp=wedge(R,-.3);
  const A=surface(sc,sph(R),18,10,{keep:kp}),B=surface(sc,sph(R*.82),18,10,{keep:kp,inner:true});rim(sc,A,B);
  for(let i=0;i<9;i++)dot3(sc,rr(-4,5),rr(-5,3),rr(-4,5),rr(1,1.8),.15);return sc;}

/* ---- architectural forms: small drawn fragments of buildings drifting in the cytoplasm ---- */
function ScK(yaw,pitch,K){const v=View(yaw,pitch);K=K||1.9;return {view:(x,y,z)=>v(x*K,y*K,z*K),prims:[]};}
function face(sc,M,c,o){o=o||{};const P=M.map(m=>sc.view(m[0],m[1],m[2])),C=sc.view(c[0],c[1],c[2]);
  const ux=P[1][0]-P[0][0],uy=P[1][1]-P[0][1],uz=P[1][2]-P[0][2],k=P[3]===P[2]?2:3,vx=P[k][0]-P[0][0],vy=P[k][1]-P[0][1],vz=P[k][2]-P[0][2];
  let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;
  const mx=(P[0][0]+P[1][0]+P[2][0]+P[3][0])/4-C[0],my=(P[0][1]+P[1][1]+P[2][1]+P[3][1])/4-C[1],mz=(P[0][2]+P[1][2]+P[2][2]+P[3][2])/4-C[2];
  if(nx*mx+ny*my+nz*mz<0){nx=-nx;ny=-ny;nz=-nz;}if(nz<=.02)return;
  sc.prims.push({t:0,p:P,z:(P[0][2]+P[1][2]+P[2][2]+P[3][2])/4+(o.bias||0),sh:Math.max(0,nx*LIGHT[0]+ny*LIGHT[1]+nz*LIGHT[2]),inn:false,cut:!!o.cut,e:[0,.9,1,.9,2,.9,3,.9],h:!o.cut,tone:o.tone||0});}
function box(sc,a,b,o){const [x0,y0,z0]=a,[x1,y1,z1]=b,c=[(x0+x1)/2,(y0+y1)/2,(z0+z1)/2];
  face(sc,[[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0]],c,o);face(sc,[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],c,o);
  face(sc,[[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]],c,o);face(sc,[[x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0]],c,o);
  face(sc,[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]],c,o);face(sc,[[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]],c,o);}
const rev=(sc,pf,nu,nv,o)=>surface(sc,(u,v)=>{const q=pf(v),a=u*TAU;return [q[0]*Math.cos(a),q[1],q[0]*Math.sin(a)];},nu,nv,o||{});
const ell=(rx,ry,rz,ox,oy,oz)=>(u,v)=>{const a=u*TAU,b=v*Math.PI,s=Math.sin(b);return [(ox||0)+rx*s*Math.cos(a),(oy||0)+ry*Math.cos(b),(oz||0)+rz*s*Math.sin(a)];};
const post=(sc,x,z,y0,y1,r)=>tube(sc,[[x,y0,z],[x,(y0+y1)/2,z],[x,y1,z]],r||.9,8,{openEnds:false});
function mStair(){const sc=ScK(-.7,.5); // a spiral stair winding round a pole
  post(sc,0,0,-12,13,1.2);surface(sc,ell(1.9,1.9,1.9,0,13.6,0),10,7,{});
  surface(sc,(u,v)=>{const a=v*TAU*1.6,r=1.2+u*8.5;return [r*Math.cos(a),-11+v*21+Math.sin(u*Math.PI)*.5,r*Math.sin(a)];},5,34,{cu:false});
  const rail=[];for(let i=0;i<=40;i++){const v=i/40,a=v*TAU*1.6;rail.push([9.7*Math.cos(a),-8+v*21,9.7*Math.sin(a)]);}line3(sc,rail,.8,.8);
  return sc;}
function mVault(){const sc=ScK(.75,.42),R=9,L=22,t=1.6; // a rippling shell tunnel
  const f=r=>(u,v)=>{const a=Math.PI*(1.08-u*1.16),k=1+.16*Math.sin(v*TAU*1.5);return [r*k*Math.cos(a),r*k*Math.sin(a)-4,(v-.5)*L];};
  const A=surface(sc,f(R),16,12,{cu:false}),B=surface(sc,f(R-t),16,12,{cu:false,inner:true});rim(sc,A,B,true);return sc;}
function mColumn(){const sc=ScK(.5,.36); // a lily-pad column
  rev(sc,v=>{if(v<.72){const t=v/.72;return [2.2+1.6*Math.pow(1-t,3)+9.5*Math.pow(t,5),-13+t*22];}const t=(v-.72)/.28;return [11.7*Math.cos(t*Math.PI/2),9+2.4*Math.sin(t*Math.PI/2)];},18,20,{});
  surface(sc,ell(5.2,1.1,5.2,0,-13,0),14,6,{});return sc;}
function mHouse(){const sc=ScK(-.62,.4); // a round hut with a porch and a chimney
  surface(sc,ell(10,9,9,0,-5,0),22,12,{keep:(x,y,z)=>y>-5.2});
  const f=r=>(u,v)=>{const a=Math.PI*(1-u);return [-7+r*Math.cos(a)*0+(-3.5*v),-5+r*Math.sin(a),6+ (r*Math.cos(a))*.0+v*0+r*Math.cos(a)];};
  const g=r=>(u,v)=>{const a=Math.PI*(1-u);return [r*Math.cos(a)-1,-5+r*Math.sin(a),7.5+v*5];};
  const A=surface(sc,g(3.6),10,3,{cu:false}),B=surface(sc,g(2.7),10,3,{cu:false,inner:true,tone:.1});rim(sc,A,B,true);
  tube(sc,[[4,1.5,-2],[4,5,-2],[4.6,7.5,-2]],1.1,8,{});dot3(sc,-6.5,-.5,6.2,1.3,.2);dot3(sc,5.5,-.5,7,1.3,.2);
  surface(sc,ell(12.5,.9,11.5,0,-5.6,0),18,5,{tone:-.03});return sc;}
function mFrame(){const sc=ScK(.68,.46); // pebble floors stacked on round posts
  const fl=[[-9,12,8,0,0],[0,10.5,7,1.5,.5],[9,8.5,6,-1,1]];
  for(const [y,rx,rz,ox,oz] of fl)surface(sc,(u,v)=>{const a=u*TAU,b=v*Math.PI,s=Math.sin(b),w=1+.1*Math.sin(3*a+y);return [ox+rx*w*s*Math.cos(a),y+1.1*Math.cos(b),oz+rz*w*s*Math.sin(a)];},20,6,{});
  for(const [x,z] of [[-6,-3],[5,-3.5],[-4,3.5],[6,3]]){post(sc,x,z,-8,-1,.7);}
  for(const [x,z] of [[-4,-2.5],[5,-2],[1,3.5]]){post(sc,x,z,1,8,.65);}
  return sc;}
function mArcade(){const sc=ScK(-.5,.38); // three hoops, big to small
  const hoop=(ox,R,H,oz)=>{const p=[[ox-R,-8,oz],[ox-R,-8+H*.5,oz],[ox-R,-8+H,oz]];for(let i=1;i<12;i++){const a=Math.PI*(1-i/12);p.push([ox+R*Math.cos(a),-8+H+R*Math.sin(a),oz]);}p.push([ox+R,-8+H,oz],[ox+R,-8+H*.5,oz],[ox+R,-8,oz]);tube(sc,p,1.25,8,{});};
  hoop(-9,5.5,7,0);hoop(2.5,4.3,5,0);hoop(11,3,3.4,0);
  surface(sc,ell(17,.7,4,1,-8.4,0),16,5,{tone:-.03});return sc;}
function mPyramid(){const sc=ScK(.55,.36); // a beehive dome
  rev(sc,v=>{const t=1-v;return [10.5*Math.pow(Math.sin(t*Math.PI/2),.75),-8+19*(1-t*t)];},20,14,{});
  const sp=[];for(let i=0;i<=70;i++){const v=i/70,t=v,r=10.6*Math.pow(Math.sin(t*Math.PI/2),.75),a=v*TAU*4.5;sp.push([r*Math.cos(a),-8+19*(1-t*t),r*Math.sin(a)]);}line3(sc,sp,.6,.55);
  surface(sc,ell(12.5,.9,12.5,0,-8.4,0),18,5,{tone:-.03});return sc;}
function mCubeFrame(){const sc=ScK(.62,.44),R=9; // three rings making a globe
  const ring=f=>{const p=[];for(let i=0;i<=28;i++){const a=i/28*TAU;p.push(f(Math.cos(a)*R,Math.sin(a)*R));}tube(sc,p,.95,7,{openEnds:false});};
  ring((c,s)=>[c,s,0]);ring((c,s)=>[0,c,s]);ring((c,s)=>[c*.98,s*.3,s*.95]);surface(sc,sph(2.6),12,8,{});return sc;}
function mZig(){const sc=ScK(-.6,.5),n=3,L=28,w=8; // a wave canopy on round posts
  const f=o=>(u,v)=>[(u-.5)*L,2.6*Math.sin(u*TAU*n/2+.6)+1.2*Math.sin(v*Math.PI)+o,(v-.5)*2*w];
  const A=surface(sc,f(0),24,6,{cu:false}),B=surface(sc,f(-1),24,6,{cu:false,inner:true});rim(sc,A,B,true);
  for(const x of [-L/2+2,L/2-2])for(const z of [-w+1.5,w-1.5])post(sc,x,z,-11,-1,.75);return sc;}
function mDome(){const sc=ScK(.5,.4); // an onion dome on a round drum
  surface(sc,ell(11.5,1,11.5,0,-9.4,0),18,5,{tone:-.03});tube(sc,[[0,-9,0],[0,-6,0],[0,-3,0]],7.5,18,{openEnds:false});
  rev(sc,v=>{const t=v;return [7.6*(1+.42*Math.sin(t*Math.PI))*Math.pow(1-t,.62)+.05,-3+15.5*t];},20,16,{});
  tube(sc,[[0,12,0],[0,15,0]],.45,5,{});surface(sc,sph(1.1,0,15.6,0),8,6,{});return sc;}
function mTetra(){const sc=ScK(rr(-.8,.8),rr(.25,.5),1.1); // a drop
  rev(sc,v=>[6.4*Math.sin(v*Math.PI)*Math.pow(v,.55)*1.25,7-13*v],14,12,{});return sc;}
function mCubelet(){const sc=ScK(rr(-.8,.8),rr(.3,.55),1.1),p=[]; // a ring
  for(let i=0;i<=24;i++){const a=i/24*TAU;p.push([5.2*Math.cos(a),1.2*Math.sin(a*2),5.2*Math.sin(a)]);}tube(sc,p,2.1,9,{openEnds:false});return sc;}
function mSlab(){const sc=ScK(rr(-.8,.8),rr(.3,.5),1.1); // a pebble table on two round legs
  surface(sc,(u,v)=>{const a=u*TAU,b=v*Math.PI,s=Math.sin(b),w=1+.14*Math.sin(2*a+.5);return [9.5*w*s*Math.cos(a),1.3*Math.cos(b),5.5*s*Math.sin(a)];},18,6,{});
  post(sc,-5,-1.5,-7,-1,.8);post(sc,4.5,1.8,-7,-1,.8);return sc;}
function mPalm(){const sc=ScK(-.4,.34); // a leaning palm
  const tr=[];for(let i=0;i<=8;i++){const t=i/8;tr.push([-3+5*t*t,-13+22*t,0]);}tube(sc,tr,1.15,8,{openEnds:false});
  for(let k=0;k<6;k++){const a=k/6*TAU+.3,p=[];for(let i=0;i<=7;i++){const t=i/7,r=11*t;p.push([2+r*Math.cos(a),9+3.2*Math.sin(t*Math.PI)-5.5*t*t,r*Math.sin(a)]);}tube(sc,p,.8,6,{openEnds:false});}
  surface(sc,sph(1.5,2.6,7.6,.8),8,6,{});surface(sc,ell(6,.7,6,-3,-13.2,0),14,5,{tone:-.03});return sc;}
function mMushroom(){const sc=ScK(.45,.4); // a mushroom pavilion
  rev(sc,v=>[2.6-1.1*Math.sin(v*Math.PI)*.6,-11+13*v],12,8,{});
  rev(sc,v=>{const t=v;return [13*Math.cos(t*Math.PI/2)+.05,2+8.5*Math.sin(t*Math.PI/2)];},22,10,{});
  surface(sc,ell(13,.8,13,0,1.8,0),20,5,{tone:-.05});surface(sc,ell(7,.7,7,0,-11.3,0),14,5,{tone:-.03});return sc;}
function mAmphi(){const sc=ScK(.3,.62); // an amphitheatre of three rings
  const ring=(R,y,r)=>{const p=[];for(let i=0;i<=30;i++){const a=-.9+i/30*(TAU-1.5);p.push([R*Math.cos(a),y,R*Math.sin(a)]);}tube(sc,p,r,8,{openEnds:false});};
  ring(13,3,1.7);ring(9.5,0,1.6);ring(6,-3,1.5);surface(sc,ell(3.6,.8,3.6,0,-4.6,0),12,5,{});return sc;}
function mBridge(){const sc=ScK(-.55,.36); // a humpback bridge
  const f=o=>(u,v)=>[(u-.5)*30,-7+(9+o)*Math.sin(u*Math.PI),(v-.5)*8];
  const A=surface(sc,f(0),22,5,{cu:false}),B=surface(sc,f(-2.2),22,5,{cu:false,inner:true});rim(sc,A,B,true);
  for(const z of [-4,4]){const p=[];for(let i=0;i<=14;i++){const u=i/14;p.push([(u-.5)*30,-4+9*Math.sin(u*Math.PI),z]);}tube(sc,p,.5,5,{});}return sc;}
function mCairn(){const sc=ScK(.5,.4); // a stack of pebbles
  surface(sc,ell(9.5,3.6,8,0,-8,0),18,9,{});surface(sc,ell(7,3,6,.8,-2,.4),16,8,{});surface(sc,ell(5,2.5,4.4,-.5,3.2,0),14,8,{});surface(sc,ell(3,1.9,2.8,.4,7.4,.3),12,7,{});return sc;}
function mVase(){const sc=ScK(.4,.44); // an open pot
  const pf=o=>v=>[(4+5.5*Math.sin(v*Math.PI*.85+.25))*(1-.12*v)-o,-10+19*v];
  const A=rev(sc,pf(0),20,14,{}),B=rev(sc,pf(1.3),20,14,{inner:true});
  surface(sc,ell(5.6,.7,5.6,0,-10.3,0),14,5,{tone:-.03});return sc;}
function mShell(){const sc=ScK(-.3,.5),p=[]; // a snail shell
  for(let i=0;i<=60;i++){const t=i/60,a=t*TAU*2.6,r=1.2+10.5*t;p.push([r*Math.cos(a),-3+5*t+1.5*Math.sin(a),r*Math.sin(a)*.55]);}
  const n=p.length-1;for(let k=0;k<6;k++){const a=Math.round(k*n/6),b=Math.round((k+1)*n/6);tube(sc,p.slice(a,b+1),1.1+.5*k,8,{openEnds:k===5?false:true});}return sc;}
function mSpot(){const sc=ScK(-.6,.34); // a studio lamp on a tripod
  for(let k=0;k<3;k++){const a=k/3*TAU+.4;tube(sc,[[0,2,0],[4*Math.cos(a),-5,4*Math.sin(a)],[8*Math.cos(a),-13,8*Math.sin(a)]],.6,6,{openEnds:false});}
  tube(sc,[[0,2,0],[0,5,0],[0,8,0]],.7,6,{});
  surface(sc,(u,v)=>{const a=u*TAU,r=2.2+5.2*v;return [-4+9*v,10+2.2*v+r*Math.cos(a),r*Math.sin(a)];},18,8,{});surface(sc,sph(2.6,-4.6,9.8,0),10,7,{});return sc;}
function mArchway(){const sc=ScK(.55,.36),p=[]; // one fat catenary arch
  for(let i=0;i<=20;i++){const t=i/20*2-1;p.push([t*10,11-19*(Math.cosh(t*1.6)-1)/(Math.cosh(1.6)-1),0]);}tube(sc,p,2.2,10,{openEnds:false});
  surface(sc,ell(14,.8,5,0,-8.6,0),16,5,{tone:-.03});return sc;}
function mStool(){const sc=ScK(rr(-.8,.8),rr(.34,.5),1.25); // a round stool
  surface(sc,ell(7,1.7,7,0,3,0),16,7,{});for(let k=0;k<3;k++){const a=k/3*TAU+.5;tube(sc,[[3*Math.cos(a),2,3*Math.sin(a)],[4.5*Math.cos(a),-3,4.5*Math.sin(a)],[6*Math.cos(a),-8,6*Math.sin(a)]],.7,6,{openEnds:false});}return sc;}
function mRibo(a){const sc=Scene(a,.4);surface(sc,sph(2.6),8,6,{hatch:false});surface(sc,sph(1.8,2.6,1.6,.6),8,6,{hatch:false,tone:-.1});return sc;}
function mVes(){const sc=Scene(.4,.4);surface(sc,sph(4.5),10,7,{});return sc;}

/* ================= portfolio sections ================= */
const workCount=group=>WORKS.filter(work=>work[2]===group).length;
const SECTIONS=[
 {key:'studio',mesh:mNucleus,latin:'Nucleus',label:'Studio',title:'Kasu & Co',
  text:'The Mumbai studio of Idrees Kasu, architect, concept artist and 3D artist. Buildings and interiors, sets for film and advertising, renders, and concepts for live events. Press Enter for the full story of the studio and of Idrees.',
  m1:'Architect · Concept · 3D',m2:'Mumbai',img:[],home:[-.04,.04]},
 {key:'sets',mesh:mMito,latin:'Mitochondrion',label:'Set design',title:'Sets for film & advertising',
  text:'Artist impressions, 3D sets and layouts with production designers Arzoo Ali, Lavanya Grover, Juhi Agarwal, Priya Ahluwalia and others. Crocs, Spotify, Tanishq, Oreo, Kohler, Mumbai Indians, and the films Sarzameen and Aankhon Ki Gustakhiyan.',
  m1:workCount('s')+' productions',m2:'2024–2026',img:['covers/sets-1','covers/sets-2','covers/sets-3'],home:[.44,-.28]},
 {key:'architecture',mesh:mGolgi,latin:'Golgi apparatus',label:'Architecture',title:'Architecture & interiors',
  text:'Homes, resort villas, a high-rise facade, an airport and a farm destination. Hyderabad Farmhouse, Hacienda, Singhal Farmhouse, 3 Palm Trees, Kulkarni Residence, Shiloh 2.0, Tango Dreams, SR Khar, and Olakh, the first-prize redesign of the T2 security check area at Mumbai airport.',
  m1:workCount('a')+' projects',m2:'2020–2026',img:['covers/arch-1','covers/arch-2','covers/arch-3'],home:[-.46,-.3]},
 {key:'renders',mesh:mER,latin:'Endoplasmic reticulum',label:'Visualisation',title:'Renders & visualisation',
  text:'Interior, exterior and product renders, several shown beside the built result. Matunga Home (2024) and interiors and towers for MZP in Doha (2019). The Singhal Farmhouse and Shiloh 2.0 renders sit with those projects under Architecture.',
  m1:'Interior · Exterior · Product',m2:'',img:['covers/render-1','covers/render-2','covers/render-3'],home:[-.4,.4]},
 {key:'experiences',mesh:mVacuole,latin:'Contractile vacuole',label:'Experiences',title:'Experiences & concepts',
  text:'Concept design and visualisation for live events. Boiler Room × The Cathedral of Music, Red Bull Checkmate, Red Bull Symphonic, Mood Indigo’s 56th edition, Belly of the Beast, and the Tree of Life art walk at the Serendipity Arts Festival in Goa.',
  m1:workCount('e')+' concepts',m2:'2024–2026',img:['exp-1','covers/exp-2','exp-3'],home:[.42,.38]},
 {key:'contact',mesh:mCentro,latin:'Kasu & Co',label:'Contact',title:'Contact',
  text:'For commissions, collaborations and set work.',contact:'idreeskasuworks@gmail.com<br>+91 882 8889 882<br>Mumbai, India',
  m1:'Kasu & Co',m2:'',img:[],home:[.06,-.6]},
];
const orgs=[];
function addOrg(def,build,inter){seed=def?def.key.length*131+7:orgs.length*977+3;const sc=build();
  let rad=0;for(const p of sc.prims){const q=p.t===0?p.p[0]:p.t===1?p.a:p.c;const d=Math.hypot(q[0],q[1]);if(d>rad)rad=d;}
  const o={def,inter,sc,spr:null,rad:rad*.92,x:0,y:0,vx:0,vy:0,rot:0,ph:rr(0,TAU),hover:0,sel:0,scale:1,appear:0,grow:1,drag:false,labelX:0,labelY:0,tx:0,ty:0,side:1,hit:null,w1:0,w2:0};
  orgs.push(o);return o;}
SECTIONS.forEach(d=>addOrg(d,d.mesh,d.key!=='contact'));
for(let i=0;i<5;i++)addOrg(null,mLyso,false);
for(const m of [mStair,mVault,mColumn,mHouse,mFrame,mArcade,mPyramid,mCubeFrame,mZig,mDome])addOrg(null,m,false);
for(let i=0;i<4;i++){addOrg(null,mTetra,false);addOrg(null,mCubelet,false);}
for(let i=0;i<3;i++)addOrg(null,mSlab,false);
for(const m of [mPalm,mMushroom,mAmphi,mBridge,mCairn,mVase,mShell,mSpot,mArchway,mStool,mStool])addOrg(null,m,false);
for(let i=0;i<3;i++)addOrg(null,mLyso,false);
const inter=orgs.filter(o=>o.inter);
const riboSc=[mRibo(.3),mRibo(1.6),mRibo(3.1)],vesSc=mVes();let riboSpr=[],vesSpr=null;

/* ================= WebGL renderer: everything animated is drawn by the graphics chip ================= */
const glc=document.getElementById('gl');let GL=null,PF=null,PP=null,PT=null,VB=null,atlas=null,atlasTex=null,inkRGB=[0,0,0],paperRGB=[1,1,1];
function hexRGB(h){const m=h.replace('#','');const n=m.length===3?m.split('').map(c=>c+c).join(''):m;return [parseInt(n.slice(0,2),16)/255,parseInt(n.slice(2,4),16)/255,parseInt(n.slice(4,6),16)/255];}
function Buf(n){this.a=new Float32Array(n);this.n=0;}
Buf.prototype.p4=function(a,b,c,d){const A=this.a,n=this.n;if(n+4>A.length)return;A[n]=a;A[n+1]=b;A[n+2]=c;A[n+3]=d;this.n=n+4;};
Buf.prototype.p5=function(a,b,c,d,e){const A=this.a,n=this.n;if(n+5>A.length)return;A[n]=a;A[n+1]=b;A[n+2]=c;A[n+3]=d;A[n+4]=e;this.n=n+5;};
const bL=new Buf(24000),qT=new Buf(160000),bP=new Buf(8000),bQ=new Buf(6000);
function initGL(){let g=null;try{g=glc.getContext('webgl',{antialias:(window.devicePixelRatio||1)<2,alpha:true,premultipliedAlpha:true,powerPreference:'high-performance'});}catch(_){ }
  if(!g)return false;
  const mk=(vs,fs)=>{const p=g.createProgram();for(const [t,src] of [[g.VERTEX_SHADER,vs],[g.FRAGMENT_SHADER,fs]]){const sh=g.createShader(t);g.shaderSource(sh,src);g.compileShader(sh);if(!g.getShaderParameter(sh,g.COMPILE_STATUS))throw new Error(g.getShaderInfoLog(sh));g.attachShader(p,sh);}
    g.bindAttribLocation(p,0,'aP');g.bindAttribLocation(p,1,'aC');g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw new Error('link');
    return {p,uO:g.getUniformLocation(p,'uO'),uS:g.getUniformLocation(p,'uS'),uInk:g.getUniformLocation(p,'uInk'),uPaper:g.getUniformLocation(p,'uPaper'),uT:g.getUniformLocation(p,'uT'),uD:g.getUniformLocation(p,'uD')};};
  const POS='uniform vec2 uO;uniform float uS;vec4 clip(vec2 a){vec2 q=(a-uO)*uS;return vec4(q.x-1.,1.-q.y,0.,1.);}';
  try{
    PF=mk('attribute vec2 aP;attribute vec2 aC;varying vec2 vC;'+POS+'void main(){vC=aC;gl_Position=clip(aP);}',
          'precision mediump float;varying vec2 vC;uniform vec3 uInk;uniform vec3 uPaper;void main(){gl_FragColor=vec4(mix(uInk,uPaper,vC.y)*vC.x,vC.x);}');
    PP=mk('attribute vec2 aP;attribute vec2 aC;varying float vA;uniform float uD;'+POS+'void main(){vA=aC.x;gl_PointSize=aC.y*uD;gl_Position=clip(aP);}',
          'precision mediump float;varying float vA;uniform vec3 uInk;void main(){float d=length(gl_PointCoord-.5);float m=(1.-smoothstep(.32,.5,d))*vA;gl_FragColor=vec4(uInk*m,m);}');
    PT=mk('attribute vec2 aP;attribute vec3 aC;varying vec3 vC;'+POS+'void main(){vC=aC;gl_Position=clip(aP);}',
          'precision mediump float;varying vec3 vC;uniform sampler2D uT;void main(){gl_FragColor=texture2D(uT,vC.xy)*vC.z;}');
  }catch(e){return false;}
  VB=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,VB);g.enableVertexAttribArray(0);g.enableVertexAttribArray(1);
  g.disable(g.DEPTH_TEST);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  GL=g;return true;}
function texFrom(c,old){const g=GL,t=old||g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,c);
  g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);return t;}
function buildAtlas(){ // ribosomes and vesicle share one small texture
  const list=[...riboSpr,vesSpr];let w=0,h=0;for(const s of list){w+=s.cv.width+2;h=Math.max(h,s.cv.height);}
  const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');let x=0;for(const s of list){g.drawImage(s.cv,x,0);s.u0=x/w;s.u1=(x+s.cv.width)/w;s.v1=s.cv.height/h;x+=s.cv.width+2;}
  atlasTex=texFrom(c,atlasTex);}
function use(P,stride){const g=GL;g.useProgram(P.p);g.uniform2f(P.uO,cvL,cvT);g.uniform1f(P.uS,2/cvS);if(P.uInk)g.uniform3fv(P.uInk,inkRGB);if(P.uPaper)g.uniform3fv(P.uPaper,paperRGB);if(P.uD)g.uniform1f(P.uD,DPR);
  g.vertexAttribPointer(0,2,g.FLOAT,false,stride*4,0);g.vertexAttribPointer(1,stride-2,g.FLOAT,false,stride*4,8);}
function flush(b,P,stride,mode){if(!b.n)return;const g=GL;g.bufferData(g.ARRAY_BUFFER,b.a.subarray(0,b.n),g.DYNAMIC_DRAW);use(P,stride);g.drawArrays(mode,0,b.n/stride);b.n=0;}
function gLine(x1,y1,x2,y2,a,w){const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1,h=(w||.9)*.5,nx=-dy/l*h,ny=dx/l*h;gQuad(x1+nx,y1+ny,x2+nx,y2+ny,x2-nx,y2-ny,x1-nx,y1-ny,a,0);}
function gQuad(x1,y1,x2,y2,x3,y3,x4,y4,a,c){qT.p4(x1,y1,a,c);qT.p4(x2,y2,a,c);qT.p4(x3,y3,a,c);qT.p4(x1,y1,a,c);qT.p4(x3,y3,a,c);qT.p4(x4,y4,a,c);}
function gSprite(s,ox,oy,k,rot,a,u0,u1,v1){const c=Math.cos(rot)*k,sn=Math.sin(rot)*k,X0=s.x,Y0=s.y,X1=s.x+s.w,Y1=s.y+s.h;
  const ax=ox+X0*c-Y0*sn,ay=oy+X0*sn+Y0*c,bx=ox+X1*c-Y0*sn,by=oy+X1*sn+Y0*c,cx2=ox+X1*c-Y1*sn,cy2=oy+X1*sn+Y1*c,dx=ox+X0*c-Y1*sn,dy=oy+X0*sn+Y1*c;
  bQ.p5(ax,ay,u0,0,a);bQ.p5(bx,by,u1,0,a);bQ.p5(cx2,cy2,u1,v1,a);bQ.p5(ax,ay,u0,0,a);bQ.p5(cx2,cy2,u1,v1,a);bQ.p5(dx,dy,u0,v1,a);}
function orgScale(o){let k=o.scale*S*o.grow;if(o.def&&o.def.key==='experiences'){const ph=(T*.32+o.ph)%1;k*=ph<.85?.92+.16*(ph/.85):1.08-.16*((ph-.85)/.15);}return k;}
function drawGL(){const g=GL,intro=phase===2?1:cl((T-5)/1.6),wall=10*S+2,any=hovered||selected;
  g.viewport(0,0,glc.width,glc.height);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);
  // shading hatch, microtubules
  const NM=Math.round(N*memK),M0=N*3/4|0;
  for(let i=0;i<N;i++){const w=Math.cos(i/N*TAU-.85);if(w<=.1)continue;const r=mem[i]-wall-2,x=cx+cosA[i]*r,y=cy+sinA[i]*r,L=(8+34*w*w)*S*(.7+.3*((i*7)%5)/4);gLine(x,y,x-L*.72,y-L*.69,.34*intro);}
  const c=orgs[5];for(let k=0;k<2;k++){let px=0,py=0;for(let i=0;i<=72;i++){const a=i/72*TAU,r=wavR(a,T,k)*S,x=cx+c.x+Math.cos(a)*r,y=cy+c.y+Math.sin(a)*r;if(i)gLine(px,py,x,y,(k?.26:.6)*c.appear,k?.9:1.3);px=x;py=y;}}
  flush(qT,PF,4,g.TRIANGLES);
  for(let i=0;i<gran.length;i++){const p=gran[i];bP.p4(cx+p.x,cy+p.y,.5*intro,p.s*1.7);}
  flush(bP,PP,4,g.POINTS);
  // ribosomes and vesicles
  if(atlasTex){for(let i=0;i<ribo.length;i++){const p=ribo[i],s=riboSpr[p.k];gSprite(s,cx+p.x,cy+p.y,S,0,intro,s.u0,s.u1,s.v1);}
    for(let i=0;i<vesicles.length;i++){const v=vesicles[i],a=(v.fused?Math.max(0,2-v.fused):1)*v.born,z=S*(v.fused?1+(v.fused-1)*.5:.6+.4*v.born);gSprite(vesSpr,cx+v.x,cy+v.y,z,0,a,vesSpr.u0,vesSpr.u1,vesSpr.v1);}
    g.bindTexture(g.TEXTURE_2D,atlasTex);flush(bQ,PT,5,g.TRIANGLES);}
  // membrane: a cut wall
  for(let q=0;q<NM;q++){const i=(M0+q)%N,j=(i+1)%N,r=mem[i],r2=mem[j],c1=cosA[i],s1=sinA[i],c2=cosA[j],s2=sinA[j];
    gQuad(cx+c1*r,cy+s1*r,cx+c2*r2,cy+s2*r2,cx+c2*(r2-wall),cy+s2*(r2-wall),cx+c1*(r-wall),cy+s1*(r-wall),1,1);
    gQuad(cx+c1*(r+.8),cy+s1*(r+.8),cx+c2*(r2+.8),cy+s2*(r2+.8),cx+c2*(r2-.8),cy+s2*(r2-.8),cx+c1*(r-.8),cy+s1*(r-.8),1,0);
    gQuad(cx+c1*(r-wall+.55),cy+s1*(r-wall+.55),cx+c2*(r2-wall+.55),cy+s2*(r2-wall+.55),cx+c2*(r2-wall-.55),cy+s2*(r2-wall-.55),cx+c1*(r-wall-.55),cy+s1*(r-wall-.55),1,0);
    if(i%2===0)gLine(cx+c1*(r-2),cy+s1*(r-2),cx+c1*(r-wall+2),cy+s1*(r-wall+2),.5);}
  flush(qT,PF,4,g.TRIANGLES);
  // organelles, the active one last
  for(let pass=0;pass<2;pass++)for(let i=0;i<orgs.length;i++){const o=orgs[i],top=o===hovered||o===selected||o.drag;if((pass===1)!==top||!o.spr||!o.tex||o.appear<=0)continue;
    const s=o.spr,a=o.appear*(top||!any?1:.45);gSprite(s,cx+o.x,cy+o.y,orgScale(o),o.rot,a,0,1,1);g.bindTexture(g.TEXTURE_2D,o.tex);flush(bQ,PT,5,g.TRIANGLES);}
  // their moving contents
  for(let i=0;i<inter.length;i++){const o=inter[i];if(o.appear>0&&o.spr)live(o,o.appear*((o===hovered||o===selected||o.drag)||!any?1:.45));}
  flush(qT,PF,4,g.TRIANGLES);flush(bP,PP,4,g.POINTS);}

/* ================= theme, sizing, sprites ================= */
function readTheme(){const cs=getComputedStyle(document.documentElement),g=n=>cs.getPropertyValue(n).trim();
  INK=g('--ink')||INK;MUTED=g('--muted')||MUTED;BG=g('--bg')||BG;PAPER=g('--paper')||PAPER;WASH=g('--wash')||WASH;
  const m=BG.match(/[0-9a-f]{2}/i);DARK=m?parseInt(m[0],16)<128:false;const k=INK+BG+PAPER,ch=k!==themeKey;themeKey=k;return ch;}
let queue=[],themeKey='',builds=0,sprS=0,lastBuild=0;
function buildSprites(){const k=S*baseDPR();builds++;sprS=S;queue=orgs.slice();
  riboSpr=riboSc.map(s=>render(s,k*1.2));vesSpr=render(vesSc,k);if(GL){inkRGB=hexRGB(INK);paperRGB=hexRGB(PAPER);buildAtlas();}}
let padT=70,padB=80,introCv=true,resScale=1,cx=0,cy=0,ccx=0,ccy=0,rzT=0,labW=0;
function baseDPR(){const d=window.devicePixelRatio||1;return Math.min(d,innerWidth*innerHeight*4>4.2e6?1.5:2);}
function resize(){
  DPR=baseDPR()*resScale;W=innerWidth;H=innerHeight;
  layout=W/H>1.05?'sides':'ends';
  // keep the cell and its labels clear of the logo and the corner text
  {const q=s=>{const e=document.querySelector(s),r=e&&e.getBoundingClientRect();return r&&r.height?r:null},a=q('.tl'),b=q('.bl'),c=q('.br'),d=q('.tr');
   padT=a?a.bottom:70;padB=H-Math.min(b?b.top:H,c?c.top:H,d&&d.top>H/2?d.top:H);}
  if(layout==='sides'){baseR=Math.max(90,Math.min(H*.47,W*.34,W/2-262,(W/2-182)/1.14,(H-padT-12)/2.06));}
  else{baseR=Math.max(70,Math.min(W*.45,H*.3,((H-padT-padB-8)/2-66)/1.16));}
  const nS=baseR/300*(layout==='ends'?.82:.74);const changed=Math.abs(nS-S)>.01;S=nS;
  ccx=W/2;ccy=layout==='ends'?padT+6+(H-padT-padB-12)/2:Math.max(H*.52,padT+8+baseR*1.03);if(!cx){cx=ccx;cy=ccy;}
  // the canvas only covers the cell, so little has to be redrawn each frame
  cvS=introCv?Math.ceil(Math.max(W,H)*1.06):Math.ceil(2*(1.48*baseR+44));cvL=Math.round(ccx-cvS/2);cvT=Math.round(ccy-cvS/2);
  const tc=GL?glc:cv;tc.style.left=cvL+'px';tc.style.top=cvT+'px';tc.style.width=tc.style.height=cvS+'px';const px=Math.round(cvS*DPR);if(tc.width!==px){tc.width=tc.height=px;}
  $('bar').style.setProperty('--bar',Math.round(baseR*.28)+'px');labW=0;
  return changed;}
readTheme();if(location.hash!=='#2d')initGL();if(GL)cv.style.display='none';else glc.style.display='none';resize();buildSprites();
glc.addEventListener('webglcontextlost',e=>{e.preventDefault();},false);glc.addEventListener('webglcontextrestored',()=>{GL=null;atlasTex=null;for(const o of orgs)o.tex=null;if(initGL())buildSprites();},false);
addEventListener('resize',()=>{if(innerWidth===W&&innerHeight===H)return;resize();clearTimeout(rzT);rzT=setTimeout(()=>{if(Math.abs(S/sprS-1)>.06)buildSprites();},700);},{passive:true});
const retheme=()=>{if(readTheme())buildSprites();};
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',retheme);
new MutationObserver(retheme).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});

/* ================= membrane ================= */
const N=240,mem=new Float32Array(N),cosA=new Float32Array(N),sinA=new Float32Array(N);
for(let i=0;i<N;i++){cosA[i]=Math.cos(i/N*TAU);sinA[i]=Math.sin(i/N*TAU);}
seed=7;
const modes=[[2,.05,rr(0,TAU),.23],[3,.045,rr(0,TAU),-.31],[4,.032,rr(0,TAU),.41],[5,.026,rr(0,TAU),-.53],[7,.016,rr(0,TAU),.7],[9,.01,rr(0,TAU),-.9],[12,.006,rr(0,TAU),1.1]];
const pods=[],ripples=[];const pointerPod={a:0,amp:0,sig:.32},dragPod={a:0,amp:0,sig:.28};
function wrap(a){a%=TAU;if(a>Math.PI)a-=TAU;if(a<-Math.PI)a+=TAU;return a;}
function bump(a,p){if(p.amp===0)return 0;const d=wrap(a-p.a);return p.amp*Math.exp(-d*d/(2*p.sig*p.sig));}
function radiusAt(a,t){let r=1;for(let m=0;m<modes.length;m++){const q=modes[m];r+=q[1]*Math.sin(q[0]*a+q[2]+q[3]*t);}
  if(!reduce)r+=.018*Math.sin(t*1.7)+.013*Math.sin(3*a-t*1.25);
  let R=baseR*r+bump(a,pointerPod)+bump(a,dragPod);for(let i=0;i<pods.length;i++)R+=bump(a,pods[i]);for(let i=0;i<ripples.length;i++)R+=bump(a,ripples[i]);
  // Compress the last part of each reach before the membrane meets a label or screen edge.
  const x=Math.cos(a),y=Math.sin(a);
  const sideSpace=layout==='sides'?Math.min(baseR+94,W/2-156):W/2-8;
  const verticalSpace=layout==='ends'?baseR*1.16+15:H/2-(y<0?padT+8:12);
  const horizontalLimit=(Math.max(sideSpace,baseR*.94)-Math.sign(x)*(cx-ccx))/Math.max(.001,Math.abs(x));
  const verticalLimit=(verticalSpace-Math.sign(y)*(cy-(layout==='ends'?ccy:H/2)))/Math.max(.001,Math.abs(y));
  const limit=Math.min(horizontalLimit,verticalLimit,cvS/2-Math.hypot(cx-ccx,cy-ccy)-8);
  const cushion=baseR*.16;
  if(R<=limit-cushion)return R;
  return limit-cushion*Math.exp((limit-cushion-R)/cushion);
}
function memR(a){let f=((a%TAU)+TAU)%TAU/TAU*N;const i=f|0;f-=i;return mem[i%N]*(1-f)+mem[(i+1)%N]*f;}

/* ================= particles ================= */
const ribo=[],gran=[],vesicles=[];
(function place(){
  for(const o of orgs){if(o.def){o.x=o.def.home[0]*baseR;o.y=o.def.home[1]*baseR;}else{const a=rr(0,TAU),q=Math.sqrt(rr(.06,.78))*baseR;o.x=Math.cos(a)*q;o.y=Math.sin(a)*q;}}
  const nr=coarse?60:96,ng=coarse?180:320;
  for(let i=0;i<nr;i++){const a=rr(0,TAU),q=Math.sqrt(rnd())*baseR*.86;ribo.push({x:Math.cos(a)*q,y:Math.sin(a)*q,vx:0,vy:0,k:i%3});}
  for(let i=0;i<ng;i++){const a=rr(0,TAU),q=Math.sqrt(rnd())*baseR*.9;gran.push({x:Math.cos(a)*q,y:Math.sin(a)*q,vx:0,vy:0,s:rr(.7,1.5)});}
})();
function wavR(a,T,k){return (k?66:54)*(1+.085*Math.sin(6*a+T*(k?-.7:.9))+.05*Math.sin(9*a-T*(k?.5:1.3)+k*2)+.035*Math.sin(3*a+T*.4));}

/* ================= pointer ================= */
const ptr={x:-1e4,y:-1e4,active:false,down:false,downT:0,moved:0,target:null,vx:0,vy:0};
let hovered=null,selected=null;
const current={x:0,y:0,dx:0,dy:0};
function sendWave(angle,strength){
  if(reduce||ripples.length>6)return;
  for(const direction of [-1,1]){
    ripples.push({a:angle,amp:strength*baseR,sig:.14,life:1,speed:direction*2.3});
  }
}
function local(e){return [e.clientX,e.clientY];}
function onBody(o,x,y){return Math.hypot(x-cx-o.x,y-cy-o.y)<o.rad*S*o.scale*.9+(coarse?12:3);}
function pick(x,y){let best=null,bd=1e9;
  for(const o of inter){const d=Math.hypot(x-cx-o.x,y-cy-o.y);if(onBody(o,x,y)&&d<bd){bd=d;best=o;}}
  return best;}
hit.addEventListener('pointerdown',e=>{const [x,y]=local(e);ptr.x=x;ptr.y=y;ptr.down=true;ptr.active=true;ptr.downT=performance.now();ptr.moved=0;ptr.vx=ptr.vy=0;
  const o=pick(x,y);ptr.target=o;if(o&&onBody(o,x,y)){o.drag=true;o.gx=o.x-(x-cx);o.gy=o.y-(y-cy);hit.classList.add('grabbing');}
  try{hit.setPointerCapture(e.pointerId)}catch(_){ } poke(x,y);hideHint();});
hit.addEventListener('pointermove',e=>{const [x,y]=local(e);if(ptr.active&&!reduce){
    current.dx+=x-ptr.x;
    current.dy+=y-ptr.y;
    const wasInside=Math.hypot(ptr.x-cx,ptr.y-cy)<memR(Math.atan2(ptr.y-cy,ptr.x-cx));
    const angle=Math.atan2(y-cy,x-cx);
    if(wasInside!==(Math.hypot(x-cx,y-cy)<memR(angle)))sendWave(angle,.042);
  }
  ptr.vx=x-ptr.x;ptr.vy=y-ptr.y;if(ptr.down)ptr.moved+=Math.hypot(ptr.vx,ptr.vy);ptr.x=x;ptr.y=y;ptr.active=true;
  if(!ptr.down&&!coarse){const h=pick(x,y);if(h!==hovered){hovered=h;hit.className=h?'point':'';}}},{passive:true});
function up(){if(!ptr.down)return;ptr.down=false;const o=ptr.target;hit.classList.remove('grabbing');
  if(o){o.drag=false;const sp=Math.hypot(o.vx,o.vy);if(sp>900){o.vx*=900/sp;o.vy*=900/sp;}}
  if(ptr.moved<10&&performance.now()-ptr.downT<500){if(o)select(o);else if(selected)select(null);}
  if(coarse){ptr.active=false;hovered=null;ptr.x=-1e4;ptr.y=-1e4;}}
hit.addEventListener('pointerup',up);hit.addEventListener('pointercancel',up);
hit.addEventListener('pointerleave',()=>{if(!ptr.down){ptr.active=false;hovered=null;ptr.x=-1e4;ptr.y=-1e4;}});
function poke(x,y){const a=Math.atan2(y-cy,x-cx),d=Math.hypot(x-cx,y-cy),R=memR(a);
  if(d<R+baseR*.5)sendWave(a,.075);
  for(const g of gran){const dx=g.x+cx-x,dy=g.y+cy-y,q=dx*dx+dy*dy;if(q<9000){const s=Math.sqrt(q)+1,f=60/(s+20);g.vx+=dx/s*f;g.vy+=dy/s*f;}}}

/* ================= card ================= */
const card=$('card');
function select(o){if(o&&o.def&&o.def.key==='contact'){openContact();return;}selected=o;
  if(!o){card.classList.remove('on');card.setAttribute('aria-hidden','true');return;}
  const d=o.def;$('c-latin').textContent=d.latin;$('c-title').textContent=d.title;$('c-text').textContent=d.text;$('c-meta1').textContent=d.m1;$('c-meta2').textContent=d.m2;
  const c=$('c-contact');if(d.contact){c.innerHTML=d.contact;c.hidden=false;}else c.hidden=true;
  $('c-strip').innerHTML=d.img.map(n=>'<img src="img/'+n+'.webp" alt="" decoding="async" width="720" height="480">').join('');
  $('c-enter').hidden=d.key==='contact';
  card.classList.add('on');card.setAttribute('aria-hidden','false');}
$('c-close').addEventListener('click',()=>select(null));
const contactSel={def:SECTIONS.find(d=>d.key==='contact')};$('contactBtn').addEventListener('click',()=>openContact());
addEventListener('keydown',e=>{if(e.key==='Escape')select(null);});
const NS='http://www.w3.org/2000/svg';
inter.forEach(o=>{const b=document.createElement('button');b.type='button';b.className='lab';b.innerHTML='<b></b><i></i>';b.firstChild.textContent=o.def.label;b.lastChild.textContent=o.def.latin;
  b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hovered=o;});b.addEventListener('pointerleave',()=>{if(hovered===o)hovered=null;});
  b.addEventListener('focus',()=>{hovered=o;});b.addEventListener('blur',()=>{if(hovered===o)hovered=null;});b.addEventListener('click',()=>{select(selected===o?null:o);hideHint();});
  $('labs').appendChild(b);o.lab=b;o.ln=document.createElementNS(NS,'line');o.dt=document.createElementNS(NS,'circle');o.dt.setAttribute('r','2');lead.appendChild(o.ln);lead.appendChild(o.dt);o.cls='';});
let hintShown=true;function hideHint(){if(!hintShown)return;hintShown=false;setTimeout(()=>{$('hint').style.opacity=0;},2400);}
setTimeout(hideHint,9000);

/* ================= simulation ================= */
let T=0,vesT=5,phase=0,memK=0;const IEND=6.8,eo=k=>1-Math.pow(1-k,3),cl=k=>k<0?0:k>1?1:k;
let fx=0,fy=0,flowX=0,flowY=0;
function field(x,y){const u=x/baseR,v=y/baseR,w=1-u*u-v*v;fx=Math.sin(v*3.1+T*.35)*7-v*9+flowX*w;fy=Math.cos(u*2.7-T*.3)*7+u*9+flowY*w;}
function step(dt){
  T+=dt;const sp=reduce?.3:1;
  const pa=ptr.active&&ptr.x>-1e3;
  const follow=pa&&!reduce&&!selected&&!ptr.down&&!hovered;
  const dx=ptr.x-ccx,dy=ptr.y-ccy;
  const distance=Math.max(1,Math.hypot(dx,dy));
  const reach=follow?Math.min(distance*.16,baseR*.14):0;
  const ease=1-Math.exp(-dt*(follow?4.5:2.8));
  if(!ptr.down&&!hovered){
    cx+=(ccx+dx/distance*reach-cx)*ease;
    cy+=(ccy+dy/distance*reach-cy)*ease;
  }
  // Integrate motion once per frame so the wake is independent of mouse polling rate.
  const speedLimit=Math.max(dt,Math.hypot(current.dx,current.dy)/1300);
  const blend=1-Math.exp(-dt*8);
  current.x+=((pa?current.dx/speedLimit:0)-current.x)*blend;
  current.y+=((pa?current.dy/speedLimit:0)-current.y)*blend;
  current.dx=current.dy=0;
  let target=0;
  if(pa&&!reduce&&!selected){
    const angle=Math.atan2(ptr.y-cy,ptr.x-cx);
    const range=Math.hypot(ptr.x-cx,ptr.y-cy)/baseR;
    const edge=cl((range-.24)/.85);
    const room=layout==='sides'?Math.abs(Math.cos(angle)):Math.abs(Math.sin(angle));
    target=baseR*edge*(.13+.17*room)*(ptr.down ? .45 : 1);
    pointerPod.a+=wrap(angle-pointerPod.a)*(1-Math.exp(-dt*10));
    pointerPod.sig=.42-.16*edge;
  }
  pointerPod.amp+=(target-pointerPod.amp)*(1-Math.exp(-dt*(target>pointerPod.amp?7:3.6)));
  if(pointerPod.amp<.01)pointerPod.amp=0;
  if(pods.length<2&&Math.random()<dt*.25)pods.push({a:Math.random()*TAU-Math.PI,amp:0,target:(.07+Math.random()*.07)*baseR,sig:.22+Math.random()*.16,life:5+Math.random()*4,age:0});
  for(let i=pods.length-1;i>=0;i--){const p=pods[i];p.age+=dt*sp;const k=p.age<p.life*.4?p.age/(p.life*.4):Math.max(0,1-(p.age-p.life*.4)/(p.life*.6));
    p.amp=p.target*(.5-.5*Math.cos(Math.PI*k));if(p.age>p.life)pods.splice(i,1);}
  for(let i=ripples.length-1;i>=0;i--){const r=ripples[i];r.life-=dt*1.15;
    if(r.speed)r.a+=r.speed*dt;
    r.amp*=Math.exp(-dt*3.5);r.sig+=dt*.12;if(r.life<=0)ripples.splice(i,1);}
  const tt=T*sp;for(let i=0;i<N;i++)mem[i]=radiusAt(i/N*TAU,tt);
  let best=pointerPod;for(let i=0;i<pods.length;i++)if(pods[i].amp>best.amp)best=pods[i];
  const fs=best.amp/baseR;flowX=Math.cos(best.a)*fs*26;flowY=Math.sin(best.a)*fs*26;
  const pxl=pa?ptr.x-cx:-1e5,pyl=pa?ptr.y-cy:-1e5;let dragAmp=0;
  for(let n=0;n<orgs.length;n++){const o=orgs[n],r=o.rad*S*o.scale;const fly=phase===1&&T<(n?1.9+n*.07+2:2.7);
    if(fly){}else if(o.drag){let nx=pxl+o.gx,ny=pyl+o.gy;const dd=Math.hypot(nx,ny),mx=memR(Math.atan2(ny,nx))+baseR*.12;if(dd>mx){nx*=mx/dd;ny*=mx/dd;}o.vx=(nx-o.x)/dt*.5;o.vy=(ny-o.y)/dt*.5;o.x=nx;o.y=ny;}
    else{field(o.x,o.y);o.vx+=(fx*.35-o.vx)*dt*.6;o.vy+=(fy*.35-o.vy)*dt*.6;
      if(o.def){o.vx+=(o.def.home[0]*baseR-o.x)*dt*.06;o.vy+=(o.def.home[1]*baseR-o.y)*dt*.06;}
      const dx=o.x-pxl,dy=o.y-pyl,d=Math.hypot(dx,dy),inf=r+100*S+30;
      if(!reduce&&d<inf&&o!==hovered&&o!==selected){
        const drift=(1-d/inf)*(o.def ? .65 : 1.6)*dt;
        o.vx+=current.x*drift;
        o.vy+=current.y*drift;
      }
      if(d<inf&&o!==hovered&&o!==selected&&d>0){const f=(1-d/inf)*(ptr.down?520:240);o.vx+=dx/d*f*dt;o.vy+=dy/d*f*dt;}
      const dm=Math.pow(.35,dt);o.vx*=dm;o.vy*=dm;}
    if(!fly)for(let m=0;m<orgs.length;m++){if(m===n)continue;const q=orgs[m],dx=o.x-q.x,dy=o.y-q.y,d=Math.hypot(dx,dy)||.01,mm=(o.rad*o.scale+q.rad*q.scale)*S*.86+4;
      if(d<mm){const f=(mm-d)/mm*(o.drag?40:280);o.vx+=dx/d*f*dt;o.vy+=dy/d*f*dt;}}
    if(!o.drag&&!fly){o.x+=o.vx*dt;o.y+=o.vy*dt;}
    const a=Math.atan2(o.y,o.x),d=Math.hypot(o.x,o.y),lim=memR(a)-r*.9-14*S;
    if(d>lim&&!fly){if(o.drag){dragAmp=Math.max(dragAmp,Math.min(baseR*.5,d-lim));dragPod.a=a;}
      else{const k=lim/d,e=Math.min(1,dt*6);o.x+=(o.x*k-o.x)*e;o.y+=(o.y*k-o.y)*e;o.vx*=.9;o.vy*=.9;}}
    const hv=(o===hovered||o.drag)?1:0;o.hover+=(hv-o.hover)*Math.min(1,dt*8);o.sel+=((o===selected?1:0)-o.sel)*Math.min(1,dt*6);
    o.scale=1+(reduce ? .1 : .18)*o.hover+.06*o.sel;o.rot=(.1*Math.sin(T*.4*sp+o.ph)+.05*Math.sin(T*.23*sp+o.ph*2))+Math.max(-.25,Math.min(.25,o.vx*.0016));
    if(phase===1){const d=n?1.9+n*.07:1.5,k=cl((T-d)/(n?2:1.2)),e=n?1-Math.pow(1-k,4):eo(k);o.appear=n?cl((T-d)/.5):cl((T-d)/.8);o.grow=n?.3+.7*e:.3+.7*e;
      if(k<1){const sg=n%2?1:-1,at=Math.atan2(o.ty0,o.tx0),rt=Math.hypot(o.tx0,o.ty0),Rs=n?.62*Math.hypot(W,H):0,a=at+(1-e)*1.25*sg+(o.ph-Math.PI)*.2*(1-e),R=Rs+(rt-Rs)*e;o.x=Math.cos(a)*R;o.y=Math.sin(a)*R;o.vx=o.vy=0;if(n)o.rot+=(1-e)*2.6*sg;}}
    else{o.appear=1;o.grow=1;}}
  if(phase===1){const mk2=cl((T-4.3)/1.9);memK=mk2*mk2*(3-2*mk2);if(T>IEND){phase=2;memK=1;lead.style.opacity='';document.documentElement.classList.remove('form');introCv=false;resize();fAcc=0;fN=0;}}
  dragPod.amp+=(dragAmp-dragPod.amp)*Math.min(1,dt*(dragAmp>dragPod.amp?10:2.4));if(dragPod.amp<.01)dragPod.amp=0;
  const fR=105*S+30,gR=90*S+24;
  function stir(p,range,strength){
    const dx=p.x-pxl,dy=p.y-pyl,q=dx*dx+dy*dy;
    if(q>=range*range)return;
    const d=Math.sqrt(q)||1;
    const falloff=1-d/range;
    const push=falloff*strength/d;
    const swirl=(dx*current.y-dy*current.x)/(range*range)*3;
    p.vx+=(dx*push+(current.x*3-dy*swirl)*falloff)*dt;
    p.vy+=(dy*push+(current.y*3+dx*swirl)*falloff)*dt;
  }
  for(let i=0;i<ribo.length;i++){const p=ribo[i];field(p.x,p.y);p.vx+=(fx-p.vx)*dt*.8;p.vy+=(fy-p.vy)*dt*.8;
    stir(p,fR,900);
    p.x+=p.vx*dt;p.y+=p.vy*dt;const d=Math.hypot(p.x,p.y);if(d>baseR*.7){const lim=memR(Math.atan2(p.y,p.x))-16*S;if(d>lim){p.x*=lim/d;p.y*=lim/d;p.vx*=-.3;p.vy*=-.3;}}}
  for(let i=0;i<gran.length;i++){const p=gran[i];field(p.x,p.y);p.vx+=(fx*1.3+(Math.random()-.5)*60-p.vx)*dt*1.2;p.vy+=(fy*1.3+(Math.random()-.5)*60-p.vy)*dt*1.2;
    stir(p,gR,700);
    p.x+=p.vx*dt;p.y+=p.vy*dt;const d=Math.hypot(p.x,p.y);if(d>baseR*.7){const lim=memR(Math.atan2(p.y,p.x))-13*S;if(d>lim){p.x*=lim/d;p.y*=lim/d;p.vx*=-.3;p.vy*=-.3;}}}
  vesT-=dt;const golgi=orgs[2];
  if(vesT<=0&&vesicles.length<5){vesT=1.6+Math.random()*1.8;const a=Math.atan2(golgi.y,golgi.x)+(Math.random()-.5)*1.8;vesicles.push({x:golgi.x+(Math.random()-.5)*40*S,y:golgi.y+(Math.random()-.5)*30*S,a,sp:26+Math.random()*14,fused:0,born:0});}
  for(let i=vesicles.length-1;i>=0;i--){const v=vesicles[i];v.born=Math.min(1,v.born+dt*2);
    if(!v.fused){const R=memR(v.a)-14*S,tx2=Math.cos(v.a)*R,ty2=Math.sin(v.a)*R,dx=tx2-v.x,dy=ty2-v.y,d=Math.hypot(dx,dy)||1;v.x+=dx/d*v.sp*S*dt;v.y+=dy/d*v.sp*S*dt;
      if(d<3){v.fused=1;if(ripples.length<6)ripples.push({a:v.a,amp:7*S,sig:.07,life:1});}}
    else{v.fused+=dt*2.2;if(v.fused>2)vesicles.splice(i,1);}}
}

/* ================= drawing ================= */
function memPath(off){ctx.beginPath();for(let i=0;i<=N;i++){const k=i%N,r=mem[k]-off,x=cx+cosA[k]*r,y=cy+sinA[k]*r,k2=(i+1)%N,r2=mem[k2]-off,mx=(x+cx+cosA[k2]*r2)/2,my=(y+cy+sinA[k2]*r2)/2;
    if(i===0)ctx.moveTo(mx,my);else ctx.quadraticCurveTo(x,y,mx,my);}ctx.closePath();}
function drawCell(){const wall=10*S+2; // the membrane, drawn as a cut wall
  ctx.globalAlpha=1;memPath(wall*.5);ctx.strokeStyle=PAPER;ctx.lineWidth=wall;ctx.stroke();
  ctx.strokeStyle=INK;ctx.lineWidth=1.5;memPath(0);ctx.stroke();ctx.lineWidth=1;memPath(wall);ctx.stroke();
  ctx.lineWidth=.7;ctx.globalAlpha=.4;ctx.beginPath();
  for(let i=0;i<N;i++){const r=mem[i];ctx.moveTo(cx+cosA[i]*(r-2),cy+sinA[i]*(r-2));ctx.lineTo(cx+cosA[i]*(r-wall+2),cy+sinA[i]*(r-wall+2));}ctx.stroke();ctx.globalAlpha=1;}
function drawShade(g){const wall=10*S+2;g.strokeStyle=INK;g.globalAlpha=.28;g.lineWidth=.6;g.beginPath();
  for(let i=0;i<N;i++){const w=Math.cos(i/N*TAU-.85);if(w<=.1)continue;const r=mem[i]-wall-2,x=cx+cosA[i]*r,y=cy+sinA[i]*r,L=(8+34*w*w)*S*(.7+.3*((i*7)%5)/4);g.moveTo(x,y);g.lineTo(x-L*.72,y-L*.69);}
  g.stroke();g.globalAlpha=1;}

let EK=1,EC=1,ES=0,EX=0,EY=0,EA=1,E2=null;
function eDot(mx,my,r,a){ // model-space point inside an organelle
  if(GL)bP.p4(EX+mx*EC-my*ES,EY+mx*ES+my*EC,a*EA,r*2.3*EK);
  else{E2.globalAlpha=a;E2.beginPath();E2.arc(mx,my,r,0,TAU);E2.fill();}}
function eLine(x1,y1,x2,y2,a){
  if(GL)gLine(EX+x1*EC-y1*ES,EY+x1*ES+y1*EC,EX+x2*EC-y2*ES,EY+x2*ES+y2*EC,a*EA);
  else{E2.globalAlpha=a;E2.beginPath();E2.moveTo(x1,y1);E2.lineTo(x2,y2);E2.stroke();}}
function live(o,alpha){ // the moving contents seen through each cut
  const sp=o.spr;
  if(GL){const k=orgScale(o);EK=k;EC=Math.cos(o.rot)*k;ES=Math.sin(o.rot)*k;EX=cx+o.x;EY=cy+o.y;EA=alpha;}
  else{E2=sp.lg;if(!E2)return;E2.clearRect(sp.x,sp.y,sp.w,sp.h);E2.fillStyle=INK;E2.strokeStyle=INK;E2.lineWidth=.9;}
  const k=o.def.key,t=T*(reduce?.3:1),V=o.sc.view;
  if(k==='studio'){for(let i=0;i<7;i++){const p=(t*.11+i/7)%1,a=.25+i*.19,q=22+p*54,dx=Math.cos(a)*.75,dz=Math.sin(a)*.75,dy=.25+.35*Math.sin(i*2.1);
      const v=V(2+dx*q,-6+dy*q,2+dz*q);eDot(v[0],-v[1],1.7*(1-.4*p),.85);}
    for(let i=0;i<3;i++){let px=0,py=0;for(let s2=0;s2<=10;s2++){const u=s2/10,v=V(8+u*26*Math.cos(i*.5+.3),4+i*7+Math.sin(u*9+t*1.6+i*2)*3.2,8+u*26*Math.sin(i*.5+.3));if(s2>0)eLine(px,py,v[0],-v[1],.8);px=v[0];py=-v[1];}}}
  else if(k==='sets'){const C=MITO.pts,n=C.length;for(let i=0;i<14;i++){const p=((t*.035+i/14)%1)*(n-1),j=p|0,f=p-j,a=C[j],b=C[Math.min(n-1,j+1)],v=V(a[0]+(b[0]-a[0])*f,7.4,a[1]+(b[1]-a[1])*f);eDot(v[0],-v[1],1.15,.95);}
    for(let i=0;i<10;i++){const p=(t*.05+i*.1)%1,x=-58+p*116,z=9*Math.sin(p*30+i*2.4),v=V(x,MITO.floor(x,z)+1.5,z);eDot(v[0],-v[1],.9,.6);}}
  else if(k==='architecture'){for(let s2=0;s2<5;s2++){const y0=(s2-2)*13.5,a=52-Math.abs(s2-2)*6-(s2===4?5:0);for(let i=0;i<3;i++){const p=(t*.09*(s2%2?1:-1)+i/3+s2*.13+10)%1,x=(p*2-1)*a*.8,v=V(x,y0+13*(x/a)*(x/a),3.5);eDot(v[0],-v[1],1.3,.85);}}}
  else if(k==='renders'){const C=ER.pts,n=C.length;for(let i=0;i<10;i++){const p=((t*.045+i/10)%1)*(n-1),j=p|0,f=p-j,a=C[j],b=C[Math.min(n-1,j+1)],v=V(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f+5*Math.sin(ER.Z*.07),ER.Z+.5);eDot(v[0],-v[1],1.25,.9);}}
  else if(k==='experiences'){for(let i=0;i<VAC.dirs.length;i++){const d=VAC.dirs[i],p=(t*.22+i*.37)%1,q=30+26*(1-p),v=V(d[0]*q,d[1]*q,d[2]*q);eDot(v[0],-v[1],1.3,.8);}
    const v=V(7,2,7);for(let i=0;i<2;i++){const p=(t*.32+i*.5)%1,rx=3+p*13,ry=2+p*8;let px=0,py=0;for(let s2=0;s2<=14;s2++){const an=s2/14*TAU,x=v[0]+Math.cos(an)*rx,y=-v[1]+Math.sin(an)*ry;if(s2>0)eLine(px,py,x,y,.6*(1-p));px=x;py=y;}}}
}
function drawOrg(o,dim,z){const s=o.spr;if(!s)return;
  let k=o.scale*S/s.S;if(o.def&&o.def.key==='experiences'){const ph=(T*.32+o.ph)%1;k*=ph<.85?.92+.16*(ph/.85):1.08-.16*((ph-.85)/.15);}
  const st=s.el.style;st.transform='translate3d('+(cx+o.x+s.x*s.S).toFixed(2)+'px,'+(cy+o.y+s.y*s.S).toFixed(2)+'px,0) rotate('+o.rot.toFixed(4)+'rad) scale('+k.toFixed(4)+')';
  const op=Math.round(o.appear*dim*50)/50;if(op!==o.op){o.op=op;st.opacity=op;}if(z!==o.z){o.z=z;st.zIndex=z;}
  if(o.inter&&o.appear>0&&bench!==2)live(o,1);}

let labelTick=0;const srt=inter.map((_,i)=>i),half=Math.ceil(inter.length/2);
function layoutLabels(){
  if(!labW){labW=1;for(const o of inter)o.w=o.lab.offsetWidth;}
  if(layout==='sides'){srt.sort((a,b)=>inter[a].x-inter[b].x);
    for(let g=0;g<2;g++){const grp=(g?srt.slice(inter.length-half):srt.slice(0,inter.length-half)).sort((a,b)=>inter[a].y-inter[b].y),side=g?1:-1;const ys=grp.map(i=>cy+inter[i].y*1.1),gap=58;
      for(let it=0;it<4;it++)for(let i=1;i<ys.length;i++)if(ys[i]-ys[i-1]<gap){const m=(ys[i]+ys[i-1])/2;ys[i-1]=m-gap/2;ys[i]=m+gap/2;}
      grp.forEach((i,n)=>{const o=inter[i];o.side=side;const hi=H-padB-32,lo=Math.min(Math.max(96,padT+34),hi);o.ty=Math.max(lo,Math.min(hi,ys[n]));o.tx=ccx+side*Math.min(Math.max(baseR*1.14+30,baseR+110),W/2-o.w-8);});}}
  else{srt.sort((a,b)=>inter[a].y-inter[b].y);
    for(let g=0;g<2;g++){const grp=(g?srt.slice(inter.length-half):srt.slice(0,inter.length-half)).sort((a,b)=>inter[a].x-inter[b].x),side=g?1:-1;const xs=grp.length===3?[W*.23,W*.5,W*.77]:[W*.3,W*.7];
      grp.forEach((i,n)=>{const o=inter[i];o.side=side*2;o.tx=Math.max(o.w/2+6,Math.min(W-o.w/2-6,xs[n]));o.ty=ccy+side*(baseR*1.16+42);});}}}
function drawLabels(){
  if(labelTick--<=0){labelTick=8;layoutLabels();}
  const any=hovered||selected;
  for(let n=0;n<inter.length;n++){const o=inter[n];
    if(!o.labelX){o.labelX=o.tx;o.labelY=o.ty;}o.labelX+=(o.tx-o.labelX)*.1;o.labelY+=(o.ty-o.labelY)*.1;
    const on=o===hovered||o===selected||o.drag,vertical=Math.abs(o.side)===2,lx=o.labelX,ly=o.labelY;
    const cls=(o.appear>.2&&phase===2&&T>IEND+.1+n*.16?'in ':'')+(on?'on ':any?'dim ':'')+(vertical?'c':o.side<0?'r':'');
    if(cls!==o.cls){o.cls=cls;o.lab.className='lab '+cls;o.ln.setAttribute('class',on?'on':'');o.dt.setAttribute('class',on?'on':'');o.ln.style.display=o.dt.style.display=o.appear>.2&&phase===2&&T>IEND+.1+n*.16?'':'none';}
    o.lab.style.transform='translate3d('+lx.toFixed(1)+'px,'+ly.toFixed(1)+'px,0) translate('+(vertical?'-50%':o.side<0?'-100%':'0')+',-50%)';
    const ox=cx+o.x,oy=cy+o.y,ex=vertical?lx:lx-o.side*2,ey=vertical?ly-(o.side>0?24:-24):ly;
    const ang=Math.atan2(ey-oy,ex-ox),r0=o.rad*S*o.scale*.8,sx=ox+Math.cos(ang)*r0,sy=oy+Math.sin(ang)*r0;
    o.ln.setAttribute('x1',sx.toFixed(1));o.ln.setAttribute('y1',sy.toFixed(1));o.ln.setAttribute('x2',ex.toFixed(1));o.ln.setAttribute('y2',ey.toFixed(1));
    o.dt.setAttribute('cx',sx.toFixed(1));o.dt.setAttribute('cy',sy.toFixed(1));}}

function draw(){
  if(GL){drawGL();if(bench!==1)drawLabels();return;}
  const intro=phase===2?1:cl((T-5)/1.6),g=ctx;
  g.setTransform(DPR,0,0,DPR,-cvL*DPR,-cvT*DPR);g.globalAlpha=1;g.clearRect(cvL,cvT,cvS,cvS);
  drawShade(g);
  g.fillStyle=INK;g.globalAlpha=.42*intro;for(let i=0;i<gran.length;i++){const p=gran[i];g.fillRect(cx+p.x,cy+p.y,p.s,p.s);}
  // a wavy halo breathing around the contact body
  const c=orgs[5];g.strokeStyle=INK;g.lineWidth=.6;g.globalAlpha=.3*c.appear;g.beginPath();
  for(let k=0;k<2;k++){for(let i=0;i<=72;i++){const a=i/72*TAU,r=wavR(a,T,k)*S,x=cx+c.x+Math.cos(a)*r,y=cy+c.y+Math.sin(a)*r;if(i)g.lineTo(x,y);else g.moveTo(x,y);}}
  g.stroke();
  g.globalAlpha=intro;if(riboSpr.length){for(let i=0;i<ribo.length;i++){const p=ribo[i],s=riboSpr[p.k];g.drawImage(s.cv,cx+p.x+s.x*S,cy+p.y+s.y*S,s.w*S,s.h*S);}}
  if(vesSpr){for(let i=0;i<vesicles.length;i++){const v=vesicles[i],k=(v.fused?Math.max(0,2-v.fused):1)*v.born,z=S*(v.fused?1+(v.fused-1)*.5:.6+.4*v.born);g.globalAlpha=k;g.drawImage(vesSpr.cv,cx+v.x+vesSpr.x*z,cy+v.y+vesSpr.y*z,vesSpr.w*z,vesSpr.h*z);}}
  g.globalAlpha=1;
  if(memK>0){cv.style.opacity=memK<1?memK:'';drawCell();}
  const any=hovered||selected;
  if(bench===1)return;
  for(let i=0;i<orgs.length;i++){const o=orgs[i],top=o===hovered||o===selected||o.drag;drawOrg(o,top||!any?1:.5,top?2:1);}
  if(bench===2||bench===3)return;
  drawLabels();
}

/* ================= loop ================= */
// self-test: when the page runs slowly, time each layer separately and print the result
let bench=-1,bT=0,bN=0,bStart=0,bRes=[],bDone=false;const bNames=['idle','canvas','layers','inner','labels'];
function gpuName(){try{const c=document.createElement('canvas'),g=c.getContext('webgl');if(!g)return 'no webgl';const e=g.getExtension('WEBGL_debug_renderer_info');return (e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):g.getParameter(g.RENDERER)).replace(/ANGLE \(|\)$/g,'').slice(0,60);}catch(_){return 'gpu ?';}}
function benchTick(now){
  if(bench<0){if(!bDone&&!bStart)bStart=now;if(!bDone&&now-bStart>4500){bDone=true;if(lastFps<40||location.hash==='#bench'){bench=0;bT=now;bN=0;bRes=[];}}return;}
  bN++;if(now-bT>1400){bRes.push((GL?['idle','gl','all','all','all']:bNames)[bench]+' '+Math.round(bN*1000/(now-bT)));bench++;bT=now;bN=0;
    if(bench>4){bench=-1;const ua=navigator.userAgent,m=ua.match(/(Electron|Claude|Chrome|Version)\/[\d.]+/g)||[];const d=(GL?'gl ':'2d ')+bRes.join(' · ')+' | '+gpuName()+' | '+m.join(' ');$('diag').textContent=d;$('diag2').textContent=d;}}}
let lastFps=60;
let seedTick=null;let last=0,raf=0,stageT=0,costAvg=0,fAcc=0,fN=0,stage=0,ref=0,fpsT=0,fpsN=0;
function frame(now){
  raf=requestAnimationFrame(frame);
  const raw=now-last;let dt=raw/1000;last=now;if(dt>.2)dt=.2;if(dt<=0)dt=.016;
  if(queue.length&&(T<4||now-lastBuild>200)){lastBuild=now;const o=queue.shift(),sp=render(o.sc,S*baseDPR());sp.S=S;fN=0;fAcc=0;
    if(GL){o.tex=texFrom(sp.cv,o.tex);o.spr=sp;}
    else{const el=document.createElement('div');el.className='org';el.style.width=(sp.w*S)+'px';el.style.height=(sp.h*S)+'px';el.style.transformOrigin=(-sp.x*S)+'px '+(-sp.y*S)+'px';el.appendChild(sp.cv);
      if(o.inter&&o.def.key!=='contact'){const lc=document.createElement('canvas'),k=S*Math.min(baseDPR(),1.5);lc.width=Math.ceil(sp.w*k);lc.height=Math.ceil(sp.h*k);el.appendChild(lc);sp.lg=lc.getContext('2d');sp.lg.setTransform(k,0,0,k,-sp.x*k,-sp.y*k);}
      if(o.spr&&o.spr.el)o.spr.el.remove();sp.el=el;o.spr=sp;o.op=-1;o.z=0;orgBox.appendChild(el);}}
  const t0=performance.now();
  if(seedTick)seedTick(now);
  if(bench!==0&&phase>0){step(dt);draw();}
  benchTick(now);
  costAvg+=(performance.now()-t0-costAvg)*.05;
  // watch the real time between frames; if the device cannot keep up, lower the drawing resolution rather than stutter
  if(phase===2&&T>IEND+2.5&&raw<200&&stage<9){fAcc+=raw;fN++;
    if(fN>=80){const avg=fAcc/fN;fAcc=0;fN=0;
      if(stage===0){if(avg>21){ref=avg;stage=1;resScale=.7;resize();}}
      else if(stage===1){if(avg>ref*.85){resScale=1;stage=9;resize();}else if(avg>21){ref=avg;stage=2;resScale=.5;resize();}else stage=0.5;}
      else if(stage===2){if(avg>ref*.85){resScale=.7;resize();}stage=9;}
      else if(stage===.5){if(avg>21&&resScale>.5){ref=avg;stage=2;resScale=.5;resize();}}}}
  fpsN++;if(now-fpsT>700){const f=Math.round(fpsN*1000/(now-fpsT));fpsT=now;fpsN=0;lastFps=f;const d=(GL?'gl ':'2d ')+f+' fps · '+costAvg.toFixed(1)+' ms · b'+builds+' · r'+resScale+' · '+W+'×'+H+'@'+(window.devicePixelRatio||1);$('fps').textContent=d;$('fps2').textContent=d;}
  if(ptr.active&&ptr.x>-1e3&&now-stageT>120){stageT=now;$('stage').textContent='x '+((ptr.x-cx)/baseR*360).toFixed(1).padStart(6,'0')+'  y '+((cy-ptr.y)/baseR*360).toFixed(1).padStart(6,'0');}
}
function start(){if(!raf&&!idxOpen){last=performance.now();raf=requestAnimationFrame(frame);}}
function stop(){cancelAnimationFrame(raf);raf=0;}
/* ================= index: every project, by year, each with a drawn icon ================= */
const ICON={
palms3:["M12 42V22 M24 42V14 M36 42V24 M6 42h36 M12 22c-3-4-7-3-8 0 M12 22c3-4 7-3 8 0 M24 14c-4-5-9-4-10 0 M24 14c4-5 9-4 10 0 M36 24c-3-4-7-3-8 0 M36 24c3-4 7-3 8 0"],
desk:["M4 22h40 M8 22v18 M40 22v18 M26 22v10h14 M14 22v-8h12v8 M18 14v-4h4v4","M30 27h6"],
vid:["M6 10h36v24H6z M20 16l10 6-10 6z M16 40h16 M24 34v6"],
drape:["M6 8h36 M10 8c0 14-2 24-2 32h10c0-10-6-18-2-32 M38 8c0 14 2 24 2 32H30c0-10 6-18 2-32","M13 12c0 10-1 18-1 26M35 12c0 10 1 18 1 26"],
leaf:["M10 38C8 20 20 8 40 8c0 20-12 32-30 30z M10 38L32 16","M18 30l10-1M22 24l8-1M20 28l-1-8M26 22l-1-7"],
shed:["M4 40h40 M8 40V22l12-8 12 8v18 M16 40V30h8v10 M38 40V24 M38 24c-5 0-7-4-5-8c1-5 9-5 10 0c2 4 0 8-5 8z"],
lamp:["M17 8h14l5 14H12z M24 22v18 M16 40h16","M21 26l-2 4M27 26l2 4"],
beard:["M14 16c0-7 20-7 20 0v8c0 10-5 16-10 16s-10-6-10-16z M14 24c4 2 6 2 10 0c4 2 6 2 10 0 M20 29h8","M17 30l1 5M21 33l1 6M27 33l-1 6M31 30l-1 5M19 17v.1M29 17v.1"],
popcorn:["M15 22l3 20h12l3-20z M15 22c-2-4 2-7 5-5c0-5 7-5 8-1c4-2 8 2 5 6","M20 22l1.5 20M28 22l-1.5 20M24 22v20"],
wall:["M8 26h24v14H8z M8 33h24 M16 26v7M26 26v7M12 33v7M21 33v7 M30 8l10 6-8 4z M33 17l-4 6","M4 40h36"],
watch:["M18 16h12a3 3 0 013 3v10a3 3 0 01-3 3H18a3 3 0 01-3-3V19a3 3 0 013-3z M19 16l1-8h8l1 8 M19 32l1 8h8l1-8","M24 20v4l3 2"],
phone:["M17 6h14a2 2 0 012 2v32a2 2 0 01-2 2H17a2 2 0 01-2-2V8a2 2 0 012-2z M19.5 13a2.5 2.5 0 105 0a2.5 2.5 0 10-5 0","M18 36h12M18 33h12M27 12h3"],
leafarch:["M12 42V22a12 12 0 0124 0v20 M8 42h32 M24 42V24 M24 30c-5-1-7-5-6-8c4 0 6 3 6 8 M24 36c5-1 7-5 6-8c-4 0-6 3-6 8","M15 42V22a9 9 0 0118 0v20"],
ply:["M6 30l18-8 18 8-18 8z M6 25l18-8 18 8-18 8 M6 20l18-8 18 8-18 8z M6 20v10M42 20v10","M14 20l10-4.5M19 22l10-4.5M24 24l10-4.5"],
turbine:["M24 24m-17 0a17 17 0 1034 0a17 17 0 10-34 0 M24 24m-3 0a3 3 0 106 0a3 3 0 10-6 0 M24 21c-2-6 0-11 4-13c2 5 0 10-4 13 M27 25c6-2 11 0 13 4c-5 2-10 0-13-4 M24 27c2 6 0 11-4 13c-2-5 0-10 4-13 M21 23c-6 2-11 0-13-4c5-2 10 0 13 4","M24 24m-20 0a20 20 0 1040 0a20 20 0 10-40 0"],
train:["M8 14h28a4 4 0 014 4v14H8z M12 18h7v7h-7z M23 18h7v7h-7z M14 36a3 3 0 106 0a3 3 0 10-6 0 M28 36a3 3 0 106 0a3 3 0 10-6 0 M4 40h40","M8 29h32M34 18h3"],
shirt:["M17 8l-9 5 3 8 5-2v21h16V19l5 2 3-8-9-5c-1 4-13 4-14 0z","M24 13v27M26 20v.1M26 27v.1M26 34v.1"],
roller:["M8 8h26v9H8z M34 12h5v10H24v6 M22 28h4v14h-4z","M12 11h18M12 14h18"],
phones:["M10 28v-4a14 14 0 0128 0v4 M8 28h6v12h-4a2 2 0 01-2-2z M40 28h-6v12h4a2 2 0 002-2z","M11 31v6M37 31v6"],
washer:["M10 6h28v36H10z M10 14h28 M24 28m-8 0a8 8 0 1016 0a8 8 0 10-16 0","M14 10h5M32 10h.1M19 28c2-2 4 2 6 0s3-1 4 0"],
bat:["M30 6l5 5-17 19-6 1 1-6z M13 30l-6 9 3 3 8-7 M36 34m-5 0a5 5 0 1010 0a5 5 0 10-10 0","M33 31l6 6M22 16l5 5"],
dropper:["M16 22h16v18a2 2 0 01-2 2H18a2 2 0 01-2-2z M20 22v-5h8v5 M22 17v-6c0-4 4-4 4 0v6","M16 28h16M16 36h16M20 32h8"],
jar:["M15 16h18v24a2 2 0 01-2 2H17a2 2 0 01-2-2z M13 10h22v6H13z M24 37c-6-2-6-10 0-14c6 4 6 12 0 14z","M24 37v-9M16 13h16"],
buds:["M10 20a6 6 0 016-6h16a6 6 0 016 6v12a6 6 0 01-6 6H16a6 6 0 01-6-6z M10 24h28","M24 29v.1M17 14v-4M31 14v-4"],
coins:["M8 34c0-4 18-4 18 0v4c0 4-18 4-18 0z M8 34c0 4 18 4 18 0 M8 34v-6c0-4 18-4 18 0v6 M8 28c0 4 18 4 18 0 M22 18c0-4 18-4 18 0v16c0 3-7 4-12 3 M22 18c0 4 18 4 18 0","M40 24c0 3-7 4-12 3M40 29c0 3-7 4-12 3"],
pill:["M12 30l12-12a8.5 8.5 0 0112 12L24 42a8.5 8.5 0 01-12-12z M18 24l12 12","M27 15l6 6M10 10v.1M16 7v.1M7 17v.1"],
drawers:["M8 8h32v32H8z M8 18h32M8 29h32 M11 40v3M37 40v3","M20 13h8M20 23.5h8M20 34.5h8"],
needle:["M8 40L37 9 M36 8c2-2 5 1 3 3 M34 34m-6 0a6 6 0 1012 0a6 6 0 10-12 0","M38 10c4 8-10 6-8 14s-12 4-16 10M32 32v.1M36 32v.1M32 36v.1M36 36v.1"],
ring:["M24 30m-12 0a12 12 0 1024 0a12 12 0 10-24 0 M19 6h10l4 5-9 7-9-7z","M24 30m-9 0a9 9 0 1018 0a9 9 0 10-18 0M15 11h18M19 6l5 12 5-12"],
tree:["M24 42V27 M24 35l-5-5 M24 31l5-5 M24 27c-10 2-16-4-14-10c-2-8 8-12 14-8c6-4 16 0 14 8c2 6-4 12-14 10z M14 42h20","M16 14c2-2 5-2 7 0M27 19c2-2 4-2 6 0M17 21c1-1 3-1 4 0"],
plane:["M6 26c0-3 4-5 10-5h20c4 0 7 2 7 4s-3 3-7 3H12c-3 0-6-1-6-2z M10 21l-3-8h5l6 8 M22 26l-6 12h5l11-12 M24 21l-3-6h4l7 6","M36 24h3M14 24h.1M18 24h.1"],
tap:["M10 40h14 M14 40V20a8 8 0 018-8h6a8 8 0 018 8v4h-6v-4a2 2 0 00-2-2h-6a2 2 0 00-2 2v20 M12 27h10","M33 28v3M33 34v3M33 40v1"],
scooter:["M12 36m-5 0a5 5 0 1010 0a5 5 0 10-10 0 M38 36m-5 0a5 5 0 1010 0a5 5 0 10-10 0 M17 36h16 M33 36c0-6-2-10-6-12h-9l-4 8 M29 12h5l4 24 M18 24h-6","M12 36v.1M38 36v.1M20 28h6"],
brush:["M4 30h22l4-2h12a2 2 0 010 4H30l-4 2H4z M30 20h11v8","M31 28v-8M34 28v-8M37 28v-8M30 17c2-4 6 0 11-3"],
lipstick:["M18 26h12v16H18z M20 26V16h8v10 M20 16l8-8v8 M16 30h16","M21 34v6M24 34v6M22 20v4"],
stumps:["M16 12v30M24 12v30M32 12v30 M15 11h8M25 11h8 M10 42h28 M41 18m-3 0a3 3 0 106 0a3 3 0 10-6 0","M39 16l4 4"],
necklace:["M8 8c0 16 8 24 16 24s16-8 16-24 M24 32l-4 6 4 6 4-6z","M10 16v.1M13 22v.1M17 27v.1M38 16v.1M35 22v.1M31 27v.1M20 38h8"],
bowl:["M6 22h36c0 10-8 18-18 18S6 32 6 22z M16 40h16 M30 22l10-14","M12 22c2-3 5-3 7 0c2-3 6-3 8 0M14 28c3 4 7 6 12 6"],
tea:["M8 20h26v8c0 8-5 12-13 12s-13-4-13-12z M34 22h4a4 4 0 010 10h-5 M4 42h34","M15 14c-2-3 2-4 0-8M21 14c-2-3 2-4 0-8M27 14c-2-3 2-4 0-8"],
cookie:["M6 17c0-6 36-6 36 0v4c0 6-36 6-36 0z M6 21v4c0 5 36 5 36 0v-4 M6 25v4c0 6 36 6 36 0v-4","M14 16v.1M20 15v.1M27 15v.1M34 16v.1M24 18v.1M17 19v.1M31 19v.1"],
bangle:["M24 24m-17 0a17 17 0 1034 0a17 17 0 10-34 0 M24 24m-12 0a12 12 0 1024 0a12 12 0 10-24 0","M24 9.5v.1M38.5 24h.1M24 38.5v.1M9.5 24h.1M13.7 13.7v.1M34.3 13.7v.1M13.7 34.3v.1M34.3 34.3v.1"],
dumbbell:["M14 24h20 M8 14h6v20H8z M34 14h6v20h-6z M4 18h4v12H4z M40 18h4v12h-4z","M11 17v14M37 17v14"],
biscuit:["M10 12q2-3 4 0q2-3 4 0q2-3 4 0q2-3 4 0q2-3 4 0q2-3 4 0q2-3 4 0q3 2 0 4q3 2 0 4q3 2 0 4q3 2 0 4q3 2 0 4q3 2 0 4q-2 3-4 0q-2 3-4 0q-2 3-4 0q-2 3-4 0q-2 3-4 0q-2 3-4 0q-2 3-4 0q-3-2 0-4q-3-2 0-4q-3-2 0-4q-3-2 0-4q-3-2 0-4q-3-2 0-4z","M18 19v.1M24 19v.1M30 19v.1M18 24v.1M24 24v.1M30 24v.1M18 29v.1M24 29v.1M30 29v.1"],
clog:["M4 34c0-6 6-8 12-10c4-8 14-10 22-6c5 3 6 10 6 16H6c-1 0-2-1-2-2z M4 36h40 M16 24c6 0 10 4 10 12","M30 22v.1M35 24v.1M38 28v.1M31 27v.1M35 31v.1M30 32v.1"],
hacienda:["M4 40h40 M8 40V22h32v18 M6 22l18-10 18 10 M13 40V30a3 3 0 016 0v10 M21 40V30a3 3 0 016 0v10 M29 40V30a3 3 0 016 0v10","M13 19.5l11-6M19 20l8-4.5M25 20.5l6-3.4"],
armchair:["M10 40V26a4 4 0 018 0v4h12v-4a4 4 0 018 0v14z M18 26v-8a4 4 0 014-4h4a4 4 0 014 4v8 M14 40v3M34 40v3","M12 34h24M22 18v8M26 18v8"],
palm:["M24 44V20 M24 20c-5-7-14-6-17 1 M24 20c5-7 14-6 17 1 M24 20c-2-9-10-11-15-7 M24 20c2-9 10-11 15-7 M13 44h22"],
farmhouse:["M2 40h44 M6 40V24l12-10 12 10v16 M14 40V30h8v10 M38 40V30 M38 32c-6-1-7-9 0-14c7 5 6 13 0 14z","M9 22l9-7.5M24 26h3v3h-3z"],
villas:["M2 40c8-10 14-14 22-14s14 4 22 14 M12 28v-8l5-4 5 4v6 M26 26v-8l5-4 5 4v10","M4 14c3-2 5-2 8 0M36 7c3-2 5-2 8 0M10 34c4-3 8-4 12-4M15 23h4M29 21h4"],
blocks:["M4 40h40 M8 40V18l10-4v26 M18 22l12-4v22 M30 40V14l10 4v22 M24 30m-3.5 0a3.5 3.5 0 107 0a3.5 3.5 0 10-7 0","M10 24h6M10 30h6M32 24h6M32 30h6M10 36h6M32 36h6"],
tower:["M14 42V6h14v36 M28 16h8v26 M10 42h30","M14 12h14M14 18h14M14 24h14M14 30h14M14 36h14M28 22h8M28 28h8M28 34h8M21 6v36"],
portal:["M6 42h36 M10 42V14h12v28 M13 42V18h6v24 M34 42V28 M34 30c-7-1-8-10 0-16c8 6 7 15 0 16z","M14 23h4M14 28h4M14 33h4"],
cathedral:["M10 42V22c0-8 6-12 14-18c8 6 14 10 14 18v20 M6 42h36 M24 30m-5 0a5 5 0 1010 0a5 5 0 10-10 0","M15 42V24c0-5 4-8 9-12c5 4 9 7 9 12v18M24 30v.1M24 30m-2 0a2 2 0 104 0a2 2 0 10-4 0"],
king:["M24 4v8M20 8h8 M17 18c0-4 14-4 14 0c0 4-3 6-3 12h-8c0-6-3-8-3-12z M14 30h20 M12 42l3-12h18l3 12z M10 42h28","M21 20c0 3 1 5 1 8M16 36h16"],
notes:["M14 34a3 2.4 0 106 0a3 2.4 0 10-6 0 M20 34V14l12-3v18 M26 29a3 2.4 0 106 0a3 2.4 0 10-6 0 M20 19l12-3","M5 16h8M38 14h5M5 22h10M37 22h6M5 28h8M37 28h6M5 34h6M36 34h7M5 40h38"],
stage:["M4 40h40 M8 40V10h32v30 M8 16h32 M12 33h24v7H12z","M8 10l8 6 8-6 8 6 8-6M14 16l-3 12M24 16v12M34 16l3 12"],
jaw:["M6 26c0-12 8-20 18-20s18 8 18 20 M6 26l4 5 4-5 4 5 4-5 4 5 4-5 4 5 4-5 4 5 M6 26v8c4 6 10 8 18 8s14-2 18-8v-8","M15 15a2 2 0 104 0a2 2 0 10-4 0M29 15a2 2 0 104 0a2 2 0 10-4 0M10 36l3-3 3 4 4-3 4 4 4-4 4 3 3-4 3 3"],
sofa:["M6 38V26a3 3 0 016 0v4h24v-4a3 3 0 016 0v12z M12 30V20h24v10 M8 38v3M40 38v3","M24 20v10M6 34h36"],
window:["M10 6h28v30H10z M6 36h36 M10 6c0 12 4 18 8 16 M38 6c0 12-4 18-8 16","M24 6v30M10 22h28M20 36v6M28 36v6"],
pool:["M6 30V16h22v14 M4 16h26 M10 30v-8h6v8 M2 30h44 M36 30V20 M36 22c-5-3-6-6-6-8c3 0 5 2 6 5c1-4 3-6 7-6c0 3-2 6-7 9","M20 20h5v5h-5zM14 37c3-2 5 2 8 0s5 2 8 0s5-2 8 0M10 42c3-2 5 2 8 0s5 2 8 0s5-2 8 0"],
towers:["M8 42V20l8-6v28 M20 42V8h10v34 M34 42V18l6 4v20 M4 42h40","M23 14h4M23 20h4M23 26h4M23 32h4M11 24h2M11 30h2M36 28h2M36 34h2"]
};
const idx=$('idx'),idxBody=$('idx-body');let idxOpen=false,idxFilter='';
const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
function icon(k){const p=ICON[k];return '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="'+p[0]+'"/><path class="h" d="'+p[1]+'"/></svg>';}
const idxInfo=$('idx-info');let idxN=0;
function idxHint(){if(!idxN){idxInfo.textContent='No matching projects. Try another name or discipline.';return;}idxInfo.textContent=idxN+(idxN===1?' work':' works')+' by year · '+(matchMedia('(hover:hover)').matches?'Hover a project for details, click to open':'Tap a project to open it');}
const projectAliases={
  jw:'JW',lakme:'Lakme',nuhome:'Nuhome', 'd-decor':'D Decor DDecor', 'malabar-jeweller':'Malabar Jeweller',
  'project-24-33':'Tamanna Bhatia',
  'aankhon-ki-gustakhiyan':'Ankhon Ki Gustakhiyan',
  'ananyaa-tattoo':'Ananya Tattoo',
  'jadeblue':'JB x JB', 'hatond-farmhouse':'Hatond Villa', 'hettich':'Hittech Hitech',
  'cmf':'CMF Nothing', 'edifice-show-flat':'Edifice Show Flat',
  'poetree-villa-2-3d-rustic':'Poetree Villa 2 3D Rustic',
  'niharikas-house':"Niharika's House", 'artzoo-movie-flat':'Arzoo Movie Flat',
  'beta-builder':'Beta Builders', 'gym':'Lavanya Gym', 'symphonic':'Redbull Symphonia',
  'checkmate':'Redbull Chess', 'mumbai-indians':'MI', 'tvs':'TVS',
  'hyderabad-farmhouse':'Hyderabad Presentation', 'kevinns-den':"Kevinn's Den",
  'panchgani-bungalow':'Panchgani Bunglow', 'singhal-farmhouse':'Singhal Residence'
};
const search=$('idx-search');
function matchesWork(w){
  const query=search.value.trim().toLowerCase();
  if(idxFilter==='films'){
    if(!PROJ[w[5]].l)return false;
  }else if(idxFilter&&w[2]!==idxFilter)return false;
  if(/^\d{4}$/.test(query))return String(w[0])===query;
  const codes=window.KASU.FOLDER_CODES[w[5]]||[];
  if(/^\d{2}\.\d{2}$/.test(query))return codes.includes(query);
  return [w[1],w[0],G[w[2]],w[3],w[6],projectAliases[w[5]],...(PROJ[w[5]].moreFilms||[]).map(f=>f[0]),...codes].join(' ').toLowerCase().includes(query);
}
search.addEventListener('input',buildIdx);
function filmPlatform(url){
  return url.startsWith('https://www.instagram.com/')?'Instagram':'YouTube';
}
function filmLink(work){
  if(idxFilter!=='films')return '';
  const url=PROJ[work[5]].l,platform=filmPlatform(url);
  return `<a class="film-link" href="${esc(url)}" target="_blank" rel="noopener" aria-label="Watch ${esc(work[1])} (${work[0]}) on ${platform}">${platform}</a>`;
}
const indexBrands={'project-24-33':'Indica Easy',tvs:'TVS',spicejet:'SpiceJet',oppo:'OPPO'};
function indexName(w){return indexBrands[w[5]]||w[6]||w[1];}
function indexLabel(w){
  const dates=SPAN[w[5]]?' <em>'+esc(SPAN[w[5]])+'</em>':'';
  const subtitle=w[6]?'<small class="film-title">'+esc(w[1])+'</small>':'';
  return '<b>'+esc(indexName(w))+dates+subtitle+'</b>';
}
function buildIdx(){const ys=[...new Set(WORKS.map(w=>w[0]))];let h='';idxN=0;
  for(const y of ys){const ws=WORKS.filter(w=>w[0]===y&&matchesWork(w));if(!ws.length)continue;idxN+=ws.length;
    h+='<section class="yr"><h3'+(y?'':' class="w"')+'>'+(y||'Undated')+'<small>'+ws.length+(y?'':' · year to be confirmed')+'</small></h3><ul>'+
      ws.map(w=>'<li tabindex="0" data-i="'+WORKS.indexOf(w)+'">'+icon(w[4])+indexLabel(w)+filmLink(w)+'</li>').join('')+'</ul></section>';}
  idxBody.innerHTML=h;idxBody.scrollTop=0;idxHint();}
function idxShow(e){const li=e.target.closest&&e.target.closest('li');if(!li)return;const w=WORKS[+li.dataset.i];idxInfo.innerHTML='<b>'+esc(indexName(w))+'</b> · '+G[w[2]]+(w[3]?' · '+esc(w[3]):'');}
idxBody.addEventListener('pointerover',idxShow);idxBody.addEventListener('focusin',idxShow);
idxBody.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')idxHint();});

function idxFly(){if(matchMedia('(prefers-reduced-motion:reduce)').matches||!idxBody.animate)return;const W=innerWidth,H=innerHeight,R=Math.min(W,H)*.3,E='cubic-bezier(.16,.84,.24,1)';
  idxBody.querySelectorAll('h3').forEach((h,i)=>h.animate([{opacity:0},{opacity:1}],{duration:500,delay:500+i*60,fill:'backwards'}));
  idxBody.querySelectorAll('li').forEach((li,i)=>{const sv=li.firstElementChild,b=li.querySelector("b"),r=sv.getBoundingClientRect();if(!r.width)return;const a=Math.random()*TAU,q=Math.sqrt(Math.random())*R,dx=W/2+Math.cos(a)*q-(r.left+r.width/2),dy=H/2+Math.sin(a)*q*.85-(r.top+r.height/2),d=120+i*16;
    sv.animate([{transform:'translate('+dx+'px,'+dy+'px) scale(2.4) rotate('+(Math.random()*90-45)+'deg)',opacity:0},{opacity:1,offset:.3},{transform:'none',opacity:1}],{duration:1100,delay:d,easing:E,fill:'backwards'});
    b.animate([{opacity:0,transform:'translateX(-8px)'},{opacity:1,transform:'none'}],{duration:450,delay:d+800,easing:'ease-out',fill:'backwards'});});}
function setIdx(on){idxOpen=on;idx.classList.toggle('on',on);idx.setAttribute('aria-hidden',on?'false':'true');
  if(on){select(null);if(!idxBody.firstChild)buildIdx();if(!pjOpen)idxFly();stop();$('idx-close').focus();}else{start();$('idxBtn').focus();}}
function openIndex(group='',query=''){
  idxFilter=group;
  search.value=query;
  for(const button of $('idx-filter').children){
    button.classList.toggle('on',button.dataset.g===group);
  }
  buildIdx();
  setIdx(true);
}
$('idxBtn').addEventListener('click',()=>openIndex());$('idx-close').addEventListener('click',()=>setIdx(false));
addEventListener('keydown',e=>{if(e.key==='Escape'&&idxOpen)setIdx(false);});
const pressList=k=>'<div class="covs">'+PRESS[k].map((x,n)=>'<a class="cov'+(n%3===1?' k':n%3===2?' m':'')+'" href="'+x[2]+'" target="_blank" rel="noopener"><span class="cov-i">'+(x[3]?x[3]:'Feature')+'</span><b>'+esc(x[0])+'</b><span class="cov-t">'+esc(x[1])+'</span><span class="cov-r">Read the feature</span></a>').join('')+'</div>';
const KIND={plan:'Plans',section:'Sections',elev:'Elevations',axo:'Axonometrics','3d':'3D views',built:'Built',site:'On site',detail:'Details',mood:'Moodboard',board:'Presentation boards',ill:'Illustrations',deck:'Design deck'},KORD=['plan','section','elev','axo','3d','built','site','ill','detail','mood','board','deck'];
const pj=$('pj'),pjS=$('pj-scroll'),lb=$('lb');let pjOpen=false,pjI=-1,lbL=[],lbI=0;
function pjList(){return WORKS.map((w,i)=>i).filter(i=>matchesWork(WORKS[i]));}
function openProj(i){const w=WORKS[i],p=PROJ[w[5]];if(!p)return;pjI=i;const im=p.i.map(([file,...info])=>[(p.imageBase||'img/p/')+file,...info]),by={};im.forEach((x,n)=>{(by[x[3]]=by[x[3]]||[]).push(n);});
  const drawings=['plan','section','elev','axo','detail','ill'].filter(k=>by[k]);
  const ks=KORD.filter(k=>by[k]&&!drawings.includes(k));
  const videos=p.l?[[w[1],p.l],...(p.moreFilms||[])]:[];
  const filmLabel=videos.length>1?'Films':'Film';
  const year=SPAN[w[5]]||w[0];
  const facts=p.f.filter(([key,value])=>key!=='Year'||String(value)!==String(year));
  const tabs=ks.map(k=>[k,KIND[k],by[k].length]);
  if(drawings.length)tabs.push(['drawings','Drawings']);
  if(facts.length||p.t)tabs.push(['credits','Details']);
  if(PRESS[w[5]])tabs.push(['press','Press']);
  if(p.l)tabs.push(['film',filmLabel]);
  let h=`<header class="pj-title">
    <p class="pj-k">${[G[w[2]],year].filter(Boolean).map(x=>esc(String(x))).join(' · ')}</p>
    <h2>${esc(indexName(w))}</h2>
    ${w[6]?'<p class="pj-film-title">'+esc(w[1])+'</p>':''}</header>`;
  if(tabs.length>1)h+='<nav id="pj-tabs" aria-label="Project sections">'+tabs.map(([k,label,n])=>
    `<button type="button" data-k="${k}">${label}${n?'<sup>'+n+'</sup>':''}</button>`).join('')+'</nav>';
  if(p.x)h+='<div class="pj-film pj-live"><iframe src="'+p.x+'" title="'+esc(w[1])+', animated presentation" allow="fullscreen" allowfullscreen></iframe></div><p class="pj-fl">'+esc(p.xn||'')+'</p>';
  function gallery(kind){
    const figures=by[kind].map((n,index)=>{
      const [src,width,height,,caption]=im[n];
      const label=caption||w[1]+' · '+KIND[kind]+' · '+(index+1);
      return `<figure><button type="button" data-n="${n}" aria-label="Open ${esc(label)}">
        <img loading="lazy" decoding="async" src="${esc(src)}" width="${width}" height="${height}" alt="${esc(label)}">
        </button>${caption?'<figcaption>'+esc(caption)+'</figcaption>':''}</figure>`;
    });
    return '<div class="pj-grid">'+figures.join('')+'</div>';
  }
  for(const kind of ks){
    h+=`<section class="pj-sec" id="pj-${kind}"><h3>${KIND[kind]}<small>${by[kind].length}</small></h3>
      ${gallery(kind)}`;
    if(kind==='deck' && p.deckPDF){
      h+=`<p class="pj-fl"><a href="${esc(p.deckPDF)}" target="_blank" rel="noopener">Open design deck (PDF) ↗</a></p>`;
    }
    h+='</section>';
  }
  if(drawings.length){
    h+='<section class="pj-sec" id="pj-drawings"><h3>Project drawings</h3>';
    if(p.drawingPDF)h+=`<p class="pj-fl" style="margin-bottom:20px"><a href="${esc(p.drawingPDF)}" target="_blank" rel="noopener">Open full drawing set (PDF) ↗</a></p>`;
    for(const kind of drawings){
      const count=by[kind].length;
      h+=`<details class="pj-sheet" open>
        <summary>${KIND[kind]}<small>${count} ${count===1?'sheet':'sheets'}</small></summary>
        ${gallery(kind)}</details>`;
    }
    h+='</section>';
  }
  if(facts.length||p.t){
    h+=`<section class="pj-sec" id="pj-credits"><h3>Project details</h3>
      ${p.t?'<p class="pj-intro">'+esc(p.t)+'</p>':''}
      <dl>${facts.map(([key,value])=>`<div><dt>${esc(key)}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl></section>`;
  }
  if(PRESS[w[5]])h+='<section class="pj-sec" id="pj-press"><h3>Published in<small>'+PRESS[w[5]].length+'</small></h3>'+pressList(w[5])+'</section>';
  if(videos.length){
    h+=`<section class="pj-sec" id="pj-film"><h3>${filmLabel}</h3>`;
    videos.forEach(([title,url],n)=>{
      if(videos.length>1)h+=`<h4 class="pj-cut">${esc(title)}</h4>`;
      const yt=url.match(/(?:[?&]v=|youtu\.be\/)([\w-]{6,})/);
      if(yt){
        const image=im[n]||im[0];
        const poster=image?' style="background-image:url('+image[0]+')"':'';
        h+=`<div class="pj-film">
          <button type="button" class="pj-play" data-yt="${yt[1]}" data-title="${esc(title)}"${poster} aria-label="Play ${esc(title)}"><span>Play film</span></button>
          </div>`;
      }
      h+=`<p class="pj-fl"><a href="${esc(url)}" target="_blank" rel="noopener">${yt?'Open on YouTube':'Watch reel on Instagram ↗'}</a></p>`;
    });
    h+='</section>';
  }
  const L=pjList(),at=L.indexOf(i),pv=L[(at-1+L.length)%L.length],nx=L[(at+1)%L.length];
  if(L.length>1)h+='<nav class="pj-nav" aria-label="More projects"><button type="button" data-go="'+pv+'"><small>Previous</small>'+esc(indexName(WORKS[pv]))+'</button><button type="button" data-go="'+nx+'"><small>Next</small>'+esc(indexName(WORKS[nx]))+'</button></nav>';
  pjS.innerHTML=h;pjS.scrollTop=0;lbL=im.map(x=>x);pjOpen=true;pj.classList.add('on');pj.setAttribute('aria-hidden','false');$('pj-back').focus();}
function closeProj(home){if(abOpen){abOpen=false;pjOpen=false;pj.classList.remove('on');pj.setAttribute('aria-hidden','true');$('pj-back').textContent='Index';if(home||!idxOpen){if(idxOpen)setIdx(false);else{start();$('abBtn').focus();}}return;}pjOpen=false;pjS.querySelectorAll('iframe').forEach(f=>f.remove());pj.classList.remove('on');pj.setAttribute('aria-hidden','true');if(home)setIdx(false);else{const li=idxBody.querySelector('li[data-i="'+pjI+'"]');if(li)li.focus();}}
function lbShow(n){lbI=(n+lbL.length)%lbL.length;const x=lbL[lbI];$('lb-img').src=x[0];$('lb-img').alt=x[4]||WORKS[pjI][1];$('lb-cap').textContent=x[4]||'';$('lb-n').textContent=(lbI+1)+' / '+lbL.length+' · '+KIND[x[3]];lb.classList.add('on');}
function lbHide(){lb.classList.remove('on');$('lb-img').removeAttribute('src');}
pjS.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.yt){const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.yt+'?autoplay=1&rel=0';f.title=b.dataset.title;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;b.replaceWith(f);}else if(b.dataset.n){lbShow(+b.dataset.n);$('lb-close').focus();}else if(b.dataset.k){const t=$('pj-'+b.dataset.k);if(t)t.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});}else if(b.dataset.go)openProj(+b.dataset.go);});
$('pj-back').addEventListener('click',()=>closeProj(false));$('pj-home').addEventListener('click',()=>closeProj(true));
$('lb-close').addEventListener('click',lbHide);$('lb-prev').addEventListener('click',()=>lbShow(lbI-1));$('lb-next').addEventListener('click',()=>lbShow(lbI+1));
lb.addEventListener('click',e=>{if(e.target===lb||e.target.tagName==='FIGURE')lbHide();});
{let sx=0;lb.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;},{passive:true});lb.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)lbShow(lbI+(dx<0?1:-1));},{passive:true});}
addEventListener('keydown',e=>{if(lb.classList.contains('on')){if(e.key==='Escape'){lbHide();e.stopImmediatePropagation();}else if(e.key==='ArrowRight')lbShow(lbI+1);else if(e.key==='ArrowLeft')lbShow(lbI-1);}else if(pjOpen&&e.key==='Escape'){closeProj(false);e.stopImmediatePropagation();}},true);
idxBody.addEventListener('click',e=>{if(e.target.closest('a'))return;const li=e.target.closest('li');if(li)openProj(+li.dataset.i);});
idxBody.addEventListener('keydown',e=>{if(e.target.closest('a'))return;if(e.key==='Enter'||e.key===' '){const li=e.target.closest('li');if(li){e.preventDefault();openProj(+li.dataset.i);}}});
$('c-enter').addEventListener('click',()=>{if(selected&&selected.def.key==='studio'){select(null);openAbout();return;}const g={sets:'s',architecture:'a',renders:'v',experiences:'e'}[selected&&selected.def.key]||'';openIndex(g);});

/* ================= about ================= */
let abOpen=false;
const ABOUT=`<div class="ab"><header class="pj-head"><div><p class="pj-k">Studio · Mumbai</p><h2>Kasu &amp; Co</h2></div><div>
<p class="lead">Kasu &amp; Co is the Mumbai studio of Idrees Kasu, an architect who also works as a concept artist and 3D artist.</p>
<p>The studio designs buildings and interiors, draws and models sets for films and advertising, produces renders, and develops concepts for live events. Every project on this site, from a twelve thousand square foot house to a film set, starts the same way: a plan, a 3D model, and an image that shows the space before it exists.</p></div></header>
<section class="pj-sec"><h3>What the studio does</h3><div class="ab-4">
<div><h4>Set design</h4><b>${workCount('s')}</b><p>Productions between 2024 and 2026. Artist impressions, 3D sets, layouts and setting-out drawings made with production designers, for ads such as Crocs, Spotify, Tanishq, Oreo, Kohler and Mumbai Indians, and for the films Sarzameen and Aankhon Ki Gustakhiyan. Most are designed in one to five days.</p></div>
<div><h4>Architecture and interiors</h4><b>${workCount('a')}</b><p>Projects shown here. The work at MuseLAB spanned several scales between 2020 and 2024: homes, resort villas, a high-rise facade and an airport security hall, from design through execution and co-ordination. The studio’s own work includes Hyderabad Farmhouse, a 2026 concept proposal for a farm destination on 5.25 acres, Hatond Farmhouse, an ongoing architecture project begun in 2025, Romalina Classic, a 2025 interior, and an office in Khar for Studio Tunnel, also 2025. Olakh, the redesign of the T2 security check area at Mumbai airport, won first prize in competition.</p></div>
<div><h4>Visualisation</h4><b>${workCount('v')}</b><p>Render sets shown here, alongside the renders on each architecture page. Interior, exterior and product renders, several of them shown beside the finished building.</p></div>
<div><h4>Experiences</h4><b>${workCount('e')}</b><p>Selected concepts for live events in 2025 and 2026: Boiler Room × The Cathedral of Music, Red Bull Checkmate, Red Bull Symphonic, Mood Indigo, Belly of the Beast, and the Tree of Life art walk at the Serendipity Arts Festival in Goa. Concept design, visual identity and visualisation of stages, arenas and after-parties.</p></div></div></section>
<section class="pj-sec"><h3>Idrees Kasu</h3><div class="ab-2"><div>
<p class="lead">Architect, concept artist and 3D artist, based in Mumbai.</p>
<p>Idrees Kasu began in architecture, at MZP in Qatar in 2019 and then for more than three years at MuseLAB in Mumbai, first as Junior Architect and then as Project Architect. The work there covered houses, apartment interiors, a resort master plan, a high-rise facade and the T2 airport project, taken from concept to working drawings and site.</p>
<p>Since 2024 the same skills have gone into film and advertising: turning a production designer's brief into a set that can be seen, measured and built. Kasu &amp; Co brings the two together.</p></div>
<dl><dt>2024 to now</dt><dd>Architect, concept artist and 3D artist<small>Architecture and interiors, sets for film and advertising, and concepts for events · Mumbai</small></dd>
<dt>Apr 2022 to Mar 2024</dt><dd>Project Architect<small>MuseLAB, Mumbai</small></dd>
<dt>Dec 2020 to Mar 2022</dt><dd>Junior Architect<small>MuseLAB, Mumbai</small></dd>
<dt>Jan to Sep 2019</dt><dd>Junior Architect<small>MZP, Qatar</small></dd></dl></div></section>
<section class="pj-sec"><h3>Skills and tools</h3><div class="ab-2"><dl>
<dt>Expertise</dt><dd>Architectural design, interior design, product design, visualisation, project management</dd>
<dt>For sets</dt><dd>Artist impressions, 3D design, layouts, setting-out plans, drawings for construction</dd>
<dt>Tools</dt><dd>3ds Max, D5 Render, V-Ray</dd></dl><dl>
<dt>Building types</dt><dd>Residential, hotels and resorts, hospitality, offices and coworking, retail, education, mixed use and urban developments</dd>
<dt>Management</dt><dd>Project planning, design management, time and cost control, bid and tender management, construction management</dd></dl></div></section>
<section class="pj-sec"><h3>Architecture record</h3><div class="ab-tw"><table class="ab-t"><thead><tr><th>Project</th><th>Place</th><th>Size</th><th>Scope</th><th>Role</th><th>Dates</th></tr></thead><tbody>
<tr><td>Hatond Farmhouse</td><td></td><td></td><td>Architecture</td><td>Kasu &amp; Co</td><td>2025 to ongoing</td></tr><tr><td>Studio Tunnel Office</td><td>Khar, Mumbai</td><td></td><td>Interiors</td><td>Kasu &amp; Co</td><td>2025</td></tr><tr><td>Romalina Classic</td><td></td><td></td><td>Interiors</td><td>Kasu &amp; Co</td><td>2025</td></tr><tr><td>Hyderabad Farmhouse</td><td>Near Shamshabad, Hyderabad</td><td>5.25 acres</td><td>Concept proposal and master plan</td><td>Kasu &amp; Co</td><td>Oct 2026</td></tr><tr><td>Olakh: T2 airport security check area</td><td>Mumbai</td><td>1,50,000 sq ft</td><td>Competition (1st prize) and execution</td><td>Project Architect, MuseLAB</td><td>2023 to ongoing</td></tr>
<tr><td>Padali Farmhouse</td><td>Maharashtra</td><td>2,000 sq ft</td><td>Architecture</td><td>Project Architect, MuseLAB</td><td>Mar 2023 to ongoing</td></tr>
<tr><td>SR Khar</td><td>Mumbai</td><td>Facade</td><td>Architecture</td><td>Project Architect, MuseLAB</td><td>Feb 2023 to ongoing</td></tr>
<tr><td>Shrey Villa</td><td>Pune</td><td>15,000 sq ft</td><td>Architecture and interiors</td><td>Project Architect, MuseLAB</td><td>Aug 2022 to Aug 2023, shelved</td></tr>
<tr><td>Kulkarni Residence</td><td>Nashik</td><td>12,000 sq ft</td><td>Architecture and interiors</td><td>Project Architect, MuseLAB</td><td>Jun 2022 to ongoing</td></tr>
<tr><td>Shiloh 2.0, resort villas</td><td>Igatpuri</td><td>6,00,000 sq ft</td><td>Architecture, interiors and master plan</td><td>Project Architect, MuseLAB</td><td>Feb 2022 to 2026</td></tr>
<tr><td>Tango Dreams</td><td>Chembur, Mumbai</td><td>1,800 sq ft</td><td>Interiors</td><td>Junior Architect, MuseLAB</td><td>Jun 2021 to Feb 2022</td></tr>
<tr><td>3 Palm Trees</td><td>Khattalwada, Gujarat</td><td>3,000 sq ft</td><td>Architecture and interiors</td><td>Junior Architect, MuseLAB</td><td>Mar 2021 to Sep 2023</td></tr>
<tr><td>Singhal Farmhouse (The Three Stooges)</td><td>Raipur</td><td>12,000 sq ft</td><td>Architecture and interiors</td><td>Project Architect, MuseLAB</td><td>Mar 2021 to 2023</td></tr>
<tr><td>Hacienda</td><td>Coimbatore</td><td>12,000 sq ft</td><td>Architecture and interiors</td><td>Junior Architect, MuseLAB</td><td>Dec 2020 to Jun 2023</td></tr>
<tr><td>Commercial hotel</td><td>Doha, Qatar</td><td>5,000,000 sq ft</td><td>Architecture</td><td>Trainee Architect, MZP</td><td>2019</td></tr>
<tr><td>Commercial complex</td><td>Doha, Qatar</td><td>2,000,000 sq ft</td><td>Architecture</td><td>Trainee Architect, MZP</td><td>2019</td></tr>
<tr><td>Mall</td><td>Doha, Qatar</td><td>3,000,000 sq ft</td><td>Architecture</td><td>Trainee Architect, MZP</td><td>2019</td></tr></tbody></table></div></section>
<section class="pj-sec"><h3>Published work</h3><h4 class="ab-ph">Hacienda, Coimbatore</h4>${pressList("hacienda")}<h4 class="ab-ph">Singhal Farmhouse, Raipur, published as The Three Stooges</h4>${pressList("singhal-farmhouse")}<h4 class="ab-ph">Tango Dreams, Mumbai</h4>${pressList("tango-dreams")}<h4 class="ab-ph">3 Palm Trees, Khattalwada</h4>${pressList("three-palm-trees")}<h4 class="ab-ph">Serendipity: Tree of Life, Goa</h4>${pressList("serendipity")}</section>
<section class="pj-sec"><h3>Production designers worked with</h3><p class="ab-c">Arzoo Ali · Lavanya Grover · Juhi Agarwal · Priya Ahluwalia · Anindya Choudhury (Bodo) · Raveena Singh · Daaku Aunties · Dhara Jain · Bhavani · Avyakta · Nikita Jain</p></section>
<section class="pj-sec"><h3>Contact</h3><p class="ab-c">For commissions, collaborations and set work.<br>idreeskasuworks@gmail.com · +91 882 8889 882 · Mumbai, India</p></section>
<nav class="pj-nav"><span></span><button type="button" data-idx="1"><small>Next</small>Index of works</button></nav></div>`;
const CONTACT='<div class="ct"><p class="pj-k">Contact · Mumbai</p><h2 class="ct-h"><b>Let’s</b> <b style="animation-delay:.12s">talk.</b></h2><p class="ct-s">Hoping to make something beautiful, or a little crazy, together.</p><div class="ct-l"><div><small>Write</small><a href="mailto:idreeskasuworks@gmail.com">idreeskasuworks@gmail.com</a></div><div><small>Call</small><a href="tel:+918828889882">+91 882 8889 882</a></div><div><small>Studio</small><span>Mumbai, India</span></div><div><small>For</small><span>Commissions, collaborations and set work</span></div></div></div>';
function openContact(){select(null);abOpen=true;pjOpen=true;pjS.innerHTML=CONTACT;pjS.scrollTop=0;$('pj-back').textContent='Back';pj.classList.add('on');pj.setAttribute('aria-hidden','false');stop();$('pj-back').focus();}
function openAbout(){select(null);abOpen=true;pjOpen=true;pjS.innerHTML=ABOUT;pjS.scrollTop=0;$('pj-back').textContent='Back';pj.classList.add('on');pj.setAttribute('aria-hidden','false');stop();$('pj-back').focus();}
$('abBtn').addEventListener('click',openAbout);
pjS.addEventListener('click',e=>{const b=e.target.closest('button[data-idx]');if(b){closeProj(false);openIndex();}});

$('idx-filter').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;idxFilter=b.dataset.g;for(const x of $('idx-filter').children)x.classList.toggle('on',x===b);buildIdx();});

/* ================= opening: a dot wakes, splits into the logo and the nucleus, and the cell assembles ================= */
{const root=document.documentElement,gate=$('gate'),sv=$('seed'),g=sv.getContext('2d'),mk=document.querySelector('.mark .logo i');
  const io=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,back=k=>{const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2);};
  let t0=0,tc=0,pS=0,rdy=0,lastN=0,LX=0,LY=0,LR=4.5,arrived=false,sw=0,sh=0;const R0=9;
  const fit=()=>{const d=Math.min(2,window.devicePixelRatio||1);sw=innerWidth;sh=innerHeight;sv.width=Math.round(sw*d);sv.height=Math.round(sh*d);g.setTransform(d,0,0,d,0,0);};fit();addEventListener('resize',()=>{if(seedTick)fit();},{passive:true});
  const disc=(x,y,r,a)=>{if(r<=.05||a<=0)return;g.globalAlpha=a;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();};
  const ring=(x,y,r,a,from,to)=>{if(a<=0)return;g.globalAlpha=a;g.lineWidth=1;g.beginPath();g.arc(x,y,r,from,to);g.stroke();};
  // the neck between two dividing dots, drawn by hand so it never depends on a browser filter
  const neck=(x,y1,r1,y2,r2,w)=>{if(w<=.2)return;const m=(y1+y2)/2;g.globalAlpha=1;g.beginPath();g.moveTo(x-r1*.92,y1+r1*.38);g.bezierCurveTo(x-r1*.7,y1+r1*1.05,x-w,m-(m-y1)*.35,x-w,m);g.bezierCurveTo(x-w,m+(y2-m)*.35,x-r2*.7,y2-r2*1.05,x-r2*.92,y2-r2*.38);
    g.lineTo(x+r2*.92,y2-r2*.38);g.bezierCurveTo(x+r2*.7,y2-r2*1.05,x+w,m+(y2-m)*.35,x+w,m);g.bezierCurveTo(x+w,m-(m-y1)*.35,x+r1*.7,y1+r1*1.05,x+r1*.92,y1+r1*.38);g.closePath();g.fill();};
  // The membrane leans towards the pointer, then unfurls as the nucleus divides.
  let reachX=0,reachY=0,leanX=0,leanY=0;
  gate.addEventListener('pointermove',event=>{
    const dx=event.clientX-ccx,dy=event.clientY-ccy;
    const pull=12/Math.max(70,Math.hypot(dx,dy));
    reachX=dx*pull;
    reachY=dy*pull;
  });
  gate.addEventListener('pointerleave',()=>{reachX=reachY=0;});
  function membrane(time,elapsed,dt){
    const release=cl(elapsed/1.55);
    const opacity=cl(time*2.5)*(1-release);
    if(!opacity)return;
    leanX+=(reachX-leanX)*Math.min(1,dt*5);
    leanY+=(reachY-leanY)*Math.min(1,dt*5);
    const radius=37+3*Math.sin(time*2.1)+release*release*Math.min(sw,sh)*.42;
    for(let layer=0;layer<2;layer++){
      g.beginPath();
      for(let step=0;step<=96;step++){
        const angle=TAU*step/96;
        const wobble=3*Math.sin(3*angle+time*1.4)+2*Math.cos(5*angle-time*1.8);
        const r=radius+layer*5+wobble+layer*Math.sin(2*angle+time)*2;
        g.lineTo(ccx+leanX+r*Math.cos(angle),ccy+leanY+r*Math.sin(angle)*.88);
      }
      g.closePath();
      g.globalAlpha=opacity*(layer?.21:.48);
      g.lineWidth=.85;
      g.stroke();
    }
    for(let i=0;i<22;i++){
      const angle=i*2.4+time*(.15+.05*(i%4));
      const r=radius*(.54+(i%7)*.044)+2*Math.sin(time*2+i);
      const x=ccx+leanX+r*Math.cos(angle),y=ccy+leanY+r*Math.sin(angle)*.88;
      if(i%4===0)ring(x,y,2.2,opacity*.54,0,TAU);
      else disc(x,y,.65+i%3*.35,opacity*.6);
    }
  }
  root.classList.add('pre');gate.focus({preventScroll:true});
  const finish=()=>{sv.remove();seedTick=null;};
  seedTick=now=>{if(!t0){t0=now;lastN=now;}const t=(now-t0)/1000,dtt=Math.min(.1,(now-lastN)/1000);lastN=now;const X=ccx,Y=ccy;
    g.globalAlpha=1;g.clearRect(0,0,sw,sh);g.fillStyle=INK;g.strokeStyle=INK;
    if(!reduce)membrane(t,phase===0?0:(now-tc)/1000,dtt);
    const wake=reduce?1:cl(t/.85),eb=wake<=0?0:back(wake),br=1+.09*Math.sin(t*2.3)+.03*Math.sin(t*5.1);
    let built=0;for(const o of orgs)if(o.spr)built++;const p=built/orgs.length;pS+=(p-pS)*Math.min(1,dtt*5);if(pS>.985&&wake>=1)rdy+=dtt;
    if(phase===0){
      disc(X,Y,R0*eb*br,1);disc(X+Math.cos(t*1.3)*6.4*eb,Y+Math.sin(t*1.9)*6.4*eb,5.4*eb,1);disc(X+Math.cos(t*.9+2)*7*eb,Y+Math.sin(t*1.45+4)*6*eb,4.6*eb,1);disc(X+Math.cos(-t*1.1+1)*5.8*eb,Y+Math.sin(-t*.8+3)*6.8*eb,4*eb,1);
      const ro=cl(wake*1.4)*(1-cl(rdy/.7)),a0=t*.9-Math.PI/2;ring(X,Y,22,.55*ro,a0,a0+TAU*Math.max(.02,pS));
      if(rdy>0){for(let i=0;i<2;i++){const q=((rdy+i*1.2)%2.4)/2.4;ring(X,Y,12+34*q,.5*(1-q)*(1-q)*cl(rdy/.6),0,TAU);}}
      if(document.activeElement===gate&&gate.matches(':focus-visible'))ring(X,Y,30,.35,0,TAU);
      const ta=reduce?1:cl(t*3)*(.85+.15*Math.sin(t*2.3));if(ta>0){g.globalAlpha=ta;g.fillStyle=MUTED;g.font='500 12px Jost, Futura, sans-serif';g.textAlign='center';try{g.letterSpacing='3px';}catch(_){}g.fillText('ENTER',X+1.5,Y+74);try{g.letterSpacing='0px';}catch(_){}}
      return;}
    // click: swell, stretch, pinch apart, then travel
    const u=(now-tc)/1000,off=1-cl(u/.4);if(off>0){const q=cl(u/.4);ring(X,Y,12+40*q,.5*off,0,TAU);}
    const s1=io(cl(u/.5)),s2=io(cl((u-.35)/1)),h=26*s2,rr=R0*(1+.5*s1)*(1-.28*s2),wob=1-cl(u/.5);
    const e1=io(cl((u-1.25)/1.5)),e2=io(cl((u-1.25)/1.2));
    const ax=X+(LX-X)*e1,ay=(Y-h)+(LY-(Y-h))*e1,ar=rr+(LR-rr)*e1;
    const n=orgs[0],nx=cx+n.x,ny=cy+n.y,bx=X+(nx-X)*e2,by=(Y+h)+(ny-(Y+h))*e2,nr=Math.max(11,n.rad*S*.45),bo=1-cl((u-1.75)/.75),brr=rr+(nr-rr)*e2;
    if(u<1.3){const w=rr*.95*Math.pow(1-cl((u-.35)/.85),1.6);if(h>1)neck(X,Y-h,rr,Y+h,rr,w);}
    if(wob>0){disc(X+Math.cos(t*1.3)*6.4*wob,Y+Math.sin(t*1.9)*6.4*wob,5.4*wob,1);disc(X+Math.cos(t*.9+2)*7*wob,Y+Math.sin(t*1.45+4)*6*wob,4.6*wob,1);}
    if(!arrived)disc(ax,ay,ar,1);disc(bx,by,brr,bo);
    if(u>2.8&&!arrived){arrived=true;root.classList.remove('wait');}
    if(u>3)finish();};
  const params=new URLSearchParams(location.search);
  const project=WORKS.findIndex(w=>w[5]===params.get('project'));
  const year=params.get('year');
  const films=params.get('view')==='films';
  const yearLink=year && WORKS.some(work=>String(work[0])===year);
  const open=()=>{if(phase)return;for(const o of orgs){o.tx0=o.x;o.ty0=o.y;o.appear=0;}
    root.classList.remove('pre');root.classList.add('wait','form');lead.style.opacity='0';gate.classList.add('go');T=0;phase=1;cx=ccx;cy=ccy;tc=performance.now();if(!t0)t0=tc;
    setTimeout(()=>gate.remove(),2600);
    const r=mk.getBoundingClientRect();LX=r.left+r.width/2;LY=r.top+r.height/2;LR=r.width/2;
    if(reduce||project>=0||yearLink||films||location.hash==='#skip'){
      T=IEND;
      root.classList.remove('wait');
      gate.remove();
      finish();
    }
  };
  gate.addEventListener('click',open);
  if(project>=0||yearLink||films||location.hash==='#skip')open();
  if(project>=0){openIndex();openProj(project);}
  else if(yearLink||films)openIndex(films?'films':'',yearLink?year:'');
}
document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
start();
window.__perf=()=>({resScale,DPR,costAvg,sprites:orgs.filter(o=>o.spr).length});
})();
