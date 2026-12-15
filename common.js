import {createClient} from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
import {URL,KEY} from './config.js';
export const db=createClient(URL,KEY);
export const games={'FC':'EASFC 27 - SINGLE','FC_DUO':'EASFC 27 - DUO','PUBG':'PUBG MOBILE','ML':'MOBILE LEGEND BANG-BANG','EF':'E-FOOTBALL MOBILE'};
export const counts={FC:1,FC_DUO:2,PUBG:5,ML:6,EF:1};
export const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const app=document.querySelector('#app');
export async function settings(){const {data,error}=await db.from('es_settings').select('*').single();if(error)throw error;document.querySelector('#event').textContent=`TARIKH: ${data.event_date}  |  MASA: ${data.event_time}  |  TEMPAT: ${data.venue}`;return data;}
export function modal(title,message,{code='',confirmAction=false,success=false}={}){return new Promise(resolve=>{const d=document.createElement('dialog');d.className='notice';d.innerHTML=`<div class="notice-icon ${success?'ok':''}">${success?'✓':'!'}</div><h2>${esc(title)}</h2><p>${esc(message)}</p>${code?`<div class="codebox"><small>KOD PENDAFTARAN</small><strong>${esc(code)}</strong></div><button type="button" class="wide secondary" data-copy>SALIN KOD PENDAFTARAN</button><p data-feedback aria-live="polite"></p>`:''}<div class="notice-actions">${confirmAction?'<button type="button" class="secondary" data-no>BATAL</button>':''}<button type="button" data-yes>${confirmAction?'SAHKAN':'SELESAI'}</button></div>`;document.body.append(d);let result=false;d.addEventListener('close',()=>{d.remove();resolve(result)},{once:true});d.querySelector('[data-yes]').onclick=()=>{result=true;d.close()};const no=d.querySelector('[data-no]');if(no)no.onclick=()=>d.close();const copy=d.querySelector('[data-copy]');if(copy)copy.onclick=async()=>{try{await navigator.clipboard.writeText(code);d.querySelector('[data-feedback]').textContent='Kod disalin.'}catch{d.querySelector('[data-feedback]').textContent='Sila salin kod secara manual.'}};d.showModal()})}
export const err=e=>modal('PERHATIAN',e.message||String(e));
export const ask=message=>modal('PENGESAHAN',message,{confirmAction:true});
