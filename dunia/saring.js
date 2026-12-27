/* AVATAR · Dunia bersama — aturan data antar pengguna: penyaring nama, chat, pose, dan tampilan.
   Dipakai halaman (dunia.html) dan server (dunia-server/), jadi jangan memakai window atau document di sini. */
(function(){
/* ---------- penyaring nama dan chat ----------
   Dipakai pengirim, simpul, dan penerima. Daftar kata hanya saringan awal, bukan pengganti moderator. */
const KASAR='anjing|anjir|anjay|bangsat|bajingan|babi|kontol|memek|ngentot|entot|jancok|jancuk|pepek|perek|lonte|pelacur|goblok|tolol|kampret|keparat|pantek|puki|bego|setan|tai|fuck|shit|bitch|asshole|dick|pussy|porn'.split('|');
const SAMAR={0:'o',1:'i',3:'e',4:'a',5:'s',7:'t','@':'a','$':'s','!':'i'};
const POLA=new RegExp('^('+KASAR.map(k=>[...k].map(h=>h+'+').join('')).join('|')+')(nya|lah|mu|ku|ing|s)?$');
const datar=s=>s.toLowerCase().replace(/[013457@$!]/g,h=>SAMAR[h]).replace(/[^a-z]/g,'');
const bersih=(s,n)=>String(s==null?'':s).normalize('NFKC').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g,' ').replace(/[\u0300-\u036f]{2,}/g,'').replace(/\s+/g,' ').trim().slice(0,n);
const tutupi=s=>s.split(' ').map(k=>POLA.test(datar(k))?'•••':k).join(' ');
const EMOT=['lambai','salam','tepuk','jempol','joget','lompat','duduk',/* satu lompatan, dari tombol Spasi */'loncat'],BATAS=[5,9,6,10,5,2];
/* ruang rapat di Lantai 6 rumah sakit (nomor 7): [x0, x1, z0, z1] */
const RAPAT=[[18.4,37.4,9.06,24.1],[-28,-18.4,9.66,24.1],[-28,-18.4,2.42,9.54],/* Ruang Teater */[20.2,35.6,-17.2,-3.75],/* Ruang Serbaguna */[-37.4,-18.4,-27.6,-.5]];
globalThis.AVATARSaring={MAKS:32,
 /* nomor ruang rapat (1 sampai 5) tempat pose d berada, atau 0 */
 ruangRapat:d=>d&&d[4]===0&&d[5]===7?RAPAT.findIndex(([a,b,c,e])=>d[0]>a&&d[0]<b&&d[2]>c&&d[2]<e)+1:0,
 emot:e=>EMOT.includes(e),
 /* pilihan tampilan: [kulit, kepala, warna, baju, bawahan, gender], jumlahnya sama dengan PILIHAN di avatar.js */
 tampilan:a=>{/* peci (kepala 4) sudah dihapus: pemakainya menjadi berambut pendek, dan warna pecinya tidak menjadi warna rambut */if(Array.isArray(a)&&a[1]===4){a=a.slice();a[1]=0;if(a[2]>1)a[2]=0}return BATAS.map((n,i)=>{const v=Array.isArray(a)?a[i]:0;return Number.isInteger(v)&&v>=0&&v<n?v:0})},
 /* [x, y, z, arah badan, gedung (-1 bila memakai kamera luar), lantai, (6 angka letak tangan VR), (nomor tempat duduk atau tidur yang dipakai)] atau null */
 pose:d=>Array.isArray(d)&&[6,7,12,13].includes(d.length)&&d.every((v,i)=>typeof v==='number'&&Math.abs(v)<(i&&i===d.length-1&&d.length%6?2e4:1000))&&(d.length%6===0||Number.isInteger(d[d.length-1])&&d[d.length-1]>0)?d:null,
 /* pesan perantara sambungan suara: {j, n, s} */
 suara:d=>d&&typeof d==='object'&&['minta','tawar','jawab'].includes(d.j)&&(d.j==='minta'||typeof d.s==='string'&&d.s.length<8000&&Number.isInteger(d.n))?(d.j==='minta'?{j:d.j}:{j:d.j,n:d.n,s:d.s}):null,
 nama:s=>{const n=bersih(s,20).replace(/[^\p{L}\p{M}\p{N} .,'-]/gu,'').replace(/\d{4,}/g,'').trim(),t=tutupi(n);return t&&!t.includes('•')?t:'Pengunjung'},
 /* tautan dan deretan angka panjang (nomor HP, NIM, NIP) tidak ikut terkirim */
 chat:s=>tutupi(bersih(s,140).replace(/(https?:\/\/|www\.)\S+|\b[\w-]+\.(com|net|org|id|io|me|ly|xyz|link|site)\b\S*/gi,'[tautan]').replace(/\+?\d(?:[\s.-]?\d){7,}/g,'[nomor]'))};
})();
