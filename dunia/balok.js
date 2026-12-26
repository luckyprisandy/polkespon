/* AVATAR · Dunia bersama — bentuk avatar gaya Balok (pilihan pengguna): serba kotak bertepi tumpul, dengan pilihan rambut dan baju.
   Dibuat ringan: sekitar sepertiga jumlah segitiga avatar pertama. Hanya menyusun bentuk; sendi, gerak, dan namanya tetap di avatar.js.
   Bila berkas ini tidak dimuat, avatar.js memakai bentuk pertama. AVATARBalok.susun(badan,t,{m,sendi,PILIHAN}) mengembalikan sendi-sendinya. */
(function(){
const PI=Math.PI,{sin,cos,abs,pow,sign,max,min}=Math,N=5,HS=1.1,lerp=(a,b,t)=>a+(b-a)*t,halus=t=>{t=min(1,max(0,t));return t*t*(3-2*t)};
const campur=(a,b,t)=>new THREE.Color(a).lerp(new THREE.Color(b),t).getHex();
const sudut=v=>sign(v)*pow(abs(v),2/N),siku=a=>abs(a)<PI/2?sign(a)*Math.asin(pow(abs(sin(a)),N/2)):a,s180=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI;
function jaring(nu,nv,f,wrap){const P=[],I=[],w=wrap?nu:nu+1;for(let j=0;j<=nv;j++)for(let i=0;i<w;i++)P.push(...f(i/nu,j/nv));for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*w+i,b=j*w+(i+1)%w,c=a+w,d=b+w;I.push(a,b,c,b,d,c)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g}
/* tumpukan penampang [y, lebar, tebal, geser z] */
function tumpukan(K){const di=y=>{let i=0;while(i<K.length-2&&y>K[i+1][0])i++;const a=K[i],b=K[i+1],t=min(1,max(0,(y-a[0])/((b[0]-a[0])||1)));return[y,lerp(a[1],b[1],t),lerp(a[2],b[2],t),lerp(a[3]||0,b[3]||0,t)]};
 return{K,di,titik(o,y,e=0){const[,w,d,z]=di(y);return[(w+e)*sudut(sin(o)),y,z-(d+e)*sudut(cos(o))]},
  depan(x,y,e=0){const[,w,d,z]=di(y);return z-d*pow(max(0,1-pow(min(1,abs(x)/(w||1)),N)),1/N)-e},
  bentuk:(n=16)=>jaring(n,K.length-1,(u,v)=>{const q=K[Math.round(v*(K.length-1))],o=u*2*PI;return[q[1]*sudut(sin(o)),q[0],(q[3]||0)-q[2]*sudut(cos(o))]},true)}}
/* balok tegak bertepi tumpul, dari y0 (bawah) ke y1 */
const balok=(y0,y1,w0,d0,w1=w0,d1=d0,z=0,t=.012)=>tumpukan([[y0,0,0,z],[y0+.001,w0*.86,d0*.86,z],[y0+t,w0,d0,z],[y1-t,w1,d1,z],[y1-.001,w1*.86,d1*.86,z],[y1,0,0,z]]);

const BAJU=[
 {j:'seragam',a:0xf6f7f4,b:0x006b68,sp:1},{j:'jaga',a:0x2a9486,b:0x1c6e64,pendek:1,sp:1},{j:'jas',a:0x5b8fc4,luar:0xf7f8f8},{j:'kemeja',a:0xa8915f,b:0x7c693f,pendek:1},
 {j:'kaus',a:0x3b74c4,b:0xffffff,pendek:1},{j:'kaus',a:0xc8473f,b:0xffffff,pendek:1},{j:'batik',a:0x7a2f2a,b:0xe5b45a,c:0xf1dcae,pendek:1},{j:'batik',a:0x1f4a5e,b:0xe5b45a,c:0xf1dcae},
 {j:'hoodie',a:0x3f66b0,b:0xc6dc1d},{j:'jaga',a:0x27406e,b:0x1b2e52,pendek:1,sp:1}];
const NAMA_BAJU=['Seragam putih','Baju jaga hijau','Jas lab','Kemeja khaki','Kaus biru','Kaus merah','Batik merah','Batik biru','Hoodie','Baju jaga biru'];
const NAMA_KEPALA=['Belah samping','Rambut panjang','Kerudung','Topi','','Cepak','Ikal','Kuncir','Bob'];

function susun(badan,t,{m,sendi,PILIHAN}){
 const kulit=PILIHAN[0].warna[t[0]],K=t[1],rk=PILIHAN[2].warna[t[2]],b=BAJU[t[3]],celana=PILIHAN[4].warna[t[4]],pr=t[5]===1,J={},bayangKulit=campur(kulit,0x5a2a18,.12),gelapKulit=campur(kulit,0x5a2a18,.28);
 /* kaki dan sepatu */
 for(const[s,x]of[['ki',-1],['ka',1]]){const r=pr?.081:.087,p=J['p'+s]=sendi(badan,x*(pr?.079:.09),.79);m(tumpukan([[-.4,r*.86,r*.9],[-.05,r,r*1.05],[.03,r*.8,r*.86],[.05,0,0]]).bentuk(12),celana,p);
  const l=J['l'+s]=sendi(p,0,-.37);m(tumpukan([[-.36,r*.8,r*.86],[-.02,r*.86,r*.9],[.035,r*.7,r*.7]]).bentuk(12),celana,l);
  m(balok(-.42,-.396,.058,.112,.058,.112,-.035,.004).bentuk(12),b.sp?0xc9d3d2:0xf2f2ee,l);m(tumpukan([[-.398,.056,.108,-.035],[-.37,.055,.1,-.03],[-.345,.05,.07,-.008],[-.325,.047,.055,0]]).bentuk(12),b.sp?0xf4f4f2:0x2b3238,l)}
 /* badan */
 const d=J.dada=sendi(badan,0,.78),TB=pr?[[-.13,.2,.142],[-.03,.18,.13],[.11,.143,.104],[.2,.146,.11],[.29,.158,.124],[.37,.158,.112],[.43,.134,.092],[.465,.084,.068],[.49,.05,.05]]:[[-.09,.188,.128],[.14,.17,.118],[.28,.19,.124],[.38,.196,.118],[.44,.167,.1],[.475,.102,.076],[.5,.058,.056]];
 const tb=tumpukan(TB),yb=TB[0][0],yl=TB[TB.length-1][0],tutup=(T,c)=>m(tumpukan([[T.K[0][0]+.004,0,0],[T.K[0][0]+.005,T.K[0][1]*.97,T.K[0][2]*.97]]).bentuk(),c,d);
 m(tb.bentuk(),b.a,d);tutup(tb,campur(b.a,0,.35));m(tumpukan([[yl-.04,.052,.052],[yl+.09,.047,.047]]).bentuk(12),bayangKulit,d);
 /* bidang yang menempel pada permukaan baju: f(v) = [sudut kiri, sudut kanan] */
 const pita=(c,y0,y1,f,e=.004,T=tb,nu=2,nv=1)=>m(jaring(nu,nv,(u,v)=>{const[p,q]=f(v);return T.titik(siku(lerp(p,q,u)),lerp(y0,y1,v),e)}),c,d);
 const kancing=(c,Y,T=tb)=>{for(const y of Y)m(jaring(6,1,(u,v)=>{const a=u*2*PI,x=cos(a)*.009*(1-v),q=y+sin(a)*.009*(1-v);return[x,q,T.depan(x,q,.009)]},true),c,d)};
 const saku=(p,q,y0,y1,T=tb,c=b.a)=>{pita(campur(c,0,.05),y0,y1,()=>[p,q],.005,T);pita(campur(c,0,.24),y1-.012,y1,()=>[p,q],.007,T)};
 const lencana=(T=tb)=>{pita(0xffffff,.31,.345,()=>[-.72,-.42],.0085,T);pita(0xc6dc1d,.336,.346,()=>[-.72,-.42],.0105,T)};
 const kerah=c=>{for(const x of[-1,1])m(jaring(5,1,(u,v)=>{const a=x*lerp(.1,PI,u),r=lerp(.058,.09,v);return[r*1.08*sin(a),yl+.012-v*lerp(.062,.03,u),-r*cos(a)-(u<.3?.012*v:0)]}),c,d)};
 let lengan=b.a,manset=campur(b.a,0,.14);
 if(b.j==='seragam'){pita(campur(b.a,0x8aa0a0,.25),yb+.01,yl-.05,()=>[-.075,.075],.004,tb,1,6);kancing(0x8fa5a3,[.02,.12,.22,.32]);kerah(b.b);saku(.4,.85,.24,.33);saku(.5,1.05,0,.1);saku(-1.05,-.5,0,.1);lencana();manset=b.b}
 if(b.j==='jaga'){const V=v=>.02+.42*v;for(const x of[-1,1])pita(b.b,.325,yl-.004,v=>[x*(V(v)-.03),x*(V(v)+.13)],.008,tb,1,5);pita(pr&&K===2?0xffffff:bayangKulit,.345,yl-.008,v=>[-V(v),V(v)],.005,tb,4,5);saku(.42,.9,.21,.31);saku(.5,1.05,-.03,.08);saku(-1.05,-.5,-.03,.08);lencana();manset=b.b}
 if(b.j==='kemeja'){pita(campur(b.a,0,.1),yb+.01,yl-.05,()=>[-.07,.07],.004,tb,1,6);kerah(b.b);kancing(0xf2ead2,[.0,.11,.22,.33]);saku(.4,.88,.22,.32);saku(-.88,-.4,.22,.32);pita(0x3a3226,yb,yb+.035,()=>[-1.2,1.2],.004,tb,6,1)}
 if(b.j==='kaus'){m(tumpukan([[yl-.03,.088,.074],[yl-.004,.062,.06]]).bentuk(),b.b,d);pita(b.b,.2,.232,()=>[-1.25,1.25],.004,tb,8,1);lencana()}
 if(b.j==='batik'){pita(campur(b.a,0,.25),yb+.01,yl-.05,()=>[-.07,.07],.004,tb,1,6);kerah(campur(b.a,0,.18));kancing(b.b,[.0,.11,.22,.33]);
  /* motif kawung: empat kelopak pipih, di muka dan punggung */const P=[],I=[],Q=[[],[]];let r=0;for(let y=yb+.04;y<.4;y+=.062,r++)for(const f of r%2?[-.62,-.28,.28,.62]:[-.8,-.45,.45,.8]){const x=f*(tb.di(y)[1]-.01);if(abs(f)>.7&&y>.37)continue;for(const blk of[0,1])for(let h=0;h<4;h++)Q[h%2].push([x,y,h*PI/2+PI/4,blk])}
  Q.forEach((L,w)=>{const P=[],I=[];for(const[x,y,s,blk]of L){const n=P.length/3;for(const[a,z]of[[.003,0],[.013,.0062],[.024,0],[.013,-.0062]]){const X=x+cos(s)*a-sin(s)*z,Y=y+sin(s)*a+cos(s)*z,Z=tb.depan(X,Y,.005);P.push(X,Y,blk?-Z:Z)}blk?I.push(n,n+2,n+1,n,n+3,n+2):I.push(n,n+1,n+2,n,n+2,n+3)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();m(g,w?b.b:b.c,d)});lencana()}
 if(b.j==='jas'){const y0=yb-.13,j=tumpukan(TB.slice(0,-1).map((q,i)=>[i?q[0]:y0,(q[1]+.014)*(i?1:1.1),(q[2]+.016)*(i?1:1.1)])),y1=TB[TB.length-2][0]+.002,Y=[y0,(y0+yb)/2,...TB.slice(1,-2).map(q=>q[0]),y1],buka=y=>y<.16?lerp(.3,.1,halus((y-y0)/.3)):lerp(.1,.62,halus((y-.16)/.26));
  m(jaring(20,Y.length-1,(u,v)=>{const y=Y[Math.round(v*(Y.length-1))],q=siku(buka(y));return j.titik(lerp(q,2*PI-q,u),y)}),b.luar,d);
  for(const x of[-1,1]){pita(campur(b.luar,0x8fa9ad,.35),.15,y1,v=>{const q=buka(lerp(.15,y1,v));return[x*(q-.02),x*(q+.02+.42*sin(PI*min(1,v*1.02))*(.5+.5*v))]},.008,j,2,6);saku(x*.55,x*1.1,-.09,.03,j,b.luar)}
  kancing(0x8fa5a3,[.12,.02],j);lencana(j);lengan=b.luar;manset=campur(b.luar,0,.1);
  /* stetoskop */const L=[[-.072,.22],[-.092,.33],[-.082,.43],[-.05,.5],[.05,.5],[.082,.43],[.092,.33],[.07,.2]].map(([x,y])=>new THREE.Vector3(x,y,y>.49?-.03:j.depan(x,y,.014)));m(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(L),14,.007,4),0x2b3a42,d);m(jaring(8,2,(u,v)=>{const a=u*2*PI,r=v<1?.022:0;return[.07+cos(a)*r,.185+sin(a)*r,j.depan(.07,.185,v?.026:.012)]},true),0xc4ccd0,d)}
 if(b.j==='hoodie'){m(jaring(16,3,(u,v)=>{const a=u*2*PI,r=lerp(.062,.115,v)+.012*sin(v*PI),bk=(1-cos(a))/2;return[r*1.12*sudut(sin(a)),yl+.028-v*lerp(.075,.03,bk)+bk*.012,-r*sudut(cos(a))+bk*.02]},true),campur(b.a,0,.1),d);for(const x of[-1,1])m(new THREE.BoxGeometry(.008,.1,.006),0xffffff,d,x*.032,yl-.105,tb.depan(x*.032,yl-.105,.007));pita(campur(b.a,0,.13),-.03,.1,v=>[-lerp(1,.62,v),lerp(1,.62,v)],.006,tb,4,1);pita(b.b,.2,.27,()=>[-.36,.36],.005,tb,2,1);manset=campur(b.a,0,.2)}
 /* lengan dan tangan */
 const ra=pr?.05:.057;for(const[s,x]of[['ki',-1],['ka',1]]){const a=J['b'+s]=sendi(d,x*(pr?.172:.205),.42);m(tumpukan([[-.27,ra*.9,ra*.92],[-.03,ra*1.04,ra*1.08],[.02,ra*.9,ra*.96],[.045,ra*.45,ra*.55],[.047,0,0]]).bentuk(12),lengan,a);if(b.pendek)m(tumpukan([[-.215,ra*.9,ra*.9],[-.214,ra*1.13,ra*1.13],[-.17,ra*1.13,ra*1.13],[-.169,ra*.9,ra*.9]]).bentuk(12),manset,a);
  const e=J['s'+s]=sendi(a,0,-.25),r=ra*.86;m(tumpukan([[-.225,r*.8,r*.82],[0,r,r],[.03,r*.7,r*.7]]).bentuk(12),b.pendek?kulit:lengan,e);if(!b.pendek)m(tumpukan([[-.226,r*.6,r*.6],[-.225,r*.98,r*.98],[-.19,r*.98,r*.98],[-.189,r*.6,r*.6]]).bentuk(12),manset,e);m(balok(-.315,-.222,.042,.046).bentuk(12),kulit,e)}

 /* kepala */
 const h=J.kepala=sendi(d,0,.73),H=(g,c,x=0,y=0,z=0,rz=0)=>{const o=m(g,c,h,x*HS,y*HS,z*HS);o.scale.setScalar(HS);o.rotation.z=rz;return o};
 const kp=tumpukan([[-.16,0,0],[-.158,.115,.112],[-.143,.143,.139],[-.115,.151,.147],[.115,.151,.147],[.143,.143,.139],[.158,.115,.112],[.16,0,0]]),atas=.16;H(kp.bentuk(20),kulit);
 const cakram=(cx,cy,rx,ry,e,c,n=12)=>H(jaring(n,1,(u,v)=>{const a=u*2*PI,x=cx+rx*(1-v)*cos(a),y=cy+ry*(1-v)*sin(a);return[x,y,kp.depan(x,y,e)]},true),c),busur=(cx,f,tb,c,e,n=6)=>H(jaring(n,1,(u,v)=>{const s=u*2-1,[x,y]=f(s),q=tb(s)*(v-.5);return[cx+x,y+q,kp.depan(cx+x,y+q,e)]}),c);
 const tertutup=K===2||K===3,C=tertutup?0x2a1f1c:rk,alis=campur(C,0x2a1712,.25);
 for(const x of[-1,1]){cakram(x*.06,.01,.019,.029,.003,0x14181a);cakram(x*.06-.006,.022,.0062,.0075,.005,0xffffff,6);
  busur(x*.062,s=>[s*.03,.066+(pr?.009:.005)*(1-s*s)-x*s*.004],s=>(pr?.0085:.014)*(1-.45*max(0,x*s)*abs(s)),alis,.005,5);
  if(pr){for(const q of[0,1])H(jaring(1,1,(u,v)=>{const X=x*(.0765-q*.004)+x*v*.015,Y=.021+q*.01+v*(.006+q*.006)+(u-.5)*.007*(1-v);return[X,Y,kp.depan(X,Y,.005)]}),0x1a1110);cakram(x*.098,-.04,.022,.013,.003,campur(kulit,0xe8604c,.2),8)}
  if(K!==2)H(balok(-.034,.034,.012,.024,.012,.024,.004,.008).bentuk(8),kulit,x*.157,-.006,0)}
 busur(0,s=>[s*.042,-.066+.0176*s*s],s=>.009*(1-.35*s*s),campur(gelapKulit,0x7a2a20,.55),.004,8);
 /* rambut: helai yang mengikuti kepala dari garis rambut P sampai puncak, setebal t(sudut, 0 bawah - 1 puncak) */
 const garis=(P,a)=>{a=abs(s180(a))*180/PI;for(let i=1;i<P.length;i++)if(a<=P[i][0])return lerp(P[i-1][1],P[i][1],halus((a-P[i-1][0])/(P[i][0]-P[i-1][0])));return P[P.length-1][1]};
 const PUTAR=[0,.3,.6,.785,.97,1.27,1.571,1.75,1.95,2.2,2.356,2.55,2.85,PI].flatMap((a,i,L)=>i&&i<L.length-1?[a,-a]:[a]).sort((a,b)=>a-b);
 const tudung=(P,t,c)=>{const n=PUTAR.length,Q=[0,.001,.35,.72,.9,1];H(jaring(n,Q.length-1,(u,v)=>{const a=PUTAR[Math.round(u*n)%n],i=Math.round(v*(Q.length-1)),q=Q[i],y0=garis(P,a),y=min(atas-.0005,lerp(y0,atas-.012,min(1,q/.9))),e=i?t(a,q):-.008;if(q===1)return[0,atas+e,0];const p=kp.titik(a,min(y,.14)),k=q>=.9?.86:1;return[p[0]*k+sign(p[0])*min(1,abs(p[0])*20)*e*k,q>=.9?atas+e*.93:y+(i>2?e*.35:0),p[2]*k+sign(p[2])*min(1,abs(p[2])*20)*e*k]},true),c)};
 const PRIA=[[0,.098],[38,.096],[58,.07],[72,.03],[86,-.03],[96,-.035],[106,.02],[118,-.05],[150,-.105],[180,-.112]],WANITA=[[0,.102],[35,.09],[60,.045],[80,-.01],[100,-.03],[130,-.1],[180,-.125]],C3=campur(rk,0xffffff,.07);
 const poni=()=>{for(const[a0,a1,y0,e]of[[.95,-.25,.058,.022],[.15,-.95,.064,.027]])H(jaring(6,2,(u,v)=>{const s=lerp(a0,a1,u),y=lerp(y0+.04*pow(abs(u-.35),1.4),.15,v);return kp.titik(siku(s),min(y,.143),v?e:.007)}),rk)};
 if(K===0){tudung(PRIA,(a,q)=>.021+.02*max(0,cos(a))*min(1,q*2.5),rk);H(jaring(6,3,(u,v)=>{const s=lerp(.72,-.85,u);return kp.titik(siku(s),min(.143,lerp(.082,.15,v)+.012*sin(u*PI)),[.012,.042,.05,.03][Math.round(v*3)])}),C3)}
 if(K===5){tudung(PRIA,(a,q)=>.013+.012*q,rk);tudung([[0,.1],[60,.09],[90,.075],[180,.07]],(a,q)=>.022+.02*q,C3)}
 if(K===6){tudung(PRIA,()=>.022,rk);const acak=i=>abs(sin(i*127.1+3.3)*43758.5)%1;let i=0;const kubus=(p,r)=>{H(new THREE.BoxGeometry(r,r,r),i++%3?rk:C3,...p)};for(let j=0;j<11;j++){const a=j/11*2*PI+.2;if(abs(s180(a))>.3||1)kubus(kp.titik(siku(a),.125,.018),.058+acak(i)*.016)}for(let j=0;j<9;j++)kubus([(j%3-1)*.088,.178+acak(j+20)*.014,(Math.floor(j/3)-1)*.086],.074+acak(j+5)*.016);for(const x of[-1,1])kubus(kp.titik(x*1.75,.055,.012),.052)}
 if(K===7){tudung(WANITA,(a,q)=>.02+.01*q,rk);poni();H(balok(-.022,.022,.034,.03,.034,.03,0,.008).bentuk(8),0xc6dc1d,0,.085,.185);H(tumpukan([[-.3,0,0,.03],[-.29,.02,.02,.03],[-.2,.045,.036,.028],[-.03,.05,.042,.016],[.03,.03,.03,0],[.032,0,0,0]]).bentuk(10),rk,0,.085,.215)}
 if(K===1){tudung(WANITA,(a,q)=>.022+.01*q,rk);poni();H(jaring(14,3,(u,v)=>{const a=lerp(1.35,2*PI-1.35,u),r=[.17,.176,.176,.158][Math.round(v*3)];return[r*sudut(sin(a)),lerp(.09,-.33,v),-r*.98*sudut(cos(a))+.012]}),rk)}
 if(K===8){tudung(WANITA,(a,q)=>.024+.012*q,rk);poni();H(jaring(14,3,(u,v)=>{const a=lerp(1.12,2*PI-1.12,u),r=[.172,.186,.19,.166][Math.round(v*3)];return[r*sudut(sin(a)),lerp(.09,-.165,v),-r*.98*sudut(cos(a))+.008]}),rk)}
 if(K===2){const W=.173,D=.168,f=v=>sign(v)*pow(abs(v),.5);tudung([[0,.108],[60,.075],[90,0],[180,-.05]],()=>.006,campur(rk,0,.35));
  const V=[0,.06,.14,.34,.6,.82,1],buka=q=>{const v=sin(q);return v<0?lerp(.86,1.03,pow(-v,1.4)):lerp(.86,.8,v)};
  H(jaring(24,V.length-1,(u,v)=>{const i=Math.round(v*(V.length-1)),q=u*2*PI,a=lerp(buka(q),PI,i<2?0:(V[i]-.06)/.94),e=i?.006:-.018;return[(W+e)*f(sin(a))*f(cos(q)),(.18+e)*f(sin(a))*f(sin(q)),-(D+e)*f(cos(a))+.004]},true),rk);
  const jt=(ya,yb,w0,w1,lip,c,g)=>H(jaring(28,4,(u,v)=>{const a=u*2*PI,dp=pow((1+cos(a+g))/2,3),k=halus(v*1.35),r=lerp(w0,w1,k)*(1+lip*k*sin(a*7+g*3));return[r*sin(a),lerp(ya,yb-.1*dp,pow(v,.85)),-r*(.8+.06*dp)*cos(a)-.004]},true),c);
  jt(-.085,-.335,.112,pr?.222:.25,.018,rk,0);jt(-.11,-.265,.118,pr?.194:.215,.022,campur(rk,0,.13),-.5);H(new THREE.BoxGeometry(.016,.016,.012),0xf2e6b8,.062,-.19,-.13)}
 if(K===3){/* topi berlidah, dengan lencana kecil di depan supaya tidak menyerupai penutup kepala lain */tudung(PRIA,()=>.012,0x2a1f1c);tudung([[0,.088],[70,.08],[180,.03]],(a,q)=>.024+.018*q,rk);const gelap=campur(rk,rk===0x1d1a1a?0xffffff:0,.25);for(const y of[0,-.014])H(jaring(8,2,(u,v)=>{const a=lerp(-1.1,1.1,u),p=kp.titik(siku(a),.09,.02);return[p[0]*(1-.1*v),.1+y-.04*v*v,p[2]-v*.15*sudut(cos(a))]}),gelap);H(new THREE.BoxGeometry(.07,.036,.008),0xc6dc1d,0,.138,-.176);H(new THREE.BoxGeometry(.026,.014,.026),gelap,0,.203,0)}
 return J}
window.AVATARBalok={susun,NAMA_BAJU,NAMA_KEPALA,/* pilihan rambut dan penutup kepala yang ditawarkan: laki-laki, perempuan */untuk:[[0,5,6,1,3],[2,1,7,8,0,3]]};
})();
