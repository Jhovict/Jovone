/* Herança Torta — núcleo dos assets: texturas, materiais e primitivas.
   Precisa de THREE (r128). Unidade: metro. Frente do modelo: +z. Origem: no chão. */
(function(){
'use strict';
const T=THREE, HT=window.HT={};
// === SORTEIO REPETÍVEL ===
let s=7; const semear=n=>{s=n>>>0||1}, rnd=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}, ent=(a,b)=>a+(b-a)*rnd();
// === TEXTURAS (canvas, todas emendáveis) ===
const tela=(n)=>{const c=document.createElement('canvas');c.width=c.height=n;return c};
function manchas(g,S,n,r0,r1,cor,a){for(let i=0;i<n;i++){const x=rnd()*S,y=rnd()*S,r=ent(r0,r1);g.globalAlpha=a*ent(.4,1);
  for(const dx of[-S,0,S])for(const dy of[-S,0,S]){if(x+dx<-r||x+dx>S+r||y+dy<-r||y+dy>S+r)continue;
    const k=g.createRadialGradient(x+dx,y+dy,0,x+dx,y+dy,r);k.addColorStop(0,cor);k.addColorStop(1,cor+'00');g.fillStyle=k;g.fillRect(x+dx-r,y+dy-r,2*r,2*r)}}g.globalAlpha=1}
function graos(g,S,n,cor,a,t=2){g.fillStyle=cor;for(let i=0;i<n;i++){g.globalAlpha=a*rnd();g.fillRect(rnd()*S|0,rnd()*S|0,1+rnd()*t,1+rnd()*t)}g.globalAlpha=1}
const base=(g,S,c)=>{g.fillStyle=c;g.fillRect(0,0,S,S)};
function tijolos(g,S,alt){base(g,S,alt?'#333333':'#b9ab97');if(!alt)graos(g,S,5000,'#7d705e',.5);
  const L=12,h=S/L,w=S/4;for(let j=0;j<L;j++)for(let i=0;i<4;i++){const x=i*w+(j%2)*w/2,cores=['#a8512f','#b4603a','#96452a','#bd6d45','#a2553a'];
    const c=alt?`rgb(${190+rnd()*50|0},0,0)`:cores[rnd()*5|0],m=3+rnd()*2;g.fillStyle=c;
    for(const dx of[0,-S]){g.beginPath();g.roundRect(x+dx+m,j*h+m,w-2*m,h-2*m,5);g.fill()}}
  if(!alt){manchas(g,S,60,10,50,'#4a2a1c',.35);graos(g,S,9000,'#5a2c1a',.35);graos(g,S,4000,'#e0b090',.35)}}
const desenho={
 madeira(g,S){base(g,S,'#dcd6cc');for(let i=0;i<150;i++){const y=rnd()*S,a=ent(1,7),f=1+(rnd()*3|0),p=rnd()*6.28;g.strokeStyle=rnd()<.7?'#7d6f5c':'#ffffff';g.globalAlpha=ent(.08,.4);g.lineWidth=ent(.6,3);
    for(const dy of[-S,0,S]){g.beginPath();for(let x=0;x<=S;x+=8)g.lineTo(x,y+dy+Math.sin(x/S*6.283*f+p)*a);g.stroke()}}
    g.globalAlpha=1;for(let i=0;i<3;i++){const x=ent(60,S-60),y=ent(40,S-40);for(let r=16;r>2;r-=3){g.globalAlpha=.45;g.strokeStyle='#6b5a45';g.lineWidth=1.5;g.beginPath();g.ellipse(x,y,r*1.7,r*.7,0,0,7);g.stroke()}}g.globalAlpha=1},
 tijolo(g,S){tijolos(g,S)},
 reboco(g,S){base(g,S,'#e6e2da');manchas(g,S,70,20,110,'#9c9283',.28);manchas(g,S,40,20,90,'#ffffff',.4);graos(g,S,12000,'#8a8072',.22);
    g.strokeStyle='#8d8475';for(let i=0;i<9;i++){let x=ent(40,S-40),y=ent(40,S-40),a=rnd()*7;g.globalAlpha=.35;g.lineWidth=1;g.beginPath();g.moveTo(x,y);for(let k=0;k<9;k++){a+=ent(-.7,.7);x+=Math.cos(a)*8;y+=Math.sin(a)*8;g.lineTo(x,y)}g.stroke()}g.globalAlpha=1},
 barro(g,S){base(g,S,'#e2dcd6');manchas(g,S,90,10,60,'#6e5c50',.4);manchas(g,S,40,8,40,'#ffffff',.45);graos(g,S,15000,'#5c463a',.3)},
 metal(g,S){base(g,S,'#e4e4e2');for(let i=0;i<500;i++){g.globalAlpha=ent(.03,.16);g.fillStyle=rnd()<.5?'#777777':'#ffffff';g.fillRect(0,rnd()*S,S,ent(.5,2))}g.globalAlpha=1;manchas(g,S,14,8,40,'#7f786d',.25)},
 ferrugem(g,S){base(g,S,'#8a4f2c');manchas(g,S,130,8,60,'#4a2413',.6);manchas(g,S,90,6,40,'#c27436',.55);manchas(g,S,26,8,34,'#7d8480',.55);graos(g,S,16000,'#2f170c',.4)},
 pano(g,S){base(g,S,'#e8e6e2');for(let i=0;i<S;i+=4){g.globalAlpha=.16;g.fillStyle='#6d6a66';g.fillRect(i,0,1.6,S);g.fillRect(0,i,S,1.6)}g.globalAlpha=1;manchas(g,S,30,30,90,'#8f8a84',.16)},
 xadrez(g,S){base(g,S,'#f1ece4');const q=S/4;for(let i=0;i<4;i++){g.globalAlpha=.42;g.fillStyle='#4b3f3a';g.fillRect(i*q,0,q*.45,S);g.fillRect(0,i*q,S,q*.45);g.globalAlpha=.5;g.fillStyle='#ffffff';g.fillRect(i*q+q*.7,0,q*.07,S);g.fillRect(0,i*q+q*.7,S,q*.07)}g.globalAlpha=1},
 ladrilho(g,S){base(g,S,'#efe3cb');const q=S/2;for(let i=0;i<2;i++)for(let j=0;j<2;j++){g.save();g.translate(i*q+q/2,j*q+q/2);
    for(let k=0;k<4;k++){g.rotate(Math.PI/2);g.fillStyle='#1f5a5e';g.beginPath();g.moveTo(q/2,q/2);g.arc(q/2,q/2,q*.3,Math.PI,Math.PI*1.5);g.fill();
      g.fillStyle='#c9552f';g.beginPath();g.ellipse(q*.2,0,q*.15,q*.065,0,0,7);g.fill();g.fillStyle='#e0a030';g.beginPath();g.ellipse(q*.15,q*.15,q*.07,q*.03,Math.PI/4,0,7);g.fill()}
    g.fillStyle='#e0a030';g.beginPath();g.arc(0,0,q*.055,0,7);g.fill();g.restore();g.strokeStyle='#a4957c';g.lineWidth=3;g.strokeRect(i*q,j*q,q,q)}manchas(g,S,40,20,80,'#6b5a45',.14)},
 azulejo(g,S){base(g,S,'#b9b2a4');const q=S/4;for(let i=0;i<4;i++)for(let j=0;j<4;j++){const v=240+rnd()*15|0;g.fillStyle=`rgb(${v},${v},${v-4})`;g.beginPath();g.roundRect(i*q+3,j*q+3,q-6,q-6,5);g.fill()}},
 terra(g,S){base(g,S,'#b5774b');manchas(g,S,110,15,90,'#8b5230',.4);manchas(g,S,70,15,70,'#d59b6a',.4);graos(g,S,16000,'#6b3d22',.4,3);graos(g,S,5000,'#ecc49a',.5,3)},
 asfalto(g,S){base(g,S,'#56534f');manchas(g,S,50,20,90,'#3a3836',.4);graos(g,S,22000,'#8f8a83',.4);graos(g,S,12000,'#2b2928',.5)},
 cimento(g,S){base(g,S,'#d8d3c9');manchas(g,S,80,15,90,'#8d8577',.32);graos(g,S,16000,'#6f685c',.3);graos(g,S,5000,'#ffffff',.4)},
 casca(g,S){base(g,S,'#cfc5b6');for(let i=0;i<260;i++){g.globalAlpha=ent(.15,.5);g.fillStyle=rnd()<.65?'#5b4c3b':'#fffaf0';g.beginPath();g.ellipse(rnd()*S,rnd()*S,ent(8,40),ent(1,4),ent(-.15,.15),0,7);g.fill()}g.globalAlpha=1}
};
const alturas={tijolo:(g,S)=>tijolos(g,S,true)}, forca={madeira:1.4,tijolo:2.2,reboco:1,barro:1.4,metal:.3,ferrugem:1.4,pano:.8,terra:1.6,asfalto:1.2,cimento:1.1,casca:2.6,azulejo:1.2};
const cacheT={};
function textura(n){ if(cacheT[n])return cacheT[n]; const S=512,k=n.length*977+n.charCodeAt(0)*31;
  semear(k);const c=tela(S);desenho[n](c.getContext('2d'),S);
  const map=new T.CanvasTexture(c);map.wrapS=map.wrapT=T.RepeatWrapping;map.encoding=T.sRGBEncoding;map.anisotropy=4;map.format=T.RGBFormat;map.name=n;let nor=null;
  if(forca[n]){const N=256,h=tela(N),hg=h.getContext('2d');if(alturas[n]){const a=tela(S);semear(k);alturas[n](a.getContext('2d'),S);hg.drawImage(a,0,0,N,N)}else hg.drawImage(c,0,0,N,N);
    const d=hg.getImageData(0,0,N,N),o=hg.createImageData(N,N),L=(x,y)=>d.data[(((y+N)%N)*N+(x+N)%N)*4]/255;
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){let a=(L(x-1,y)-L(x+1,y))*forca[n]*2,b=(L(x,y+1)-L(x,y-1))*forca[n]*2,m=1/Math.hypot(a,b,1),i=(y*N+x)*4;o.data[i]=(a*m*.5+.5)*255;o.data[i+1]=(b*m*.5+.5)*255;o.data[i+2]=(m*.5+.5)*255;o.data[i+3]=255}
    hg.putImageData(o,0,0);nor=new T.CanvasTexture(h);nor.wrapS=nor.wrapT=T.RepeatWrapping;nor.format=T.RGBFormat;nor.name=n+'_rel'}
  return cacheT[n]={map,nor}}
// === MATERIAIS === [textura, rugosidade, metal, repetições por metro, extras]
const def={madeira:['madeira',.78,0,.9],tijolo:['tijolo',.95,0,1],reboco:['reboco',.92,0,.5],barro:['barro',.85,0,1.3],metal:['metal',.42,.45,1.5],ferrugem:['ferrugem',.9,.1,1.2],pano:['pano',.95,0,3],xadrez:['xadrez',.95,0,4],
 ladrilho:['ladrilho',.45,0,1.25],azulejo:['azulejo',.25,0,1.6],terra:['terra',1,0,.4],asfalto:['asfalto',.95,0,.5],cimento:['cimento',.95,0,.6],casca:['casca',.95,0,1.6],
 liso:[0,.62,0,1],pele:[0,.58,0,1],esmalte:[0,.22,0,1],folha:[0,.8,0,1,{side:2}],vidro:[0,.08,0,1,{transparent:true,opacity:.34}],luz:[0,.5,0,1,{emissive:0xffb85c,emissiveIntensity:1}],brasa:[0,.8,0,1,{emissive:0xff4a10,emissiveIntensity:1}]};
const cacheM={};
function mat(n){if(cacheM[n])return cacheM[n];const [t,r,m,,e]=def[n],o=Object.assign({roughness:r,metalness:m,vertexColors:true,name:n},e||{});
  if(t){const x=textura(t);o.map=x.map;if(x.nor)o.normalMap=x.nor}if(n=='barro')o.side=2;return cacheM[n]=new T.MeshStandardMaterial(o)}
// === PRIMITIVAS ===
function caixa(w,h,d,r=.012){r=Math.min(r,w*.49,h*.49,d*.49);const g=new T.BoxGeometry(2,2,2,3,3,3),p=g.attributes.position,n=g.attributes.normal,H=[w/2,h/2,d/2];
  for(let i=0;i<p.count;i++){const v=[p.getX(i),p.getY(i),p.getZ(i)],o=[],q=[];for(let k=0;k<3;k++){const a=Math.abs(v[k]),sg=Math.sign(v[k]);o[k]=sg*(H[k]-r);q[k]=a>.9?sg:0}
    const m=Math.hypot(...q)||1;for(let k=0;k<3;k++)q[k]/=m;p.setXYZ(i,o[0]+q[0]*r,o[1]+q[1]*r,o[2]+q[2]*r);n.setXYZ(i,q[0],q[1],q[2])}return g}
const cil=(a,b,h,n=20,ab)=>new T.CylinderGeometry(a,b,h,n,1,!!ab), bola=(r,a=20,b=14)=>new T.SphereGeometry(r,a,b), rosca=(R,r,a=6.2832,n=24)=>new T.TorusGeometry(R,r,8,n,a);
const torno=(pts,n=24)=>new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),n);
function capsula(a,b,L,n=14){const p=[];for(let i=0;i<=5;i++){const t=-Math.PI/2+i/5*Math.PI/2;p.push([Math.max(1e-4,Math.cos(t)*b),-L+Math.sin(t)*b])}p.push([(a+b)/2,-L/2]);for(let i=0;i<=5;i++){const t=i/5*Math.PI/2;p.push([Math.max(1e-4,Math.cos(t)*a),Math.sin(t)*a])}return torno(p,n)}
const tubo=(pts,r,n=16,k=7)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),n,r,k);
const forma=(pts,furos=[])=>{const f=new T.Shape(pts.map(p=>new T.Vector2(p[0],p[1])));furos.forEach(h=>f.holes.push(new T.Path(h.map(p=>new T.Vector2(p[0],p[1])))));return f};
const extr=(f,d,ch=0)=>{const g=new T.ExtrudeGeometry(f,{depth:d,bevelEnabled:ch>0,bevelSize:ch,bevelThickness:ch,bevelSegments:2,curveSegments:16});return g};
const ret=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
function borrao(x,y,r,n=15){const o=[];for(let i=0;i<n;i++){const a=i/n*6.283,k=r*ent(.68,1.15);o.push([x+Math.cos(a)*k,y+Math.sin(a)*k*.85])}return o}
// === CONSTRUTOR: junta tudo em poucas malhas por material ===
const C=new T.Color();
class Modelo{
 constructor(nome){this.raiz=new T.Group();this.raiz.name=nome;this.j=this.raiz;this.b=new Map()}
 junta(nome,x=0,y=0,z=0,pai){const g=new T.Group();g.name=nome;g.position.set(x,y,z);(pai||this.raiz).add(g);this.j=g;return g}
 em(g){this.j=g;return this}
 /* o: p posição, r rotação, s escala, v variação de tom, sujo escurece a base, pinta(x,y,z)->cor */
 add(geo,m,cor='#ffffff',o={}){
  const s=o.s?(o.s.length?o.s:[o.s,o.s,o.s]):null;if(s)geo.scale(...s);
  const P=geo.attributes.position,N=geo.attributes.normal,n=P.count;geo.computeBoundingBox();const B=geo.boundingBox,D=[B.max.x-B.min.x,B.max.y-B.min.y,B.max.z-B.min.z],L=D.indexOf(Math.max(...D));
  const dens=def[m][3],uv=new Float32Array(n*2),cr=new Float32Array(n*3),ou=o.fixo?0:rnd(),ov=o.fixo?0:rnd(),fibra=m=='madeira'||m=='casca',tom=1+(rnd()-.5)*2*(o.v??.05);
  for(let i=0;i<n;i++){const q=[P.getX(i),P.getY(i),P.getZ(i)],w=[Math.abs(N.getX(i)),Math.abs(N.getY(i)),Math.abs(N.getZ(i))];let e=w[0]>w[1]&&w[0]>w[2]?0:w[1]>w[2]?1:2,a=e==0?2:0,c=e==1?2:1;
   if(fibra&&e!=L){a=L;c=3-e-L}uv[i*2]=q[a]*dens+ou;uv[i*2+1]=q[c]*dens+ov;
   C.set(o.pinta?o.pinta(...q)||cor:cor).convertSRGBToLinear();const k=tom*(o.sujo?1-o.sujo*(1-Math.min(1,(q[1]-B.min.y)/(D[1]||1)*1.6)):1);cr[i*3]=Math.min(1,C.r*k);cr[i*3+1]=Math.min(1,C.g*k);cr[i*3+2]=Math.min(1,C.b*k)}
  const M=new T.Matrix4().compose(new T.Vector3(...(o.p||[0,0,0])),new T.Quaternion().setFromEuler(new T.Euler(...(o.r||[0,0,0]))),new T.Vector3(1,1,1));geo.applyMatrix4(M);
  if(!this.b.has(this.j))this.b.set(this.j,{});const bl=this.b.get(this.j);(bl[m]=bl[m]||[]).push({geo,uv,cr});return this}
 /* encaixa outro modelo já pronto */
 inclui(g,p=[0,0,0],ry=0,esc=1){g.position.set(...p);g.rotation.y=ry;g.scale.setScalar(esc);this.j.add(g);return g}
 fim(){for(const [j,bl] of this.b)for(const m in bl){let nv=0,ni=0;for(const x of bl[m]){x.n=x.geo.attributes.position.count;x.i=x.geo.index?x.geo.index.array:null;nv+=x.n;ni+=x.i?x.i.length:x.n}
   const p=new Float32Array(nv*3),n=new Float32Array(nv*3),u=new Float32Array(nv*2),c=new Float32Array(nv*3),ix=nv>65535?new Uint32Array(ni):new Uint16Array(ni);let a=0,b=0;
   for(const x of bl[m]){p.set(x.geo.attributes.position.array.subarray(0,x.n*3),a*3);n.set(x.geo.attributes.normal.array.subarray(0,x.n*3),a*3);u.set(x.uv,a*2);c.set(x.cr,a*3);if(x.i)for(let k=0;k<x.i.length;k++)ix[b++]=x.i[k]+a;else for(let k=0;k<x.n;k++)ix[b++]=k+a;a+=x.n}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(n,3));g.setAttribute('uv',new T.BufferAttribute(u,2));g.setAttribute('color',new T.BufferAttribute(c,3));g.setIndex(new T.BufferAttribute(ix,1));
   const h=new T.Mesh(g,mat(m));h.name=(j.name||'peca')+'_'+m;h.castShadow=m!='vidro'&&m!='luz';h.receiveShadow=true;j.add(h)}
  this.b.clear();return this.raiz}
}
Object.assign(HT,{Modelo,mat,textura,semear,rnd,ent,caixa,cil,bola,rosca,torno,capsula,tubo,forma,extr,ret,borrao,catalogo:[]});
/* registra um asset: f(estado) devolve um THREE.Group */
HT.reg=(id,nome,cat,f,extra)=>HT.catalogo.push(Object.assign({id,nome,cat,f},extra||{}));
HT.criar=(id,estado)=>{const a=HT.catalogo.find(x=>x.id==id);semear(id.length*131+id.charCodeAt(0)*17+id.charCodeAt(id.length-1));const g=a.f(estado);g.name=id+(estado!=null?'_'+(estado?'novo':'ruina'):'');return g};
})();
