import {createClient} from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
import {URL,KEY} from './config.js';
export const db=createClient(URL,KEY);
export const games={'FC':'EASFC 27 - SINGLE','FC_DUO':'EASFC 27 - DUO','PUBG':'PUBG MOBILE','ML':'MOBILE LEGEND BANG-BANG','EF':'E-FOOTBALL MOBILE'};
export const counts={FC:1,FC_DUO:2,PUBG:5,ML:6,EF:1};
export const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const app=document.querySelector('#app');
export async function settings(){const {data,error}=await db.from('es_settings').select('*').single();if(error)throw error;document.querySelector('#event').textContent=`TARIKH: ${data.event_date}  |  MASA: ${data.event_time}  |  TEMPAT: ${data.venue}`;return data;}
export const err=e=>alert(e.message||String(e));
