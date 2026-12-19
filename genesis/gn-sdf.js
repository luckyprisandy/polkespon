/* AVATAR GENESIS — permukaan organik dari signed distance field (SDF) + surface nets.
   Dipakai untuk tubuh janin/bayi: beberapa primitif (elipsoid, kapsul meruncing) digabung dengan smooth-union
   sehingga menjadi satu kulit menyatu tanpa sambungan "boneka". Geometri dibuat sekali lalu disimpan (cache). */
(function(){
const S=window.GNSdf={};
const len=(x,y,z)=>Math.sqrt(x*x+y*y+z*z);
S.smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25};
S.smax=(a,b,k)=>-S.smin(-a,-b,k);
/* primitif: fungsi (x,y,z)=>jarak; pos/rot dalam satuan model */
S.sphere=(c,r)=>(x,y,z)=>len(x-c[0],y-c[1],z-c[2])-r;
/* elipsoid dengan rotasi opsional (matriks 3x3 baris) */
S.ellipsoid=(c,r,m)=>(x,y,z)=>{let px=x-c[0],py=y-c[1],pz=z-c[2];if(m){const a=m[0]*px+m[1]*py+m[2]*pz,b=m[3]*px+m[4]*py+m[5]*pz,d=m[6]*px+m[7]*py+m[8]*pz;px=a;py=b;pz=d}
  const k0=len(px/r[0],py/r[1],pz/r[2]),k1=len(px/(r[0]*r[0]),py/(r[1]*r[1]),pz/(r[2]*r[2]));return k1<1e-9?-Math.min(r[0],r[1],r[2]):k0*(k0-1)/k1};
/* kapsul meruncing dari a (jari-jari ra) ke b (rb) */
S.cone=(a,b,ra,rb)=>{const bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2],bb=bx*bx+by*by+bz*bz||1e-9;
  return(x,y,z)=>{const px=x-a[0],py=y-a[1],pz=z-a[2];let t=(px*bx+py*by+pz*bz)/bb;t=t<0?0:t>1?1:t;return len(px-bx*t,py-by*t,pz-bz*t)-(ra+(rb-ra)*t)}};
/* rotasi Euler (x,y,z) → matriks invers (untuk mengubah titik dunia ke ruang lokal primitif) */
S.rot=(rx,ry,rz)=>{const e=new THREE.Euler(rx,ry,rz),q=new THREE.Matrix4().makeRotationFromEuler(e).invert().elements;return[q[0],q[4],q[8],q[1],q[5],q[9],q[2],q[6],q[10]]};
/* gabungkan daftar [fungsi, k] dengan smooth-union; k = kehalusan sambungan; k<0 = pengurangan halus */
S.union=(list)=>(x,y,z)=>{let d=1e9;for(const [f,k] of list){const v=f(x,y,z);d=k<0?S.smax(d,-v,-k):k?S.smin(d,v,k):Math.min(d,v)}return d};
/* surface nets: f = SDF, b = [minx,miny,minz,maxx,maxy,maxz], n = sel per sumbu terpanjang */
S.mesh=(f,b,n=48)=>{const sx=b[3]-b[0],sy=b[4]-b[1],sz=b[5]-b[2],h=Math.max(sx,sy,sz)/n;
  const nx=Math.ceil(sx/h)+1,ny=Math.ceil(sy/h)+1,nz=Math.ceil(sz/h)+1;const F=new Float32Array(nx*ny*nz);const I=(i,j,k)=>i+nx*(j+ny*k);
  for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)F[I(i,j,k)]=f(b[0]+i*h,b[1]+j*h,b[2]+k*h);
  const vid=new Int32Array((nx-1)*(ny-1)*(nz-1)).fill(-1);const C=(i,j,k)=>i+(nx-1)*(j+(ny-1)*k);const pos=[];
  const E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],O=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]];const v=new Float32Array(8);
  for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){let neg=0;for(let c=0;c<8;c++){v[c]=F[I(i+O[c][0],j+O[c][1],k+O[c][2])];if(v[c]<0)neg++}
    if(neg===0||neg===8)continue;let ax=0,ay=0,az=0,cnt=0;
    for(const [p,q] of E){const a=v[p],c=v[q];if((a<0)===(c<0))continue;const t=a/(a-c);ax+=O[p][0]+(O[q][0]-O[p][0])*t;ay+=O[p][1]+(O[q][1]-O[p][1])*t;az+=O[p][2]+(O[q][2]-O[p][2])*t;cnt++}
    vid[C(i,j,k)]=pos.length/3;pos.push(b[0]+(i+ax/cnt)*h,b[1]+(j+ay/cnt)*h,b[2]+(k+az/cnt)*h)}
  const idx=[];const quad=(a,b2,c,d,flip)=>{if(a<0||b2<0||c<0||d<0)return;if(flip)idx.push(a,d,c,a,c,b2);else idx.push(a,b2,c,a,c,d)};
  for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=0;i<nx-1;i++){const a=F[I(i,j,k)],c=F[I(i+1,j,k)];if((a<0)===(c<0))continue;quad(vid[C(i,j-1,k-1)],vid[C(i,j,k-1)],vid[C(i,j,k)],vid[C(i,j-1,k)],!(a<0))}
  for(let k=1;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=1;i<nx-1;i++){const a=F[I(i,j,k)],c=F[I(i,j+1,k)];if((a<0)===(c<0))continue;quad(vid[C(i-1,j,k-1)],vid[C(i-1,j,k)],vid[C(i,j,k)],vid[C(i,j,k-1)],!(a<0))}
  for(let k=0;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const a=F[I(i,j,k)],c=F[I(i,j,k+1)];if((a<0)===(c<0))continue;quad(vid[C(i-1,j-1,k)],vid[C(i,j-1,k)],vid[C(i,j,k)],vid[C(i-1,j,k)],!(a<0))}
  /* normal dari gradien SDF (halus), lalu pastikan arah segitiga keluar */
  const nrm=new Float32Array(pos.length),e=h*.5;
  for(let p=0;p<pos.length;p+=3){const x=pos[p],y=pos[p+1],z=pos[p+2];let gx=f(x+e,y,z)-f(x-e,y,z),gy=f(x,y+e,z)-f(x,y-e,z),gz=f(x,y,z+e)-f(x,y,z-e);const L=len(gx,gy,gz)||1;nrm[p]=gx/L;nrm[p+1]=gy/L;nrm[p+2]=gz/L}
  for(let t=0;t<idx.length;t+=3){const a=idx[t]*3,b2=idx[t+1]*3,c=idx[t+2]*3;const ux=pos[b2]-pos[a],uy=pos[b2+1]-pos[a+1],uz=pos[b2+2]-pos[a+2],wx=pos[c]-pos[a],wy=pos[c+1]-pos[a+1],wz=pos[c+2]-pos[a+2];
    const cx=uy*wz-uz*wy,cy=uz*wx-ux*wz,cz=ux*wy-uy*wx;if(cx*nrm[a]+cy*nrm[a+1]+cz*nrm[a+2]<0){const s=idx[t+1];idx[t+1]=idx[t+2];idx[t+2]=s}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.BufferAttribute(nrm,3));g.setIndex(idx);g.computeBoundingSphere();return g};

/* ---------- bayi/janin: kepala (lokal: wajah ke +x, puncak ke +y, R = setengah panjang kepala) ----------
   o.plump 0..1 (pipi & lemak), o.detail 0..1 (telinga/hidung lebih tegas pada usia lanjut), o.eyesOpen */
const cacheH={},cacheB={};
S.infantHead=(R,o={})=>{const key=[R.toFixed(3),(o.plump||0).toFixed(2),(o.detail||0).toFixed(2),o.n||40].join();if(cacheH[key])return cacheH[key];
  const p=o.plump||0,dt=o.detail??1,k=R*.18;
  const L=[[S.ellipsoid([-.08*R,.1*R,0],[1.0*R,.95*R,.85*R]),0],
    [S.ellipsoid([.46*R,-.4*R,0],[.46*R,.44*R,.56*R]),k],
    [S.sphere([.55*R,-.46*R,.3*R],(.25+.05*p)*R),k*.9],[S.sphere([.55*R,-.46*R,-.3*R],(.25+.05*p)*R),k*.9],
    [S.ellipsoid([.9*R,-.33*R,0],[.07*R,(.06+.03*dt)*R,.085*R]),k*.25],
    [S.sphere([.86*R,-.39*R,.075*R],.055*R),k*.2],[S.sphere([.86*R,-.39*R,-.075*R],.055*R),k*.2],
    [S.ellipsoid([.86*R,-.56*R,0],[.045*R,.035*R,.12*R]),k*.15],[S.ellipsoid([.83*R,-.63*R,0],[.045*R,.035*R,.1*R]),k*.15],
    [S.sphere([.64*R,-.76*R,0],.16*R),k*.6],
    [S.sphere([.78*R,-.1*R,.27*R],.1*R),k*.3],[S.sphere([.78*R,-.1*R,-.27*R],.1*R),k*.3],
    [S.ellipsoid([-.08*R,-.18*R,.84*R],[.2*R,.28*R,.06*R]),k*.35],[S.ellipsoid([-.08*R,-.18*R,-.84*R],[.2*R,.28*R,.06*R]),k*.35],
    [S.cone([-.18*R,-.7*R,0],[-.3*R,-1.25*R,0],.42*R,.4*R),k],
    [S.ellipsoid([.88*R,-.13*R,.27*R],[.03*R,.02*R,.1*R]),-k*.12],[S.ellipsoid([.88*R,-.13*R,-.27*R],[.03*R,.02*R,.1*R]),-k*.12],
    [S.ellipsoid([.9*R,-.595*R,0],[.04*R,.012*R,.1*R]),-k*.08]];
  const g=S.mesh(S.union(L),[-1.25*R,-1.35*R,-1.05*R,1.2*R,1.1*R,1.05*R],o.n||40);
  const bump=(x,y,z,c,r)=>Math.max(0,1-len(x-c[0]*R,y-c[1]*R,z-c[2]*R)/(r*R));
  S.tint(g,(x,y,z)=>{const lip=bump(x,y,z,[.86,-.59,0],.17),ck=Math.max(bump(x,y,z,[.6,-.42,.36],.3),bump(x,y,z,[.6,-.42,-.36],.3)),ear=Math.max(bump(x,y,z,[-.08,-.18,.86],.3),bump(x,y,z,[-.08,-.18,-.86],.3));
    const red=.22*lip+.08*ck+.06*ear;return[1,1-red,1-red*.9]});
  return cacheH[key]=g};
/* badan: j = {sh:[[x,y,z]x2], el, hd, hip, kn, an, neck:[a,b], umb, Lt, r, plump, trunkRot}; satuan bebas */
S.infantBody=(j,o={})=>{const key=o.key;if(key&&cacheB[key])return cacheB[key];const Lt=j.Lt,r=j.r,p=j.plump||0,k=Lt*.1;const R3=S.rot(0,0,j.trunkRot||0);
  const L=[[S.ellipsoid([Lt*.0,Lt*.72,0],[Lt*.19*(1+.2*p),Lt*.27,Lt*.21*(1+.15*p)],R3),0],
    [S.ellipsoid([Lt*.04,Lt*.42,0],[Lt*.22*(1+.3*p),Lt*.28,Lt*.2*(1+.2*p)],R3),k*1.2],
    [S.ellipsoid([-Lt*.04,Lt*.14,0],[Lt*.2,Lt*.16,Lt*.22*(1+.1*p)]),k],
    [S.cone(j.neck[0],j.neck[1],Lt*.13,Lt*.12),k*.8],
    [S.cone(j.umb[0],j.umb[1],r*.32,r*.26),k*.25]];
  for(let s=0;s<2;s++){const sh=j.sh[s],el=j.el[s],hd=j.hd[s],hip=j.hip[s],kn=j.kn[s],an=j.an[s];
    L.push([S.cone(sh,el,r*1.15,r*.85),k*.7],[S.cone(el,hd,r*.85,r*.62),k*.35]);
    const fd=[hd[0]-el[0],hd[1]-el[1],hd[2]-el[2]],fl=len(...fd);const u=fd.map(v=>v/fl);
    L.push([S.ellipsoid([hd[0]+u[0]*r*.5,hd[1]+u[1]*r*.5,hd[2]+u[2]*r*.5],[r*1.0,r*.85,r*.5]),k*.3]);
    if(o.fingers){for(let f=0;f<4;f++){const sp=(f-1.5)*.32;const base=[hd[0]+u[0]*r*.95,hd[1]+u[1]*r*.95,hd[2]+u[2]*r*.95];const tip=[base[0]+u[0]*r*.9+sp*r*.35,base[1]+u[1]*r*.9-r*.25,base[2]+u[2]*r*.9+sp*r*.6];L.push([S.cone(base,tip,r*.17,r*.13),k*.12])}}
    L.push([S.cone(hip,kn,r*1.55,r*1.0),k*.8],[S.cone(kn,an,r*1.0,r*.72),k*.35]);
    const fdir=j.foot?j.foot[s]:[1,0,0];L.push([S.ellipsoid([an[0]+fdir[0]*r*.9,an[1]+fdir[1]*r*.9-r*.15,an[2]+fdir[2]*r*.9],[r*1.25,r*.55,r*.7],j.footRot?j.footRot[s]:null),k*.3])}
  let b=[1e9,1e9,1e9,-1e9,-1e9,-1e9];const pts=[...j.sh,...j.el,...j.hd,...j.hip,...j.kn,...j.an,...j.neck,...j.umb,[Lt*.4,Lt*.95,Lt*.35],[-Lt*.3,-Lt*.05,-Lt*.35]];
  for(const q of pts)for(let i=0;i<3;i++){b[i]=Math.min(b[i],q[i]);b[i+3]=Math.max(b[i+3],q[i])}const m=r*2.2;for(let i=0;i<3;i++){b[i]-=m;b[i+3]+=m}
  const g=S.mesh(S.union(L),b,o.n||56);S.tint(g,()=>[1,1,1]);if(key)cacheB[key]=g;return g};
/* warna per-verteks (mis. bibir & pipi lebih merah); fn(x,y,z) → [r,g,b] pengali */
S.tint=(g,fn)=>{const p=g.attributes.position,c=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const t=fn(p.getX(i),p.getY(i),p.getZ(i));c[i*3]=t[0];c[i*3+1]=t[1];c[i*3+2]=t[2]}g.setAttribute('color',new THREE.BufferAttribute(c,3));return g};
/* kulit: warna dasar + sedikit emisif hangat (meniru hamburan bawah kulit) */
S.skin=(hex,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:HJBio.lin(hex),roughness:.52,metalness:0,vertexColors:true,emissive:HJBio.lin(o.glow||0x2a0c06),emissiveIntensity:.35},o.extra||{}));
})();
/* ---------- panggul wanita dewasa (satuan cm; +y kranial, +z anterior, +x kiri). Bentuk ginekoid disederhanakan. ---------- */
(function(){const S=window.GNSdf,cache={};
const inter=(a,b,k)=>(x,y,z)=>S.smax(a(x,y,z),b(x,y,z),k);
const shell=(f,t)=>(x,y,z)=>Math.abs(f(x,y,z))-t;
/* os coxae satu sisi (s = -1 kanan, +1 kiri) */
S.hipBone=(s,n=50)=>{const key='h'+s+n;if(cache[key])return cache[key];
  /* sayap ilium: cangkang elipsoid tipis, dipotong menjadi kipas melengkung */
  const bowl=(x,y,z)=>{const u=Math.max(0,y+.6),a=6.9+.62*u-.012*u*u,b=5.9+.3*u,zz=z+1.0;const r=Math.sqrt((x/a)**2+(zz/b)**2);return Math.abs((r-1)*Math.min(a,b)*.92)-.55};/* corong melebar ke atas (pelvis mayor) */
  const wing=(x,y,z)=>{let d=bowl(x,y,z);d=S.smax(d,-(y+.6),.6);d=S.smax(d,y-(7.3-.016*(z+1)*(z+1)+.25*Math.sin(z*.5)),1.2);d=S.smax(d,-(s*x-3.6),.6);d=S.smax(d,z-(4.6-.25*Math.max(0,y-4)),.6);return d};
  const br=[[s*4.4,.6,-4.9],[s*6.4,-.2,-2.2],[s*6.6,-.5,.8],[s*5.4,-.7,3.6],[s*2.8,-.9,5.4],[s*1.1,-1.2,5.7]];
  const L=[[wing,0],[S.ellipsoid([s*4.9,3.5,-5.6],[1.3,4.4,1.8]),.9]];
  for(let i=0;i<br.length-1;i++)L.push([S.cone(br[i],br[i+1],.72,.68),.6]);/* linea terminalis */
  const ac=[s*8.4,-3,1.4];
  L.push([S.sphere(ac,2.6),1.2],[S.cone(ac,[s*1.6,-1.3,5.4],1.05,.85),.7],/* ramus superior pubis */
    [S.ellipsoid([s*1.5,-2.6,5.5],[1.1,2.4,1.0]),.6],/* korpus pubis */
    [S.cone([s*1.5,-4.4,5.2],[s*5.1,-8.6,1.0],.75,.85),.6],/* ramus inferior pubis + ramus iskium */
    [S.cone(ac,[s*6.6,-8.6,-.4],1.35,1.15),.9],/* korpus iskium */
    [S.ellipsoid([s*5.9,-9.2,0],[1.4,1.6,2.4]),.8],/* tuberositas */
    [S.cone([s*6.4,-4.8,-1.4],[s*5.0,-5.6,-2.7],.7,.25),.5],/* spina iskiadika */
    [S.cone([s*8.0,1.5,3.6],[s*8.8,-.5,3.0],.9,.8),.8],/* SIAI / SIAS */
    [S.sphere([s*9.6,-3.1,1.6],1.75),-.5]);/* mangkuk asetabulum */
  const f=S.union(L);const g=S.mesh(f,[s>0?.0:-13.2,-11.2,-10.6,s>0?13.2:0,9.2,7.2],n);
  S.tint(g,(x,y,z)=>{const t=.06*Math.sin(x*1.7+y*1.3)*Math.sin(z*1.9-y*.7);const rim=y>7.2?.05:0;return[1-t-rim,1-t*1.1-rim,1-t*1.3-rim*1.3]});
  return cache[key]=g};
/* sakrum (5 vertebra menyatu, melengkung) + koksigis + foramina sakral anterior */
S.sacrum=(n=48)=>{if(cache.sc)return cache.sc;
  const sc=new THREE.CatmullRomCurve3([new THREE.Vector3(0,.6,-5.4),new THREE.Vector3(0,-3.2,-7.4),new THREE.Vector3(0,-7.2,-7.1),new THREE.Vector3(0,-9.4,-5.6)]);
  const L=[];for(let i=0;i<5;i++){const p=sc.getPointAt(i/5*.86),w=(5.2-i*.85);L.push([S.ellipsoid([p.x,p.y,p.z-1.1],[w,1.05,1.5-i*.12]),1.1])}
  L.push([S.ellipsoid([2.9,.0,-6.1],[2.3,1.6,1.5]),1],[S.ellipsoid([-2.9,.0,-6.1],[2.3,1.6,1.5]),1]);/* ala */
  L.push([S.ellipsoid([0,1.0,-5.8],[2.4,.7,1.6]),.6]);/* promontorium (badan S1) */
  for(let i=0;i<3;i++){const p=sc.getPointAt(.9+i*.035);L.push([S.sphere([0,p.y-.4*i,p.z+.3],.62-i*.12),.35])}/* koksigis */
  for(let i=0;i<4;i++){const p=sc.getPointAt(.12+i*.17);for(const s of[-1,1])L.push([S.sphere([s*(1.9-i*.25),p.y-.9,p.z+.15],.38-i*.04),-.25])}
  const g=S.mesh(S.union(L),[-6.4,-11.2,-9.6,6.4,3,-3],n);S.tint(g,(x,y,z)=>{const t=.05*Math.sin(y*2.1+x)*Math.cos(x*1.3);return[1-t,1-t*1.1,1-t*1.3]});return cache.sc=g};
})();
