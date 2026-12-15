import {db,games,counts,esc,app,settings,err,modal,ask} from './common.js?v=5';
let game='FC',s,visible=1;
const field=(name,label,extra='')=>`<label>${label}<input name="${name}" required maxlength="150" ${extra}></label>`;
const ranks=['ACP','SUPT','DSP','ASP','INSP','SM','SI','SJN','KPL','L/KPL','KONST','PB','AWAM','LAIN-LAIN'];
const rankField=i=>`<label>PANGKAT<select name="rank${i}" required><option value="">Pilih pangkat</option>${ranks.map(r=>`<option>${r}</option>`).join('')}</select></label>`;
function player(i){return `<fieldset><legend>${counts[game]===1?'MAKLUMAT PESERTA':i===0?'PEMAIN 1 – KETUA KUMPULAN':['PUBG','ML'].includes(game)&&i===counts[game]-1?'PEMAIN SIMPANAN':'PEMAIN '+(i+1)}</legend>${field('name'+i,'NAMA PENUH')}<div class="grid">${field('body'+i,'NO. BADAN / NO. KAKITANGAN')}${rankField(i)}</div>${field('unit'+i,'BAHAGIAN / CAWANGAN / UNIT')}${i===0?field('phone','NO. TELEFON','type="tel" inputmode="numeric" pattern="[0-9]{7,15}" title="Masukkan 7 hingga 15 angka"'):''}${field('gid'+i,'GAME ID / USERNAME')}</fieldset>`}
function render(){app.innerHTML=`<section class="panel"><h2>PILIH KATEGORI PERMAINAN</h2><div class="grid">${Object.entries(games).map(([k,v])=>`<button class="game ${k===game?'active':''}" data-game="${k}"><img src="${k}.png?v=51" alt="${esc(v)}" onerror="this.onerror=null;this.src='${k==='FC_DUO'?'FC':k}.svg'"><span>${v}</span><small>${counts[k]} pemain${['PUBG','ML'].includes(k)?' termasuk simpanan':''}</small></button>`).join('')}</div></section><section class="panel"><h2>${games[game]}</h2><p class="muted">${s.open?'Pendaftaran dibuka.':'Pendaftaran ditutup.'} Kuota: ${s.quotas[game]??'Tiada had'}</p><form id="reg">${counts[game]>1?field('team','NAMA KUMPULAN'):''}<div id="players">${player(0)}</div>${counts[game]>1?'<div id="player-count"></div><button type="button" id="add-player">+ TAMBAH PEMAIN</button> <button type="button" id="remove-player">BUANG PEMAIN TERAKHIR</button>':''}<label><input type="checkbox" required> Saya warga IPD KLIA, mengesahkan maklumat adalah benar dan bersetuju mematuhi peraturan kejohanan. Maklumat digunakan oleh urusetia untuk pengurusan kejohanan.</label><button class="wide" ${s.open?'':'disabled'}>HANTAR PENDAFTARAN</button></form></section><section class="panel"><h2>SEMAK STATUS</h2><form id="check">${field('code','KOD PENDAFTARAN')}<button class="wide">SEMAK</button></form><div id="result" aria-live="polite"></div></section>`;app.querySelectorAll('[data-game]').forEach(b=>b.onclick=async()=>{if(game!==b.dataset.game&&await ask('Tukar kategori? Maklumat borang semasa akan dikosongkan.')){game=b.dataset.game;visible=1;render()}});document.querySelector('#reg').onsubmit=submit;const add=document.querySelector('#add-player'),remove=document.querySelector('#remove-player');if(add){add.onclick=()=>{if(visible<counts[game]){document.querySelector('#players').insertAdjacentHTML('beforeend',player(visible++));syncPlayers()}};remove.onclick=()=>{if(visible>1){document.querySelector('#players').lastElementChild.remove();visible--;syncPlayers()}}}syncPlayers();document.querySelector('#check').onsubmit=async e=>{e.preventDefault();try{const {data,error}=await db.rpc('es_status_detail',{p_code:new FormData(e.target).get('code').trim().toUpperCase()});if(error)throw error;showStatus(data);}catch(e){err(e)}}}
function syncPlayers(){const add=document.querySelector('#add-player'),remove=document.querySelector('#remove-player'),label=document.querySelector('#player-count');if(add){add.disabled=visible>=counts[game];remove.disabled=visible<=1;label.textContent=visible+' / '+counts[game]+' pemain';}document.querySelector('#reg button.wide').disabled=!s.open||visible!==counts[game];}
async function submit(e){e.preventDefault();if(visible!==counts[game])return;const f=new FormData(e.target),b=e.target.querySelector('button.wide');if(!/^[0-9]{7,15}$/.test(f.get('phone')||'')){await err(new Error('Sila masukkan nombor telefon yang sah (7 hingga 15 angka).'));return;}b.disabled=true;try{const players=Array.from({length:counts[game]},(_,i)=>({name:f.get('name'+i).trim(),body:f.get('body'+i).trim(),rank:f.get('rank'+i).trim(),unit:f.get('unit'+i).trim(),gid:f.get('gid'+i).trim()}));const {data,error}=await db.rpc('es_register',{p_game:game,p_team:f.get('team')||'',p_phone:f.get('phone'),p_players:players});if(error)throw error;visible=1;render();await modal('PENDAFTARAN BERJAYA',`${f.get('team')||players[0].name} — ${games[game]}\nMENUNGGU KELULUSAN URUSETIA\nSila simpan kod untuk semakan status.`,{code:data,success:true});document.querySelector('#result').textContent='Kod pendaftaran: '+data+' | MENUNGGU KELULUSAN';}catch(e){err(e)}finally{syncPlayers()}}
try{s=await settings();render()}catch(e){app.textContent='Sistem belum dikonfigurasi: '+e.message}

function showStatus(d){const el=document.querySelector('#result');if(!d){el.textContent='Kod tidak dijumpai';return;}const approved=d.status==='DISAHKAN';el.innerHTML=`<article class="status-card ${approved?'approved':''}"><div class="status-symbol">${approved?'✓':d.status==='DITOLAK'?'×':'…'}</div><h2>${approved?'PENYERTAAN DISAHKAN':d.status==='DITOLAK'?'PENYERTAAN DITOLAK':'MENUNGGU KELULUSAN URUSETIA'}</h2><h3>${esc(d.name)}</h3><p>${esc(games[d.game])}</p><p>${approved?'Tahniah! Penyertaan anda telah diluluskan oleh urusetia.</p><p>Sila buat pembayaran yuran pendaftaran secara online kepada penganjur.':d.status==='DITOLAK'?'Sila hubungi urusetia untuk maklumat lanjut.':'Permohonan anda sedang menunggu semakan.'}</p><hr><p>TARIKH: ${esc(s.event_date)}</p><p>MASA: ${esc(s.event_time)}</p><p>TEMPAT: ${esc(s.venue)}</p>${approved?'<button id="payment-info" class="wide no-print">PEMBAYARAN YURAN PENDAFTARAN</button>':''}</article>`;const b=document.querySelector('#payment-info');if(b)b.onclick=()=>showPayment(d);}

// V5.2 PAYMENT UPDATE
const paymentAccount = '-';
const paymentFees = {FC:20, FC_DUO:40, PUBG:100, ML:120, EF:20};
function showPayment(d){
  if(d.status!=='DISAHKAN') return;
  const fee=paymentFees[d.game];
  const ready=paymentAccount.trim()!=='' && paymentAccount.trim()!=='-';
  const dialog=document.createElement('dialog');
  dialog.className='notice payment-notice';
  dialog.setAttribute('aria-labelledby','payment-title');
  dialog.innerHTML=`<h2 id="payment-title">MAKLUMAT PEMBAYARAN</h2>
    <p>${esc(games[d.game])}</p>
    <div class="codebox"><small>YURAN PENDAFTARAN</small><strong>${fee===undefined?'Belum ditetapkan':'RM'+fee}</strong></div>
    <div class="payment-details"><small>NAMA BANK</small><strong>MALAYAN BANKING BERHAD</strong><small>NAMA PEMEGANG AKAUN</small><strong>KELAB POLIS IPD KLIA</strong></div>
    <div class="codebox"><small>NO. AKAUN BANK</small><strong>${esc(paymentAccount)}</strong></div>
    <button type="button" class="wide secondary" data-copy-account ${ready?'':'disabled'}>SALIN NO. AKAUN</button>
    <p data-payment-feedback aria-live="polite">${ready?'':'Nombor akaun belum ditetapkan. Sila tunggu makluman penganjur sebelum membuat pembayaran.'}</p>
    <hr><p><strong>NOTA:</strong> Sila hantarkan bukti pembayaran pada no. 019-3151615.</p>
    <a class="payment-whatsapp" href="https://wa.me/60193151615" target="_blank" rel="noopener noreferrer">HANTAR BUKTI PEMBAYARAN</a>
    <button type="button" class="wide" data-close-payment>TUTUP</button>`;
  document.body.append(dialog);
  dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  dialog.querySelector('[data-close-payment]').onclick=()=>dialog.close();
  dialog.querySelector('[data-copy-account]').onclick=async()=>{
    if(!ready)return;
    try{await navigator.clipboard.writeText(paymentAccount);dialog.querySelector('[data-payment-feedback]').textContent='No. akaun disalin.';}
    catch{dialog.querySelector('[data-payment-feedback]').textContent='Sila salin no. akaun secara manual.';}
  };
  dialog.showModal();
}
