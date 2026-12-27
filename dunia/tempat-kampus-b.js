/* AVATAR · Dunia bersama — jembatan ke Kampus B (kampus-b/app.js), lewat window.__KB dan tanpa mengubahnya. Isinya sama dengan tempat-rs.js.
   Kampus B satu dunia bertingkat: halaman dan semua gedung menyatu, jadi letak pengunjung cukup lantainya. Aula auditorium dihitung lantai 9
   karena ruangnya terbuka dari lantai 1 sampai tribun. */
(function(){
const A=window.__KB;if(!A)return;
const{K,KB}=A,{rig,cam}=K,PI=Math.PI,p=new THREE.Vector3(),arah=new THREE.Vector3(),AULA=9;
const pandang=()=>{cam.getWorldDirection(arah);return Math.atan2(-arah.x,-arah.z)};
/* y = tinggi lantai yang dituju; tanpa y, lantai yang sekarang. Titiknya boleh di atas kursi */
const pindahkan=(x,z,y=A.kaki)=>{const h=A.kosong(x,z,y)[2];if(Math.abs(h-A.kaki)>.01){const m=cam.rotation.x;A.berdiri(x,z,h,pandang());if(!K.R.xr.isPresenting)cam.rotation.x=m}rig.updateMatrixWorld(true);cam.getWorldPosition(p);rig.position.x+=x-p.x;rig.position.z+=z-p.z;rig.updateMatrixWorld(true)};
const lega=(x,z,y)=>A.boleh(x,z,y);
const terbuka=(x0,z0,x1,z1)=>{const n=Math.ceil(Math.hypot(x1-x0,z1-z0)/.15);for(let i=1;i<=n;i++)if(!lega(x0+(x1-x0)*i/n,z0+(z1-z0)*i/n))return false;return true};
/* lantai pada titik (x, z) dan ketinggian y; aturannya sama dengan di data-kampus.js */
const lantaiDi=(x,z,y)=>{y+=.01;const r=KB.ruangDi(x,z,y);return r?r.zona==='aula'?AULA:r.lt:y>4.4&&x>KB.X(1151)&&x<KB.X(1400)&&z>KB.Z(838)&&z<KB.Z(1175)?AULA/* tribun */:r?r.lt:y<1?1:z<KB.Z(400)?1+[2,3,4,5,6,7].filter(l=>y>KB.HA(l)-.7).length:1+KB.H.slice(1).filter(h=>y>h-.7).length};
let simpan=[];const lantai=()=>{cam.getWorldPosition(p);const y=A.kaki;if(simpan[0]!==p.x||simpan[1]!==p.z||simpan[2]!==y)simpan=[p.x,p.z,y,lantaiDi(p.x,p.z,y)];return simpan[3]};
window.DuniaTempat={K,id:'kampusb',nama:'Kampus B',panel:'kb',pindahkan,lega,putarAwal:PI,tampakKaki:true,raih:1.55,/* jarak jangkau kursi; bangku kuliah berjajar rapat */
 di:()=>[0,lantai()],terlihat:(g,n)=>n===lantai(),namaTempat:(g,n)=>n===AULA?'Aula Auditorium':'Lantai '+n,
 berjalan:()=>A.mode==='jalan',gelap:()=>false,diDalam:()=>!!A.ruang||A.diLift||A.kaki>1,
 awal:()=>A.jalan('gerbang'),
 async datangi([x,y,z]){A.berdiri(x,z,y,pandang());return true},
 dekat(x,z,j){const m=Math.random()*2*PI;for(let r=j;r>.3;r-=.25)for(let i=0;i<12;i++){const a=m+i/12*2*PI,u=x+Math.sin(a)*r,w=z+Math.cos(a)*r;if(terbuka(x,z,u,w))return[u,w]}return[x,z]},
 hadap(y){if(K.R.xr.isPresenting)rig.rotation.y+=y-pandang();else{rig.rotation.set(0,y,0);cam.rotation.set(0,0,0)}rig.updateMatrixWorld(true)}};
})();
