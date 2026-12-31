// Film: Agenten heben Vorgaenge von den Stapeln, ordnen sie und bringen den Menschen ein Ergebnis. film.zeig(T, sicht): T = Fortschritt 0..1 je Raum, sicht = Ausschnitt in Weltkoordinaten
window.film=(()=>{

const W=1536,H=864,PY=400,c=document.getElementById('film'),g=c.getContext('2d');
const cl=x=>x<0?0:x>1?1:x,e=x=>{x=cl(x);return x*x*x*(x*(6*x-15)+10)},mi=(a,b,t)=>a+(b-a)*t;
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const mk=(w,h)=>{const k=document.createElement('canvas');k.width=w;k.height=h;return k};
const ROOM=[[-40,370],[370,820],[820,1188],[1188,1576]];
// raum, start, herkunft x, treffpunkt, mensch, stapel
const J=[
 {r:0,t:0,from:[97,PY],hub:[170,492],to:[277,548],s:[[95,632],[145,628],[258,632],[330,622],[265,575],[240,470],[320,467]]},
 {r:1,t:0,from:[170,PY],hub:[452,492],to:[498,560],s:[[400,608],[485,640],[560,622],[430,472],[530,570]]},
 {r:1,t:.6,from:[170,PY],hub:[668,486],to:[655,558],s:[[600,570],[665,552],[625,630],[757,628],[718,563]]},
 {r:2,t:0,from:[452,PY],hub:[962,478],to:[966,558],s:[[895,420],[940,535],[935,638],[1035,640]]},
 {r:2,t:.6,from:[668,PY],hub:[1092,486],to:[974,566],s:[[1015,445],[1120,438],[1150,582],[1095,640],[1060,560]]},
 {r:3,t:0,from:[962,PY],hub:[1262,470],to:[1392,580],s:[[1328,575],[1318,570]]}];
const D={trip:1.3,lift:1.5,sort:1.15,join:.75,give:.95},SUM=D.trip+D.lift+D.sort+D.join+D.give;
for(const j of J){const n=j.r===3?8:15;j.p=[];for(let i=0;i<n;i++){const s=j.s[i%j.s.length];j.p.push({x:s[0]+(rnd()-.5)*22,y:s[1]-rnd()*16,d:rnd()*.75,a:rnd()*6.28,R:26+rnd()*30,v:1.6+rnd()*1.3,q:rnd()*6.28,i,k:[0,1,2,3,4,5][(i*5+j.r+(i>5)+(i>11))%6]})}j.n=n}
const DIM=mk(W,H);{const q=DIM.getContext('2d');q.filter='blur(3px)';q.fillStyle='rgba(3,16,24,.44)';q.beginPath();[[50,347],[380,263],[424,300],[600,263],[612,300],[832,262],[834,334],[1192,262],[1194,336],[1510,356],[1508,374],[1494,378],[1492,664],[50,662]].forEach((a,i)=>i?q.lineTo(...a):q.moveTo(...a));q.fill()}
const MEN=[[200,578],[285,572],[543,580],[502,575],[655,568],[972,585],[1325,565],[1372,592],[1424,590]];
let A,B,C,mask=mk(W/2,H/2),m=mask.getContext('2d'),lay=mk(2,2),l=lay.getContext('2d');
const RAND=mk(512,288);{const q=RAND.getContext('2d');let z=q.createLinearGradient(0,0,512,0);[[0,0],[.035,1],[.965,1],[1,0]].forEach(([p,a])=>z.addColorStop(p,`rgba(0,0,0,${a})`));q.fillStyle=z;q.fillRect(0,0,512,288);q.globalCompositeOperation='destination-in';z=q.createLinearGradient(0,0,0,288);[[0,0],[.09,1],[.88,1],[1,0]].forEach(([p,a])=>z.addColorStop(p,`rgba(0,0,0,${a})`));q.fillStyle=z;q.fillRect(0,0,512,288)}
const ZEIT=[7,7.5,7.5,7];
function spot(x,y,r,a){if(a<=0)return;const q=m.createRadialGradient(x/2,y/2,0,x/2,y/2,r/2);q.addColorStop(0,`rgba(0,0,0,${a})`);q.addColorStop(.55,`rgba(0,0,0,${a*.9})`);q.addColorStop(1,'rgba(0,0,0,0)');m.fillStyle=q;m.fillRect((x-r)/2,(y-r)/2,r,r)}
const GL={};function glow(x,y,r,a,col='255,205,120'){let S=GL[col];if(!S){S=GL[col]=mk(128,128);const k=S.getContext('2d'),q=k.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,`rgba(${col},1)`);q.addColorStop(.35,`rgba(${col},.35)`);q.addColorStop(1,`rgba(${col},0)`);k.fillStyle=q;k.fillRect(0,0,128,128)}g.globalAlpha=Math.max(0,Math.min(1,a));g.drawImage(S,x-r,y-r,2*r,2*r);g.globalAlpha=1}
// k: 0 mail, 1 liste, 2 zeichnung, 3 termin, 4 sprachnachricht, 5 bild, 9 fertiges ergebnis
const INK='#4c5a60',BR='#b9832b';
const KARTE={};function karte(k){if(KARTE[k])return KARTE[k];const S=mk(224,224),g=S.getContext('2d');KARTE[k]=S;g.translate(112,112);g.scale(6,6);g.shadowColor='rgba(15,8,0,.5)';g.shadowBlur=16;g.shadowOffsetY=9;g.strokeStyle=INK;g.fillStyle='#f4f0e7';g.lineWidth=1.1;g.lineJoin=g.lineCap='round';
 const R=(w,h,q=1.4)=>{g.beginPath();g.roundRect(-w/2,-h/2,w,h,q);g.fill();g.shadowColor='transparent'},P=(...q)=>{g.beginPath();q.forEach((o,i)=>i?g.lineTo(o[0],o[1]):g.moveTo(o[0],o[1]));g.stroke()};
 if(k===0){R(18,12.5);P([-8,-5],[0,1.4],[8,-5])}
 else if(k===1){R(12.5,17);for(let i=0;i<4;i++){P([-1.6,-5+i*3.4],[4,-5+i*3.4]);g.fillStyle=BR;g.fillRect(-4.6,-6+i*3.4,1.9,1.9)}}
 else if(k===2){g.fillStyle='#cfdde2';R(18,14);g.beginPath();g.arc(-2.5,0,4,0,7);g.moveTo(-1,0);g.arc(-2.5,0,1.5,0,7);g.stroke();P([4,-4],[4,4]);P([2.8,-4],[5.2,-4]);P([2.8,4],[5.2,4])}
 else if(k===3){R(14.5,14.5);g.fillStyle=BR;g.fillRect(-7.2,-7.2,14.4,3.6);g.fillStyle=INK;for(let i=0;i<6;i++)g.fillRect(-4.8+(i%3)*3.8,-1.2+(i>2)*3.7,2,2)}
 else if(k===4){g.beginPath();g.roundRect(-9.5,-6.5,19,12,5);g.moveTo(-5,5);g.lineTo(-6.5,9.5);g.lineTo(-.5,5.2);g.fill();g.shadowColor='transparent';[2,5,3,6.5,4,2.4].forEach((o,i)=>P([-5.5+i*2.2,-.5-o/2],[-5.5+i*2.2,-.5+o/2]))}
 else if(k===5){R(17,13.5);g.fillStyle='#8fa9a6';g.fillRect(-6.8,-5,13.6,10);g.fillStyle='#f4e3b8';g.beginPath();g.arc(3.4,-2,1.5,0,7);g.fill();g.fillStyle='#4f6b67';g.beginPath();g.moveTo(-6.8,5);g.lineTo(-2,-1.6);g.lineTo(2,3);g.lineTo(3.6,1.4);g.lineTo(6.8,5);g.fill()}
 else{g.fillStyle='#fff4d6';R(15,19,1.8);g.strokeStyle='#c9a765';P([-4.5,-5.5],[4.5,-5.5]);P([-4.5,-2.5],[2.5,-2.5]);g.strokeStyle=BR;g.lineWidth=2;P([-3.4,4],[-.8,6.4],[4,1])}
 return S}
function sheet(x,y,rot,flip,s,a,k){if(a<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(s*Math.max(.22,Math.abs(flip)),s);g.globalAlpha=a;g.drawImage(karte(k),-112/6,-112/6,224/6,224/6);g.restore()}
// weg des lichts: hoch zur leitung, entlang, hinunter
function trip(j,u){const[x0]=j.from,[hx,hy]=j.hub,L=Math.abs(hx-x0),d=hy-PY,s=e(u)*(L+d);return s<L?[x0+Math.sign(hx-x0)*s,PY]:[hx,PY+s-L]}
// das neue stockwerk: umriss aus licht, dann waechst es von unten nach oben, baeume treiben aus, lampen gehen an
const BAUM=[[78,160,112],[846,930,136],[922,1048,116],[1026,1112,150]],FEN=[158,245,334,415,497,585,673,760,846];let baeume=null;
function teil(x,y,w,h){const k=C.width/W;g.drawImage(C,x*k,y*k,w*k,h*k,x,y,w,h)}
function dach(){g.beginPath();g.moveTo(-10,-10);g.lineTo(W+10,-10);[[W+10,356],[1194,337],[1192,263],[836,337],[835,262],[618,327],[616,308],[600,264],[426,317],[424,309],[380,264],[50,348],[-10,348]].forEach(p=>g.lineTo(...p));g.closePath();g.clip()}
function wachsen(t){
 const st=(a,b)=>e((t-a)/(b-a)),sockel=st(.2,.36),box=st(.34,.68),ende=st(.82,1);
 if(!baeume)baeume=BAUM.map(([a,b,y])=>{const s=2,w=b-a,h=272-y,k=mk(w*s,h*s),q=k.getContext('2d'),z=C.width/W;q.drawImage(C,a*z,y*z,w*z,h*z,0,0,w*s,h*s);q.globalCompositeOperation='destination-in';q.filter='blur(7px)';q.beginPath();q.ellipse(w*s/2,h*s*.56,w*s*.43,h*s*.5,0,0,7);q.rect(w*s*.3,h*s*.6,w*s*.4,h*s*.5);q.fill();return k});
 g.save();dach();
 if(sockel>0){const y=336-66*sockel;g.save();g.beginPath();g.rect(62,y,1099,340-y);g.clip();teil(62,270,1099,70);g.restore();const r=st(.34,.46);if(r>0){g.globalAlpha=r;teil(84,236,74,34);teil(846,236,315,34);g.globalAlpha=1}}
 if(box>0){const y=271-174*box;g.save();g.beginPath();g.rect(157,y,689,271-y);g.clip();teil(157,96,689,175);
  for(let i=0;i<8;i++){const an=st(.68+i*.018,.76+i*.018);g.fillStyle=`rgba(3,15,21,${.74*(1-an)})`;g.fillRect(FEN[i],i?114:114,FEN[i+1]-FEN[i],160)}g.restore();
  if(box<1){g.globalCompositeOperation='lighter';const q=g.createLinearGradient(0,y-10,0,y+16);q.addColorStop(0,'rgba(255,190,90,0)');q.addColorStop(.4,'rgba(255,214,140,.75)');q.addColorStop(1,'rgba(255,180,80,0)');g.fillStyle=q;g.fillRect(157,y-10,689,26);g.globalCompositeOperation='source-over'}}
 BAUM.forEach(([a,b,y],i)=>{const s=st(.5+i*.05,.76+i*.05);if(s<=0)return;const w=b-a,h=272-y,k=s*(1+.05*Math.sin(Math.PI*s));g.globalAlpha=Math.min(1,s*2.2);g.drawImage(baeume[i],(a+b)/2-w*k/2,272-h*k,w*k,h*k);g.globalAlpha=1});
 g.restore();
 // umriss
 const weg=1-st(.74,.92);if(weg>0){const L=(p,q)=>{if(q<=0)return;const x=p[0],y=p[1],X=mi(x,p[2],q),Y=mi(y,p[3],q);g.moveTo(x,y);g.lineTo(X,Y);if(q<1)sp.push([X,Y])},sp=[];g.beginPath();
  const a=st(.02,.12),b=st(.1,.24),c1=st(.2,.32),d=st(.3,.42);L([372,PY,372,270],a);L([826,PY,826,270],a);L([372,270,62,270],b);L([372,270,599,270],b);L([826,270,599,270],b);L([826,270,1161,270],b);L([158,270,158,98],c1);L([845,270,845,98],c1);L([158,98,501,98],d);L([845,98,501,98],d);
  g.globalCompositeOperation='lighter';g.strokeStyle=`rgba(255,180,80,${.2*weg})`;g.lineWidth=7;g.stroke();g.strokeStyle=`rgba(255,214,140,${.95*weg})`;g.lineWidth=1.7;g.stroke();sp.forEach(p=>glow(p[0],p[1],20,.9*weg));g.globalCompositeOperation='source-over'}
 if(ende>0){g.globalAlpha=ende;g.drawImage(C,0,0,W,H);g.globalAlpha=1}
}
function draw(T,v){
 if(lay.width!==c.width||lay.height!==c.height){lay.width=c.width;lay.height=c.height}
 const q0=c.width/v.w,M=[q0/1.5,0,0,q0/1.5,-v.x*q0,-v.y*q0],uhr=T.slice(0,4).map((x,i)=>x<=0?-1:x*ZEIT[i]);
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.setTransform(...M);
 const back=0;
 g.drawImage(A,0,0,W,H);g.drawImage(DIM,0,0);
 // maske: was schon erledigt ist
 m.clearRect(0,0,W/2,H/2);
 for(const j of J){if(j.r===3)continue;const u=uhr[j.r]-j.t-D.trip;j.s.forEach((q,i)=>spot(q[0],q[1]-4,46,e((u-.35-i*.16)/.9)))}
 m.globalCompositeOperation='destination-out';for(const q of MEN){m.save();m.translate(q[0]/2,q[1]/2);m.scale(.62,1);const z=m.createRadialGradient(0,0,0,0,0,40);z.addColorStop(0,'#000');z.addColorStop(.75,'#000');z.addColorStop(1,'rgba(0,0,0,0)');m.fillStyle=z;m.fillRect(-40,-40,80,80);m.restore()}m.globalCompositeOperation='source-over';
 ROOM.forEach((r,i)=>{const js=J.filter(j=>j.r===i),t1=Math.max(...js.map(j=>j.t))+SUM-.55,a=e((uhr[i]-t1)/.7);if(a<=0)return;const q=m.createLinearGradient((r[0]-8)/2,0,(r[1]+8)/2,0),f=16/(r[1]-r[0]+16);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(f,`rgba(0,0,0,${a})`);q.addColorStop(1-f,`rgba(0,0,0,${a})`);q.addColorStop(1,'rgba(0,0,0,0)');m.fillStyle=q;m.fillRect((r[0]-8)/2,0,(r[1]-r[0]+16)/2,H/2);
  if(i&&a){const z=m.createLinearGradient((r[0]-24)/2,0,(r[0]+24)/2,0);z.addColorStop(0,'rgba(0,0,0,0)');z.addColorStop(.5,`rgba(0,0,0,${a})`);z.addColorStop(1,'rgba(0,0,0,0)');m.fillStyle=z;m.fillRect((r[0]-24)/2,0,24,H/2)}});
 l.setTransform(1,0,0,1,0,0);l.globalCompositeOperation='source-over';l.clearRect(0,0,lay.width,lay.height);l.setTransform(...M);l.drawImage(mask,0,0,W,H);l.globalCompositeOperation='source-in';l.drawImage(B,0,0,W,H);
 g.globalAlpha=1;g.setTransform(1,0,0,1,0,0);g.drawImage(lay,0,0);g.setTransform(...M);
 if(T[4]>0)wachsen(T[4]);
 // agenten und blaetter
 const vis=1-back;
 for(const j of J){if(uhr[j.r]<0)continue;const u=uhr[j.r]-j.t;if(u<0)continue;const[hx,hy]=j.hub,a1=D.trip,a2=a1+D.lift,a3=a2+D.sort,a4=a3+D.join,a5=a4+D.give;
  let x,y;if(u<a1)[x,y]=trip(j,u/a1);else{x=hx+Math.sin(u*1.7+hx)*2;y=mi(hy+Math.sin(u*2.3)*2,PY,e((u-a4-.15)/.95))}
  const idle=e((u-a4)/1.2),pu=.85+.15*Math.sin(u*3+hx);
  g.globalCompositeOperation='lighter';
  if(u<a1)for(let k=1;k<9;k++){const q=trip(j,Math.max(0,u/a1-k*.018));glow(q[0],q[1],9-k*.7,.22,'255,190,90')}
  glow(x,y,mi(95,26,idle),mi(.42,.3,idle)*vis);glow(x,y,15,.95*pu*vis);
  // lichtfaden zu dem stapel, der gerade gelesen wird
  if(u>a1&&u<a2+.2)j.s.forEach((q,i)=>{const z=u-a1-i*.16,o=Math.sin(Math.PI*cl(z/.95));if(o>0){const L=g.createLinearGradient(x,y,q[0],q[1]);L.addColorStop(0,`rgba(255,215,140,${.5*o})`);L.addColorStop(1,'rgba(255,215,140,0)');g.strokeStyle=L;g.lineWidth=1.3;g.beginPath();g.moveTo(x,y);g.lineTo(q[0],q[1]);g.stroke()}});
  g.globalCompositeOperation='source-over';g.fillStyle=`rgba(255,250,235,${vis})`;g.beginPath();g.arc(x,y,mi(3.6,2.2,idle),0,7);g.fill();
  const cols=j.n>12?5:4,rows=j.n/cols;
  for(const b of j.p){const k=u-a1-b.d*.8;if(k<0||u>a4)continue;
   const up=e(k/.95),an=b.a+u*b.v,ox=hx+Math.cos(an)*b.R*1.25,oy=hy+Math.sin(an)*b.R*.62;
   let X=mi(b.x,ox,up),Y=mi(b.y,oy,up)-Math.sin(up*Math.PI)*16,ro=Math.sin(b.q+u*2)*.9*up,fl=mi(1,Math.cos(b.q+u*3.1),up);
   const so=e((u-a2-(b.i/j.n)*.35)/.75),gx=hx+(b.i%cols-(cols-1)/2)*22,gy=hy+22+(Math.floor(b.i/cols)-(rows-1)/2)*20;
   X=mi(X,gx,so);Y=mi(Y,gy,so);ro*=1-so;fl=mi(fl,1,so);
   const jo=e((u-a3-(1-b.i/j.n)*.15)/.55);X=mi(X,hx,jo);Y=mi(Y,hy+22,jo);
   sheet(X,Y,ro,fl,1.12,cl(k/.2)*(jo>.98?0:1),b.k)}
  if(u>a3+.45&&u<a5+.7){const q=e((u-a4)/D.give),X=mi(hx,j.to[0],q),Y=mi(hy+22,j.to[1],q)-Math.sin(q*Math.PI)*14,o=e((u-a3-.45)/.25)*(1-e((u-a5-.1)/.6));g.globalCompositeOperation='lighter';glow(X,Y,34,.55*o);g.globalCompositeOperation='source-over';sheet(X,Y,0,1,mi(1.7,1.15,q),o,9)}
 }
 g.globalCompositeOperation='destination-in';g.drawImage(RAND,0,0,W,H);g.globalCompositeOperation='source-over';
}
const BR0=innerWidth>820?3456:2048,small=i=>{const k=mk(BR0,BR0*9/16);k.getContext('2d').drawImage(i,0,0,BR0,BR0*9/16);return k};
const o={da:false,zeig:(T,v)=>{if(A&&B&&C)draw(T,v)}},bilder=document.querySelectorAll('#betrieb img');
Promise.all([...bilder].map(b=>b.decode())).then(()=>{A=small(bilder[0]);B=small(bilder[1]);C=small(bilder[2]);o.zeig([1,1,1,1,.5],{x:0,y:0,w:1024,h:576});o.da=true;dispatchEvent(new Event('filmda'))}).catch(()=>{});
return o})();
