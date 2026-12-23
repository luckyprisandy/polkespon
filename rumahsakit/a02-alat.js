/* AVATAR Virtual Hospital · A02.4 — alat medis dan perabot rinci, dipakai semua ruang dalam.
   Setiap alat disusun dalam koordinat lokal (x, z, arah putar), lalu masuk ke zona alat bagian ruangan itu, yang hanya digambar bila pengunjung berada di dekatnya. */
(function(){
const VH=window.VH,{W,L0:c,papan}=VH.ALAT,PI=Math.PI,V=(x,y,z)=>new THREE.Vector3(x,y,z);
const N={dinding:0xfff4e4,lantai:0xe8ece6,merah:0xe9aca6,kuning:0xf2dd92,hijau:0xb4d8a8,tirai:0xa6d2cc,logam:0xb9c0c2,putih:0xf4f4ef};
const PUTIH=0xf3f4f0,ABU=0xc3cacb,HITAM=0x24292b,GELAP=0x3a4245,KROM={k:'logam'},MONITOR=[682,330,342,329];
const ARAH={u:0,s:PI,b:PI/2,t:-PI/2}; /* arah hadap papan: +z, -z, +x, -x */

/* ---- bentuk dasar ---- */
/* kotak berbantalan: tepi melengkung dua ruas dengan normal halus */
const bantal=(w,h,d,r)=>VH.geo('b'+[w,h,d,r].map(v=>v.toFixed(3)),()=>{const g=new THREE.BoxGeometry(1,1,1,3,3,3),p=g.attributes.position,n=g.attributes.normal,H=[w/2,h/2,d/2];
 for(let i=0;i<p.count;i++){const q=[0,1,2].map(a=>{const u=p.array[i*3+a];return Math.abs(u)>.4?Math.sign(u)*H[a]:Math.sign(u)*(H[a]-r)}),t=q.map((v,a)=>Math.max(r-H[a],Math.min(H[a]-r,v))),e=V(...q.map((v,a)=>v-t[a])).normalize();p.setXYZ(i,t[0]+e.x*r,t[1]+e.y*r,t[2]+e.z*r);n.setXYZ(i,e.x,e.y,e.z)}return g});
class Alat{
 constructor(B,x,z,ry=0,y=c){this.B=B.pilihAlat?B.pilihAlat(x,z):B;this.M=new THREE.Matrix4().makeRotationY(ry).setPosition(x,y,z)}
 m(g,x,y,z,w,h,d,col,o={}){if(!o.terang)o=Object.assign({gain:1.28},o);this.B.mesh(g,this.M.clone().multiply(this.B.mx(x,y,z,w,h,d,o)),col,o);return this}
 /* kotak bertepi tumpul, menurut pusat */
 e(x,y,z,w,h,d,col,o={}){return this.m(this.B.geoEmpuk(w,h,d,o.r||.02),x,y,z,1,1,1,col,o)}
 b(x,y,z,w,h,d,col,o={}){if(Math.min(w,h,d)<.062)return this.e(x,y,z,w,h,d,col,o);return this.m(bantal(w,h,d,Math.min(o.r||.04,w/2.05,h/2.05,d/2.05)),x,y,z,1,1,1,col,o)}
 k(x,y,z,w,h,d,col,o={}){return this.m(VH.geo('kubus',()=>new THREE.BoxGeometry(1,1,1)),x,y,z,w,h,d,col,o)}
 s(x,y,z,r,h,col,o={}){const n=o.seg||10,q=o.r2===undefined?r:o.r2;return this.m(VH.geo('c'+n+(q/r).toFixed(2),()=>new THREE.CylinderGeometry(q/r,1,1,n)),x,y,z,r,h,r,col,o)}
 /* benda putar dari penampang [[jari-jari, tinggi], ...] */
 l(x,y,z,P,col,o={}){return this.m(VH.geo('l'+(o.seg||14)+JSON.stringify(P),()=>new THREE.LatheGeometry(P.map(p=>new THREE.Vector2(...p)),o.seg||16)),x,y,z,1,1,1,col,o)}
 /* pipa atau selang melalui titik-titik */
 p(P,r,col,o={}){const n=Math.ceil((o.n||(P.length-1)*3)*.7),g=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map(p=>V(...p)),!!o.tutup,'catmullrom',o.t===undefined?.35:o.t),n,r,r<.01?4:o.seg||5,!!o.tutup);return this.m(g,0,0,0,1,1,1,col,o)}
 roda(x,z,r=.055){this.s(x,r,z,r,.032,HITAM,{rx:PI/2,seg:8});return this.e(x,r*1.9,z,r*1.2,r*1.1,.05,ABU,{r:.012})}
 /* kaki lima beroda */
 bintang(x,z,R,o={}){for(let i=0;i<5;i++){const a=i*PI*.4+.3,C=Math.cos(a),S=Math.sin(a);this.e(x+C*R/2,.095,z+S*R/2,R,.035,.05,o.col||GELAP,Object.assign({r:.012,ry:-a,rz:-.06},o.mat));this.s(x+C*R*.95,.035,z+S*R*.95,.035,.045,HITAM,{rx:PI/2,seg:6})}return this}
 /* bentuk ringkas pengganti bila dilihat dari jauh; warnanya tetap, tanpa hitungan cahaya */
 jauh(B,x,y,z,w,h,d,col,t=.62){const q=new THREE.Vector3(x,y,z).applyMatrix4(this.M),J=B.pilihJauh&&B.pilihJauh(q.x,q.z);if(J)J.mesh(VH.geo('kubus',()=>new THREE.BoxGeometry(1,1,1)),this.M.clone().multiply(J.mx(x,y,z,w,h,d,{})),col,{terang:t,k:'padat'});return this}
 /* papan bergambar di zona utama, posisi lokal dan arah hadap dunia */
 papan(B,r,ar,x,y,z,w,h){const p=V(x,y,z).applyMatrix4(this.M);papan(B,r,ar,p.x,p.y,p.z,w,h,'tanda3');return this}
}

/* ---- ranjang rawat: kepala di pangkal, badan memanjang ke +x (ar 'x') atau +z (ar 'z') ---- */
function ranjang(B,x,z,ar='x',selimut=W.tealM,tegak=.42){const A=new Alat(B,x,z,ar==='x'?0:ar==='s'?PI/2:-PI/2),Y=.52;/* ar x: kepala di barat; z: kepala di utara; s: kepala di selatan */
 A.jauh(B,1.04,.32,0,1.9,.3,.6,ABU,.3).jauh(B,1.04,.6,0,1.95,.17,.86,N.putih,.6).jauh(B,1.45,.63,0,1.1,.15,.9,selimut).jauh(B,.35,.78,0,.6,.2,.8,N.putih,.68).jauh(B,-.02,.62,0,.05,.5,.84,PUTIH).jauh(B,2.1,.58,0,.05,.4,.84,PUTIH);
 for(const a of[.28,1.8])for(const s of[-.36,.36])A.roda(a,s,.065);
 for(const s of[-.34,.34])A.e(1.04,.2,s,1.72,.06,.05,PUTIH);for(const a of[.28,1.8])A.e(a,.2,0,.06,.06,.68,PUTIH);
 A.e(1.04,.235,0,1.1,.05,.5,ABU,{r:.02});for(const a of[.62,1.46])A.e(a,.35,0,.12,.24,.3,GELAP,{r:.02});A.e(1.04,.46,0,1.9,.05,.8,ABU,{r:.02});A.e(1.04,.17,.37,.36,.025,.05,W.tealM,{r:.01});
 /* alas dan kasur tiga bagian, sandaran punggung terangkat */
 const px=.86,C=Math.cos(tegak),S=Math.sin(tegak),t=(l,h)=>[px-l*C+h*S,Y+l*S+h*C];
 {const[a,b]=t(.4,0);A.e(a,b,0,.78,.035,.84,ABU,{rz:-tegak,r:.015});const[d,e]=t(.4,.085);A.b(d,e,0,.8,.13,.86,N.putih,{rz:-tegak,r:.05});const[f,g]=t(.6,.2);A.b(f,g,0,.34,.13,.56,0xffffff,{rz:-tegak,r:.06})}
 A.b(1.44,Y+.085,0,1.18,.13,.86,N.putih,{r:.05});A.b(1.5,Y+.105,0,1.06,.13,.9,selimut,{r:.045});A.b(1.0,Y+.12,0,.2,.12,.905,0xffffff,{r:.05});for(const s of[-1,1])A.e(1.5,Y+.02,s*.445,1.04,.2,.022,selimut,{r:.01});
 /* papan kepala dan kaki */
 for(const[a,h]of[[-.02,.46],[2.1,.36]]){A.b(a,.42+h/2,0,.045,h,.84,PUTIH,{r:.022});A.e(a+(a<1?.026:.026),.44+h/2,0,.01,h*.5,.56,W.tealM,{r:.004});A.p([[a,.5,-.42],[a,.44+h,-.42],[a,.5+h,-.3],[a,.5+h,.3],[a,.44+h,.42],[a,.5,.42]],.014,ABU,{n:12})}
 /* pagar samping dua bagian */
 for(const s of[-1,1])for(const[a,w,y]of[[.52,.62,.86],[1.42,.7,.74]]){A.p([[a-w/2,y-.2,s*.475],[a-w/2,y,s*.475],[a-w/2+.07,y+.05,s*.475],[a+w/2-.07,y+.05,s*.475],[a+w/2,y,s*.475],[a+w/2,y-.2,s*.475]],.016,PUTIH,{n:12});A.b(a,y-.13,s*.475,w,.13,.03,PUTIH,{r:.014});A.k(a,y-.3,s*.46,.04,.26,.02,ABU)}
 A.e(1.72,.66,.5,.2,.1,.02,GELAP,{r:.008});
 ar==='x'?B.halang(x-.1,x+2.15,z-.5,z+.5):ar==='s'?B.halang(x-.5,x+.5,z-2.15,z+.1):B.halang(x-.5,x+.5,z-.1,z+2.15)}

/* ---- tiang infus dengan kantong, selang, dan pompa ---- */
function tiangInfus(B,x,z,ry=0){const A=new Alat(B,x,z,ry);A.jauh(B,0,1,0,.03,1.9,.03,N.logam).jauh(B,.13,1.68,0,.12,.27,.05,0xe3f0f4);A.bintang(0,0,.27,{col:N.logam,mat:KROM});A.s(0,.75,0,.016,1.35,N.logam,Object.assign({seg:8},KROM));A.s(0,1.65,0,.011,.6,N.logam,Object.assign({seg:8},KROM));A.s(0,1.38,0,.026,.07,GELAP,{seg:8});
 A.p([[-.13,1.9,0],[-.14,1.86,0],[-.1,1.86,0],[0,1.95,0],[.1,1.86,0],[.14,1.86,0],[.13,1.9,0]],.006,N.logam,Object.assign({seg:5,n:14},KROM));A.b(.13,1.68,0,.12,.27,.045,0xe3f0f4,{r:.02});A.e(.13,1.68,.024,.08,.13,.004,0xffffff,{r:.001});A.s(.13,1.5,0,.013,.08,0xd3e6ea,{seg:8});
 A.p([[.13,1.47,0],[.12,1.3,.02],[.07,1.18,.09],[.07,1.02,.1],[.12,.82,.12],[.3,.72,.1],[.5,.74,.02]],.005,0xdcebee,{seg:5,n:14});A.b(.02,1.1,.07,.15,.21,.1,0xe7ebe9,{r:.02});A.e(.02,1.14,.122,.11,.06,.006,0x16352f,{r:.002});A.k(.02,1.145,.127,.06,.02,.002,0x6fe08a,{terang:1.1});for(let i=0;i<3;i++)A.k(-.02+i*.04,1.07,.121,.022,.022,.006,[0x3f8f4a,0xd9b23c,0xc23b3b][i])}

/* ---- monitor pasien: rangka, layar, dan kabel ---- */
function monitorPasien(B,x,y,z,ar,w=.44,o={}){const A=new Alat(B,x,z,ARAH[ar]),h=w*.76;A.b(0,y,-.05,w+.07,h+.07,.1,0xdfe5e5,{r:.03});A.e(0,y,.002,w+.02,h+.02,.008,HITAM,{r:.003});A.papan(B,MONITOR,ar,0,y,.009,w,h);A.e(w*.5+.02,y-.05,.004,.018,h*.5,.012,W.tealM,{r:.004});A.k(0,y+h/2+.042,-.05,.14,.02,.04,0xe0633a,{terang:1});
 if(o.kabel)[0x3f8f4a,0x2f62a8,0xd9b23c].forEach((k,i)=>A.p([[-.12+i*.05,y-h/2-.03,-.03],[-.12+i*.05,y-h/2-.16,.05],[-.2-i*.06,y-.5-i*.03,.12],[-.42-i*.07,y-.72,.26]],.006,k,{seg:5,n:9}));return A}

/* ---- troli obat: laci, gagang, roda ---- laci menghadap +x */
function troli(B,x,z,warna){const A=new Alat(B,x,z),T=(P,r)=>A.p(P,r,N.logam,Object.assign({seg:6,n:9},KROM));A.jauh(B,0,.54,0,.62,.8,.48,warna);for(const a of[-.25,.25])for(const s of[-.19,.19])A.roda(a,s,.055);A.e(0,.16,0,.62,.05,.5,GELAP,{r:.02});A.b(0,.54,0,.6,.72,.47,PUTIH,{r:.03});
 [.12,.12,.12,.2].reduce((y,h)=>{A.e(.302,y-h/2,0,.024,h-.012,.43,warna,{r:.008});T([[.314,y-h*.35,-.13],[.336,y-h*.35,-.11],[.336,y-h*.35,.11],[.314,y-h*.35,.13]],.007);return y-h},.87);
 A.b(0,.92,0,.66,.045,.53,ABU,{r:.02});for(const s of[-1,1])T([[-.3,.95,s*.25],[-.3,1,s*.25],[.26,1,s*.25],[.3,.95,s*.25]],.008);T([[-.31,.8,-.17],[-.39,.86,-.17],[-.39,.86,.17],[-.31,.8,.17]],.012);A.b(-.02,.7,-.28,.24,.2,.09,0xe0b93a,{r:.02});B.halang(x-.36,x+.36,z-.3,z+.3)}

/* ---- komputer meja ---- y = tinggi permukaan meja */
function layar(B,x,z,ar,y=1.01){const A=new Alat(B,x,z,ARAH[ar],c+y);A.b(0,.008,-.03,.24,.016,.18,GELAP,{r:.007});A.e(0,.12,-.06,.05,.22,.03,GELAP,{r:.01});A.b(0,.33,-.02,.56,.345,.032,HITAM,{r:.012});A.papan(B,MONITOR,ar,0,.334,-.0025,.525,.305);A.e(0,.015,.2,.42,.02,.14,GELAP,{r:.006});for(let i=0;i<4;i++)A.k(0,.027,.152+i*.031,.385,.004,.022,0x6d777a);A.b(.29,.018,.2,.06,.03,.1,HITAM,{r:.014})}

/* ---- kursi ---- menghadap ar */
function kursiKerja(B,x,z,ar,col=W.teal){const A=new Alat(B,x,z,ARAH[ar]);A.bintang(0,0,.29);A.s(0,.25,0,.026,.3,N.logam,Object.assign({seg:8},KROM));A.e(0,.405,0,.26,.03,.26,GELAP,{r:.01});A.b(0,.47,0,.5,.1,.48,col,{r:.045});A.p([[0,.41,-.12],[0,.42,-.29],[0,.56,-.31],[0,.8,-.29]],.02,GELAP,{n:8});A.b(0,.82,-.25,.45,.52,.08,col,{r:.038,rx:-.1});
 for(const s of[-1,1]){A.p([[s*.2,.43,.04],[s*.3,.46,.04],[s*.3,.66,0]],.014,GELAP,{n:6});A.b(s*.3,.67,-.01,.055,.03,.25,HITAM,{r:.014})}}
function kursiTamu(B,x,z,ar,col=0x5a6b70){const A=new Alat(B,x,z,ARAH[ar]);for(const s of[-1,1])A.p([[s*.235,.88,-.27],[s*.235,.44,-.2],[s*.235,.43,.2],[s*.235,.38,.24],[s*.235,.04,.24],[s*.235,.015,.2],[s*.235,.015,-.22]],.0125,N.logam,Object.assign({n:16,seg:6},KROM));A.k(0,.015,-.21,.47,.025,.025,N.logam,KROM);A.b(0,.465,.01,.46,.065,.45,col,{r:.03});A.b(0,.76,-.235,.44,.34,.055,col,{r:.026,rx:-.14})}
/* bangku dokter bundar */
function kursiBundar(B,x,z,col=W.teal){const A=new Alat(B,x,z);A.bintang(0,0,.25,{col:N.logam,mat:KROM});A.s(0,.28,0,.024,.34,N.logam,Object.assign({seg:8},KROM));A.l(0,.45,0,[[0,-.005],[.15,0],[.185,.02],[.19,.05],[.17,.08],[.1,.09],[0,.092]],col)}

/* ---- tirai berlipat halus ---- */
function tirai(B,x0,x1,z){const A=new Alat(B,(x0+x1)/2,z,0,0);A.M.identity();A.jauh(B,(x0+x1)/2,c+1.28,z,x1-x0,1.92,.06,N.tirai,.55);const L=x1-x0,n=Math.round(L/.055),P=[],M=[],I=[],y0=c+.32,y1=c+2.24,k=2*PI/.27;
 for(const s of[1,-1]){const b=P.length/3;for(let i=0;i<=n;i++){const x=x0+L*i/n,f=Math.sin(x*k)+.35*Math.sin(x*k*.43+1),d=.045*(Math.cos(x*k)*k+.15*k*Math.cos(x*k*.43+1)),q=Math.hypot(d,1);for(const[y,a]of[[y0,.05],[(y0+y1)/2,.045],[y1,.03]]){P.push(x,y,z+f*a);M.push(-s*d/q,0,s/q)}}for(let i=0;i<n;i++)for(const j of[0,1]){const a=b+i*3+j,e=a+3;s>0?I.push(a,e,e+1,a,e+1,a+1):I.push(a,e+1,e,a,a+1,e+1)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(M,3));g.setIndex(I);A.m(g,0,0,0,1,1,1,N.tirai);
 A.s((x0+x1)/2,c+2.29,z,.016,L+.06,N.logam,Object.assign({rz:PI/2,seg:8},KROM));for(const x of[x0+.3,x1-.05])A.s(x,(c+2.29+3.6)/2,z,.01,3.6-c-2.29,N.logam,Object.assign({seg:6},KROM));B.halang(x0,x1,z-.1,z+.1)}

/* ---- panel dinding di kepala ranjang: colokan gas, lampu baca, monitor ---- dinding di x, menghadap +x */
function kepala(B,x,z){B.kotak(x,x+.05,c+1.2,c+1.62,z-1.25,z+1.25,W.kayuM,{gain:1.4});const A=new Alat(B,x,z,PI/2);/* lokal: +z menjauhi dinding, +x ke arah -z */
 A.e(0,1.41,.065,2.3,.2,.04,PUTIH,{r:.012});[[-.05,0x3f8f4a],[.12,0xd9b23c],[.29,0x2f62a8]].forEach(([a,w])=>{A.s(a,1.41,.095,.036,.03,w,{rx:PI/2,seg:12});A.s(a,1.41,.115,.018,.03,N.logam,Object.assign({rx:PI/2,seg:8},KROM))});
 A.s(.29,1.41,.15,.02,.05,N.logam,Object.assign({rx:PI/2,seg:8},KROM));A.s(.29,1.47,.165,.018,.17,0xd6e9ee,{seg:8});A.s(.29,1.33,.165,.03,.1,0xbfe0ea,{seg:10});A.p([[.29,1.28,.165],[.3,1.12,.2],[.2,.98,.24],[.1,.92,.3]],.007,0xb8e0c0,{seg:5,n:9});
 for(const a of[-.75,-.62,.62,.75])A.e(a,1.41,.088,.09,.09,.01,0xffffff,{r:.004});A.k(0,1.535,.06,2.2,.02,.05,0xfff8e6,{terang:1.15});
 A.p([[-.8,1.95,.03],[-.8,1.97,.12],[-.8,2.02,.16]],.02,ABU,{n:5});A.e(-.8,1.98,.02,.12,.2,.03,ABU,{r:.01});monitorPasien(B,x+.27,2.06,z+.8,'b',.5,{kabel:1});tiangInfus(B,x+.5,z-.82,.15)}

/* ---- alat pacu jantung/defibrilator, menghadap ar ---- */
function defib(B,x,y,z,ar){const A=new Alat(B,x,z,ARAH[ar],y);A.b(0,.14,0,.36,.26,.3,0xe9ecea,{r:.04});A.e(-.05,.17,.151,.21,.16,.008,HITAM,{r:.003});A.papan(B,MONITOR,ar,-.05,.17,.156,.19,.14);A.s(.12,.2,.152,.028,.02,0xd23b2f,{rx:PI/2,seg:12});for(let i=0;i<3;i++)A.k(.12,.13-i*.035,.152,.05,.02,.01,[0x3f8f4a,0xd9b23c,0x5b6669][i]);A.p([[-.12,.27,0],[-.1,.33,0],[.1,.33,0],[.12,.27,0]],.012,GELAP,{n:8});for(const s of[-1,1])A.b(s*.205,.16,0,.06,.09,.16,0xe0633a,{r:.02})}

/* ---- USG: panel miring, monitor pada lengan, probe berkabel ---- */
function usg(B,x,z,ar){const A=new Alat(B,x,z,ARAH[ar]);for(const a of[-.22,.22])for(const s of[-.22,.2])A.roda(a,s,.06);A.b(0,.44,-.05,.44,.62,.5,PUTIH,{r:.06});A.b(0,.2,0,.5,.12,.58,ABU,{r:.05});A.b(0,.86,.08,.52,.07,.4,PUTIH,{r:.03,rx:.16});for(let j=0;j<3;j++)for(let i=0;i<7;i++)A.k(-.18+i*.06,.905-j*.008,.0+j*.055,.042,.012,.036,j===1&&i===5?W.tealM:0x66727a,{rx:.16});A.s(0,.895,.2,.032,.02,0x9fb0b6,{rx:.16,seg:12});
 A.p([[0,.88,-.12],[0,1.05,-.2],[0,1.2,-.14]],.022,ABU,{n:7});A.b(0,1.37,-.09,.5,.38,.045,GELAP,{r:.018});A.papan(B,MONITOR,ar,0,1.375,-.065,.46,.34);
 for(const s of[.31,.37]){A.s(s,.86,.05,.026,.08,ABU,{seg:8});A.b(s,.93,.05,.036,.1,.03,0xe9ecea,{r:.013});A.p([[s,.98,.05],[s+.05,1.02,.09],[s+.07,.75,.16],[s,.42,.12],[.22,.36,.06]],.007,GELAP,{seg:5,n:12})}B.halang(x-.4,x+.4,z-.35,z+.35)}

/* ---- unit gigi: kepala ke -x, meja alat di -z, unit air di +z ---- */
function unitGigi(B,x,z,jok=0x2f8f8a){const A=new Alat(B,x,z),K=(P,r,o={})=>A.p(P,r,N.logam,Object.assign({},KROM,o));
 A.b(.02,.035,0,.95,.07,.56,PUTIH,{r:.03});A.b(.08,.25,0,.36,.4,.3,PUTIH,{r:.05});A.b(.02,.44,0,.62,.08,.4,ABU,{r:.03});
 A.b(.12,.54,0,.66,.13,.56,jok,{r:.055});A.b(.78,.5,0,.82,.11,.5,jok,{r:.05,rz:-.12});A.b(1.2,.44,0,.16,.12,.44,GELAP,{r:.05,rz:-.12});
 const t=-.5;A.b(-.45,.68,0,.84,.07,.58,PUTIH,{r:.03,rz:t});A.b(-.43,.735,0,.86,.1,.54,jok,{r:.045,rz:t});for(const s of[-1,1])A.b(-.44,.775,s*.23,.72,.08,.1,jok,{r:.036,rz:t});
 K([[-.78,.9,0],[-.9,.99,0]],.016,{n:2});A.b(-.93,1.02,0,.28,.09,.26,jok,{r:.042,rz:t+.12});for(const s of[-1,1]){K([[.2,.5,s*.3],[.2,.66,s*.35],[.05,.72,s*.35],[-.18,.74,s*.35]],.012,{n:8});A.b(-.02,.745,s*.35,.36,.035,.06,GELAP,{r:.016})}
 /* unit air: tabung, mangkuk kumur, gelas, keran */
 A.b(-.42,.42,.74,.36,.76,.32,PUTIH,{r:.07});A.b(-.42,.82,.74,.4,.06,.36,ABU,{r:.025});A.l(-.48,.85,.72,[[.02,.0],[.09,.015],[.135,.06],[.15,.1],[.142,.1],[.125,.066],[.08,.03],[0,.02]],0xffffff,{seg:20});K([[-.36,.84,.84],[-.36,1.03,.84],[-.4,1.07,.8],[-.46,1.03,.75]],.009,{n:9});A.l(-.3,.85,.68,[[0,.002],[.026,.0],[.033,.09],[.03,.09],[.024,.01]],0xe8f4f6,{seg:10});K([[-.3,.84,.86],[-.3,1.0,.86],[-.33,1.02,.8]],.008,{n:6});
 /* lampu operasi gigi pada lengan bersendi */
 A.s(-.42,1.4,.84,.032,1.15,PUTIH,{seg:12});A.s(-.42,1.99,.84,.045,.08,ABU,{seg:12});A.p([[-.42,2.02,.84],[-.42,2.12,.8],[-.45,2.12,.4],[-.5,2.06,.12]],.024,PUTIH,{n:10,seg:8});A.s(-.5,2.03,.1,.034,.07,ABU,{seg:10});K([[-.5,2.02,.1],[-.54,1.9,.05],[-.6,1.84,0]],.014,{n:6});A.b(-.62,1.8,0,.15,.07,.34,PUTIH,{r:.03,rz:.5});A.e(-.605,1.765,0,.1,.008,.28,0xfffbea,{r:.002,rz:.5,terang:1.35});for(const s of[-1,1])K([[-.6,1.8,s*.17],[-.56,1.76,s*.23],[-.52,1.7,s*.23]],.01,{n:5});
 /* meja alat dengan lima gagang bor dan selangnya */
 A.p([[.1,.46,-.18],[.18,.46,-.5],[.28,.55,-.72],[.28,.95,-.72]],.026,PUTIH,{n:10,seg:8});A.s(.28,.98,-.72,.04,.07,ABU,{seg:12});A.p([[.28,1.0,-.72],[.18,1.02,-.6],[.0,1.0,-.45]],.022,PUTIH,{n:6,seg:8});A.b(-.05,1.0,-.42,.52,.075,.32,PUTIH,{r:.034});A.e(-.05,1.042,-.44,.42,.01,.2,N.logam,Object.assign({r:.003},KROM));K([[-.31,1.0,-.27],[-.33,1.0,-.2],[.23,1.0,-.2],[.21,1.0,-.27]],.009,{n:9});
 for(let i=0;i<5;i++){const a=-.23+i*.09;A.s(a,1.055,-.26,.01,.15,i%2?N.logam:PUTIH,Object.assign({rx:.95,seg:8,r2:.007},i%2?KROM:{}));A.s(a,1.085,-.19,.006,.045,N.logam,Object.assign({rx:.5,seg:6},KROM));A.p([[a,1.015,-.32],[a,.93,-.4],[a,.72,-.32],[a,.74,-.46],[a,.96,-.5]],.007,i%2?0x7f8c90:ABU,{seg:5,n:9})}
 A.e(-.19,1.052,-.5,.012,.006,.13,N.logam,Object.assign({r:.002},KROM));for(let i=0;i<4;i++)A.e(.0+i*.035,1.052,-.47,.008,.006,.14,N.logam,Object.assign({r:.002},KROM));
 A.l(-.6,.0,-.78,[[0,.05],[.06,.05],[.1,.03],[.115,0]],GELAP,{seg:14});A.p([[-.5,.02,-.74],[-.3,.015,-.6],[-.1,.02,-.3]],.008,GELAP,{seg:5,n:6});
 kursiBundar(B,x-1.32,z-.62,jok);B.halang(x-1.5,x+1.3,z-1.05,z+.98)}

/* ---- treadmill uji jantung: berjalan ke +x ---- */
function treadmill(B,x,z,papanAr='t'){const A=new Alat(B,x,z);for(const s of[-1,1]){A.b(-.05,.15,s*.36,1.85,.1,.13,ABU,{r:.03});A.p([[.62,.2,s*.38],[.8,.7,s*.39],[.88,1.12,s*.39],[.8,1.2,s*.39],[.35,1.02,s*.39],[.05,1.0,s*.39]],.022,PUTIH,{n:16,seg:8});A.p([[.34,1.02,s*.39],[.05,1.0,s*.39]],.028,HITAM,{n:2,seg:8})}
 A.k(-.12,.165,0,1.62,.05,.56,0x30383b);for(let i=0;i<9;i++)A.k(-.85+i*.18,.192,0,.012,.004,.5,0x4d585c);for(const a of[-.94,.7])A.s(a,.16,0,.045,.58,N.logam,Object.assign({rx:PI/2,seg:12},KROM));A.b(.86,.2,0,.34,.2,.82,PUTIH,{r:.07});
 A.b(.92,1.32,0,.09,.36,.78,GELAP,{r:.035,rz:-.3});papan(B,MONITOR,papanAr,x+.845,c+1.36,z,.5,.22,'tanda3');A.b(.76,1.16,0,.16,.04,.4,PUTIH,{r:.018});A.s(.76,1.185,-.1,.022,.02,0xd23b2f,{seg:12});B.halang(x-1,x+1.08,z-.5,z+.5)}

/* ---- wastafel: kabinet, baskom cekung, keran leher angsa ---- dinding di zd, menghadap h */
function wastafel(B,x,zd,h){const A=new Alat(B,x,zd,h>0?0:PI);A.b(0,.41,.27,1.1,.8,.5,0xf1ece0,{r:.02});for(const s of[-1,1]){A.e(s*.27,.42,.525,.51,.68,.014,0xfaf6ec,{r:.006});A.p([[s*.06,.52,.535],[s*.06,.51,.555],[s*.06,.4,.555],[s*.06,.39,.535]],.006,N.logam,Object.assign({n:7},KROM))}A.b(0,.835,.28,1.18,.045,.58,0xe2dccf,{r:.018});
 A.l(0,.84,.3,[[.225,.02],[.235,.032],[.22,.036],[.2,.026],[.15,-.0],[.0,-.0]].reverse(),0xffffff,{seg:24});A.l(0,.846,.3,[[.028,0],[.02,.004],[0,.004]].reverse(),N.logam,Object.assign({seg:10},KROM));
 A.s(0,.88,.08,.03,.05,N.logam,Object.assign({seg:12},KROM));A.p([[0,.88,.08],[0,1.08,.08],[0,1.17,.12],[0,1.17,.2],[0,1.1,.245]],.013,N.logam,Object.assign({n:14,seg:8},KROM));A.p([[.03,.89,.08],[.1,.92,.08],[.2,.93,.1]],.008,N.logam,Object.assign({n:5},KROM));
 A.b(0,1.68,.012,.9,.82,.024,0xe6eceb,{r:.01});A.e(0,1.68,.026,.84,.76,.006,0xc6d4d6,Object.assign({r:.002},KROM));
 A.b(.72,1.33,.06,.12,.24,.11,PUTIH,{r:.03});A.e(.72,1.22,.1,.06,.03,.06,W.tealM,{r:.01});A.b(-.74,1.4,.07,.28,.36,.13,PUTIH,{r:.03});A.e(-.74,1.24,.09,.18,.05,.06,0xffffff,{r:.01});A.l(.86,.0,.24,[[0,.001],[.13,0],[.15,.42],[.155,.44],[.14,.44],[.13,.4],[0,.38]],0xd8b93a,{seg:14});B.halang(Math.min(x-h*.6,x+h*1),Math.max(x-h*.6,x+h*1),Math.min(zd,zd+h*.6),Math.max(zd,zd+h*.6))}

/* botol, toples, dan kotak di rak */
function isiRak(B,x,y,z,i){const A=new Alat(B,x,z,0,y),w=[W.tealM,0xe2c58a,0x7fa9c9,0xd98a86][i%4];if(i%3===0){A.l(0,0,0,[[0,0],[.045,.002],[.048,.02],[.048,.13],[.03,.155],[.018,.165]],0xf4f6f4,{seg:10});A.s(0,.18,0,.021,.035,w,{seg:10});A.s(0,.075,0,.0488,.06,w,{seg:10})}else if(i%3===1){A.b(0,.08,0,.12,.16,.1,w,{r:.008});A.k(0,.09,.051,.08,.05,.002,0xffffff);A.k(0,.09,-.051,.08,.05,.002,0xffffff)}else{A.l(0,0,0,[[0,0],[.055,.002],[.06,.02],[.06,.13],[.052,.145]],0xd5e6e6,{seg:12});A.l(0,.143,0,[[.058,0],[.06,.02],[.03,.032],[0,.034]],GELAP,{seg:12})}}
/* boks bayi beroda: rangka, bak akrilik, kasur kecil */
function boksBayi(B,x,z){const A=new Alat(B,x,z);for(const s of[-1,1]){A.p([[-.34,.08,s*.2],[-.34,.62,s*.2],[-.3,.68,s*.2],[.3,.68,s*.2],[.34,.62,s*.2],[.34,.08,s*.2]],.013,PUTIH,{n:10});A.roda(-.34,s*.2,.045);A.roda(.34,s*.2,.045)}A.e(0,.24,0,.66,.03,.4,ABU,{r:.01});A.b(0,.36,0,.52,.2,.36,0xf3dbe6,{r:.03});A.b(0,.72,0,.84,.07,.5,PUTIH,{r:.03});A.b(0,.79,0,.74,.07,.4,0xffffff,{r:.03});A.b(.08,.82,0,.54,.05,.41,0xf3c9d9,{r:.022});
 for(const q of[-.25,.25])B.poli([[x-.41,c+.75,z+q],[x+.41,c+.75,z+q],[x+.41,c+1.03,z+q],[x-.41,c+1.03,z+q]],0xdcf0f2,{k:'kaca',terang:.95});for(const q of[-.41,.41])B.poli([[x+q,c+.75,z+.25],[x+q,c+.75,z-.25],[x+q,c+1.03,z-.25],[x+q,c+1.03,z+.25]],0xdcf0f2,{k:'kaca',terang:.95});B.halang(x-.45,x+.45,z-.3,z+.3)}
/* tabung oksigen dengan katup */
function tabung(B,x,z,w){const A=new Alat(B,x,z);A.l(0,0,0,[[0,0],[.12,.005],[.14,.03],[.14,1.08],[.125,1.18],[.07,1.27],[.035,1.29],[.035,1.33]],w,{seg:16});A.s(0,1.36,0,.03,.07,N.logam,Object.assign({seg:8},KROM));A.s(0,1.42,0,.045,.025,GELAP,{seg:10});A.s(.0,1.37,.07,.035,.03,PUTIH,{rx:PI/2,seg:12})}

Object.assign(VH.ALAT,{Alat,N,MONITOR,ranjang,tiangInfus,monitorPasien,troli,layar,kursiKerja,kursiTamu,kursiBundar,tirai,kepala,defib,usg,unitGigi,treadmill,wastafel,isiRak,tabung,boksBayi});
/* zona ruang beserta zona alatnya. bagian: {nama: [x0,x1,z0,z1]}; alat tiap bagian hanya digambar bila pengunjung dekat */
VH.ALAT_BAGIAN={};
VH.zonaRuang=(nama,isi,bahan,bagian,jauh)=>{const simpan={};
 VH.MODUL_ZONA[nama]=()=>{const B=new VH.Zona(nama,bahan);B.dalam=true;for(const k in bagian){const C=simpan[k]=new VH.Zona(nama+'-'+k,bahan);C.dalam=true}B.pilihAlat=(x,z)=>{for(const k in bagian){const q=bagian[k];if(x>=q[0]&&x<=q[1]&&z>=q[2]&&z<=q[3])return simpan[k]}return B};if(jauh)B.pilihJauh=(x,z)=>{const C=B.pilihAlat(x,z);return C===B?null:C.jauh=C.jauh||new VH.Zona(C.nama+'-jauh',bahan)};isi(B);return B};
 for(const k in bagian){if(jauh)VH.MODUL_ZONA[nama+'-'+k+'-jauh']=()=>simpan[k].jauh||new VH.Zona(nama+'-'+k+'-jauh',bahan);VH.ALAT_BAGIAN[nama+'-'+k]=bagian[k];VH.MODUL_ZONA[nama+'-'+k]=()=>simpan[k]}};
})();
