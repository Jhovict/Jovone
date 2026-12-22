/* Herança Torta — o prédio do tio Dagoberto em 8 pontos de reforma.
   Cada ponto tem estado 0 (ruína) e 1 (reformado) e já vem na posição certa:
   basta somar os grupos na mesma origem. Fachada em z=0; o interior vai até z=-5. */
(function(){
'use strict';
const {Modelo,rnd,ent,caixa,cil,bola,rosca,torno,tubo,forma,extr,ret,borrao,reg,tabua,mato,pecas}=HT,{MAD,MADE,MADV,FERRO,PRETO,LATAO,CREME,PETROLEO,MOSTARDA,BARRO}=HT.cores;
const PI=Math.PI,W=3.5,D=5,PISO=.15,P='Prédio';
const PORTA=[-.9,PISO,.9,2.5],JE=[-2.95,1.05,-1.75,2.25],JD=[1.6,1.05,3,2.25];
/* degraus de tijolo quebrado entre dois pontos */
function quebra(x0,y0,x1,y1){const o=[],n=Math.max(2,Math.round(Math.abs(x1-x0)/.125));let y=y0;for(let i=0;i<n;i++){const x=x0+(x1-x0)*i/n,X=x0+(x1-x0)*(i+1)/n,a=y0+(y1-y0)*(i+.5)/n;y=Math.round((a+ent(-.13,.13))/.0833)*.0833;o.push([x,y],[X,y])}return o}
const platib=()=>{const p=[[W,3.45],[2.6,3.45],[2.6,3.75],[1.5,3.75]];for(let i=0;i<=10;i++){const a=i/10*PI;p.push([Math.cos(a)*1.15,3.95+Math.sin(a)*.5])}p.push([-1.5,3.75],[-2.6,3.75],[-2.6,3.45],[-W,3.45]);return p};
const furos=()=>[ret(PORTA[0],PORTA[1],PORTA[2],PORTA[3]),ret(...JE),ret(...JD)].map(r=>r.reverse());
// === PAREDES ===
function paredes(novo){const m=new Modelo('paredes'),e=.18;
 let topo=platib();
 if(!novo){topo=[...quebra(W,2.75,2.3,2.95),...quebra(2.3,3.0,1.35,3.7)];for(let i=2;i<=10;i++){const a=i/10*PI;topo.push([Math.cos(a)*1.15,3.95+Math.sin(a)*.5])}topo.push([-1.5,3.75],[-2.6,3.75],[-2.6,3.45],[-W,3.45])}
 const cont=[[-W,0],[W,0],...topo];
 m.add(extr(forma(cont,furos()),e),'tijolo','#ffffff',{p:[0,0,-e],v:0,fixo:1});
 const cor=novo?'#8fc7b8':'#c3cfbe';
 // reboco da fachada
 if(novo){m.add(extr(forma(cont,furos()),.025),'reboco',cor,{p:[0,0,0],v:0});
  const f=(x0,y0,x1,y1,c,d=.05)=>m.add(caixa(x1-x0,y1-y0,d,.012),'reboco',c,{p:[(x0+x1)/2,(y0+y1)/2,.025+d/2-.01],v:.02});
  for(const [a,b]of[[-W-.01,-1.03],[1.03,W+.01]])f(a,0,b,.85,PETROLEO,.035),f(a,.85,b,.93,CREME,.06);
  for(const J of[JE,JD]){f(J[0]-.12,J[1]-.1,J[2]+.12,J[1],CREME,.12);f(J[0]-.1,J[3],J[2]+.1,J[3]+.12,CREME,.07);f(J[0]-.1,J[1],J[0],J[3],CREME);f(J[2],J[1],J[2]+.1,J[3],CREME)}
  f(-1.04,0,-.9,2.5,CREME);f(.9,0,1.04,2.5,CREME);f(-1.12,2.5,1.12,2.66,CREME,.08);
  f(-W-.04,2.82,W+.04,2.92,CREME,.13);f(-W-.02,2.92,W+.02,2.97,MOSTARDA,.08);
  // coroamento e relevo da platibanda (sol art déco sertanejo)
  for(const s of[-1,1]){const g=(a,b,y)=>f(Math.min(s*a,s*b),y,Math.max(s*a,s*b),y+.09,CREME,.12);g(2.56,3.56,3.42);g(1.42,2.66,3.72);f(s<0?-2.66:2.56,3.42,s<0?-2.56:2.66,3.8,CREME,.1);g(1.1,1.5,3.86);f(s<0?-1.5:1.42,3.72,s<0?-1.42:1.5,3.95,CREME,.1);
   for(const [x,y]of[[2.05,3.62],[3.05,3.33]])m.add(extr(forma([[-.12,0],[0,-.075],[.12,0],[0,.075]]),.03,.008),'reboco',MOSTARDA,{p:[s*x,y-.02,.02]})}
  m.add(rosca(1.15,.055,PI,36),'reboco',CREME,{p:[0,3.95,.04],s:[1,.46,1]});
  m.add(extr(forma([...Array(17)].map((_,i)=>[Math.cos(i/16*PI)*.2,Math.sin(i/16*PI)*.13])),.05,.008),'reboco',MOSTARDA,{p:[0,3.98,.02]});
  for(let i=1;i<10;i++){const a=i/10*PI,k=1/Math.hypot(Math.cos(a)/1,Math.sin(a)/.43),r0=.27,r1=k*.93;const c=Math.cos(a),s=Math.sin(a);m.add(extr(forma([[c*r0*1-s*.012,s*r0*.72+c*.012],[c*r0+s*.012,s*r0*.72-c*.012],[c*r1+s*.035,s*r1-c*.035],[c*r1-s*.035,s*r1+c*.035]]),.03,.005),'reboco',i%2?BARRO:MOSTARDA,{p:[0,3.98,.02]})}
 }else{const t=[];const q=quebra(W-.02,.35,-W+.02,.5);
  const alto=[...topo].map(([x,y])=>[Math.max(-W+.01,Math.min(W-.01,x)),y-ent(.03,.09)]);
  // contorno irregular: base comida pela umidade; a porta corta o contorno
  const baseE=[],baseD=[];for(let i=0;i<=14;i++)baseE.push([-W+.01+i*(W-.95)/14,.3+ent(-.16,.22)]);for(let i=0;i<=14;i++)baseD.push([.95+i*(W-.96)/14,.32+ent(-.18,.28)]);
  const c=[...baseE,[-.93,2.52],[.93,2.52],...baseD,...alto];
  const bur=[[-1.33,2.8,.24],[2.45,2.62,.16],[-2.35,.72,.17],[1.28,1.45,.2],[-2.1,3.2,.26],[.1,3.35,.32],[-3.2,2.6,.18],[-1.32,1.2,.22]].map(b=>borrao(...b).reverse());
  m.add(extr(forma(c,[ret(...JE).reverse(),ret(...JD).reverse(),...bur]),.025),'reboco',cor,{pinta:(x,y)=>y<.8?'#a9a48c':y>3?'#b3bdac':cor,v:0,p:[0,0,0]});
  // manchas de barrado antigo e rachaduras
  for(const pts of[[[1.05,2.5],[1.2,2.72],[1.15,2.95],[1.4,3.2],[1.38,3.5]],[[-1.75,1.05],[-1.6,.85],[-1.68,.6],[-1.5,.45]],[[-2.95,2.25],[-3.1,2.45],[-3.05,2.8],[-3.25,3.1]]])m.add(tubo(pts.map(q=>[q[0],q[1],.027]),.007,18,4),'liso','#4a4038');
  for(let i=0;i<16;i++)m.add(caixa(.23,.075,.11,.008),'barro',['#b5552f','#a84b2b'][i%2],{p:[ent(2.1,3.9),.04+(i%5==0?.07:0),ent(.12,.75)],r:[ent(-.2,.2),rnd()*6,ent(-.2,.2)],v:.12});
  mato(m,-3.3,0,.12,14,.5);mato(m,1.4,0,.12,12,.4,'#9a9a45');mato(m,-1.5,0,.1,9,.3);mato(m,2.9,2.75,-.1,8,.3)}
 // laterais e fundo
 for(const s of[-1,1]){const q=!novo&&s>0?quebra(1.7,3.1,0,2.4):null,pts=[[0,0],[D-.02,0],[D-.02,2.7],...(q?[[1.7,3.1],...q]:[[0,3.3]])];
  const jan=ret(1.9,1.2,3.1,2.2).reverse();m.add(extr(forma(pts,[jan]),e),'tijolo','#ffffff',{r:[0,PI/2,0],p:[s>0?W-e:-W,0,-.0],v:0,fixo:1});
  const cam=(x,k)=>{const pp=novo?pts:[[.02,.05],...Array.from({length:13},(_,i)=>[.1+i*.38,.35+ent(-.15,.2)]),[D-.05,2.6],[1.8,2.92],...(q?[[1.75,2.75],[1.3,2.3],[.7,2.35],[.02,1.8]]:[[.02,3.15]])];const fr=novo?[jan]:[jan,borrao(1.2,1.55,.3).reverse(),borrao(3.7,1.5,.38).reverse()];m.add(extr(forma(pp,fr),.02),'reboco',k?(novo?'#f1e3c4':'#cfc7b0'):cor,{r:[0,PI/2,0],p:[x,0,0],v:0})};
  cam(s>0?W:-W-.02,0);cam(s>0?W-e-.02:-W+e,1);
  // cobogó nas janelas laterais
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){if(!novo&&rnd()<.35)continue;const z=-2.05-i*.3,y=1.325+j*.25;m.add(rosca(.095,.022,6.2832,14),'barro',novo?BARRO:'#a3573a',{p:[s*(W-.09),y,z],r:[0,PI/2,0]});for(const t of[-1,1]){m.add(caixa(.1,.025,.3,.004),'barro',novo?BARRO:'#a3573a',{p:[s*(W-.09),y+t*.115,z]});m.add(caixa(.1,.25,.025,.004),'barro',novo?BARRO:'#a3573a',{p:[s*(W-.09),y,z+t*.14]})}}}
 m.add(caixa(2*W,2.7,e,.004),'tijolo','#ffffff',{p:[0,1.35,-D+e/2],v:0,fixo:1});
 const larg=2*W-2*e-.04;if(novo){m.add(caixa(larg,1.5,.02,.003),'azulejo','#ffffff',{p:[0,.9,-D+e+.012],v:0});m.add(caixa(larg,.05,.03,.006),'azulejo',PETROLEO,{p:[0,1.67,-D+e+.015]});m.add(caixa(larg,1.05,.02,.003),'reboco','#f1e3c4',{p:[0,2.2,-D+e+.012],v:0});m.add(caixa(larg+.4,2.7,.02,.003),'reboco',cor,{p:[0,1.35,-D-.01],v:0})}
 else{const a=-larg/2;m.add(extr(forma([[a,.4],[a+2,.25],[a+4,.5],[-a,.3],[-a,2.6],[a+4,2.65],[a,2.6]],[borrao(-1.7,1.5,.5).reverse(),borrao(1.2,1.9,.45).reverse(),borrao(2.5,1.1,.3).reverse()]),.02),'reboco','#cfc7b0',{p:[0,0,-D+e],sujo:.2,v:0})}
 return m.fim()}
// === TELHADO === cai da platibanda para os fundos
function telhado(novo){const m=new Modelo('telhado'),z0=-.2,z1=-5.35,y0=3.32,y1=2.72,inc=Math.atan2(y0-y1,z0-z1),L=Math.hypot(z0-z1,y0-y1),c=novo?MADE:'#6f6252';
 const noP=(t,x,h=0)=>[x,y0+(y1-y0)*t+h*Math.cos(inc),z0+(z1-z0)*t-h*Math.sin(inc)];
 const buraco=(x,t)=>!novo&&(Math.hypot((x-1.9)/1.6,(t-.35)/.33)<1||Math.hypot((x+1.7)/.8,(t-.68)/.17)<1);
 for(let i=0;i<=8;i++){const x=-3.3+i*.825,qb=!novo&&(i==6||i==5);const k=qb?.36:1;m.add(caixa(.07,.09,L*k,.006),'madeira',c,{p:noP(qb?1-k/2:.5,x,-.09),r:[-inc,0,0],v:.1});if(qb)m.add(caixa(.07,.09,1.5,.006),'madeira',c,{p:[x-.1,1.15,-1.7-i*.12],r:[i==6?.95:1.15,.2,0]})}
 for(const t of[.05,.5,.95])m.add(caixa(novo||t!=.5?6.9:3.9,.1,.09,.008),'madeira',c,{p:(()=>{const q=noP(t,novo||t!=.5?0:-1.5,-.18);return q})()});
 const nx=36,nz=13,pz=L/nz,cores=novo?['#c9643c','#c05a34','#d0714a']:['#8f5a42','#a2644a','#7c5140','#8a6b55'];
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const x=-3.6+(i+.5)*.2,t=(j+.5)/nz;if(buraco(x+ent(-.1,.1),t+ent(-.03,.03)))continue;const j1=novo?.004:.03,h=(novo?0:-.12*Math.max(0,1-Math.hypot((x-1.9)/2.4,(t-.35)/.5)))+.015;
  const g=()=>new THREE.CylinderGeometry(.088,.1,pz*1.14,7,1,true,-PI/2,PI),cor=cores[rnd()*cores.length|0];
  m.add(g(),'barro',cor,{p:noP(t,x+ent(-j1,j1),h),r:[-PI/2-inc-.03+PI,PI,0+ent(-j1,j1)*2],v:.1});
  if(i<nx-1)m.add(g(),'barro',cor,{p:noP(t,x+.1,h+.055),r:[-PI/2-inc-.03,0,ent(-j1,j1)*2],v:.1})}
 if(!novo){for(let i=0;i<14;i++)m.add(new THREE.CylinderGeometry(.085,.1,ent(.2,.42),7,1,true,-PI/2,PI),'barro',cores[i%4],{p:[ent(.7,3),.19+ent(0,.06),ent(-2.8,-.9)],r:[-PI/2+ent(-.3,.3),0,rnd()*6]});mato(m,...noP(.8,-.6,.06),9,.28,'#9a9a45');mato(m,...noP(.55,-2.9,.06),8,.25)}
 return m.fim()}
// === PISO E CALÇADA ===
function piso(novo){const m=new Modelo('piso');m.add(caixa(2*W+.1,.12,D+.05,.01),'cimento','#a59c8c',{p:[0,.06,-D/2],v:0});
 if(novo){m.add(caixa(2*W-.36,.03,D-.3,.004),'ladrilho','#ffffff',{p:[0,PISO-.012,-D/2],v:0,fixo:1});m.add(caixa(1.8,.034,.34,.006),'cimento','#8f3f2c',{p:[0,PISO-.012,0]});m.add(caixa(7.8,.12,1.9,.03),'cimento','#d8d0c0',{p:[0,.06,.97],v:0});for(let i=-3;i<=3;i++)m.add(caixa(.012,.004,1.86,.001),'liso','#8d8577',{p:[i*1.1,.121,.97]});m.add(caixa(7.8,.14,.12,.03),'cimento',MOSTARDA,{p:[0,.07,1.95],pinta:(x)=>Math.floor((x+10)/1.3)%2?MOSTARDA:'#f2e6cc'})}
 else{m.add(extr(forma(ret(-3.3,.2,3.3,4.8),[borrao(1.8,1.8,.85,18).reverse(),borrao(-1.8,3.3,.6).reverse(),borrao(-.6,1.1,.32).reverse()]),.03),'cimento','#bdb3a1',{r:[-PI/2,0,0],p:[0,.12,0],pinta:(x,y)=>'#bdb3a1'});
  m.add(caixa(6.6,.012,4.7,.002),'terra','#c9b49c',{p:[0,.124,-2.46],v:0});
  const pl=[[-3.05,.95,1.5,1.8,.0],[-1.45,1,1.5,1.75,.03],[.2,.95,1.6,1.8,-.03],[1.9,1.05,1.5,1.7,.05],[3.3,.9,1,1.6,-.04]];pl.forEach(([x,z,w,d,r],i)=>m.add(caixa(w,.1,d,.02),'cimento',['#b9b1a2','#aca393'][i%2],{p:[x,.045,z],r:[r,r*.8,-r*.8]}));
  for(const x of[-2.25,-.62,1.05,2.75])mato(m,x,.02,ent(.4,1.5),9,.24);mato(m,1.8,.12,-1.8,16,.5);mato(m,-1.8,.12,-3.3,12,.4,'#9a9a45');mato(m,1.4,.12,-2.2,10,.35)}
 return m.fim()}
// === PORTA, JANELAS E TOLDO ===
function esquadrias(novo){const m=new Modelo('esquadrias'),cor=novo?MOSTARDA:'#8d8a6c';
 const folha=(w,h,p,r,falta)=>{const g=m.junta('folha',...p);g.rotation.set(...r);const n=Math.round(w/.115);for(let i=0;i<n;i++){if(falta&&falta.includes(i))continue;m.add(caixa(w/n-.006,h,.03,.006),'madeira',cor,{p:[(i+.5)*w/n,h/2,0],r:[0,0,falta?ent(-.008,.008):0],v:novo?.05:.16,sujo:novo?0:.3})}for(const y of[.18,.5,.84])m.add(caixa(w-.03,.09,.03,.008),'madeira',cor,{p:[w/2,h*y,.028],v:.08});m.add(bola(.028),'metal',LATAO,{p:[w-.09,h*.45,.06]});m.em(m.raiz)};
 // batentes
 const bat=(J,c)=>{const e=.06;for(const x of[J[0]+e/2,J[2]-e/2])m.add(caixa(e,J[3]-J[1],.2,.008),'madeira',c,{p:[x,(J[1]+J[3])/2,-.09]});m.add(caixa(J[2]-J[0],e,.2,.008),'madeira',c,{p:[(J[0]+J[2])/2,J[3]-e/2,-.09]})};const cb=novo?MADE:'#6f6252';bat(PORTA,cb);bat(JE,cb);bat(JD,cb);
 if(novo){folha(.84,2.28,[-.84,PISO,-.17],[0,1.9,0]);folha(.84,2.28,[.84,PISO,-.17],[0,PI-1.9,0]);
  folha(.6,1.18,[JE[0]-.0,JE[1]+.01,.07],[0,PI+.18,0]);folha(.6,1.18,[JE[2],JE[1]+.01,.07],[0,-.18,0]);
  // vidraça da janela esquerda e balcão da direita
  m.add(caixa(1.08,1.12,.01,.002),'vidro','#d8efec',{p:[(JE[0]+JE[2])/2,1.64,-.1]});m.add(caixa(.035,1.12,.04,.006),'madeira',CREME,{p:[(JE[0]+JE[2])/2,1.64,-.1]});m.add(caixa(1.08,.035,.04,.006),'madeira',CREME,{p:[(JE[0]+JE[2])/2,1.75,-.1]});
  m.add(caixa(1.62,.05,.5,.015),'madeira','#a8693a',{p:[2.3,1.07,.12]});for(const x of[1.75,2.85])m.add(extr(forma([[0,0],[.22,0],[0,-.24]]),.03,.004),'madeira',MADE,{r:[0,-PI/2,0],p:[x,1.04,.03]});
  // toldo listrado
  const n=12,w=2.1;for(let i=0;i<n;i++){const x=2.3-w/2+(i+.5)*w/n,c=i%2?CREME:BARRO;m.add(caixa(w/n+.001,.02,.92,.004),'pano',c,{p:[x,2.58,.46],r:[.42,0,0],v:0});const s=new THREE.Shape();s.moveTo(-w/n/2,0);s.lineTo(-w/n/2,-.1);s.absarc(0,-.1,w/n/2,PI,2*PI);s.lineTo(w/n/2,0);m.add(extr(s,.012),'pano',c,{p:[x,2.41,.87],v:0})}
  for(const x of[1.28,3.32])m.add(tubo([[x,2.42,.86],[x,2.3,.45],[x,2.28,.03]],.01),'metal',FERRO);
 }else{folha(.84,2.28,[-.84,PISO-.03,-.12],[.05,.55,.07],[5]);
  const g=[[0,.55,.09],[.12,1.35,-.14],[-.05,2.05,.06]];for(const [x,y,r]of g)tabua(m,1.35,.17,.03,{p:[.35+x,y,.05],r:[PI/2,0,r]},MADV);
  for(const J of[JE,JD])for(let i=0;i<4;i++){const cx=(J[0]+J[2])/2,w=J[2]-J[0];if(J==JD&&i==2)continue;tabua(m,w+ent(.05,.35),.16,.028,{p:[cx+ent(-.06,.06),J[1]+.15+i*.31,.045+(i%2)*.015],r:[PI/2,0,ent(-.13,.13)]},MADV)}
  m.add(caixa(.5,.34,.012,.004),'ferrugem','#e6cfc0',{p:[.3,1.72,.085],r:[0,0,-.06]})}
 return m.fim()}
// === LUZ ===
function eletrica(novo){const m=new Modelo('eletrica');const fio=(a,b,q,r=.006)=>{const p=[];for(let i=0;i<=8;i++){const t=i/8;p.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-q*4*t*(1-t),a[2]+(b[2]-a[2])*t])}m.add(tubo(p,r,26,5),'liso',PRETO);return p};
 m.add(caixa(.3,.4,.1,.015),novo?'metal':'ferrugem',novo?'#b9bdbb':'#d8c0b0',novo?{p:[-3.56,1.7,-.5],r:[0,PI/2,0]}:{p:[-3.26,1.7,.08]});
 if(novo){for(const [x,z]of[[-2,-1.9],[0,-2.4],[2,-1.9]]){m.add(cil(.005,.005,.75,6),'liso',PRETO,{p:[x,2.55,z]});m.add(torno([[.19,0],[.15,.07],[.06,.13],[.03,.19],[1e-4,.19]],24),'esmalte',PETROLEO,{p:[x,2.02,z]});m.add(torno([[.03,.14],[.055,.12],[.145,.065],[.185,.0]].reverse(),24),'esmalte',CREME,{p:[x,2.018,z]});m.add(bola(.055),'luz','#ffe2a8',{p:[x,2.04,z]})}
  for(const [a,b]of[[[-3.5,3.42,.12],[0,3.05,2.4]],[[0,3.05,2.4],[3.5,3.42,.12]]]){const p=fio(a,b,.16,.007);p.forEach((q,i)=>{if(!i||i==8)return;m.add(cil(.016,.016,.04,8),'liso',PRETO,{p:[q[0],q[1]-.025,q[2]]});m.add(bola(.036,12,9),'luz','#ffdf9e',{p:[q[0],q[1]-.07,q[2]],s:[1,1.2,1]})})}
  m.add(cil(.03,.04,3.05,12),'madeira',MADE,{p:[0,1.55,2.4]});m.add(cil(.2,.24,.12,20),'cimento','#c4beb2',{p:[0,.06,2.4]});
  for(const x of[-1.4]){m.add(tubo([[x,2.6,.03],[x,2.7,.12],[x,2.64,.17]],.009),'metal',PRETO);m.add(torno([[.05,0],[.065,.02],[.06,.16],[.03,.2],[1e-4,.21]],8),'metal',PRETO,{p:[x,2.43,.17]});m.add(cil(.05,.045,.12,8),'luz','#ffe2a8',{p:[x,2.51,.17],s:[1.15,1,1.15]})}
 }else{m.add(tubo([[-3.26,1.9,.1],[-3.2,2.3,.06],[-3.35,2.75,.05],[-3.05,3.05,.12],[-2.85,2.6,.2],[-2.9,2.35,.18]],.007,26,5),'liso',PRETO);m.add(caixa(.28,.38,.012,.004),'ferrugem','#d8c0b0',{p:[-3.1,1.68,.22],r:[0,-.95,0]});for(let i=0;i<4;i++)m.add(tubo([[-3.33+i*.045,1.6,.13],[-3.36+i*.05,1.45,.2],[-3.4+i*.07,1.38,.18]],.005,8,4),'liso',[BARRO,PETROLEO,PRETO,MOSTARDA][i]);
  m.add(tubo([[-2,2.9,-1.9],[-1.95,2.5,-1.88],[-2.02,2.1,-1.93]],.006),'liso',PRETO);m.add(cil(.022,.022,.05,10),'liso',PRETO,{p:[-2.02,2.08,-1.93]});m.add(torno([[.012,-.04],[.035,-.01],[.02,.03]],9),'vidro','#e6f4f2',{p:[-2.02,2.03,-1.93]});fio([-1,2.95,-3.5],[1.2,2.6,-3.2],.6)}
 return m.fim()}
// === LETREIRO ===
let nome='Café Herança';HT.nomeDaCasa=t=>nome=t;
function placaLetra(novo){const c=document.createElement('canvas');c.width=1024;c.height=192;const g=c.getContext('2d');g.fillStyle=novo?'#12494b':'#b7ad94';g.fillRect(0,0,1024,192);g.textBaseline='middle';g.textAlign='center';
 if(novo){g.strokeStyle='#e0a030';g.lineWidth=7;g.strokeRect(16,16,992,160);let t=112;do{g.font=`${t}px "Shrikhand", serif`;t-=4}while(g.measureText(nome).width>780);g.fillStyle='#c4532c';g.fillText(nome,518,108);g.fillStyle='#f7ead0';g.fillText(nome,512,101);g.fillStyle='#e0a030';for(const s of[-1,1]){const w=512+s*455;g.beginPath();for(let i=0;i<16;i++){const a=i/16*6.283,r=i%2?12:27;g.lineTo(w+Math.cos(a)*r,96+Math.sin(a)*r)}g.fill()}}
 else{g.font='92px "Bowlby One", sans-serif';const t='MERCEARIA DAGOBERTO';let L=0;const f=940/g.measureText(t).width;g.save();g.scale(f,1.25);g.textAlign='left';let x=42/f;for(let i=0;i<t.length;i++){const w=g.measureText(t[i]).width,sumiu=[3,8,12,15].includes(i);g.globalAlpha=sumiu?.13:.82;g.fillStyle='#7a2f22';g.save();g.translate(x,80);if(i==6){g.translate(0,14);g.rotate(.16)}g.fillText(t[i],0,0);g.restore();x+=w}g.restore();for(let i=0;i<900;i++){g.globalAlpha=rnd()*.5;g.fillStyle=rnd()<.5?'#8a7f66':'#cbc2aa';g.fillRect(rnd()*1024,rnd()*192,ent(1,30),ent(1,3))}g.globalAlpha=.5;for(let i=0;i<9;i++){const X=rnd()*1024,k=g.createLinearGradient(0,0,0,192);k.addColorStop(0,'#5e3018');k.addColorStop(1,'#5e301800');g.fillStyle=k;g.fillRect(X,0,ent(4,16),ent(60,190))}}
 const x=new THREE.CanvasTexture(c);x.encoding=THREE.sRGBEncoding;x.anisotropy=8;x.format=THREE.RGBFormat;return new THREE.MeshStandardMaterial({map:x,roughness:.6,name:'letreiro_'+(novo?'novo':'ruina')})}
function letreiro(novo){const m=new Modelo('letreiro'),g=m.junta('placa',0,novo?3.36:3.22,novo?.12:.1);if(!novo)g.rotation.z=-.085;const w=novo?3.0:3.2,h=w*192/1024;m.add(caixa(w+.1,h+.1,.07,.02),'madeira',novo?MOSTARDA:'#77664f');for(const s of[-1,1])m.add(caixa(.03,.03,.16,.004),'metal','#4a4a4a',{p:[s*w*.4,h*.3,-.08]});const r=m.fim();const f=new THREE.Mesh(new THREE.PlaneGeometry(w,h),placaLetra(novo));f.position.z=.0365;f.name='texto';f.receiveShadow=true;g.add(f);return r}
// === BALCÃO === interior, à direita
function balcao(novo){const m=new Modelo('balcao'),y=PISO,x=1.75,z=-2.2;
 if(novo){m.add(caixa(2.6,.92,.55,.015),'madeira',PETROLEO,{p:[x,y+.5,z],v:0});for(let i=0;i<6;i++)m.add(caixa(.36,.62,.02,.012),'madeira','#2a7f7f',{p:[x-1.075+i*.43,y+.53,z+.28],v:.06});m.add(caixa(2.6,.09,.57,.01),'madeira',MADE,{p:[x,y+.05,z]});m.add(caixa(2.75,.05,.72,.018),'madeira','#a8693a',{p:[x,y+.985,z],v:0});
  // estufa de salgados
  m.add(caixa(.72,.04,.42,.01),'metal','#d5d8d7',{p:[x-.7,y+1.03,z]});m.add(caixa(.72,.04,.42,.01),'metal','#d5d8d7',{p:[x-.7,y+1.42,z]});m.add(caixa(.68,.35,.38,.01),'vidro','#e6f4f2',{p:[x-.7,y+1.225,z]});m.add(caixa(.66,.01,.36,.002),'metal','#c5c8c8',{p:[x-.7,y+1.22,z]});for(let k=0;k<2;k++)for(let i=0;i<8;i++)m.add(torno([[1e-4,-.035],[.03,-.028],[.036,-.005],[.02,.03],[1e-4,.055]],12),'barro',['#c98232','#d8984a'][k],{p:[x-.94+(i%4)*.16,y+1.085+k*.175,z-.08+(i>3?.16:0)]});
  // caixa registradora
  m.add(caixa(.36,.14,.34,.02),'metal',BARRO,{p:[x+.85,y+1.08,z]});m.add(caixa(.34,.2,.12,.03),'metal',BARRO,{p:[x+.85,y+1.22,z+.08],r:[.15,0,0]});m.add(caixa(.24,.07,.02,.006),'luz','#ffe2a8',{p:[x+.85,y+1.27,z+.145],r:[.15,0,0]});for(let i=0;i<12;i++)m.add(caixa(.03,.016,.026,.005),'liso',CREME,{p:[x+.75+(i%4)*.05,y+1.158,z-.05-(i/4|0)*.038]});
  pecas.garrafa(m,x-.12,y+1.01,z);pecas.garrafa(m,x+.08,y+1.01,z-.05,PETROLEO);for(let i=0;i<3;i++)pecas.copo(m,x+.24+i*.09,y+1.01,z+.12);
 }else{m.add(caixa(1.5,.85,.5,.012),'madeira','#8a7660',{p:[x+.45,y+.4,z],r:[0,0,.04],sujo:.35});for(let i=0;i<4;i++)if(i!=2)tabua(m,.8,.2,.025,{p:[x-.15+i*.36,y+.42,z+.27],r:[PI/2,0,PI/2+ent(-.06,.06)]},MADV);tabua(m,1.9,.55,.045,{p:[x+.25,y+.86,z+.03],r:[0,.03,.1]},'#7d6a55');tabua(m,.9,.2,.03,{p:[x-1,y+.1,z+.4],r:[.2,.8,.12]},MADV);m.add(torno([[1e-4,0],[.04,0],[.045,.02],[.045,.13],[.017,.19],[.017,.24],[1e-4,.24]],14),'vidro','#8fbf9a',{p:[x+.7,y+.93,z]})}
 return m.fim()}
// === COZINHA === encostada no fundo
function cozinha(novo){const m=new Modelo('cozinha');const z=-4.45;
 if(novo){const pe=(f,x,ry=0)=>{const q=new Modelo('peca');f(q);m.inclui(q.fim(),[x,PISO,z],ry)};pe(pecas.fogaoLenha,-2.55);pe(pecas.chapa,-1.05);pe(pecas.geladeira,2.85);
  m.add(caixa(2.1,.8,.6,.012),'madeira',MOSTARDA,{p:[1.25,PISO+.45,z],v:0});for(let i=0;i<4;i++){m.add(caixa(.48,.66,.02,.01),'madeira','#e9b14a',{p:[.485+i*.51,PISO+.47,z+.305],v:.05});m.add(bola(.016),'metal','#d5d7d6',{p:[.485+i*.51+.17,PISO+.68,z+.33]})}m.add(caixa(2.16,.05,.66,.012),'cimento','#e5ded0',{p:[1.25,PISO+.875,z]});m.add(caixa(.55,.012,.38,.03),'metal','#8d9194',{p:[.8,PISO+.899,z]});m.add(tubo([[.8,PISO+.9,z-.22],[.8,PISO+1.2,z-.22],[.8,PISO+1.24,z-.12],[.8,PISO+1.16,z-.05]],.013),'metal','#d5d7d6');
  for(const [k,y]of[1.55,1.95].entries()){m.add(caixa(2,.035,.24,.008),'madeira',MAD,{p:[1.3,PISO+y,z-.24]});for(let i=0;i<8;i++){const X=.45+i*.235;if((i+k)%3==0)pecas.xicara(m,X,PISO+y+.018,z-.22);else{m.add(cil(.05,.05,.13,16),(i+k)%3==1?'vidro':'esmalte',['#e6f4f2',BARRO,PETROLEO][(i+k)%3],{p:[X,PISO+y+.085,z-.23]});if((i+k)%3==1)m.add(cil(.043,.043,.08,14),'liso',i%2?'#4a2a18':'#e9c98a',{p:[X,PISO+y+.06,z-.23]});m.add(cil(.052,.052,.02,16),'madeira',MAD,{p:[X,PISO+y+.16,z-.23]})}}}
 }else{m.add(caixa(1.3,.6,.65,.02),'tijolo','#d8c8bc',{p:[-2.5,PISO+.3,z],v:0,sujo:.4});for(let i=0;i<9;i++)m.add(caixa(.23,.07,.11,.008),'barro','#a84b2b',{p:[-2.5+ent(-.8,.8),PISO+(i<4?.64:.04),z+(i<4?ent(-.2,.2):ent(.4,.8))],r:[ent(-.1,.1),rnd()*6,ent(-.1,.1)],v:.15});m.add(cil(.08,.08,1.3,14),'ferrugem','#ffffff',{p:[-1.7,PISO+.55,z+.1],r:[0,0,.75]});
  m.add(caixa(1,.12,.5,.04),'cimento','#b9b1a2',{p:[1,PISO+.8,z+.02],r:[0,0,-.13]});m.add(caixa(.09,.75,.4,.01),'tijolo','#ffffff',{p:[.6,PISO+.38,z]});m.add(tubo([[1,PISO+1.25,z-.27],[1,PISO+1.27,z-.12],[1,PISO+1.18,z-.1]],.015),'ferrugem');const q=new Modelo('geladeira_velha');q.add(caixa(.68,1.5,.6,.08),'ferrugem','#cfd8d2',{p:[0,.75,0],sujo:.3});q.add(caixa(.03,.3,.045,.012),'metal','#888888',{p:[.24,.95,.32]});const g=m.inclui(q.fim(),[2.75,PISO,z+.05],-.25);g.rotation.z=.07;for(let i=0;i<2;i++)tabua(m,1.4,.2,.03,{p:[1.2,PISO+1.6+i*.35,z-.3],r:[0,0,i?.2:-.05]},MADV)}
 return m.fim()}
const PT=[['paredes','Paredes e fachada',paredes],['telhado','Telhado',telhado],['piso','Piso e calçada',piso],['esquadrias','Porta, janelas e toldo',esquadrias],['eletrica','Luz e gambiarra',eletrica],['letreiro','Letreiro',letreiro],['balcao','Balcão',balcao],['cozinha','Cozinha',cozinha]];
PT.forEach(([id,n,f])=>reg(id,n,P,f,{estados:true}));HT.pontos=PT.map(p=>p[0]);
// === TERRENO === chão, estrada e vizinhança para a cena montada
HT.terreno=()=>{HT.semear(42);const m=new Modelo('terreno');m.add(new THREE.PlaneGeometry(30,17,30,17),'terra','#ffffff',{r:[-PI/2,0,0],p:[0,-.01,-2.8],v:0});m.add(caixa(30,.05,5,.01),'asfalto','#ffffff',{p:[0,-.005,8],v:0});for(let i=0;i<9;i++)m.add(caixa(1.6,.004,.12,.001),'liso','#e6c04a',{p:[-13+i*3.25,.022,8]});for(const z of[5.75,10.25])m.add(caixa(30,.004,.1,.001),'liso','#e9e4d8',{p:[0,.022,z]});for(let i=0;i<60;i++){const x=ent(-14,14),z=ent(-10.5,4.9);if(Math.abs(x)<4.3&&z>-6&&z<3)continue;if(i%3)mato(m,x,0,z,9,ent(.2,.45),['#7f8f3c','#a5a04a','#b8a45a'][i%3]);else m.add(bola(ent(.05,.18),9,7),'cimento','#b89d82',{s:[1.3,.6,1],p:[x,.02,z],r:[0,rnd()*6,0]})}
 const poe=(id,x,z,ry=0,e=1)=>{const g=HT.criar(id);m.inclui(g,[x,0,z],ry,e)};const r=m.raiz;poe('cajueiro',-6.6,-2.2,.5,1.35);poe('mandacaru',6.6,-1.2,.4,1.1);poe('mandacaru',-9.8,-6.5,2);poe('carnauba',7.8,-6,0,1.25);poe('carnauba',9.6,-4.4,2,1.05);poe('carnauba',-3.8,-8.4,4,1.2);poe('poste',5.4,3.6);poe('caixa-dagua',5.2,-3.6,-.4);poe('toco',-5.2,1.6);for(let i=0;i<4;i++){poe('cerca',-13+i*2,-9);poe('cerca',5+i*2,-9)}return m.fim()};
})();
