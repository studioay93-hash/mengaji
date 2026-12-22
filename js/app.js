import {HURUF,PUTUS,TEBAL,MIRIP,TAHAP,HUKUM,PETUNJUK,TAJWID,QARI} from './isi.js';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const app=$('#app'),sheet=$('#sheet'),player=$('#player');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const acak=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const p3=n=>String(n).padStart(3,'0'),an=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const I={main:'<path d="M8 5l11 7-11 7z" fill="currentColor"/>',jeda:'<path d="M8 5v14M16 5v14"/>',henti:'<rect x="6" y="6" width="12" height="12" rx="1"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',ok:'<path d="M5 12.500l4.500 4.500L19 7.500"/>',mata:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',gear:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',lagi:'<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"/>'};
const ic=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

/* roset: poligon bintang 16 bucu yang dilukis garis demi garis */
const roset=(()=>{const t=(n,r,k,o=0)=>{const g=(a,b)=>b?g(b,a%b):a,c=g(n,k);let d='';for(let s=0;s<c;s++)for(let i=0;i<=n/c;i++){const a=((s+i*k)%n/n+o)*2*Math.PI;d+=(i?'L':'M')+(50+r*Math.cos(a)).toFixed(2)+' '+(50+r*Math.sin(a)).toFixed(2)}return `<path class="g" pathLength="1" d="${d}"/>`};
  return `<svg class="roset" viewBox="0 0 100 100" aria-hidden="true"><circle class="isi" cx="50" cy="50" r="31"/><circle class="g" pathLength="1" cx="50" cy="50" r="49"/>${t(16,49,5)}${t(16,49,3)}${t(8,31,2,1/16)}</svg>`})();
const medal=(g,k='')=>`<span class="medal ${k}">${roset}<span class="ar tulis">${g}</span></span>`;
function percik(el){const r=el.getBoundingClientRect(),w=['--saf','--t1','--t2','--t3'];for(let i=0;i<12;i++){const p=document.createElement('i'),a=i/12*6.283;p.className='percik';p.style.cssText=`left:${r.x+r.width/2}px;top:${r.y+r.height/2}px;background:var(${w[i%4]});--x:${Math.cos(a)*(80+i%3*25)}px;--y:${Math.sin(a)*(60+i%3*22)}px`;document.body.append(p);setTimeout(()=>p.remove(),850)}}
const susun=()=>$$('.grid .tile').forEach((x,i)=>x.style.setProperty('--n',Math.min(i,14)));

/* ---------- simpanan ---------- */
const KEY='mengaji.v1',ASAL={done:{},mem:{},last:null,set:{qari:QARI[0][0],q:32,tajwid:true,ms:true,ulang:1,jeda:false,laju:1,tema:''}};
let S;try{const j=JSON.parse(localStorage.getItem(KEY))||{};S={...ASAL,...j,set:{...ASAL.set,...j.set}}}catch{S=structuredClone(ASAL)}
const simpan=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{toast('Kemajuan tidak dapat disimpan pada peranti ini.')}};
const guna=()=>{const r=document.documentElement;S.set.tema?r.dataset.theme=S.set.tema:delete r.dataset.theme;r.style.setProperty('--q',S.set.q+'px')};guna();
const muatan={};const muat=f=>muatan[f]??=fetch(`data/${f}.json`).then(r=>{if(!r.ok)throw 0;return r.json()}).catch(e=>{delete muatan[f];throw e});

let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3600)}
function buka(html){sheet.innerHTML=`<div class="sb"><button class="x" data-x aria-label="Tutup">${ic('x')}</button>${html}</div>`;if(!sheet.open)sheet.showModal();sheet.scrollTop=0;warna(sheet)}
sheet.addEventListener('click',e=>{if(e.target===sheet||e.target.closest('[data-x]'))sheet.close()});
sheet.addEventListener('close',()=>{rakam.batal();sheet.innerHTML='';warna()});

/* ---------- audio ---------- */
const URLQ=(s,a)=>`https://everyayah.com/data/${S.set.qari}/${p3(s)}${p3(a)}.mp3`;
const URLW=(s,a,w)=>`https://audio.qurancdn.com/wbw/${p3(s)}_${p3(a)}_${p3(w)}.mp3`;
const au=new Audio();au.preload='auto';let gil=0;
function main(url,laju=1){const g=++gil;return new Promise((ok,no)=>{au.onended=()=>g===gil&&ok();au.onerror=()=>g===gil&&no(new Error('audio'));au.src=url;au.playbackRate=laju;au.play().catch(e=>{if(g===gil&&e.name!=='AbortError')no(e)})})}
function senyap(){gil++;au.pause();window.speechSynthesis?.cancel()}
const gagal=()=>toast(navigator.onLine?'Audio tidak dapat dimainkan. Cuba sekali lagi.':'Audio perlukan sambungan internet.');
async function kata(s,a,w,n=1){hentiBaca();try{for(let i=0;i<n;i++)await main(URLW(s,a,w+i))}catch{gagal()}}
let suara;const cariSuara=()=>suara=window.speechSynthesis?.getVoices().find(v=>v.lang.toLowerCase().startsWith('ar'));
cariSuara();if(window.speechSynthesis)speechSynthesis.onvoiceschanged=cariSuara;
function sebut(t){if(!cariSuara())return toast('Telefon ini tiada suara Bahasa Arab. Guna contoh bacaan qari.');hentiBaca();const u=new SpeechSynthesisUtterance(t);u.voice=suara;u.lang=suara.lang;u.rate=.7;speechSynthesis.speak(u)}

/* pemain surah */
let baca=null;const tidur=ms=>new Promise(r=>setTimeout(r,ms));
function hentiBaca(){if(baca){baca.mati=true;baca=null}senyap();player.hidden=true;$$('.ay.on').forEach(x=>x.classList.remove('on'))}
async function mulaBaca(s,a,akhir){hentiBaca();const b=baca={s,a,akhir,jeda:false};
  try{for(;b.a<=b.akhir;b.a++)for(let i=0;i<S.set.ulang;i++){if(b.mati)return;b.i=i;lukisPemain();await main(URLQ(b.s,b.a),S.set.laju);if(b.mati)return;
    if(S.set.jeda){b.ikut=true;lukisPemain();await tidur(Math.min(30000,(au.duration||3)*1000/S.set.laju+800));b.ikut=false}}
    if(baca===b)hentiBaca()}
  catch{if(!b.mati){hentiBaca();gagal()}}}
function lukisPemain(){const b=baca;if(!b)return;player.hidden=false;
  player.innerHTML=`<div><span class="gel ${b.jeda||b.ikut?'diam':''}" aria-hidden="true"><i></i><i></i><i></i><i></i></span><div class="t"><b>Ayat ${b.a}</b>${S.set.ulang>1?` · ulangan ${b.i+1}/${S.set.ulang}`:''}<br><small>${b.ikut?'Giliran anda. Baca sekarang.':'Dengar bacaan qari'}</small></div><button data-p="jeda" aria-label="${b.jeda?'Sambung':'Jeda'}">${ic(b.jeda?'main':'jeda')}</button><button data-p="henti" aria-label="Berhenti">${ic('henti')}</button></div>`;
  $$('.ay').forEach(x=>x.classList.toggle('on',+x.dataset.a===b.a));
  if(!b.i&&!b.ikut&&!b.jeda)$(`.ay[data-a="${b.a}"]`)?.scrollIntoView({block:'center',behavior:'smooth'})}
player.addEventListener('click',e=>{const p=e.target.closest('[data-p]')?.dataset.p;if(!p||!baca)return;if(p==='henti')return hentiBaca();
  if(baca.ikut)return;baca.jeda=!baca.jeda;baca.jeda?au.pause():au.play();lukisPemain()});

/* rakaman: dalam memori sahaja, dipadam apabila helaian ditutup */
const rakam={async mula(){hentiBaca();if(!navigator.mediaDevices||!window.MediaRecorder)return toast('Pelayar ini tidak menyokong rakaman.');
    let st;try{st=await navigator.mediaDevices.getUserMedia({audio:true})}catch{return toast('Benarkan mikrofon dalam tetapan pelayar untuk merakam.')}
    if(!sheet.open){st.getTracks().forEach(t=>t.stop());return}
    this.buang();const m=this.m=new MediaRecorder(st),d=[];m.ondataavailable=e=>d.push(e.data);
    m.onstop=()=>{st.getTracks().forEach(t=>t.stop());if(this.m!==m)return;this.m=null;this.url=URL.createObjectURL(new Blob(d,{type:m.mimeType}));this.lukis()};m.start();this.lukis()},
  tamat(){this.m?.stop()},buang(){if(this.url){URL.revokeObjectURL(this.url);this.url=null}},
  batal(){const m=this.m;this.m=null;if(m&&m.state!=='inactive')m.stop();if(this.url){senyap();this.buang()}},
  lukis(){const r=$('#rk');if(!r)return;r.innerHTML=this.m?`<button class="btn alt wide rec" data-r="tamat">${ic('henti')} Tamat merakam</button>`:
    `<button class="btn alt ${this.url?'':'wide'}" data-r="mula">${ic('mic')} ${this.url?'Rakam semula':'Rakam bacaan saya'}</button>${this.url?`<button class="btn" data-r="banding">${ic('main')} Bandingkan dengan qari</button>`:''}`}};

/* ---------- warna tajwid tanpa memecahkan huruf bersambung ---------- */
const adaHL='highlights' in CSS;
function warna(){if(!adaHL)return;CSS.highlights.clear();const g={};
  $$('[data-r5]').forEach(el=>{const n=el.firstChild;if(!n)return;JSON.parse(el.dataset.r5).forEach(([b,e,c])=>{if(e>n.length)return;const r=new Range();r.setStart(n,b);r.setEnd(n,e);(g[c]??=[]).push(r)})});
  for(const c in g)if(c!=='iz')CSS.highlights.set(c,new Highlight(...g[c]))}
const teks=(t,r)=>`<span ${r?.length?`data-r5='${JSON.stringify(r)}'`:''}>${esc(t)}</span>`;

/* ---------- Belajar ---------- */
const PEL=TAHAP.flatMap(t=>t.p),LULUS=80,siap=id=>(S.done[id]||0)>=LULUS;
const H=Object.fromEntries(HURUF.map(x=>[x.h,x]));
async function hBelajar(){const nx=PEL.find(p=>!siap(p.id)),n=PEL.filter(p=>siap(p.id)).length;let i=0;
  app.innerHTML=`<div class="muka"><div class="top" style="margin-bottom:0"><h1 style="padding-left:10px">Mengaji</h1><span class="sp"></span><button data-tetap aria-label="Tetapan">${ic('gear')}</button></div>
  <a class="next" href="${nx?'#/pelajaran/'+nx.id:'#/surah/1'}"><div>${nx?(n?'Pelajaran seterusnya':'Mula di sini'):'Semua pelajaran selesai'}<b>${nx?nx.n:'Baca Al-Fatihah'}</b><span class="go">${nx?(n?'Sambung':'Mula belajar'):'Buka surah'}</span></div>${medal(nx?nx.ar:'ٱقۡرَأۡ')}</a>
  ${S.last?`<p><a href="#/surah/${S.last.s}/${S.last.a}">Sambung bacaan: ${esc(S.last.n)}, ayat ${S.last.a}</a></p>`:''}
  <p class="sub" style="margin-top:14px">${n} daripada ${PEL.length} pelajaran selesai</p><div class="bar"><i style="width:${n/PEL.length*100}%"></i></div></div>
  ${TAHAP.map((t,j)=>`<h2 class="tahap t${j+1}">${t.t}</h2><ul class="list t${j+1}">${t.p.map(p=>{i++;return `<li><a href="#/pelajaran/${p.id}"><span class="num ${siap(p.id)?'done':''}">${siap(p.id)?ic('ok'):i}</span><span class="t"><b>${p.n}</b>${S.done[p.id]!=null?`<small>Markah terbaik ${S.done[p.id]}%</small>`:''}</span><span class="ar">${p.ar}</span></a></li>`}).join('')}</ul>`).join('')}
  <p class="note">App ini membantu latihan harian, tetapi tidak menggantikan guru. Perdengarkan bacaan anda kepada ustaz atau ustazah untuk membetulkan sebutan.</p>`}
const bentuk=h=>PUTUS.includes(h)?[h,h==='ء'?null:'ـ'+h]:[h,h+'ـ','ـ'+h+'ـ','ـ'+h];
const suku=(h,l)=>({ar:(h==='ء'?(l.v==='i'?'إ':'أ'):h)+l.isi,r:(h==='ء'?'':H[h].r)+l.v,h});
async function hPelajaran(id){const l=PEL.find(p=>p.id===id);if(!l)return pergi('#/belajar');let isi='';
  if(l.jenis==='huruf')isi=`<div class="grid">${[...l.isi].map(h=>`<button class="tile" data-h="${h}"><span class="ar">${h}</span><small>${H[h].nama}</small></button>`).join('')}</div>`;
  if(l.jenis==='bentuk')isi=`<div class="grid">${[...l.isi].map(h=>`<button class="tile" data-h="${h}"><span class="ar">${bentuk(h)[PUTUS.includes(h)?1:2]||h}</span><small>${H[h].nama}</small></button>`).join('')}</div>`;
  if(l.jenis==='suku')isi=`<p><small>Tekan untuk dengar sebutan daripada suara telefon.</small></p><div class="grid">${HURUF.filter(x=>x.h!=='ا').map(x=>{const k=suku(x.h,l);return `<button class="tile" data-say="${k.ar}"><span class="ar">${k.ar}</span><small>${k.r}</small></button>`}).join('')}</div>`;
  if(l.jenis==='kata'){const d=(await muat('latihan')).kata[l.isi];isi=`<p><small>Baca dahulu, kemudian tekan untuk dengar bacaan qari.</small></p><div class="grid w">${d.slice(0,20).map(k=>`<button class="tile" data-w="${k[2]},${k[3]},${k[4]}"><span class="ar">${k[0]}</span><small>${k[1]}</small></button>`).join('')}</div>`}
  app.innerHTML=`<div class="muka"><div class="top"><a href="#/belajar">‹ Belajar</a></div><h1>${l.n}</h1><p>${l.k}</p></div>${isi}<a class="btn wide" href="#/kuiz/${id}">Mula kuiz</a><p class="sub" style="margin-top:10px"><small>10 soalan. Lulus dengan ${LULUS}%.</small></p>`}
async function helaiHuruf(h){const x=H[h],b=bentuk(h),nm=PUTUS.includes(h)?['Asal','Hujung']:['Asal','Awal','Tengah','Hujung'];const ex=((await muat('latihan').catch(()=>null))?.huruf[h]||[]).filter(Boolean);
  buka(`<h2>${x.nama}</h2>${medal(h,"besar")}<p>${x.cara}</p>${TEBAL.includes(h)?'<p class="sub">Huruf ini sentiasa dibaca tebal.</p>':''}
  <button class="btn alt wide" data-say="${x.tts}">Dengar nama huruf</button>
  <h2 style="margin-top:22px">Bentuk</h2><div class="forms" style="grid-template-columns:repeat(${b.filter(Boolean).length},1fr)">${b.map((f,i)=>f?`<div><div class="ar">${f}</div><small>${nm[i]}</small></div>`:'').join('')}</div>${PUTUS.includes(h)?'<p class="sub">Tidak bersambung dengan huruf selepasnya.</p>':''}
  <h2 style="margin-top:22px">Contoh dalam Al-Quran</h2><div class="row">${ex.map(e=>`<button class="btn alt ar" style="font-size:28px;line-height:1.6" data-w="${e[1]},${e[2]},${e[3]}">${e[0]}</button>`).join('')}</div>`)}

/* ---------- kuiz ---------- */
const pilihan=(betul,kolam,kunci)=>{const r=[betul],s=new Set([kunci(betul)]);for(const k of kolam){if(r.length===4)break;if(!s.has(kunci(k))){s.add(kunci(k));r.push(k)}}return acak(r)};
const mirip=h=>acak(MIRIP.filter(g=>g.includes(h)).flatMap(g=>[...g]).filter(x=>x!==h));
const sepuluh=a=>{let r=[];while(r.length<10)r=r.concat(acak(a));return r.slice(0,10)};
async function soalan(id){const l=PEL.find(p=>p.id===id);
  if(l){const jawabHuruf=(h,i,rupa)=>{const kol=[...mirip(h),...acak(HURUF.map(x=>x.h))];const op=pilihan(h,kol,x=>x);return i%2&&!rupa?{t:'Pilih huruf',rumi:H[h].nama,op:op.map(o=>({a:o,ok:o===h}))}:{t:'Apakah nama huruf ini?',ar:rupa||h,op:op.map(o=>({l:H[o].nama,ok:o===h})),n:`Jawapannya ${H[h].nama}.`}};
    if(l.jenis==='huruf')return sepuluh([...l.isi]).map((h,i)=>jawabHuruf(h,i));
    if(l.jenis==='bentuk')return sepuluh([...l.isi].filter(h=>!PUTUS.includes(h))).map((h,i)=>jawabHuruf(h,0,bentuk(h)[1+i%3]));
    if(l.jenis==='suku'){const B={a:'َ',i:'ِ',u:'ُ'};return sepuluh(HURUF.map(x=>x.h).filter(h=>h!=='ا')).map((h,i)=>{const k=suku(h,l);const lain=[...Object.keys(B).filter(v=>v!==l.v).map(v=>suku(h,{v,isi:B[v]})).slice(0,1+i%2),...[...mirip(h),...acak(HURUF.map(x=>x.h))].filter(x=>x!=='ا').map(x=>suku(x,l))];const op=pilihan(k,lain,x=>x.r);
      return i%2?{t:'Pilih tulisan yang betul',rumi:k.r,op:op.map(o=>({a:o.ar,ok:o===k}))}:{t:'Bagaimanakah ini dibaca?',ar:k.ar,op:op.map(o=>({l:o.r,ok:o===k})),n:`Dibaca “${k.r}”.`}})}
    const d=(await muat('latihan')).kata[l.isi];return sepuluh(d).map((k,i)=>{const op=pilihan(k,acak(d),x=>x[1]),w=[k[2],k[3],k[4]];return i%3===2&&navigator.onLine?{t:'Dengar, kemudian pilih perkataannya',dengar:w,op:op.map(o=>({a:o[0],ok:o===k})),w}:{t:'Bagaimanakah ini dibaca?',ar:k[0],kata:1,op:op.map(o=>({l:o[1],ok:o===k})),n:`Dibaca “${k[1]}”.`,w}})}
  const T=TAJWID.find(t=>'t-'+t.id===id&&t.h);if(!T)return null;const d=(await muat('latihan')).hukum;
  let ks=T.h.map(h=>h[0]);const pool=ks.flatMap(k=>acak(d[k]).slice(0,Math.ceil(10/ks.length)).map(x=>[k,x]));
  const lain=acak(['8','7','9','14','5','izhar','11'].filter(k=>!ks.includes(k)));
  return acak(pool).slice(0,10).map(([k,x])=>{const op=acak([k,...acak(ks.filter(z=>z!==k)),...lain].slice(0,ks.length===1?4:Math.min(4,Math.max(ks.length,3))));return {t:'Apakah hukum pada huruf yang bertanda?',ar:x[0],kata:1,tanda:[x[1],x[2]],op:op.map(o=>({l:HUKUM[o][0],ok:o===k})),n:T.h.find(h=>h[0]===k)[2],w:[x[3],x[4],x[5],x[6]]}})}
async function hKuiz(id){const q=await soalan(id);if(!q)return pergi('#/belajar');const taj=id.startsWith('t-'),balik=taj?'#/tajwid/'+id.slice(2):'#/pelajaran/'+id;let i=0,b=0;
  const lukis=()=>{const s=q[i];let sel=false;
    app.innerHTML=`<div class="muka kz"><div class="top"><a href="${balik}">‹ Keluar</a><span class="sp"></span><small style="padding-right:10px">${i+1} / 10</small></div><div class="bar"><i style="width:${i*10}%"></i></div></div><h2 style="text-align:center">${s.t}</h2>
    <div class="qz">${s.dengar?`<button class="btn" data-w="${s.dengar}" style="margin:28px 0">${ic('main')} Main audio</button>`:s.rumi?`<div class="rumi">${s.rumi}</div>`:`<div class="ar ${s.kata?'kata':''}">${s.tanda?teks(s.ar,[[...s.tanda,'md']]):s.ar}</div>`}</div>
    <div class="opts">${s.op.map((o,k)=>`<button class="${o.a?'a':''}" data-o="${k}">${o.a||o.l}</button>`).join('')}</div><div class="fb" aria-live="polite"></div>`;warna();
    $('.opts').onclick=e=>{const k=e.target.closest('[data-o]');if(!k||sel)return;sel=true;const ok=s.op[k.dataset.o].ok;if(ok){b++;percik(k)}$$('.opts button').forEach((x,j)=>{x.disabled=true;if(s.op[j].ok)x.classList.add('right')});if(!ok)k.classList.add('wrong');
      $('.fb').innerHTML=`<p><b>${ok?'Betul.':'Belum tepat.'}</b> ${s.n||''}</p><div class="row">${s.w&&!s.dengar?`<button class="btn alt" data-w="${s.w}">${ic('main')} Dengar</button>`:''}<button class="btn" id="lagi" style="flex:1">${i<9?'Seterusnya':'Lihat markah'}</button></div>`;
      $('#lagi').onclick=()=>{++i<10?lukis():tamat()};$('#lagi').focus({preventScroll:true});$('#lagi').scrollIntoView({block:'nearest'})}};
  const tamat=()=>{const m=b*10,lama=S.done[id]||0;S.done[id]=Math.max(m,lama);simpan();const ix=PEL.findIndex(p=>p.id===id),nx=PEL[ix+1],lulus=m>=LULUS;
    app.innerHTML=`<div class="qz" style="padding-top:60px"><div class="markah" aria-hidden="true">${Array.from({length:10},(_,j)=>`<i class="${j<b?'y':''}" style="--n:${j}"></i>`).join('')}</div><h1>${b} daripada 10 betul</h1><p class="sub">${lulus?'Lulus. Pelajaran ini selesai.':`Anda perlukan ${LULUS}% untuk lulus. Ulang kaji sebentar, kemudian cuba lagi.`}</p></div><div class="row" style="flex-direction:column;align-items:stretch">${lulus?`<a class="btn" href="${taj?'#/tajwid':nx?'#/pelajaran/'+nx.id:'#/surah/1'}">${taj?'Kembali ke Tajwid':nx?'Pelajaran seterusnya: '+nx.n:'Baca Al-Fatihah'}</a>`:''}<button class="btn ${lulus?'alt':''}" id="ul">Cuba lagi</button><a class="btn alt" href="${balik}">Ulang kaji</a></div>`;$('#ul').onclick=()=>hKuiz(id)};lukis()}

/* ---------- Surah ---------- */
const bersih=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
async function hSurah(){const d=await muat('surah');app.innerHTML=`<div class="muka"><h1>Surah</h1><p class="sub">Surah pendek di hujung Al-Quran sesuai untuk permulaan.</p></div><input type="search" placeholder="Cari nama atau nombor surah" aria-label="Cari surah"><div class="row" style="margin-bottom:14px"><button class="chip" data-ju="0">Semua</button><button class="chip" data-ju="1">Juz Amma</button></div><ul class="list pelangi"></ul>`;
  let ju=!S.last;const l=()=>{const q=bersih($('input').value);const r=d.map((x,i)=>[i+1,x]).filter(([n,x])=>(!ju||q||n===1||n>=78)&&(!q||String(n)===q||bersih(x[0]).includes(q)||bersih(x[1]).includes(q)));if(ju&&!q)r.splice(1,r.length,...r.slice(1).reverse());
    $$('[data-ju]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.ju===+ju));$('.list').innerHTML=r.map(([n,x])=>`<li><a href="#/surah/${n}"><span class="num">${n}</span><span class="t"><b>${esc(x[0])}</b><small>${esc(x[1])} · ${x[2]} ayat</small></span><span class="ar">${x[3]}</span></a></li>`).join('')||'<li style="padding:18px">Tiada surah yang sepadan.</li>'};l();$('input').oninput=l;$$('[data-ju]').forEach(b=>b.onclick=()=>{ju=b.dataset.ju==='1';l()})}
let R=null;
async function hBaca(n,a,hafal){n=+n;if(!(n>=1&&n<=114))return pergi('#/surah');const [d,ix]=await Promise.all([muat(n),muat('surah')]);const x=ix[n-1];R={n,d:d.a,x,hafal,mod:hafal?1:0};
  const cip=(k,l,on)=>`<button class="chip" data-c="${k}" ${on==null?'':`aria-pressed="${on}"`}>${l}</button>`;
  app.innerHTML=`<div class="muka"><div class="top"><a href="#/${hafal?'hafazan':'surah'}">‹ ${hafal?'Hafazan':'Surah'}</a><span class="sp"></span><button data-tetap aria-label="Tetapan bacaan">${ic('gear')}</button></div>
  <div class="sh"><div class="ar">${x[3]}</div><b>${esc(x[0])}</b><br><small>${esc(x[1])} · ${x[2]} ayat · ${x[4]==='makki'?'Makkiyah':'Madaniyah'}</small></div></div>
  <div class="ctl">${cip('main','Main semua')}${hafal?cip('m0','Tunjuk',false)+cip('m1','Kata pertama',true)+cip('m2','Sembunyi',false):cip('tajwid','Warna tajwid',S.set.tajwid)+cip('ms','Terjemahan',S.set.ms)}</div>
  <div class="leg"></div><div class="lembar">${n!==1&&n!==9?'<div class="ar basm">بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</div>':''}<div id="ay"></div></div><div class="row" style="justify-content:space-between;margin-top:20px">${n>1?`<a class="btn alt" href="#/${hafal?'hafal':'surah'}/${n-1}">‹ ${esc(ix[n-2][0])}</a>`:'<span></span>'}${n<114?`<a class="btn alt" href="#/${hafal?'hafal':'surah'}/${n+1}">${esc(ix[n][0])} ›</a>`:''}</div>`;
  lukisAyat();if(a)requestAnimationFrame(()=>$(`.ay[data-a="${a}"]`)?.scrollIntoView({block:'start'}));
  if(!hafal){S.last={s:n,a:+a||1,n:x[0]};simpan();const io=new IntersectionObserver(es=>{if(R?.n!==n)return io.disconnect();const v=es.filter(e=>e.isIntersecting);if(v.length&&scrollY>80){S.last={s:n,a:+v[0].target.dataset.a,n:x[0]};simpan()}},{rootMargin:'-30% 0px -60%'});$$('.ay').forEach(e=>io.observe(e))}}
const jul=v=>v.r.map(([b,e,r])=>[b,e,HUKUM[r][1]]);
function lukisAyat(){const {n,d,hafal,mod}=R,w=S.set.tajwid&&!hafal;
  $('.leg').innerHTML=w?(adaHL?PETUNJUK.map(([c,l])=>`<span><i style="background:var(--${c})"></i>${l}</span>`).join(''):'Pelayar ini belum menyokong warna tajwid. Kemas kini pelayar anda. Tekan ayat untuk melihat senarai hukumnya.'):hafal?'Tekan ayat yang dikaburkan untuk menyemaknya.':'';
  $('#ay').innerHTML=d.map((v,i)=>{const a=i+1,no=`<span class="no"> ${an(a)}</span>`;let t;
    if(mod===2)t=`<span class="hid">${esc(v.t)}</span>`;else if(mod===1){const k=v.t.startsWith('۞ ')?v.t.indexOf(' ',2):v.t.indexOf(' ');t=k<0?`<span class="hid">${esc(v.t)}</span>`:`${esc(v.t.slice(0,k))} <span class="hid">${esc(v.t.slice(k+1))}</span>`}else t=teks(v.t,w&&jul(v));
    const m=S.mem[n+':'+a];return `<div class="ay" data-a="${a}"><p class="ar">${t}${no}</p>${S.set.ms&&!hafal?`<p class="tr">${esc(v.m)}</p>`:''}<div class="mt"><span>${n}:${a}</span>${m?`<span style="color:var(--ok)">Hafal</span>`:''}<span class="sp"></span><button data-main="${a}" aria-label="Main ayat ${a}">${ic('main')}</button><button data-lagi="${a}" aria-label="Pilihan ayat ${a}">${ic('lagi')}</button></div></div>`}).join('');
  warna();if(baca?.s===n)$(`.ay[data-a="${baca.a}"]`)?.classList.add('on')}
function helaiAyat(a){const {n,x,d}=R,v=d[a-1],h=[...new Map(v.r.filter(r=>r[2]!==0&&r[2]!==2&&(r[2]!==4||v.t.indexOf(' ',r[1])<0)).map(([b,e,r])=>{const s=v.t.lastIndexOf(' ',b)+1;let z=v.t.indexOf(' ',e);if(z<0)z=v.t.length;return [r+v.t.slice(s,z),[r,v.t.slice(s,z),b-s,e-s]]})).values()],hf=S.mem[n+':'+a];
  R.a=a;buka(`<h2>${esc(x[0])}, ayat ${a}</h2><p class="ar" style="font-size:var(--q);text-align:right">${teks(v.t,jul(v))}</p><p class="sub">${esc(v.m)}</p>
  <div class="row" style="margin-bottom:10px"><button class="btn" data-ay="satu" style="flex:1">${ic('main')} Dengar ayat</button><button class="btn alt" data-ay="sini" style="flex:1">Main dari sini</button></div><div class="row" id="rk"></div>
  <p class="sub" style="margin-top:8px"><small>Rakaman kekal pada peranti ini dan dipadam apabila anda menutup paparan ini.</small></p>
  <button class="btn alt wide" data-ay="hafal">${hf?'Buang tanda hafal':'Tandakan sudah hafal'}</button>
  ${h.length?`<h2 style="margin-top:22px">Tajwid dalam ayat ini</h2><ul class="list">${h.map(([r,t,b,e])=>`<li class="ex"><span>${HUKUM[r][0]}</span><span class="ar">${teks(t,[[b,e,HUKUM[r][1]]])}</span></li>`).join('')}</ul>`:''}`);rakam.lukis()}

/* ---------- Tajwid ---------- */
function hTajwid(){app.innerHTML=`<div class="muka"><h1>Tajwid</h1><p class="sub">Setiap hukum disertakan dengan contoh daripada Juz Amma dan bacaan qari.</p></div><ul class="list pelangi" style="margin-top:16px">${TAJWID.map((t,i)=>`<li><a href="#/tajwid/${t.id}"><span class="num ${siap('t-'+t.id)?'done':''}">${siap('t-'+t.id)?ic('ok'):i+1}</span><span class="t"><b>${t.n}</b><small>${t.s}</small></span><span class="ar">${t.ar}</span></a></li>`).join('')}</ul>`}
async function hHukum(id){const t=TAJWID.find(x=>x.id===id);if(!t)return pergi('#/tajwid');const d=(await muat('latihan')).hukum;
  const cth=k=>{const w=HUKUM[k][1];return d[k].slice(0,5).map(x=>`<li><button class="ex" data-w="${x[3]},${x[4]},${x[5]},${x[6]}" aria-label="Dengar contoh dari surah ${x[3]} ayat ${x[4]}">${ic('main')}<small>${x[3]}:${x[4]}</small><span class="ar">${teks(x[0],[[x[1],x[2],w==='iz'||w==='si'?'md':w]])}</span></button></li>`).join('')};
  app.innerHTML=`<div class="muka"><div class="top"><a href="#/tajwid">‹ Tajwid</a></div><h1>${t.n}</h1><p>${t.k}</p></div>${t.w?`<ul class="list">${t.w.map(w=>`<li class="ex"><span class="ar" style="flex:none;width:56px;text-align:center;font-size:36px">${w[0]}</span><span><b>${w[1]}</b><br>${w[2]}</span></li>`).join('')}</ul>`:t.h.map(h=>`<h2>${HUKUM[h[0]][0]}</h2><p>${h[2]}</p>${h[1]?`<p class="letters ar">${h[1]}</p>`:""}<ul class="list">${cth(h[0])}</ul>`).join('')+`<a class="btn wide" style="margin-top:26px" href="#/kuiz/t-${id}">Mula kuiz</a>`}`;warna()}

/* ---------- Hafazan ---------- */
const JARAK=[1,3,7,14,30,60],perlu=m=>Date.now()-m.d>JARAK[Math.min(m.l,5)]*864e5;
async function hHafazan(){const d=await muat('surah'),k=Object.entries(S.mem),ul={},hf={};k.forEach(([x,m])=>{const s=+x.split(':')[0];hf[s]=(hf[s]||0)+1;if(perlu(m))ul[s]=(ul[s]||0)+1});
  const it=(n,s)=>`<li><a href="#/hafal/${n}"><span class="num ${hf[n]===d[n-1][2]?'done':''}">${hf[n]===d[n-1][2]?ic('ok'):n}</span><span class="t"><b>${esc(d[n-1][0])}</b><small>${s}</small></span><span class="ar">${d[n-1][3]}</span></a></li>`;
  const u=Object.keys(ul).map(Number),sn=[1,...Array.from({length:37},(_,i)=>114-i)],luar=Object.keys(hf).map(Number).filter(n=>!sn.includes(n));
  app.innerHTML=`<div class="muka"><h1>Hafazan</h1><p class="sub">${k.length?`${k.length} ayat sudah dihafal.`:'Pilih satu surah. Dengar berulang kali, kaburkan teks, kemudian tandakan ayat yang sudah dihafal.'}</p></div>${u.length?`<h2>Perlu diulang hari ini</h2><ul class="list">${u.map(n=>it(n,ul[n]+' ayat')).join('')}</ul>`:''}<h2>Surah</h2><ul class="list pelangi">${[...luar,...sn].map(n=>it(n,hf[n]?`${hf[n]} daripada ${d[n-1][2]} ayat dihafal`:`${d[n-1][2]} ayat`)).join('')}</ul><p class="note">Untuk menghafal surah lain, buka surah itu dan tandakan ayatnya sebagai hafal. Surah itu akan muncul di sini.</p>`}
function lukisUlang(){if(!R?.hafal)return;const l=R.d.map((_,i)=>S.mem[R.n+':'+(i+1)]).filter(m=>m&&perlu(m));if(l.length)$('.leg').innerHTML+=`<div class="note" style="width:100%;margin:6px 0"><p>${l.length} ayat perlu diulang. Baca tanpa melihat, kemudian semak.</p><div class="row"><button class="btn" data-ul="1">Masih ingat</button><button class="btn alt" data-ul="0">Lupa sebahagian</button></div></div>`}

/* ---------- Tetapan ---------- */
function tetapan(){const s=S.set,sel=(k,l,o)=>`<label class="fld">${l}<select data-s="${k}">${o.map(([v,t])=>`<option value="${v}" ${String(s[k])===String(v)?'selected':''}>${t}</option>`).join('')}</select></label>`;
  buka(`<h2>Tetapan</h2>${sel('qari','Qari',QARI)}${sel('ulang','Ulang setiap ayat',[[1,'1 kali'],[3,'3 kali'],[5,'5 kali'],[10,'10 kali']])}${sel('jeda','Jeda untuk ikut baca',[[false,'Tidak'],[true,'Ya']])}${sel('laju','Kelajuan',[[.75,'0.75x'],[1,'Biasa'],[1.25,'1.25x']])}<label class="fld">Saiz tulisan Arab<input type="range" min="24" max="52" step="2" value="${s.q}" data-s="q"></label><p class="ar" style="font-size:var(--q);text-align:center;margin:8px 0">رَبِّ زِدۡنِي عِلۡمࣰا</p>${sel('tema','Paparan',[['','Ikut telefon'],['light','Cerah'],['dark','Gelap']])}
  <h2 style="margin-top:24px">Sumber</h2><p><small>Teks: Mushaf Hafs, Kompleks Percetakan Al-Quran Raja Fahd, melalui dataset quran-text (CC BY 4.0). Tanda tajwid: Quran.com. Terjemahan: Abdullah Muhammad Basmeih, melalui Tanzil.net. Audio ayat: EveryAyah.com. Audio perkataan: Quran.com.</small></p><p><small>Kemajuan disimpan pada peranti ini sahaja.</small></p>`)}
sheet.addEventListener('input',e=>{const k=e.target.dataset.s;if(!k)return;let v=e.target.value;if(['ulang','laju','q'].includes(k))v=+v;if(k==='jeda')v=v==='true';S.set[k]=v;simpan();guna()});

/* ---------- klik ---------- */
document.addEventListener('click',e=>{const f=s=>e.target.closest(s);let b;
  if(b=f('[data-w]')){const [s,a,w,n]=b.dataset.w.split(',').map(Number);return kata(s,a,w,n||1)}
  if(b=f('[data-say]'))return sebut(b.dataset.say);
  if(b=f('[data-h]'))return helaiHuruf(b.dataset.h);
  if(f('[data-tetap]'))return tetapan();
  if(b=f('[data-r]')){const r=b.dataset.r;if(r==='mula')rakam.mula();else if(r==='tamat')rakam.tamat();else (async()=>{hentiBaca();const u=rakam.url;try{await main(URLQ(R.n,R.a))}catch{gagal()}if(u&&u===rakam.url)main(u).catch(()=>{})})();return}
  if(b=f('[data-ay]')){const k=b.dataset.ay,a=R.a;if(k==='hafal'){const i=R.n+':'+a;S.mem[i]?delete S.mem[i]:S.mem[i]={d:Date.now(),l:0};simpan();sheet.close();lukisAyat();lukisUlang();return}sheet.close();return void mulaBaca(R.n,a,k==='satu'?a:R.d.length)}
  if(b=f('[data-ul]')){R.d.forEach((_,i)=>{const m=S.mem[R.n+':'+(i+1)];if(m&&perlu(m)){m.l=b.dataset.ul==='1'?m.l+1:0;m.d=Date.now()}});simpan();lukisAyat();return toast('Jadual ulang kaji dikemas kini.')}
  if(b=f('[data-c]')){const c=b.dataset.c;if(c==='main')return void mulaBaca(R.n,1,R.d.length);if(c[0]==='m'&&c.length===2&&c!=='ms'){R.mod=+c[1];$$('[data-c^=m]').forEach(x=>x.dataset.c!=='main'&&x.setAttribute('aria-pressed',x===b))}else{S.set[c]=!S.set[c];simpan();b.setAttribute('aria-pressed',S.set[c])}lukisAyat();return lukisUlang()}
  if(b=f('[data-main]'))return void mulaBaca(R.n,+b.dataset.main,+b.dataset.main);
  if(b=f('[data-lagi]'))return helaiAyat(+b.dataset.lagi);
  if(b=f('.ay')){const h=$('.hid',b);if(h)return h.classList.remove('hid');if(!R.hafal)helaiAyat(+b.dataset.a)}});

/* ---------- laluan ---------- */
const pergi=h=>{location.replace(h)};let giliran=0;
async function laluan(){const g=++giliran;hentiBaca();if(sheet.open)sheet.close();R=null;const [,k='belajar',a,b]=(location.hash||'#/belajar').split('/');
  const tab={pelajaran:'belajar',kuiz:a?.startsWith('t-')?'tajwid':'belajar',hafal:'hafazan'}[k]||k;$$('#tabs a').forEach(t=>t.dataset.t===tab?t.setAttribute('aria-current','page'):t.removeAttribute('aria-current'));
  scrollTo(0,0);
  try{await ({belajar:hBelajar,pelajaran:()=>hPelajaran(a),kuiz:()=>hKuiz(a),surah:()=>a?hBaca(a,b):hSurah(),hafal:()=>hBaca(a,b,true),tajwid:()=>a?hHukum(a):hTajwid(),hafazan:hHafazan}[k]||hBelajar)();if(g===giliran){susun();lukisUlang();if(!R)warna()}}
  catch(e){console.error(e);if(g===giliran){app.innerHTML='<h1>Tidak dapat dimuatkan</h1><p>Semak sambungan internet, kemudian cuba lagi.</p><button class="btn" id="cb">Cuba lagi</button>';$('#cb').onclick=laluan}}}
addEventListener('hashchange',laluan);laluan();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(r=>setTimeout(()=>r.active.postMessage('simpan-semua'),4000)).catch(()=>{});
