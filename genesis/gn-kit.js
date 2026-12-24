/* AVATAR GENESIS — kit scene bersama untuk G02–G08 (dan helper yang dipakai G01).
   Satu pabrik scene (HJ.gnScene) supaya setiap journey memakai pola yang sama:
   panggung → model prosedural → tahapan animasi (stepper) → misi (4 mode) → info smart hotspot → teleport titik pandang.
   Pengguna selalu stasioner; semua gerak terjadi pada objek. */
(function(){
const {V,lin,canvasTex,textPlane,glowTexture}=HJBio;
HJ.GN_SIMPL='·Penyederhanaan simulasi: waktu dipercepat, jumlah sel dikurangi, warna dan ukuran diatur agar mudah diamati.';
HJ.gnInfo=k=>HJ.GN_INFO[k];
HJ.gnAddInfo=(cat,obj)=>{for(const k in obj){obj[k].cat=obj[k].cat||cat;HJ.GN_INFO[k]=obj[k]}};
/* aktifkan sebuah journey: status, entry, scene, briefing, misi, langkah, lalu daftarkan briefing & laporan */
HJ.gnJourney=(id,o)=>{const j=HJ.journeyOf(id);Object.assign(j,{status:'available',note:''},o);j.entry=j.entry||id.toLowerCase()+'-brief';HJ.gnHub(id,id.toLowerCase());return j};
const lblOn=HJ.gnLblOn=()=>{const T=HJ.T;return HJ.settings.labels&&!(T&&T.active&&T.mode!=='guided'&&T.list[T.i]&&(T.list[T.i].type==='pick'||T.list[T.i].type==='dir'))};
/* tween bertahap: tiap kunci bergerak menuju target tahap aktif (waktu simulasi, ikut Jeda & kecepatan animasi) */
const stepper=HJ.gnStepper=(targetsFor,rate=.45)=>{const cur=Object.assign({},targetsFor(0));let tgt=Object.assign({},cur);
  return{cur,set(i,instant){tgt=targetsFor(i);if(instant)Object.assign(cur,tgt);else if(i>0)Object.assign(cur,targetsFor(i-1))},
    tick(sdt){for(const k in tgt){const d=tgt[k]-cur[k];const s=sdt*rate;cur[k]=Math.abs(d)<=s?tgt[k]:cur[k]+Math.sign(d)*s}}}};
HJ.gnEase=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
/* material standar ringkas */
HJ.gnMat=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:lin(c),roughness:.6},o));
HJ.gnGlass=(c,op=.35)=>new THREE.MeshStandardMaterial({color:lin(c),transparent:true,opacity:op,roughness:.35,depthWrite:false,side:THREE.DoubleSide});
/* panel grafik/teks kanvas di dunia */
HJ.gnBoard=(ctx,w,h,ww,draw,pos,look)=>{const t=canvasTex(w,h,draw);const m=new THREE.Mesh(new THREE.PlaneGeometry(ww,ww*h/w),new THREE.MeshBasicMaterial({map:t,transparent:true}));
  m.position.copy(pos);m.lookAt(look||V(0,1.6,0));ctx.group.add(m);m.userData.tex=t;m.userData.redraw=(fn)=>{const c=t.image,x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);fn(x,c.width,c.height);t.needsUpdate=true};return m};
HJ.gnFont=(x,sz,wt)=>{x.font=`${wt||600} ${sz}px Inter,system-ui,sans-serif`};
/* partikel yang mengalir sepanjang kurva (aliran darah, zat, cairan) */
HJ.gnFlow=(ctx,curve,n,color,size,o={})=>{const p=new Float32Array(n*3),ph=[];for(let i=0;i<n;i++)ph.push(Math.random());
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));
  const pts=new THREE.Points(g,new THREE.PointsMaterial({size,map:glowTexture(color),transparent:true,depthWrite:false,opacity:o.opacity||.9,blending:o.add===false?THREE.NormalBlending:THREE.AdditiveBlending}));pts.frustumCulled=false;(o.parent||ctx.group).add(pts);
  const jit=o.jitter||0,tmp=V();
  pts.userData.tick=(sdt,speed=1)=>{for(let i=0;i<n;i++){ph[i]=(ph[i]+sdt*speed*(o.rate||.12))%1;curve.getPointAt(ph[i],tmp);p[i*3]=tmp.x+(jit?Math.sin(i*12.9+ph[i]*20)*jit:0);p[i*3+1]=tmp.y+(jit?Math.cos(i*7.3+ph[i]*17)*jit:0);p[i*3+2]=tmp.z+(jit?Math.sin(i*3.1+ph[i]*13)*jit:0)}g.attributes.position.needsUpdate=true};
  return pts};
/* beberapa kurva dalam SATU objek Points (hemat draw call); antarmuka sama dengan gnFlow (userData.tick, material, visible) */
HJ.gnFlowMulti=(ctx,curves,n,color,size,o={})=>{const N=curves.length*n,p=new Float32Array(N*3),ph=[];for(let i=0;i<N;i++)ph.push(Math.random());
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));
  const pts=new THREE.Points(g,new THREE.PointsMaterial({size,map:glowTexture(color),transparent:true,depthWrite:false,opacity:o.opacity||.9,blending:o.add===false?THREE.NormalBlending:THREE.AdditiveBlending}));pts.frustumCulled=false;(o.parent||ctx.group).add(pts);
  const tmp=V();pts.userData.tick=(sdt,speed=1)=>{for(let i=0;i<N;i++){ph[i]=(ph[i]+sdt*speed*(o.rate||.12))%1;curves[Math.floor(i/n)].getPointAt(ph[i],tmp);p[i*3]=tmp.x;p[i*3+1]=tmp.y;p[i*3+2]=tmp.z}g.attributes.position.needsUpdate=true};
  return pts};
/* gabungkan geometri ber-indeks (posisi, normal, uv) menjadi satu */
HJ.gnMerge=list=>{const at={position:[],normal:[],uv:[]},idx=[];let o=0;for(const g of list){for(const k of Object.keys(at)){const A=g.attributes[k];if(A)at[k].push(...A.array)}const I=g.index?g.index.array:[...Array(g.attributes.position.count).keys()];for(let i=0;i<I.length;i++)idx.push(I[i]+o);o+=g.attributes.position.count;g.dispose()}
  const m=new THREE.BufferGeometry();m.setAttribute('position',new THREE.Float32BufferAttribute(at.position,3));if(at.normal.length===at.position.length)m.setAttribute('normal',new THREE.Float32BufferAttribute(at.normal,3));if(at.uv.length*3===at.position.length*2)m.setAttribute('uv',new THREE.Float32BufferAttribute(at.uv,2));m.setIndex(idx);m.computeBoundingSphere();return m};
/* tabung pembuluh sepanjang titik */
HJ.gnVessel=(pts,r,color,o={})=>{const c=new THREE.CatmullRomCurve3(pts.map(a=>Array.isArray(a)?V(...a):a),false,'catmullrom',.3);
  const m=new THREE.Mesh(new THREE.TubeGeometry(c,o.seg||Math.max(12,pts.length*6),r,o.rad||8,false),o.mat||new THREE.MeshStandardMaterial({color:lin(color),roughness:.45,transparent:o.op!==undefined,opacity:o.op===undefined?1:o.op,depthWrite:o.op===undefined}));m.userData.curve=c;return m};

/* ---------- pabrik scene ----------
   d={id,journey,n,title,place,ambient,lab?,stage?:{top,bot,title,lights,floor},intro[],steps?:key (journey.steps[key]),next:{id,label,text},simpl,
      build(ctx,api) → {targets(i)?, rate?, vps?, update(c,dt,sdt,t)?, onStep?, onMission?, extra?, scale?:[[obj,base]], op?:[mat], status?()}} */
HJ.gnScene=function(d){HJ.registerScene(d.id,{journey:d.journey,title:d.title,build(ctx){const g=ctx.group,J=HJ.journeyOf(d.journey);
  if(d.lab)HJ.gnLab(ctx);else HJ.gnStage(ctx,d.stage||{});
  const steps=d.steps?J.steps[d.steps]:null;const dyn=[];
  const api={g,J,V,lin,
    pk:(m,k,prio)=>{ctx.pick(m,k);m.userData.glow=true;if(prio)m.userData.prio=prio;return m},
    L:(t,p,s,par)=>ctx.label(t,p,par||g,s||.05),
    /* label dinamis: tampil hanya bila cond() benar dan label diizinkan (disembunyikan saat misi identifikasi Practice/Assessment) */
    D:(t,p,cond,s,par)=>{const l=ctx.label(t,p,par||g,s||.05);dyn.push([l,cond]);return l},
    add:(o,par)=>{(par||g).add(o);return o}};
  const r=d.build(ctx,api)||{};
  const T=r.targets?stepper(r.targets,r.rate||.45):null;
  const vps=r.vps||[{name:'Depan',x:0,z:0,yaw:0}];ctx.viewpoints=vps;HJ.gnMarkers(ctx,vps);
  const ui=HJ.gnSceneUI(ctx,{id:d.id,n:d.n,title:d.title,steps,tasks:J.tasks[d.id],intro:d.intro,simpl:d.simpl,
    onStep:(i,inst)=>{T&&T.set(i,inst);r.onStep&&r.onStep(i,inst)},
    onMission:()=>{if(r.onMission)r.onMission();else if(steps)ui.goStep(r.missionStep!==undefined?r.missionStep:steps.length-1,true)},
    extra:r.extra,next:d.next,infoExtra:r.infoExtra,pick:r.pick});
  ctx.scaleTargets=r.scale||[];ctx.opMats=r.op||[];
  ctx.highlight=HJ.gnHighlighter(ctx);
  return{ambient:d.ambient||'fluid',spawn:vps[0],place:d.place,
    status:r.status||(()=>steps?`Tahap ${ui.st.step+1}/${steps.length} · ${steps[ui.st.step].t}`:(ui.st.done?'✓ Selesai · lanjutkan':'Selesaikan misi')),
    view:ui.view,onPick:ui.onPick,highlight:ctx.highlight,
    update(dt,sdt,t){T&&T.tick(sdt);r.update&&r.update(T?T.cur:null,dt,sdt,t,ui);const on=lblOn();for(const [l,c] of dyn)l.visible=on&&!!c()}}}})};
})();
