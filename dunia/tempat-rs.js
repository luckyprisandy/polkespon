/* AVATAR · Dunia bersama — jembatan ke Rumah Sakit AVATAR (rumahsakit/a01-app.js), lewat window.__A01 dan tanpa mengubahnya.
   tempat-kampus.js dan tempat-kampus-b.js berisi jembatan yang sama untuk Kampus A dan B. */
(function(){
const A=window.__A01;if(!A)return;
const{K,VH}=A,{rig,cam}=K,PI=Math.PI,p=new THREE.Vector3(),arah=new THREE.Vector3(),LUAR=/^(perspektif|depan|kanan|kiri|belakang|atas)$/;
const pindahkan=(x,z)=>{rig.updateMatrixWorld(true);cam.getWorldPosition(p);rig.position.x+=x-p.x;rig.position.z+=z-p.z;rig.position.y=VH.tinggi(x,z);rig.updateMatrixWorld(true)};
/* tidak ada tembok atau benda di antara dua titik */
const terbuka=(x0,z0,x1,z1)=>{const n=Math.ceil(Math.hypot(x1-x0,z1-z0)/.15);for(let i=1;i<=n;i++)if(!A.boleh(x0+(x1-x0)*i/n,z0+(z1-z0)*i/n))return false;return true};
window.DuniaTempat={K,id:'rs',nama:'RS AVATAR',panel:'a01',/* kamera menunduk secukupnya supaya kaki avatar terlihat */tampakKaki:true,
 /* musik terdengar penuh di lobi lantai 1, mengecil ke arah poliklinik dan IGD, tinggal sayup di luar pintu, dan hening di lantai lain */
 musik(x,z){if(VH.lantaiKini!==1)return 0;const j=Math.hypot(x,z-9),k=Math.max(0,Math.min(1,1-(j-15)/22));return VH.tinggi(x,z)>0?k:k*.25},pindahkan,lega:A.boleh,
 /* letak pengunjung: [gedung, lantai]. Rumah sakit hanya satu gedung */
 di:()=>[0,VH.lantaiKini],terlihat:(g,n)=>n===VH.lantaiKini,namaTempat:(g,n)=>VH.LANTAI_GEDUNG[n]?VH.LANTAI_GEDUNG[n].nama:'',
 /* nomor ruang rapat yang sedang dimasuki, atau 0: semua orang di dalamnya terdengar sama jelas, orang di luarnya tidak */rapat:()=>window.DuniaRapat?DuniaRapat.di():0,
 berjalan:()=>!LUAR.test(A.status().kini),gelap:()=>A.status().gelap>0,diDalam:(x,z)=>VH.tinggi(x,z)>0,
 awal:()=>A.tampak('lobi'),
 /* pindah ke lantai tempat d (pose) berada; benar bila berhasil */
 async datangi([,,,,,n]){if(!VH.LANTAI_GEDUNG[n]||A.status().sibuk)return false;if(window.DuniaRapat&&n===DuniaRapat.NO)return DuniaRapat.masuk();if(VH.lantaiKini!==n||LUAR.test(A.status().kini))await A.tampak(n===1?'lobi':'lt'+n);return VH.lantaiKini===n},
 /* titik bebas sejauh kira-kira j dari (x, z) dan tidak terhalang tembok */
 dekat(x,z,j){const m=Math.random()*2*PI;for(let r=j;r>.3;r-=.25)for(let i=0;i<12;i++){const a=m+i/12*2*PI,u=x+Math.sin(a)*r,w=z+Math.cos(a)*r;if(terbuka(x,z,u,w))return[u,w]}return[x,z]},
 hadap(y){if(K.R.xr.isPresenting){cam.getWorldDirection(arah);rig.rotation.y+=y-Math.atan2(-arah.x,-arah.z)}else{rig.rotation.y=y;cam.rotation.set(0,0,0)}rig.updateMatrixWorld(true)}};
})();
