/* AVATAR Human Journey — katalog 8 perjalanan.
   Hanya J01 yang berstatus 'available'. J02–J08 'soon': tampil jelas sebagai Segera Hadir, tidak bisa dimainkan.
   Menambah journey baru: ubah status menjadi 'available', isi scenes[], lalu buat folder journey/jXX-nama/ yang memanggil HJ.registerScene. */
(function(){
const J=(o)=>HJ.registerJourney(o);
J({id:'J01',n:'01',name:'The Blood Odyssey',materi:'Sirkulasi darah',status:'available',dur:'10–15 menit (target; vertical slice ±6–8 menit)',
  color:'#c8372d',systems:['kardio','respirasi'],entry:'bo-brief',route:'Vena → jantung kanan → paru → jantung kiri → aorta → kapiler jaringan → kembali',
  desc:'Ikuti sebuah sel darah merah melalui sirkulasi pulmonal dan sistemik: dari vena, jantung kanan, kapiler paru, jantung kiri, hingga jaringan dan kembali.',
  goals:['Menjelaskan komponen darah dan fungsi eritrosit','Menelusuri jalur darah di jantung kanan beserta katupnya','Menjelaskan difusi O₂/CO₂ di membran alveolus-kapiler','Menghitung O₂ terikat Hb (CaO₂-bound)','Membedakan sirkulasi pulmonal dan sistemik'],
  scenes:[{id:'bo-brief',n:'01',name:'Mission Briefing (Journey Center)'},{id:'bo-mini',n:'02',name:'Miniaturisasi: di dalam pembuluh vena kecil'},{id:'bo-rheart',n:'03',name:'Jantung kanan'},
    {id:'bo-lung',n:'04',name:'Oksigenasi di kapiler paru'},{id:'bo-lheart',n:'05',name:'Jantung kiri',locked:true},{id:'bo-sys',n:'06',name:'Sirkulasi sistemik',locked:true},
    {id:'bo-cell',n:'07',name:'Pertukaran di kapiler jaringan',locked:true},{id:'bo-return',n:'08',name:'Kembali ke atrium kanan & laporan',locked:true}]});
J({id:'J02',n:'02',name:'The Oxygen Mission',materi:'Transportasi oksigen',status:'soon',dur:'±12 menit (rencana)',color:'#3f8fd8',systems:['respirasi','kardio'],
  desc:'Ikuti molekul O₂ dari udara luar, saluran napas, alveolus, hemoglobin, hingga mitokondria.',goals:['Kurva disosiasi oksihemoglobin','Faktor yang menggeser kurva (Bohr)','Rantai transpor O₂ ke sel']});
J({id:'J03',n:'03',name:'The Nutrient Adventure',materi:'Pencernaan dan absorpsi zat gizi',status:'soon',dur:'±15 menit (rencana)',color:'#d98c3a',systems:['digesti'],
  desc:'Jelajahi pencernaan mekanik dan kimiawi serta penyerapan zat gizi di vilus usus halus.',goals:['Enzim dan tempat kerjanya','Absorpsi di vilus: kapiler vs lakteal','Sistem porta hepatika']});
J({id:'J04',n:'04',name:'The Immune Battlefield',materi:'Sistem pertahanan tubuh',status:'soon',dur:'±15 menit (rencana)',color:'#8a63d2',systems:['imun'],
  desc:'Saksikan respons imun bawaan dan adaptif: inflamasi, fagositosis, limfosit, dan antibodi.',goals:['Pertahanan bawaan vs adaptif','Fagositosis dan inflamasi','Peran limfosit T dan B']});
J({id:'J05',n:'05',name:'The Renal Explorer',materi:'Pembentukan urine',status:'soon',dur:'±12 menit (rencana)',color:'#e0b43a',systems:['urinaria'],
  desc:'Masuki nefron: filtrasi glomerulus, reabsorpsi, sekresi, hingga pemekatan urine.',goals:['Tiga proses pembentukan urine','Bagian-bagian nefron','Regulasi oleh ADH dan aldosteron']});
J({id:'J06',n:'06',name:'The Neural Network',materi:'Sistem saraf dan impuls saraf',status:'soon',dur:'±12 menit (rencana)',color:'#e7e04a',systems:['saraf'],
  desc:'Ikuti potensial aksi sepanjang akson dan menyeberangi sinaps kimia.',goals:['Potensial istirahat dan aksi','Konduksi saltatori','Transmisi sinaps']});
J({id:'J07',n:'07',name:'The Drug Voyage',materi:'Farmakokinetik dan farmakodinamik',status:'soon',dur:'±15 menit (rencana)',color:'#3fc2a0',systems:['kardio','digesti','urinaria'],
  desc:'Ikuti molekul obat melalui absorpsi, distribusi, metabolisme, ekskresi, dan ikatan dengan reseptor.',goals:['ADME','Efek lintas pertama hati','Interaksi obat–reseptor']});
J({id:'J08',n:'08',name:'The Hormone Messenger',materi:'Sistem endokrin dan regulasi hormonal',status:'soon',dur:'±12 menit (rencana)',color:'#d65fa0',systems:['endokrin'],
  desc:'Antarkan hormon dari kelenjar ke sel target dan amati umpan balik negatif.',goals:['Hormon larut air vs larut lemak','Aksis hipotalamus–hipofisis','Umpan balik negatif']});

/* Sistem tubuh pada hologram. model: file Bank Data Model 3D (BodyParts3D © DBCLS, CC BY 4.0); null = belum tersedia */
HJ.SYSTEMS=[
 {id:'kardio',name:'Kardiovaskular',color:0xff5a5a,model:'bp3d-sirkulasi.glb',info:'Jantung dan pembuluh darah besar mengedarkan darah ke paru (pulmonal) dan seluruh tubuh (sistemik).'},
 {id:'respirasi',name:'Respirasi',color:0x6fd3ff,model:'bp3d-respirasi.glb',info:'Saluran napas, paru, dan diafragma; tempat pertukaran gas dengan darah.'},
 {id:'digesti',name:'Pencernaan',color:0xffb15a,model:'bp3d-digesti.glb',info:'Saluran cerna dari esofagus hingga rektum; mencerna dan menyerap zat gizi.'},
 {id:'saraf',name:'Saraf',color:0xf3ec6a,model:null,info:'Model 3D sistem saraf belum tersedia di Bank Data Model 3D. Hologram menampilkan siluet tubuh saja.'},
 {id:'endokrin',name:'Endokrin',color:0xd78bff,model:'bp3d-endokrin.glb',info:'Kelenjar penghasil hormon: hipofisis, tiroid, adrenal, pankreas, gonad.'},
 {id:'urinaria',name:'Urinaria',color:0xffd84a,model:'bp3d-urogenital.glb',info:'Ginjal, ureter, kandung kemih (model memuat juga organ reproduksi).'},
 {id:'imun',name:'Imun',color:0x9dffb0,model:null,info:'Model 3D sistem imun/limfatik belum tersedia di Bank Data Model 3D. Hologram menampilkan siluet tubuh saja.'}];
})();
