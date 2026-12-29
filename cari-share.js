/* Carian dan button Share untuk CoRent, CoHome dan CoLand.
   Sumber asal: alat-website/cari-share.js. Edit di situ, kemudian jalankan alat-website/bina.js. */
(()=>{
const css=`
.cari{position:relative;padding:12px 0 0}
.cari input{width:100%;min-height:48px;font:inherit;font-size:16px;border:1px solid var(--line);border-radius:999px;background:var(--card);color:var(--ink);padding:0 52px 0 46px;-webkit-appearance:none;appearance:none}
.cari input::-webkit-search-cancel-button{display:none}
.cari input::placeholder{color:var(--mut);opacity:1}
.cari svg{position:absolute;left:17px;top:27px;width:18px;height:18px;color:var(--mut);pointer-events:none}
.cari button{position:absolute;right:4px;top:16px;width:40px;height:40px;border:0;border-radius:50%;background:none;color:var(--mut);font-size:22px;line-height:1;cursor:pointer}
.kongsi{display:flex;align-items:center;justify-content:center;gap:8px;min-height:44px;border:1px solid var(--line);border-radius:12px;background:none;color:var(--ink);font-weight:600;cursor:pointer}
.kongsi:hover{border-color:var(--brand)}
.kongsi svg{width:17px;height:17px}
.ks textarea{display:block;width:100%;min-height:172px;font:inherit;font-size:16px;line-height:1.5;border:1px solid var(--line);border-radius:12px;background:var(--bg);color:var(--ink);padding:12px;resize:vertical}
.ks .lagi{border:0;background:none;color:var(--brand);font-weight:600;padding:0;min-height:44px;cursor:pointer}
.ks .ba{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.ks .ba>*{display:flex;align-items:center;justify-content:center;min-height:48px;padding:0 10px;border:1px solid var(--line);border-radius:12px;background:var(--chip);color:var(--ink);font-weight:600;text-align:center;text-decoration:none;cursor:pointer}
.ks .ba .u{grid-column:1/-1;background:var(--brand);border-color:var(--brand);color:#fff}
.ks .ba [hidden]{display:none}
.ks .st{min-height:22px;margin:12px 0 0;font-size:14px;color:var(--mut)}`;
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:css}));

/* ---------- Carian ---------- */
const SAMA=[[/\b(kondo|condo|condominium)\b/g,'kondominium'],[/\b(apt|pangsapuri|apartmen)\b/g,'apartment'],[/\bterrace\b/g,'teres'],
 [/\b(bungalow|bangalow|bunglow)\b/g,'banglo'],[/\bpj\b/g,'petaling jaya'],[/\bkl\b/g,'kuala lumpur'],[/\b(n9|n sembilan)\b/g,'negeri sembilan'],
 [/\b(sek|section|seksen|sec)\b/g,'seksyen'],[/\b(partial|partially)\b/g,'partly'],[/\b(swimming pool|pool)\b/g,'kolam renang'],[/\bfull furnish/g,'fully furnish'],[/\bsemi ?d\b/g,'semid']];
const norm=s=>SAMA.reduce((a,[r,v])=>a.replace(r,v),String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/(\d),(?=\d{3})/g,'$1').replace(/semi-d/g,'semid').replace(/[^a-z0-9.]+/g,' ').replace(/\.(?!\d)/g,' ').replace(/\s+/g,' ').trim());
const HENTI=new Set('rumah sewa disewa jual dijual beli untuk dekat di kat nak cari area kawasan unit yang ada dan dengan ke sebulan bulan harga bajet budget rm saya tanah'.split(' '));
const beza=(a,b)=>{let o,p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])c[j]=Math.min(c[j],o[j-2]+1)}o=p;p=c}return p[b.length]};   // huruf tertukar dikira satu silap
const rm=n=>'RM'+n.toLocaleString('en-MY');
/* o: teks(x) = perkataan yang boleh dicari, min = nombor sebesar ini dikira bajet */
function carian(list,o){
 const teks=new Map(list.map(x=>[x,' '+norm([x.c,o.teks(x),/teres|semi|banglo|townhouse/i.test(x.type||'')?'landed':''].join(' '))+' ']));
 const kosa=new Set([...teks.values()].flatMap(t=>t.trim().split(' ')));
 const awal=w=>{for(const k of kosa)if(k.startsWith(w))return true;return false};
 const betul=w=>{
  if(w.length<5||/\d/.test(w)||awal(w))return w;
  let b=w,d=w.length>7?3:2;
  for(const k of kosa){if(Math.abs(k.length-w.length)>2)continue;const n=beza(w,k);if(n<d){d=n;b=k}}
  return b;
 };
 return q=>{
  let s=' '+norm(q)+' ',hi=Infinity,lo=0,bd=0,sq=0;const nota=[];
  s=s.replace(/ (\d+(?:\.\d+)?) ?(k|ribu|juta) /g,(_,n,u)=>` ${Math.round(n*(u==='juta'?1e6:1e3))} `).replace(/ rm ?(\d)/g,' rm $1');
  s=s.replace(/ (\d) ?(?:bilik|room|rooms|bedroom|bed)(?! air) /g,(_,n)=>{bd=+n;return ' '}).replace(/ bilik (\d) /g,(_,n)=>{bd=+n;return ' '});
  s=s.replace(/ (\d+(?:\.\d+)?) ?(sqft|kaki|ekar) /g,(_,n,u)=>{sq=n*(u==='ekar'?43560:1);nota.push(`${n} ${u} ke atas`);return ' '});
  s=s.replace(/ (?:atas|lebih|minimum|min) (?:dari |daripada )?(?:rm )?(\d+) /g,(_,n)=>{lo=+n;return ' '});
  s=s.replace(/ (?:bawah|kurang|under|max|maksimum) (?:dari |daripada )?(?:rm )?(\d+) /g,(_,n)=>{hi=+n;return ' '});
  s=s.replace(/ rm (\d+)(?= )/g,(_,n)=>{hi=+n;return ' '});
  const frasa=[];s=s.replace(/ (seksyen|presint|fasa|tingkat|puchong|cyber) (\d+)(?= )/g,(_,a,n)=>{frasa.push(` ${a} ${n} `);return ' '});
  const w=s.trim().split(' ').filter(t=>t&&!HENTI.has(t)&&!(/^\d+$/.test(t)&&+t>=o.min&&(hi=+t))).map(betul);
  if(bd)nota.push(`${bd} bilik`);
  if(hi<Infinity)nota.push(`hingga ${rm(hi)}`);
  if(lo)nota.push(`dari ${rm(lo)}`);
  const f=x=>{const t=teks.get(x);return x.p<=hi&&x.p>=lo&&(!bd||x.b===bd)&&(!sq||x.sq>=sq)&&frasa.every(k=>t.includes(k))&&w.every(k=>/^\d+$/.test(k)?t.includes(` ${k} `):t.includes(' '+k))};
  f.nota=nota.join(', ');
  return f;
 };
}
/* Pasang kotak search di atas `tempat`. Pulangkan {lulus(x), nota, kosong(), nilai} */
const IK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/></svg>';
function pasangCari({tempat,list,teks,min,contoh,draw}){
 tempat.insertAdjacentHTML('beforebegin',`<div class="cari" role="search">${IK}<input id="cari" type="search" enterkeyhint="search" autocomplete="off" aria-label="Cari listing" placeholder="${contoh}"><button type="button" aria-label="Kosongkan carian" hidden>×</button></div>`);
 const k=tempat.previousElementSibling,i=k.querySelector('input'),b=k.querySelector('button'),buat=carian(list,{teks,min});
 const a={nilai:'',nota:'',lulus:()=>true,kosong(){i.value='';guna()}};
 function guna(){a.nilai=i.value.trim();b.hidden=!i.value;const f=a.nilai?buat(a.nilai):()=>true;a.lulus=f;a.nota=f.nota||''}
 const atas=()=>{const m=document.querySelector('main'),n=k.closest('.filters');if(m&&n&&m.getBoundingClientRect().top<0)scrollTo({top:scrollY+m.getBoundingClientRect().top-n.offsetHeight})};
 let t;
 i.addEventListener('input',()=>{clearTimeout(t);t=setTimeout(()=>{guna();draw();atas()},160)});
 i.addEventListener('keydown',e=>{if(e.key==='Enter'){clearTimeout(t);guna();draw();i.blur();atas()}});
 b.addEventListener('click',()=>{a.kosong();draw();i.focus()});
 const q=new URLSearchParams(location.search).get('q');
 if(q){i.value=q.slice(0,80);guna();addEventListener('load',()=>document.querySelector('.filters').nextElementSibling.scrollIntoView&&scrollTo({top:document.querySelector('.filters').offsetTop}),{once:true})}
 a.tiada=n=>/^[rpst]\d{3}$/i.test(a.nilai)&&!list.some(x=>x.c===a.nilai.toUpperCase())?`${a.nilai.toUpperCase()} dah tiada dalam senarai. Kosongkan carian untuk tengok ${n} lain.`:'';
 return a;
}

/* ---------- Kiraan pelawat tanpa nama ----------
   ID rawak pada phone sahaja. Tiada nama, telefon, IP atau isi borang. Tidak dikira semasa draf (localhost). */
const API='https://script.google.com/macros/s/AKfycbz7xuoF_mdkcUyusSppD6Mj0VgjLZ7i5XkJ74EHXK8G18FfG6UWfJjGFVajM2YR2bh8/exec';
const DRAF=/^(localhost|127\.0\.0\.1)?$/.test(location.hostname),par=new URLSearchParams(location.search);
const rawak=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
/* Sumber: tanda pada link Share (?s=threads), utm_source, kemudian laman asal */
const sumber=(()=>{
 const u=par.get('s')||par.get('utm_source');if(u)return u.replace(/[^\w.-]/g,'').slice(0,40).toLowerCase();
 let h='';try{h=document.referrer?new URL(document.referrer).hostname.replace(/^(www|m|l|lm|out)\./,''):''}catch{}
 return !h||h===location.hostname?'Terus':((h.match(/facebook|instagram|threads|tiktok|google|whatsapp|telegram|youtube/)||[])[0]||h.slice(0,40));
})();
function kira(laman){
 let id;try{id=localStorage.getItem(laman+'-p')||rawak();localStorage.setItem(laman+'-p',id)}catch{id=rawak()}
 const sesi=rawak(),pernah=new Set();let g=[];
 const hantar=()=>{if(g.length)navigator.sendBeacon(API,JSON.stringify({a:'ev',w:laman,p:id,s:sesi,r:sumber,m:matchMedia('(pointer:coarse)').matches?1:0,e:g.splice(0,40)}))};
 const catat=(a,k='')=>{if(DRAF||pernah.has(a+k))return;pernah.add(a+k);g.push([a,k])};
 setInterval(hantar,20000);addEventListener('pagehide',hantar);document.addEventListener('visibilitychange',()=>{if(document.hidden)hantar()});
 const t=new IntersectionObserver(v=>v.forEach(e=>{clearTimeout(e.target.tm);if(e.isIntersecting)e.target.tm=setTimeout(()=>catat('lihat',e.target.closest('.card')?.id),1500)}),{threshold:.7});
 const pantau=()=>{t.disconnect();document.querySelectorAll('.card .ph').forEach(p=>t.observe(p))};
 new MutationObserver(pantau).observe(document.getElementById('list'),{childList:true});pantau();
 catat('lawat',/^[rpst]\d{3}$/i.test(par.get('q')||'')?par.get('q').toUpperCase():'');
 return catat;
}
/* Status unit CoRent dari semakan harian. Gagal = website guna status dalam fail. */
const statusCorent=()=>fetch(API,{method:'POST',body:'{"a":"corentStatus"}'}).then(r=>r.json()).then(j=>j.ok?j.data:{}).catch(()=>({}));

/* ---------- Share ---------- */
const IS='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3m0 0L7.5 7.5M12 3l4.5 4.5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';
const butang=c=>`<button class="kongsi" type="button" data-kongsi="${c}">${IS} Share ${c}</button>`;
const jpeg=src=>new Promise((ok,no)=>{const m=new Image();m.onload=()=>{const c=document.createElement('canvas');c.width=m.naturalWidth;c.height=m.naturalHeight;c.getContext('2d').drawImage(m,0,0);c.toBlob(b=>b?ok(b):no(),'image/jpeg',.9)};m.onerror=no;m.src=src});
/* o: asal = alamat live, cari(kod) = listing, ayat(x) = pilihan ayat, gambar(x) = senarai fail */
function pasangShare(o){
 const d=document.createElement('dialog');
 d.className='ap ks';d.setAttribute('aria-labelledby','kst');
 d.innerHTML=`<div class="aph"><div><h2 id="kst"></h2><p></p></div><button class="x" type="button" aria-label="Tutup">×</button></div>
 <div class="apb"><textarea aria-label="Ayat untuk share"></textarea><button class="lagi" type="button">Tukar ayat</button>
 <div class="ba"><a class="u" data-t target="_blank" rel="noopener">Post ke Threads</a><button type="button" data-g hidden>Share dengan gambar</button><a data-w target="_blank" rel="noopener">WhatsApp</a><button type="button" data-a>Salin ayat + link</button><button type="button" data-l>Salin link</button></div>
 <p class="st" aria-live="polite"></p></div>`;
 document.body.appendChild(d);
 const $=s=>d.querySelector(s),ta=$('textarea'),st=$('.st');
 const asal=/^(localhost|127\.0\.0\.1)?$/.test(location.hostname)?o.asal:location.origin;
 let kod='',link='',ay=[],n=0,fail=[],giliran=0;
 const penuh=()=>`${ta.value.trim()}\n\n${link}?s=share`;
 const kemas=()=>{$('[data-t]').href=`https://www.threads.net/intent/post?text=${encodeURIComponent(ta.value.trim())}&url=${encodeURIComponent(link+'?s=threads')}`;$('[data-w]').href=`https://wa.me/?text=${encodeURIComponent(`${ta.value.trim()}\n\n${link}?s=whatsapp`)}`};
 const salin=async(s,m)=>{
  try{await navigator.clipboard.writeText(s)}
  catch{const e=Object.assign(document.createElement('textarea'),{value:s});d.appendChild(e);e.select();const ok=document.execCommand('copy');e.remove();if(!ok){st.textContent='Tak dapat salin. Tekan lama pada ayat untuk salin sendiri.';return}}
  st.textContent=m;
 };
 async function buka(x){
  const g=++giliran;
  link=`${asal}/p/${x.c}`;ay=o.ayat(x);n=0;fail=[];ta.value=ay[0];st.textContent='';
  $('h2').textContent=`Share ${x.c}`;$('.aph p').textContent=x.t;$('.lagi').hidden=ay.length<2;$('[data-g]').hidden=true;
  kod=x.c;kemas();d.showModal();d.scrollTop=0;
  if(!navigator.canShare)return;
  // Gambar disediakan awal supaya menu share terus keluar bila ditekan
  const r=(await Promise.allSettled(o.gambar(x).slice(0,4).map(jpeg))).filter(q=>q.value).map((q,i)=>new File([q.value],`${x.c}-${i+1}.jpg`,{type:'image/jpeg'}));
  if(g!==giliran||!r.length||!navigator.canShare({files:r}))return;
  fail=r;$('[data-g]').hidden=false;
 }
 ta.addEventListener('input',kemas);
 $('.lagi').onclick=()=>{ta.value=ay[n=(n+1)%ay.length];kemas()};
 $('[data-a]').onclick=()=>salin(penuh(),'Ayat dan link dah disalin.');
 $('[data-l]').onclick=()=>salin(link+'?s=share','Link dah disalin.');
 $('[data-g]').onclick=()=>{
  salin(penuh(),'Ayat dah disalin. Kalau ayat tak keluar dalam app, paste sahaja.');
  navigator.share({files:fail,text:penuh()}).catch(()=>{});
 };
 $('.ba').addEventListener('click',()=>o.catat&&o.catat('share',kod));
 $('.x').onclick=()=>d.close();
 d.addEventListener('click',e=>{if(e.target===d)d.close()});
 document.addEventListener('click',e=>{const b=e.target.closest('[data-kongsi]');if(b)buka(o.cari(b.dataset.kongsi))});
}
window.Kit={pasangCari,pasangShare,butang,carian,kira,sumber,statusCorent};
})();
