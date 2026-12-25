/* AVATAR · Kampus A — tanah, jalan, parkir, lapangan, taman, gerbang, dan lingkungan sekitar. */
(function(){
const{X,Z,kotak,poli,tabung,cincin,batang,halang,tulis,acak}=KA,C=()=>KA.WARNA;
KA.PERPUS_DI=p=>p.length>4&&p[4]>1&&p[3]<.7&&Math.abs(p[0]-X(990))<1;KA.pohonDi=[];KA.pulau=[];
const HIJAU=0x4f7f63,GARIS=0xf4f4ee,TROT=.12;
const lin=(x0,z0,x1,z1,w,y,c=GARIS)=>{const dx=x1-x0,dz=z1-z0,l=Math.hypot(dx,dz)||1,a=-dz/l*w/2,b=dx/l*w/2;poli([[x0-a,y,z0-b],[x0+a,y,z0+b],[x1+a,y,z1+b],[x1-a,y,z1-b]],'padat',c,0,1)};
const bidang=(px0,px1,py0,py1,y,k,c)=>{const a=X(px0),b=X(px1),d=Z(py0),e=Z(py1);poli([[a,y,e],[b,y,e],[b,y,d],[a,y,d]],k,c)};
/* pulau dengan sudut membulat dan kanstin */
function pulau(px0,px1,py0,py1,r,k='rumput',c=0xa6b788){const a=X(px0),b=X(px1),d=Z(py0),e=Z(py1),R=r*.1311,P=[],n=6;KA.pulau.push([a,b,d,e]);for(const[cx,cz,s]of[[b-R,e-R,0],[b-R,d+R,1],[a+R,d+R,2],[a+R,e-R,3]])for(let i=0;i<=n;i++){const t=(s+i/n)*Math.PI/2;P.push([cx+Math.sin(t)*R,TROT,cz+Math.cos(t)*R])}
 poli(P,'padat',0xd9d6ce);P.forEach((p,i)=>{const q=P[(i+1)%P.length];poli([[p[0],0,p[2]],[q[0],0,q[2]],q,p],'padat',0xc9c5bc)});
 const m=1.2,I=P.map(p=>[Math.min(b-m,Math.max(a+m,p[0])),TROT+.02,Math.min(e-m,Math.max(d+m,p[2]))]);const J=I.map((p,i)=>{const s=P[i],cx=(a+b)/2,cz=(d+e)/2;return[s[0]+Math.sign(cx-s[0])*Math.min(m,Math.abs(cx-s[0])),TROT+.02,s[2]+Math.sign(cz-s[2])*Math.min(m,Math.abs(cz-s[2]))]});poli(J,k,c)}
/* tempat parkir grass block, garis petak tiap 2,5 m; tegak = petak berjajar arah utara-selatan */
function parkir(px0,px1,py0,py1,tegak,mobil=.14){const y=TROT+.045,a=X(px0),b=X(px1),d=Z(py0),e=Z(py1);bidang(px0,px1,py0,py1,y,'blok',0xdfe6cf);const L=tegak?e-d:b-a,n=Math.round(L/2.5);
 for(let i=0;i<=n;i++){const t=i/n;tegak?lin(a,d+L*t,b,d+L*t,.08,y+.015,0x55584e):lin(a+L*t,d,a+L*t,e,.08,y+.015,0x55584e)}
 for(let i=0;i<n;i++)if(acak()<mobil){const t=(i+.5)/n;tegak?KA.mobil((a+b)/2,d+L*t,1,y):KA.mobil(a+L*t,(d+e)/2,0,y)}}
/* mobil sederhana. arah 1 = memanjang barat-timur */
const CAT=[0xe9e9e6,0x2d3135,0x8d9296,0x7d1f1f,0x27435f,0xd8d2c4];
KA.mobil=(x,z,arah,y)=>{const c=CAT[acak()*6|0],k=(u0,u1,y0,y1,w,m,col)=>arah?kotak(x+u0,x+u1,y+y0,y+y1,z-w,z+w,m,col,'b'):kotak(x-w,x+w,y+y0,y+y1,z+u0,z+u1,m,col,'b');{const e=(u0,u1,y0,y1,w,q,r)=>arah?KA.empuk(x+u0,x+u1,y+y0,y+y1,z-w,z+w,'padat',q,r):KA.empuk(x-w,x+w,y+y0,y+y1,z+u0,z+u1,'padat',q,r);e(-2.08,2.08,.28,.87,.88,c,.13);k(-2.12,2.12,.26,.42,.84,'padat',0x24282b)}
 for(const s of[1,-1]){k(2.04,2.095,.58,.7,0,'padat',c);const L=(u0,u1,w0,w1,q)=>arah?kotak(x+u0,x+u1,y+.58,y+.72,z+Math.min(w0,w1),z+Math.max(w0,w1),'lampu',q,'b'):kotak(x+Math.min(w0,w1),x+Math.max(w0,w1),y+.58,y+.72,z+u0,z+u1,'lampu',q,'b');L(2.06,2.1,s*.5,s*.76,0xf2f0e2);L(-2.1,-2.06,s*.5,s*.76,0xa8231c)}
 /* kabin menyempit ke atas, kaca gelap */const P=(u,w,h)=>arah?[x+u,y+h,z-w]:[x+w,y+h,z+u],Q=(a,m,q)=>poli(a,m,q),kb=[[-1.75,.8],[1.05,.8]],ka=[[-1.3,.62],[.35,.62]],g=0x232b30;
 for(const s of[1,-1]){const a=[P(kb[0][0],-s*.8,.84),P(kb[1][0],-s*.8,.84),P(ka[1][0],-s*.62,1.45),P(ka[0][0],-s*.62,1.45)];Q(s>0?a:a.reverse(),'padat',g)}
 Q([P(1.05,-.8,.84),P(1.05,.8,.84),P(.35,.62,1.45),P(.35,-.62,1.45)].reverse(),'padat',g);Q([P(-1.75,-.8,.84),P(-1.75,.8,.84),P(-1.3,.62,1.45),P(-1.3,-.62,1.45)],'padat',g);Q([P(-1.3,-.62,1.45),P(-1.3,.62,1.45),P(.35,.62,1.45),P(.35,-.62,1.45)],'padat',c);
 for(const u of[-1.3,1.3])for(const s of[1,-1]){const a=[...Array(8).keys()].map(i=>P(u+Math.cos(i*.785)*.33,-s*.88,.33+Math.sin(i*.785)*.33));Q(s>0?a:a.reverse(),'padat',0x17181a)}halang(x-(arah?2:.9),x+(arah?2:.9),z-(arah?.9:2),z+(arah?.9:2))};
KA.motor=(x,z,i)=>{const c=[0xb02a2a,0x26292c,0x2c5a8c,0xe2e2de,0x3d6b46][i];kotak(x-.12,x+.12,.35,.8,z-.55,z+.5,'padat',c,'b');kotak(x-.3,x+.3,.95,1.02,z-.62,z-.52,'padat',0x222222);for(const d of[-.65,.6])kotak(x-.06,x+.06,0,.55,z+d-.27,z+d+.27,'padat',0x1b1b1b,'b')};
/* pohon: jenis 0 = ketapang kencana berlapis, 1 = tajuk rimbun. [x, z, jenis, skala, putar] */
KA.pohon=(x,z,jenis,s,p)=>{const co=Math.cos(p),si=Math.sin(p),R=(u,v)=>[x+u*co-v*si,z+u*si+v*co],uvD=jenis?[[.5,0],[1,0],[1,1],[.5,1]]:[[0,0],[.5,0],[.5,1],[0,1]],h=jenis?6.6*s:9*s,r=.17*s,c=jenis?0xd2dabf:0xf4f6e4;
 tabung(x,z,r,r,0,h*(jenis?.55:.93),'padat',0x6d5a47,{seg:5,atas:false});
 if(jenis){const a=3.6*s;for(const[y,q,t]of[[h*.72,a,0],[h*.95,a*.72,.6]]){const F=(u,v)=>{const g=R(u*Math.cos(t)-v*Math.sin(t),u*Math.sin(t)+v*Math.cos(t));return[g[0],y,g[1]]};poli([F(-q,q),F(q,q),F(q,-q),F(-q,-q)],'daun',c,uvD)}
  for(let i=0;i<3;i++){const t=i*Math.PI/3,A=R(Math.cos(t)*a,Math.sin(t)*a),B=R(-Math.cos(t)*a,-Math.sin(t)*a);poli([[A[0],h*.32,A[1]],[B[0],h*.32,B[1]],[B[0],h*1.28,B[1]],[A[0],h*1.28,A[1]]],'daun',c,uvD)}}
 else{for(let i=0;i<3;i++){const t=i*Math.PI/3+.3,a=3.5*s,A=R(Math.cos(t)*a,Math.sin(t)*a),B=R(-Math.cos(t)*a,-Math.sin(t)*a);poli([[A[0],h*.36,A[1]],[B[0],h*.36,B[1]],[B[0],h*1.1,B[1]],[A[0],h*1.1,A[1]]],'tajuk',c,[[0,0],[1,0],[1,1],[0,1]])}
 for(let i=0;i<3;i++){const y=h*(.47+i*.18),a=(3.2-i*.65)*s,t=i*.7,m=.3*s;const F=(u,v)=>{const g=R(u*Math.cos(t)-v*Math.sin(t),u*Math.sin(t)+v*Math.cos(t));return[g[0],y+(Math.abs(u)+Math.abs(v)>0?m:0),g[1]]},O=[x,y-m*.4,z],u5=[.25,.5],S=[F(-a,a),F(a,a),F(a,-a),F(-a,-a)];for(let j=0;j<4;j++)poli([O,S[j],S[(j+1)%4]],'daun',c,[u5,uvD[j],uvD[(j+1)%4]])}}};
/* perdu rendah berbaris: gundukan hijau rendah dengan deret kartu daun menembus ke atasnya */
const semai=(a,b,d,e,y,t=.5)=>{kotak(a+.08,b-.08,y,y+t*.42,d+.08,e-.08,'pagar',0x9db07a,'b');const m=b-a>e-d,p=m?b-a:e-d,l=m?e-d:b-a,n=Math.max(2,Math.round(l/.42)),K=(x0,z0,x1,z1,L)=>{const h=t*(.92+acak()*.22),s=acak(),v=.94+acak()*.12,q=Math.min(1,v),c=(0xd4*q<<16)|(0xdc*q<<8)|0xb8*q;KA.poli([[x0,y,z0],[x1,y,z1],[x1,y+h,z1],[x0,y+h,z0]],'semai',c,[[s,0],[s+L/2.2,0],[s+L/2.2,1],[s,1]])};for(let i=0;i<n;i++){const q=l*(i+.5)/n;m?K(a,d+q,b,d+q,p):K(a+q,d,a+q,e,p)}const r=Math.max(1,Math.round(p/1.6));for(let i=0;i<=r;i++){const q=p*Math.min(.995,Math.max(.005,i/r));m?K(a+q,d,a+q,e,l):K(a,d+q,b,d+q,l)}};
const TEPI=['rumput','rumput','pakis','rumput','rumput','pakis'];
const semak=(px0,px1,py0,py1)=>{semai(X(px0),X(px1),Z(py0),Z(py1),TROT);halang(X(px0),X(px1),Z(py0),Z(py1))};
/* pagar jaring lapangan: tiang tiap 4 m, celah masuk di sisi selatan. sela = [sisi 'b' atau 't', y0, y1]: bagian terbuka di depan tribun */
function jaring(px0,px1,py0,py1,h,buka,sela){const a=X(px0),b=X(px1),d=Z(py0),e=Z(py1),W=0x4a4540;const ruas=(x0,z0,x1,z1)=>{const L=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(L/4));poli([[x0,.1,z0],[x1,.1,z1],[x1,h,z1],[x0,h,z0]],'jaring',0xffffff,[[0,0],[L/.45,0],[L/.45,h/.45],[0,h/.45]]);for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,z=z0+(z1-z0)*i/n;kotak(x-.06,x+.06,0,h,z-.06,z+.06,'padat',W,'b')}for(const y of[h,2.4])kotak(Math.min(x0,x1)-.04,Math.max(x0,x1)+.04,y-.08,y,Math.min(z0,z1)-.04,Math.max(z0,z1)+.04,'padat',W);halang(x0-.1,x1+.1,z0-.1,z1+.1)};
 const m=X(buka);ruas(a,e,m-1.6,e);ruas(m+1.6,e,b,e);ruas(a,d,b,d);for(const[x,s]of[[a,'b'],[b,'t']])if(sela[0]===s){ruas(x,d,x,Z(sela[1]));ruas(x,Z(sela[2]),x,e)}else ruas(x,d,x,e)}
/* tribun beton dengan atap kaca miring. arah 1: lapangan di barat, dinding belakang di timur; arah -1 kebalikannya */
KA.tribun=[];KA.diTribun=(x,z)=>{for(const[a,b,d,e,s]of KA.tribun)if(x>a&&x<b&&z>d&&z<e){const t=(s>0?x-a:b-x)/(b-a);return t<.2?0:t<.42?1:t<.64?2:3}return-1};
function tribun(px0,px1,py0,py1,arah){const a=X(px0),b=X(px1),d=Z(py0),e=Z(py1),W=b-a;for(let i=0;i<3;i++){const u0=arah>0?a+W*(.2+i*.22):a,u1=arah>0?b:b-W*(.2+i*.22);kotak(u0,u1,TROT+i*.42,TROT+(i+1)*.42,d,e,'padat',0xcfcbc4,'b');
  /* tangga di kedua ujung dan di tengah */const f=arah>0?u0:u1;for(const z of[d+.75,(d+e)/2,e-.75])kotak(Math.min(f,f-arah*.42),Math.max(f,f-arah*.42),TROT+i*.42,TROT+i*.42+.21,z-.7,z+.7,'padat',0xb3afa8,'b')}
 KA.tribun.push([a,b,d,e,arah]);/* dinding belakang dan pipi miring berlapis batu alam */
 {const p=arah>0?b:a,s=arah,H=2.05;kotak(p,p+s*.25,0,H,d-.2,e+.2,'batu',0xd6d2cc,'b');kotak(p-s*.05,p+s*.32,H,H+.12,d-.25,e+.25,'padat',0xb9b6b1);const f=arah>0?a:b;for(const[z,t]of[[d-.2,d],[e,e+.2]]){for(const q of[z,t])poli([[f,0,q],[p,0,q],[p,H,q],[p-s*W*.3,H,q],[f,.5,q]],'batu',0xd6d2cc,0,1);poli([[f,.5,z],[f,.5,t],[p-s*W*.3,H,t],[p-s*W*.3,H,z]],'padat',0xb9b6b1,0,1);poli([[f,0,z],[f,0,t],[f,.5,t],[f,.5,z]],'batu',0xd6d2cc,0,1)}}
 const n=Math.round((e-d)/4),xt=arah>0?b-.3:a+.3,xu=arah>0?a-.4:b+.4;for(let i=0;i<=n;i++){const z=d+(e-d)*i/n;kotak(xt-.1,xt+.1,TROT,3.6,z-.1,z+.1,'padat',0x8d9094,'b');batang([xt,3.5,z],[xu,4.4,z],.12,'padat',0x8d9094)}
 poli([[xt+(arah>0?.6:-.6),3.4,d-.3],[xt+(arah>0?.6:-.6),3.4,e+.3],[xu,4.5,e+.3],[xu,4.5,d-.3]],'bening',0xdfeaea,0);{const p=arah>0?b:a;halang(Math.min(p-arah*.1,p+arah*.32),Math.max(p-arah*.1,p+arah*.32),d-.25,e+.25);halang(a,b,d-.25,d);halang(a,b,e,e+.25)}}
/* kanopi datar berkisi di atas jalan */
function kanopi(px0,px1,py0,py1,y,c,rapat){const a=X(px0),b=X(px1),d=Z(py0),e=Z(py1);for(const x of[a,b])kotak(x-.12,x+.12,y-.3,y,d,e,'padat',c);for(const z of[d,e])kotak(a,b,y-.3,y,z-.12,z+.12,'padat',c);const n=Math.round((e-d)/rapat);for(let i=1;i<n;i++){const z=d+(e-d)*i/n;kotak(a,b,y-.18,y-.02,z-.09,z+.09,'padat',c)}for(const x of[a+.2,b-.2])for(const z of[d+.2,e-.2]){kotak(x-.14,x+.14,0,y-.3,z-.14,z+.14,'padat',c,'ab');halang(x-.14,x+.14,z-.14,z+.14)}}
function gerbang(px){const x=X(px),z=Z(1475),w=6.2,c=0x37322e;for(const dz of[-1.6,1.6]){for(const s of[1,-1]){batang([x+s*w,0,z+dz],[x+s*w,4.2,z+dz],.38,'padat',c);batang([x+s*w,4.1,z+dz],[x-s*.8,7.3,z+dz],.38,'padat',c)}}
 for(const s of[1,-1]){for(let i=0;i<5;i++){const t=.12+i*.19,u=w-(w+.2)*t*.96,y=4.1+3.2*t*.93;kotak(x+s*u-.12,x+s*u+.12,y-.1,y+.02,z-1.6,z+1.6,'padat',c)}halang(x+s*w-.4,x+s*w+.4,z-1.9,z+1.9)}
 poli([[x-w-.3,4.25,z+1.7],[x,7.2,z+1.7],[x,7.2,z-1.7],[x-w-.3,4.25,z-1.7]].reverse(),'bening',0xe8e4da);
 /* pos jaga dan palang */
 kotak(x-w-2.6,x-w-.3,0,2.9,z-1.4,z+1.4,'padat',0xb08d6a,'b');kotak(x-w-2.8,x-w-.1,2.9,3.1,z-1.6,z+1.6,'padat',c);kotak(x-w-2.2,x-w-.7,1.1,2.2,z+1.4,z+1.44,'kaca',0xffffff);halang(x-w-2.6,x-w,z-1.4,z+1.4);
 kotak(x-.25,x+.25,0,.18,Z(1448),Z(1497),'padat',0xd9d6ce,'b');for(const s of[1,-1]){kotak(x+s*.3-.15,x+s*.3+.15,0,1.1,Z(1462)-.2,Z(1462)+.2,'padat',0xd8a52c,'b')}}
/* bedeng tanaman di depan gedung: tepi batu dan dua baris perdu */
function bedeng(px0,px1,py){const a=X(px0),b=X(px1),z=Z(py);kotak(a,b,TROT,.24,z-.6,z+.6,'padat',0xcfcabf,'b');semai(a+.1,b-.1,z-.5,z+.5,.24,.5);halang(a,b,z-.6,z+.6)}
function lapangan(){const y=TROT+.06,g=(x,z,r,a0,a1,s=20)=>cincin(X(x),Z(z),r-.05,r+.05,y+.02,'padat',GARIS,s,a0,a1),L=(a,b,c,d,w=.09)=>lin(X(a),Z(b),X(c),Z(d),w,y+.02),K=(a,b,c,d)=>{L(a,c,b,c);L(a,d,b,d);L(a,c,a,d);L(b,c,b,d)};
 /* 12 mini soccer */bidang(903,1088,670,1006,y,'padat',HIJAU);bidang(919,1070,685,992,y+.01,'padat',0x5f957a);K(919,1070,685,992);L(919,838,1070,838);g(995,838,4,0,6.284,28);K(943,1047,685,752);K(957,1033,685,717);K(943,1047,925,992);K(957,1033,960,992);
 for(const[p,s]of[[685,-1],[992,1]]){const z=Z(p),x=X(995);for(const d of[-2,2])kotak(x+d-.06,x+d+.06,0,2.2,z-.06,z+.06,'padat',0xffffff,'b');kotak(x-2,x+2,2.14,2.26,z-.06,z+.06,'padat',0xffffff);poli([[x-2,2.2,z],[x+2,2.2,z],[x+2,.1,z+s*1.2],[x-2,.1,z+s*1.2]],'jaring',0xffffff,[[0,0],[5,0],[5,3],[0,3]])}
 jaring(903,1088,670,1006,6,1040,['t',827,852]);
 /* 10 basket */bidang(570,705,540,816,y,'padat',HIJAU);bidang(580,695,568,788,y+.01,'padat',0x5f957a);K(580,695,568,788);L(580,678,695,678);g(637.5,678,1.8,0,6.284);
 for(const[p,s]of[[568,1],[788,-1]]){const x=X(637.5),z=Z(p);K(619,656,Math.min(p,p+s*44),Math.max(p,p+s*44));cincin(x,z+s*1.4,6.65,6.75,y+.02,'padat',GARIS,24,s>0?-1.57:1.57,s>0?1.57:4.71);cincin(x,z+s*5.8,1.75,1.85,y+.02,'padat',GARIS,18);kotak(x-.1,x+.1,0,3.4,z-s*.9-.1,z-s*.9+.1,'padat',0x3c3c3c,'b');batang([x,3.3,z-s*.9],[x,3.3,z+s*.9],.14,'padat',0x3c3c3c);kotak(x-.9,x+.9,2.9,3.95,z+s*.9-.03,z+s*.9+.03,'padat',0xf4f4f4);cincin(x,z+s*1.25,.2,.26,3.05,'padat',0xd9531e,14)}
 jaring(570,701,541,816,4.2,600,['t',550,806]);
 /* 11 voli */bidang(1272,1401,540,816,y,'padat',HIJAU);bidang(1303,1373,608,745,y+.01,'padat',0x5f957a);K(1303,1373,608,745);L(1303,677,1373,677);L(1303,654,1373,654);L(1303,700,1373,700);{const z=Z(677),a=X(1296),b=X(1380);for(const x of[a,b])kotak(x-.05,x+.05,0,2.55,z-.05,z+.05,'padat',0xf0f0f0,'b');poli([[a,1.4,z],[b,1.4,z],[b,2.4,z],[a,2.4,z]],'jaring',0xffffff,[[0,0],[20,0],[20,2],[0,2]]);kotak(a,b,2.36,2.43,z-.02,z+.02,'padat',0xffffff);halang(a,b,z-.1,z+.1)}
 jaring(1274,1400,541,816,4.2,1310,['b',550,806])}
KA.kawasan=()=>{const k=C();
 /* tanah kampus dan jalan */
 const T=[[313,1490],[404,1497],[1668,1505],[1742,207],[330,177]];KA.BATAS=[T[0],[338,1487],[357,1441],[404,1468],...T.slice(1)].map(([a,b])=>[X(a),Z(b)]);
 poli([[-900,-.12,900],[900,-.12,900],[900,-.12,-900],[-900,-.12,-900]],'rumput',0x9db27f);poli(T.map(([a,b])=>[X(a),-.03,Z(b)]),'rumput',0xa3bb78);
 bidang(340,1668,286,1442,0,'aspal',0x8f8f90);
 /* sudut luar jalan membulat */for(const[p,q,sx,sy,r]of[[340,286,1,1,46],[1668,286,-1,1,50],[340,1442,1,-1,46]]){const A=[...Array(9).keys()].map(i=>{const t=i/8*Math.PI/2;return[X(p+sx*r*(1-Math.cos(t))),.006,Z(q+sy*r*(1-Math.sin(t)))]});if(sx*sy<0)A.reverse();poli([[X(p),.006,Z(q)],...A],'rumput',0xa3bb78)}
 bidang(1666,1686,800,842,.002,'aspal',0x8f8f90);poli([[338,1487],[338,1497],[404,1497],[404,1468],[357,1441]].map(([a,b])=>[X(a),-.012,Z(b)]),'aspal',0x7f7f81);
 const jz=Z(1505),jl=Z(1543);poli([[-190,-.02,jl],[136,-.02,jl],[136,-.02,jz],[-190,-.02,jz]],'aspal',0x6c6d70);for(let x=-186;x<132;x+=7)lin(x,(jz+jl)/2,x+3.4,(jz+jl)/2,.14,.005);
 for(const[a,b]of[[748,806],[1184,1241],[1622,1668]])bidang(a,b,1440,1507,.002,'aspal',0x8f8f90);
 /* paving di jalan semi-publik */for(const[a,b]of[[754,800],[1190,1235]])bidang(a,b,331,1068,.012,'paving',0xb9b4aa);
 /* pulau-pulau */pulau(386,754,331,1068,46);pulau(1235,1622,331,1068,46);pulau(800,1190,331,1372,42);pulau(386,754,1115,1372,42);pulau(1235,1622,1115,1372,42);
 pulau(404,744,1420,1496,30);pulau(810,1180,1420,1498,30);pulau(1245,1618,1420,1500,30);
 /* pelataran di sekitar gedung */const y=TROT+.035;bidang(394,745,366,1026,y,'padat',0xcfccc4);bidang(1242,1614,366,1026,y,'padat',0xcfccc4);bidang(388,752,820,858,y+.01,'paving',0xe6e2d6);bidang(1238,1618,820,842,y+.01,'paving',0xe6e2d6);bidang(804,1186,362,536,y,'padat',0xcfccc4);bidang(398,743,1152,1337,y,'padat',0xcfccc4);bidang(1250,1610,1152,1355,y,'padat',0xcfccc4);bidang(838,1152,1010,1026,y,'paving',0xe6e2d6);bidang(846,1152,655,668,y,'paving',0xe6e2d6);
 /* 13 lapangan upacara */bidang(846,1145,1138,1333,y,'padat',0xc3c0b8);bidang(858,1133,1140,1316,y+.012,'paving',0xbab5ab);bidang(932,1058,1316,1372,y+.012,'padat',0xb7b4ae);
 {const x=X(1000),z=Z(1331);tabung(x,z,1,1,TROT,.5,'padat',0xd9d6ce,{seg:16});tabung(x,z,.07,.07,.5,11,'padat',0xe8e8e8,{seg:8});poli([[x+.07,9.9,z],[x+2.3,9.9,z],[x+2.3,10.6,z],[x+.07,10.6,z]],'padat',0xc8102e,0,1);poli([[x+.07,9.2,z],[x+2.3,9.2,z],[x+2.3,9.9,z],[x+.07,9.9,z]],'padat',0xffffff,0,1);halang(x-1,x+1,z-1,z+1)}
 /* kolam di sisi masjid dan perpustakaan */for(const[a,b,c,d]of[[848,899,1028,1120],[1092,1143,1028,1108]]){bidang(a,b,c,d,TROT+.05,'air',0x35525a);if(c>1000)halang(X(a),X(b),Z(c),Z(d))}
 /* dek dipotong di tepi kolam supaya tidak menembus airnya */for(const[k,w,L]of[['dek',0xc78f5a,[[925,537],[925,611],[1036,651],[1036,537]]],['air',0x35525a,[[935,615],[935,658],[1000,658],[1000,638]]],['air',0x35525a,[[1020,646],[1020,658],[1150,658],[1150,628],[1036,652]]]])poli(L.map(([a,b])=>[X(a),TROT+.05,Z(b)]),k,w);
 /* parkir */parkir(592,1600,247,284,0,.16);for(const[a,b,c,d]of[[425,470,333,362],[543,690,333,362],[838,1150,333,360],[1285,1485,333,362],[432,710,1040,1066],[432,710,1117,1150],[1290,1395,1041,1066],[1466,1568,1041,1066],[1290,1565,1117,1150],[432,525,1339,1370],[616,690,1339,1370],[862,930,1337,1370],[1062,1128,1337,1370],[1290,1383,1357,1371],[1478,1570,1357,1371]])parkir(a,b,c,d,0,d-c<20?0:.14);
 parkir(802,837,668,1010,1);parkir(802,837,1028,1318,1);parkir(1153,1188,668,1010,1);parkir(1153,1188,1028,1318,1);for(const[a,b]of[[450,690],[862,1130],[1290,1570]])parkir(a,b,1422,1457,0,.16);
 /* bundaran */for(const[a,r]of[[386,45],[776,58],[1212,58],[1622,45]]){const x=X(a),z=Z(1397);cincin(x,z,0,r*.1311,.03,'paving',0xc9c5ba,28);tabung(x,z,2.6,2.6,0,.35,'padat',0xd9d6ce,{seg:24,ka:'rumput',ca:0xa9c07c});tabung(x,z,1.7,1.7,.35,.7,'pagar',0x9db07a,{seg:18});for(let i=0;i<9;i++){const t=i/9*6.283;KA.kartu(x+Math.sin(t)*2.1,.35,z+Math.cos(t)*2.1,1.3,.65,'rumput',-t,1)}tabung(x,z,.35,.35,.8,1.5,'padat',0xd9d6ce,{seg:10,r2:.7});halang(x-2.4,x+2.4,z-2.4,z+2.4)}
 for(const b of[[1264,1376,1352],[1486,1596,1352],[410,515,1335],[624,733,1335],[424,650,1029],[1268,1390,1034],[1474,1594,1034]])bedeng(...b);
 lapangan();tribun(702,734,552,804,1);tribun(1238,1270,552,804,-1);tribun(1090,1120,717,962,1);
 /* tepi kaca di utara dan selatan kanopi jalan */for(const[a,b]of[[735,848],[1158,1234]])for(const[c,d]of[[552,563],[632,645]]){bidang(a,b,c,d,4.5,'bening',0xdfeaea);for(const x of[X(a)+.1,(X(a)+X(b))/2,X(b)-.1])kotak(x-.06,x+.06,4.4,4.52,Z(c),Z(d),'padat',0x5a4334)}
 /* selasar beratap kaca antara lapangan dan masjid */{const a=X(838),b=X(1086),d=Z(1010),e=Z(1025),c=0x6f7478;bidang(838,1086,1009,1026,3.4,'bening',0xdfeaea);for(const z of[d,e])kotak(a,b,3.2,3.38,z-.07,z+.07,'padat',c);for(let i=0;i<=8;i++){const x=a+(b-a)*i/8;kotak(x-.06,x+.06,3.2,3.38,d,e,'padat',c);for(const z of[d,e]){kotak(x-.07,x+.07,TROT,3.2,z-.07,z+.07,'padat',c,'ab');halang(x-.07,x+.07,z-.07,z+.07)}}}
 kanopi(735,848,563,632,4.6,0x5a4334,1);kanopi(1158,1234,563,632,4.6,0x5a4334,1);kanopi(740,768,427,517,3.4,0x6f7478,1.6);kanopi(738,768,927,1018,3.4,0x6f7478,1.6);
 gerbang(776);gerbang(1212);
 /* bangku payung dan kios di barat lapangan */for(const p of[686,706,806,836,866]){const x=X(874),z=Z(p);tabung(x,z,.04,.04,TROT,2.4,'padat',0x444444,{seg:5,atas:false});tabung(x,z,1.3,1.3,2.2,2.75,'padat',0xe9e4d8,{seg:8,r2:0,dua:1});tabung(x,z,.45,.45,.72,.78,'padat',0x3a3431,{seg:10,bawah:1});for(const[a,b]of[[.8,0],[-.8,0],[0,.8],[0,-.8]])kotak(x+a-.2,x+a+.2,TROT,.5,z+b-.2,z+b+.2,'padat',0x3a3431,'b')}
 {const x=X(877),z=Z(768);kotak(x-1,x+1,.4,1.3,z-1.5,z+1.5,'kayu',0x6f4c33);kotak(x-1.3,x+1.3,2.5,2.7,z-1.9,z+1.9,'padat',0x4b413a);for(const a of[-.9,.9])for(const b of[-1.4,1.4])kotak(x+a-.05,x+a+.05,0,2.5,z+b-.05,z+b+.05,'padat',0x4b413a,'ab');halang(x-1,x+1,z-1.5,z+1.5)}
 /* semak */for(const[a,b,c,d]of[[424,738,1484,1491],[830,1160,1486,1493],[1265,1600,1488,1495],[848,856,1140,1330],[1135,1143,1140,1330],[404,428,1342,1366],[694,738,1342,1366],[1252,1284,1358,1368],[1574,1606,1358,1368],[402,428,1030,1050],[714,738,1030,1050],[1252,1286,1032,1052],[1572,1606,1032,1052],[852,862,672,1004]])semak(a,b,c,d);
 /* papan nama kampus dan klinik */{const z=Z(1476);kotak(X(995)-6,X(995)+6,TROT,.5,z-.3,z+.3,'padat',0xb7b4ae,'b');for(let i=0;i<9;i++)KA.kartu(X(995)-5.6+i*1.4,TROT,z+.75,1.5,.62,'rumput',(acak()-.5)*.6,1);kotak(X(995)-5,X(995)+5,.5,2.8,z-.08,z+.08,'lampu',0xf4f4f0);KA.logo(X(995)+.45,1.65,z+.09,9.6,0);KA.logo(X(995)-.45,1.65,z-.09,9.6,Math.PI);tulis([['+ Klinik','#ffffff',150,84],['Kesehatan Terpadu','#ffffff',88,200]],X(500),1.7,z+.05,8,0);for(const d of[-3,-1,1,3])kotak(X(500)+d-.04,X(500)+d+.04,0,1.2,z-.04,z+.04,'padat',0x333333,'b')}
 /* tembok keliling barat, utara, timur */
 const w=(a,b)=>{const p=[X(a[0]),Z(a[1])],q=[X(b[0]),Z(b[1])],s=(d,y)=>[p[0]+d,y,p[1]],t=(d,y)=>[q[0]+d,y,q[1]];poli([[p[0],-.1,p[1]],[q[0],-.1,q[1]],[q[0],2.2,q[1]],[p[0],2.2,p[1]]],'padat',0xd2cec6,0,1);batang([p[0],2.2,p[1]],[q[0],2.2,q[1]],.25,'padat',0x6b625a)};for(const[a,b]of[[[313,1490],[338,1487]],[[338,1487],[357,1441]],[[357,1441],[404,1468]],[[404,1468],[404,1482]]])w(a,b);w([313,1490],[330,177]);w([330,177],[1742,207]);w([1742,207],[1668,1505]);
 /* pohon menurut site plan */
 const P=KA.pohonDi,j=(px,py,t,s)=>P.push([X(px),Z(py),t,s*(.88+acak()*.24),acak()*6]);
 for(const p of[619,662,689,715,742,850,877,904,931,1058,1085,1112,1139,1268,1295,1322,1349,1510,1537,1564,1591])j(p,231,1,.85);for(const[a,b]of[[376,216],[386,250],[365,270],[343,286]])j(a,b,1,1);
 for(const p of[422,450,590,618,753,782,881,909,1022,1050,1127,1156,1231,1259,1338,1366,1433])j(327,p,1,.95);for(const[a,b]of[[1672,287],[1684,313],[1684,380],[1684,406],[1683,483],[1683,510],[1683,606],[1683,632],[1682,724],[1682,751],[1682,850],[1682,876],[1682,963],[1682,990],[1682,1076],[1682,1102],[1681,1216],[1681,1243]])j(a,b,1,.95);
 for(const[a,b]of[[421,346],[727,352],[738,380],[830,351],[1140,351],[1165,351],[1268,354],[1587,352]])j(a,b,0,.75);
 for(const p of[560,653,679,712,745,773,800])j(744,p,0,.62);for(const p of[880,912])j(741,p,0,.75);for(const[a,b]of[[861,543],[912,543],[872,640],[901,640]])j(a,b,0,.8);
 for(const p of[723,821,857,898,927,965,992])j(876,p,0,.8);for(const[a,b]of[[946,637],[983,647],[1137,644]])j(a,b,0,.55);for(const p of[687,752,790,818,884,911,948,986])j(1137,p,0,.8);for(const[a,b]of[[866,1043],[883,1080],[860,1112],[1132,1043],[1105,1073],[1127,1111]])j(a,b,1,.72);
 for(const p of[1195,1222,1247,1291]){j(851,p,0,.85);j(1138,p,0,.85)}for(const[a,b]of[[840,1346],[1150,1346]])j(a,b,0,.85);
 for(const p of[1253,1609])for(const q of[882,910,990])j(p,q,0,.75);for(const p of[440,480,520,560,600,640,680])j(p,1034,0,.72);for(const p of[1272,1310,1350,1510,1545,1582])j(p,1032,0,.72);
 for(const[a,b]of[[417,1139],[725,1139],[390,1195],[745,1195],[394,1279],[745,1279],[394,1305],[745,1305],[421,1350],[707,1350],[1253,1150],[1278,1136],[1580,1138],[1608,1168],[1612,1213],[1244,1224],[1244,1280],[1244,1308],[1618,1288],[1618,1315],[1283,1362],[1590,1362]])j(a,b,0,.8);
 for(const[a,b]of[[340,1433],[402,1452],[437,1469],[464,1469],[552,1469],[579,1469],[660,1469],[687,1469],[704,1438],[841,1442],[855,1467],[1131,1467],[1145,1440],[1262,1440],[1322,1469],[1348,1469],[1436,1469],[1462,1469],[1573,1467],[1597,1467]])j(a,b,1,.72);
 /* rumah dan jalan sekitar menurut OpenStreetMap; tinggi dan warna atap perkiraan */
 {const at=[0xa5583f,0x8f4a38,0xb56a4c,0x7c7f86,0x9c9186,0x6f86a8],D=window.KA_SEKITAR||{rumah:[],jalan:[]};
  D.jalan.forEach(([w,q],n)=>{for(let i=1;i<q.length;i++)lin(q[i-1][0],q[i-1][1],q[i][0],q[i][1],w,-.055+n*.0004,0x85868a)});
  for(const[x,z,w,d,a]of D.rumah){const co=Math.cos(a),si=Math.sin(a),panjang=w>=d,l=(panjang?w:d)/2,m=(panjang?d:w)/2,R=(u,y,v)=>{const p=panjang?u:v,q=panjang?v:u;return[x+p*co-q*si,y,z+p*si+q*co]},besar=w*d>260,h=besar?4.6:3+acak()*.6,y=h+Math.min(3,m*.55),c=at[acak()*6|0],t=[0xd9d3c8,0xcfd6cf,0xe0d3b8,0xc9ccd2][acak()*4|0],e=.4;
   const sisi=P=>poli(panjang?P:P.slice().reverse(),'padat',t),atap=P=>poli(panjang?P:P.slice().reverse(),'atap',c);
   sisi([R(-l,-.1,m),R(l,-.1,m),R(l,h,m),R(-l,h,m)]);sisi([R(l,-.1,-m),R(-l,-.1,-m),R(-l,h,-m),R(l,h,-m)]);
   sisi([R(l,-.1,m),R(l,-.1,-m),R(l,h,-m),R(l,y-.05,0),R(l,h,m)]);sisi([R(-l,-.1,-m),R(-l,-.1,m),R(-l,h,m),R(-l,y-.05,0),R(-l,h,-m)]);
   atap([R(-l-e,h-.15,m+e),R(l+e,h-.15,m+e),R(l+e,y,0),R(-l-e,y,0)]);atap([R(l+e,h-.15,-m-e),R(-l-e,h-.15,-m-e),R(-l-e,y,0),R(l+e,y,0)])}
  /* kebun kosong di utara dan lapangan golf di selatan, menurut citra satelit */
  const kosong=(x,z)=>!D.rumah.some(r=>Math.hypot(x-r[0],z-r[1])<Math.max(r[2],r[3])/2+4)&&!D.jalan.some(([,q])=>q.some((p,i)=>{if(!i)return false;const o=q[i-1],dx=p[0]-o[0],dz=p[1]-o[1],t=Math.max(0,Math.min(1,((x-o[0])*dx+(z-o[1])*dz)/(dx*dx+dz*dz||1)));return Math.hypot(x-o[0]-dx*t,z-o[1]-dz*t)<5}));
  for(const[a,b,c,d,n]of[[-70,105,-172,-96,34],[-180,120,118,185,46],[-200,-110,-30,80,12],[108,124,-80,85,8],[-190,200,195,270,34]])for(let i=0;i<n;i++){const x=a+acak()*(b-a),z=c+acak()*(d-c);if(kosong(x,z))P.push([x,z,1,.8+acak()*.6,acak()*6])}}};
/* tajuk tidak boleh menembus dinding: pohon di dekat gedung dikecilkan menurut jaraknya, memakai denah semua lantai */
const jarakGedung=(()=>{let L=null;return(x,z,atas)=>{if(!L){L=[];for(const g in KA.DENAH)for(let l=1;l<KA.TINGGI[g].length;l++)for(const r of KA.DENAH[g](l))for(const q of[r,...((r[6]&&r[6].r)||[])])L.push([X(q[0]),X(q[1]),Z(q[2]),Z(q[3]),KA.TINGGI[g][l-1]])}let j=1e9;for(const q of L)if(q[4]<atas)j=Math.min(j,Math.hypot(Math.max(q[0]-x,0,x-q[1]),Math.max(q[2]-z,0,z-q[3])));return j}})();
KA.tanam=()=>{let n=0;for(const p of KA.pohonDi){for(let i=0;i<12&&p[3]>.4&&jarakGedung(p[0],p[1],(p[2]?8.4:9.9)*p[3])<3.65*p[3]+.12;i++)p[3]*=.93;KA.pohon(...p);if(Math.abs(p[0])<88&&p[1]>Z(320)&&p[1]<Z(1480)&&p.length<6&&!KA.PERPUS_DI(p)){n++;KA.kartu(p[0],TROT,p[1],1.7,.85,TEPI[n%6],p[4]||n)}if(p[1]<Z(1500))halang(p[0]-.2,p[0]+.2,p[1]-.2,p[1]+.2)}};
})();
