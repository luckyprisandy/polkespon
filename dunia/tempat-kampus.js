/* AVATAR · Dunia bersama — jembatan ke Kampus A (kampus/app.js), lewat window.__KA dan tanpa mengubahnya. Isinya sama dengan tempat-rs.js. */
(function(){
const A=window.__KA;if(!A)return;
const{K,KA}=A,{rig,cam}=K,PI=Math.PI,p=new THREE.Vector3();
const pindahkan=(x,z)=>{A.pindahkan(x,z);A.pijak();rig.updateMatrixWorld(true)};
/* di dalam gedung, hanya ruang yang sama yang dianggap tidak terhalang */
const diRuang=(x0,z0,x,z)=>{const r=A.dl.di(x,z);return!!r&&r===A.dl.di(x0,z0)};
window.DuniaTempat={K,id:'kampus',nama:'Kampus A',panel:'ka',pindahkan,putarAwal:PI,tampakKaki:true,raih:1.55,/* jarak jangkau kursi; bangku kuliah berjajar rapat *//* di gerbang avatar menghadap ke luar supaya kampus menjadi latarnya */
 lega(x,z){if(!A.dl)return A.boleh(x,z);cam.getWorldPosition(p);return diRuang(p.x,p.z,x,z)},
 di:()=>A.dl?[A.dl.g,A.dl.l]:[0,0],terlihat:(g,n)=>g===(A.dl?A.dl.g:0)&&(g===0||g===7||n===A.dl.l),
 namaTempat:(g,n)=>g?KA.DATA[g-1].t.replace(/^Gedung /,'')+' · Lantai '+n:'Halaman',
 berjalan:()=>A.mode==='jalan'||A.mode==='dalam',gelap:()=>false,diDalam:()=>!!A.dl,
 awal:()=>A.jalan('gerbang'),
 async datangi([x,,z,,g,n]){if(!g){if(A.mode!=='jalan')A.jalan('gerbang');return true}
  /* keLantai() di dalam kabin berarti menekan tombol lift, jadi pindah ke sudut ruang dulu */
  A.masuk(g);if(n>1){A.pindahkan(A.dl.R[0].a,A.dl.R[0].c);A.keLantai(n)}return A.dl.l===n},
 dekat(x,z,j){if(!A.dl)return A.kosong(x+(Math.random()<.5?-j:j),z+j*.4);const m=Math.random()*2*PI;for(let r=j;r>.3;r-=.35)for(let i=0;i<12;i++){const a=m+i/12*2*PI,u=x+Math.sin(a)*r,w=z+Math.cos(a)*r;if(diRuang(x,z,u,w)&&KA.bebasDalam(A.dl,u,w))return[u,w]}return[x,z]},
 hadap:A.hadap};
})();
