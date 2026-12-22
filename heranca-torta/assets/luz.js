/* Herança Torta — luz ambiente de fim de tarde (dá brilho aos metais e à louça) */
HT.ambiente=function(R){const s=new THREE.Scene(),g=new THREE.SphereGeometry(10,32,24),p=g.attributes.position,c=new Float32Array(p.count*3),chao=[.42,.27,.17],hor=[1,.82,.6],ceu=[.42,.58,.78];
 for(let i=0;i<p.count;i++){const y=p.getY(i)/10,t=Math.min(1,Math.max(0,y/.55)),b=y<0?Math.min(1,-y*5):0;for(let k=0;k<3;k++)c[i*3+k]=.55*(b?hor[k]+(chao[k]-hor[k])*b:hor[k]+(ceu[k]-hor[k])*t)}
 g.setAttribute('color',new THREE.BufferAttribute(c,3));s.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide})));
 const l=(x,y,z,w,h,f)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(f,f*.92,f*.78),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};l(5,6,5,3,3,5);l(-7,3,3,2,4,1.4);
 const G=new THREE.PMREMGenerator(R),t=G.fromScene(s,.03).texture;G.dispose();return t};
