/* FantaNBA sul sito della lega: accesso con e-mail e password (o Google) e dati su Supabase.
   All'app offre la stessa interfaccia che aveva dentro Claude (window.claude.use). */
(function(){
'use strict';
const cfg=window.FANTA_CONFIG;
const KEY='fantanba-v1';            // stessa chiave usata dall'app
const DA_INVIARE='fantanba-da-inviare';
const CLIENT=Math.random().toString(36).slice(2,10);
let seq=0,sb=null,me=null,email='';
const cache=new Map();              // path -> {data, at, mine, pending}
const docSubs=[],colSubs=[];
const clone=o=>o===undefined?undefined:JSON.parse(JSON.stringify(o));
const colOf=p=>p.slice(0,p.indexOf('/'));
const idOf=p=>p.slice(p.indexOf('/')+1);
const safe=f=>{try{f()}catch(e){console.error(e)}};
const $g=s=>document.querySelector(s);
const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
function uguali(a,b){
  if(a===b)return true;
  if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false;
  const k=Object.keys(a);
  return k.length===Object.keys(b).length&&k.every(x=>Object.prototype.hasOwnProperty.call(b,x)&&uguali(a[x],b[x]));
}

/* ---------- documenti: copia locale, ascoltatori, scritture ---------- */
function snap(path,external){
  const e=cache.get(path);
  return{id:idOf(path),exists:!!e,data:()=>e?clone(e.data):undefined,metadata:{fromCache:false,external:!!external}};
}
function colSnap(name,external){
  const docs=[...cache.keys()].filter(p=>colOf(p)===name).sort().map(p=>snap(p,external));
  return{docs,metadata:{fromCache:false,external:!!external}};
}
function notify(path,external){
  docSubs.forEach(s=>{if(s.path===path)safe(()=>s.cb(snap(path,external)))});
  const c=colOf(path);
  colSubs.forEach(s=>{if(s.name===c)safe(()=>s.cb(colSnap(c,external)))});
}
// modifiche dell'amministratore non ancora arrivate al server (per non perderle se la rete cade)
function pendenti(){try{return JSON.parse(lsGet(DA_INVIARE))||{}}catch(e){return{}}}
function segna(path,at){
  if(!me||!me.is_admin||colOf(path)!=='league')return;
  const p=pendenti();
  if(at===null)delete p[path];else if(p[path]===undefined)p[path]=at;
  lsSet(DA_INVIARE,JSON.stringify(p));
}
async function setDoc(path,data){
  const nuovo=clone(data),prima=cache.get(path);
  if(prima&&!prima.pending&&uguali(prima.data,nuovo))return;
  const mio={data:nuovo,at:prima?prima.at:'',mine:true,pending:true};
  cache.set(path,mio);segna(path,mio.at);notify(path,false);
  const{data:riga,error}=await sb.from('docs').upsert({path,data:nuovo,writer:CLIENT+':'+(++seq)},{onConflict:'path'}).select('updated_at,writer').single();
  if(error){
    if(cache.get(path)===mio){prima?cache.set(path,prima):cache.delete(path);notify(path,false)}
    if(error.code==='42501')segna(path,null); // rifiutato dalle regole: non va ritentato
    throw error;
  }
  const ora=cache.get(path);
  if(ora===mio){mio.at=riga.updated_at;mio.pending=false;segna(path,null)}
  else if(ora&&!ora.mine&&ora.at<riga.updated_at){cache.set(path,{data:nuovo,at:riga.updated_at,mine:true});notify(path,true);segna(path,null)}
  // il database ha rimesso sopra a quello che ho mandato gli scambi accettati nel frattempo: si rilegge
  if(String(riga.writer||'').startsWith('scambio:'))await rileggi(path);
}
async function rileggi(path){
  const{data:r,error}=await sb.from('docs').select('path,data,writer,updated_at').eq('path',path).single();
  if(error||!r)return;
  const e=cache.get(path);
  if(e&&(e.pending||e.at>r.updated_at))return; // nel frattempo ho scritto ancora, o è arrivato di più nuovo
  cache.set(path,{data:r.data,at:r.updated_at,mine:false});segna(path,null);notify(path,true);
}
async function delDoc(path){
  const{error}=await sb.from('docs').delete().eq('path',path);
  if(error)throw error;
  if(cache.delete(path))notify(path,false);
}
function applica(r){
  const e=cache.get(r.path);
  if(e&&e.at&&r.updated_at<=e.at)return;
  const mia=String(r.writer||'').startsWith(CLIENT+':');
  if(mia&&e&&e.pending)return;
  if(e&&uguali(e.data,r.data)){e.at=r.updated_at;return}
  cache.set(r.path,{data:r.data,at:r.updated_at,mine:mia});
  notify(r.path,!mia);
}
let rileggendo=false;
async function aggiorna(){ // scarica solo i documenti cambiati
  if(rileggendo||!sb||!me)return;rileggendo=true;
  try{
    const{data,error}=await sb.from('docs').select('path,updated_at');
    if(!error&&data){
      const nuovi=data.filter(r=>{const e=cache.get(r.path);return!e||(e.at&&r.updated_at>e.at)}).map(r=>r.path);
      if(nuovi.length){const{data:righe}=await sb.from('docs').select('path,data,writer,updated_at').in('path',nuovi);(righe||[]).forEach(applica)}
    }
  }catch(e){}
  rileggendo=false;
}
function ascolta(){
  sb.channel('documenti').on('postgres_changes',{event:'*',schema:'public',table:'docs'},p=>{
    if(p.eventType==='DELETE'){const path=p.old&&p.old.path;if(path&&cache.delete(path))notify(path,true);return}
    const r=p.new;if(!r||!r.path)return;
    if(String(r.writer||'').startsWith(CLIENT+':'))return; // eco delle mie scritture
    if(r.data===undefined||(p.errors&&p.errors.length))aggiorna();else applica(r);
  }).subscribe(stato=>{if(stato==='SUBSCRIBED')aggiorna()});
}

/* ---------- quello che l'app usava di Claude ---------- */
const dbApi={
  doc:path=>({
    get:async()=>snap(path,false),
    set:d=>setDoc(path,d),
    delete:()=>delDoc(path),
    onSnapshot:cb=>{const s={path,cb};docSubs.push(s);queueMicrotask(()=>safe(()=>cb(snap(path,false))));return()=>{const i=docSubs.indexOf(s);if(i>=0)docSubs.splice(i,1)}},
  }),
  collection:name=>({
    onSnapshot:cb=>{const s={name,cb};colSubs.push(s);queueMicrotask(()=>safe(()=>cb(colSnap(name,false))));return()=>{const i=colSubs.indexOf(s);if(i>=0)colSubs.splice(i,1)}},
  }),
};
const userApi={
  isOwner:async()=>!!me.is_admin,
  id:async()=>me.team!=null?'t'+me.team:'nessuna',
  me:async()=>({id:email,name:''}),
  profiles:async()=>({}),
};
async function scarica({filename,data}){
  const blob=data instanceof Blob?data:new Blob([data],{type:/\.csv$/i.test(filename)?'text/csv;charset=utf-8':'application/octet-stream'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;
  document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),10000);
}
async function rimpicciolisci(file){ // foto del telefono: al massimo 1800 px, così si carica in fretta
  try{
    const img=await createImageBitmap(file),k=Math.min(1,1800/Math.max(img.width,img.height));
    const cv=document.createElement('canvas');cv.width=Math.round(img.width*k);cv.height=Math.round(img.height*k);
    cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);
    const out=await new Promise(r=>cv.toBlob(r,'image/jpeg',.86));
    return out&&out.size<file.size?out:file;
  }catch(e){return file}
}
async function caricaFoto(file){
  const blob=await rimpicciolisci(file);
  const ext=blob.type==='image/png'?'.png':'.jpg';
  const nome=(window.crypto&&crypto.randomUUID?crypto.randomUUID():Date.now()+'-'+CLIENT)+ext;
  const{error}=await sb.storage.from('calendario').upload(nome,blob,{contentType:blob.type||'image/jpeg',cacheControl:'31536000'});
  if(error)throw error;
  return{id:nome,url:sb.storage.from('calendario').getPublicUrl(nome).data.publicUrl};
}
async function cancellaFoto(nome){const{error}=await sb.storage.from('calendario').remove([nome]);if(error)throw error}
const ALFABETO='ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // senza 0/O e 1/I/L, che si confondono
function codiceCasuale(){const r=new Uint32Array(8);crypto.getRandomValues(r);return Array.from(r,n=>ALFABETO[n%ALFABETO.length]).join('')}
const utenti={
  elenco:async()=>{
    const[a,c]=await Promise.all([
      sb.from('allowed_users').select('email,team,is_admin,attivato').order('team').order('email'),
      sb.from('codici').select('email,codice'),
    ]);
    if(a.error||c.error)throw a.error||c.error;
    const codici={};c.data.forEach(r=>codici[r.email]=r.codice);
    return a.data.map(r=>({...r,codice:codici[r.email]||''}));
  },
  salva:async(mail,team)=>{
    const{data:gia,error:e1}=await sb.from('allowed_users').select('email').eq('email',mail).maybeSingle();if(e1)throw e1;
    const{error}=await(gia?sb.from('allowed_users').update({team}).eq('email',mail):sb.from('allowed_users').insert({email:mail,team}));
    if(error)throw error;
  },
  togli:async mail=>{const{error}=await sb.from('allowed_users').delete().eq('email',mail);if(error)throw error},
  codice:async mail=>{
    const{error}=await sb.from('codici').upsert({email:mail,codice:codiceCasuale(),tentativi:0,creato:new Date().toISOString()},{onConflict:'email'});
    if(error)throw error;
  },
};
window.claude={use:async nome=>({db:dbApi,user:userApi,downloads:{save:scarica},assets:{upload:caricaFoto,delete:cancellaFoto}}[nome]||null)};

/* ---------- schermata di accesso ---------- */
function dici(msg,errore){const el=$g('#gateMsg');el.textContent=msg;el.className=errore?'err':''}
let googleAttivo=null;
function conGoogle(){ // il tasto Google compare solo se è stato attivato in Supabase
  return googleAttivo||(googleAttivo=fetch(cfg.url+'/auth/v1/settings',{headers:{apikey:cfg.key}}).then(r=>r.json()).then(j=>!!(j.external&&j.external.google)).catch(()=>false));
}
function porta(msg,opz){
  opz=opz||{};
  $g('#gate').hidden=false;dici(msg,opz.errore);
  $g('#gateLogin').hidden=!opz.login;$g('#gateActivate').hidden=!opz.attiva;
  $g('#gateShowLbl').hidden=$g('#gateHint').hidden=!(opz.login||opz.attiva);
  $g('#gateOut').hidden=!opz.esci;$g('#gateFileLbl').hidden=!opz.file;$g('#gateRetry').hidden=!opz.riprova;
  $g('#gateGoogle').hidden=true;
  if(opz.login)conGoogle().then(si=>{if(si&&!$g('#gateLogin').hidden)$g('#gateGoogle').hidden=false});
}
const occupato=si=>document.querySelectorAll('#gate form button[type=submit]').forEach(b=>b.disabled=si);
async function entra(e){
  e.preventDefault();
  const mail=$g('#lgEmail').value.trim().toLowerCase(),pw=$g('#lgPass').value;
  if(!mail||!pw){dici('Scrivi e-mail e password.',true);return}
  occupato(true);dici('Entro…');
  let error;
  try{({error}=await sb.auth.signInWithPassword({email:mail,password:pw}))}catch(x){error=x}
  if(!error){location.reload();return}
  occupato(false);
  dici(error.code==='invalid_credentials'||/invalid login/i.test(error.message)?'E-mail o password non corretti.':error.status===429?'Troppi tentativi, riprova tra qualche minuto.':'Accesso non riuscito: '+error.message,true);
}
const ESITI={errato:'E-mail o codice non corretti.',bloccato:"Troppi tentativi: chiedi un codice nuovo all'amministratore.",password:'La password deve avere tra 8 e 72 caratteri.',rete:'Connessione assente, riprova.'};
async function attiva(e){
  e.preventDefault();
  const mail=$g('#acEmail').value.trim().toLowerCase(),codice=$g('#acCode').value.trim(),pw=$g('#acPass').value;
  if(!mail||!codice){dici('Scrivi la tua e-mail e il codice.',true);return}
  if(pw.length<8){dici(ESITI.password,true);return}
  if(pw!==$g('#acPass2').value){dici('Le due password non coincidono.',true);return}
  occupato(true);dici('Creo la password…');
  let esito='rete';
  try{
    const r=await fetch(cfg.url+'/functions/v1/attiva',{method:'POST',headers:{'Content-Type':'application/json',apikey:cfg.key},body:JSON.stringify({email:mail,codice,password:pw})});
    esito=(await r.json()).esito;
  }catch(x){}
  if(esito!=='ok'){occupato(false);dici(ESITI[esito]||'Qualcosa non ha funzionato, riprova.',true);return}
  const{error}=await sb.auth.signInWithPassword({email:mail,password:pw});
  if(!error){location.reload();return}
  occupato(false);porta('Password creata: ora entra.',{login:true});$g('#lgEmail').value=mail;
}
async function accedi(){
  const{error}=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname,queryParams:{prompt:'select_account'}}});
  if(error)porta('Accesso non riuscito: '+error.message,{login:true,errore:true});
}
async function esci(){
  try{await sb.auth.signOut({scope:'local'})}catch(e){}
  location.replace(location.pathname);
}
/* ---------- notifiche sul telefono ---------- */
const PUSH_POSSIBILE='serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
const IPHONE=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
let REG=null,regAttesa=null;
function preparaSW(){
  if(!PUSH_POSSIBILE||!cfg.push)return Promise.resolve(null);
  return regAttesa||(regAttesa=navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(r=>REG=r).catch(()=>null));
}
function chiaveServer(){const b=cfg.push.replace(/-/g,'+').replace(/_/g,'/');return Uint8Array.from(atob(b+'='.repeat((4-b.length%4)%4)),c=>c.charCodeAt(0))}
async function salvaIscrizione(s){
  const j=s.toJSON();
  const{error}=await sb.rpc('iscrivi_notifiche',{p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth});
  if(error)throw error;
}
const NOTIFICHE={
  async stato(){ // assenti | iphone (va prima installata) | bloccate | spente | attive
    const reg=await preparaSW();
    if(!reg)return IPHONE&&!navigator.standalone?'iphone':'assenti';
    if(Notification.permission==='denied')return'bloccate';
    const s=await reg.pushManager.getSubscription();
    if(s&&Notification.permission==='granted'){salvaIscrizione(s).catch(()=>{});return'attive'}
    return'spente';
  },
  attiva(){
    // subscribe va chiamata subito, dentro il tocco: è lei che fa comparire la richiesta di permesso
    const iscrivi=reg=>reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:chiaveServer()});
    return(REG?iscrivi(REG):preparaSW().then(iscrivi))
      .then(async s=>{await salvaIscrizione(s);return'attive'})
      .catch(e=>{if(Notification.permission==='denied')return'bloccate';if(Notification.permission==='default')return'spente';throw e});
  },
  async spegni(){
    const reg=await preparaSW(),s=reg&&await reg.pushManager.getSubscription();
    if(s){await sb.rpc('disiscrivi_notifiche',{p_endpoint:s.endpoint});await s.unsubscribe()}
    return'spente';
  }
};
if(PUSH_POSSIBILE)navigator.serviceWorker.addEventListener('message',e=>{
  if(e.data&&e.data.fantaVai)window.dispatchEvent(new CustomEvent('fanta:vai',{detail:e.data.fantaVai}));
});
/* ---------- giocatori preferiti: ognuno vede e cambia solo i suoi ---------- */
// le notizie salvate nel database: servono per le croci (out, questionable, probable)
const SALUTE={
  async notizie(dal){
    const{data,error}=await sb.from('news_archivio').select('id,t,h,p,pp,f,tipo').gte('t',dal).neq('tipo','Recap').order('t',{ascending:false}).limit(800);
    if(error)throw error;return data;
  },
};
const PREFERITI={
  async elenco(){const{data,error}=await sb.from('preferiti').select('chiave,nome').order('nome');if(error)throw error;return data},
  async aggiungi(chiave,nome,chiavi){
    const{error}=await sb.from('preferiti').insert({chiave,nome,chiavi});
    if(error&&error.code!=='23505')throw error; // 23505: c'era già (aggiunto da un altro dispositivo)
  },
  async togli(chiave){const{error}=await sb.from('preferiti').delete().eq('chiave',chiave);if(error)throw error},
  // archivio delle notizie dei giocatori indicati, trenta alla volta: «prima» è l'ultima già ricevuta
  async archivio(chiavi,prima){
    const{data,error}=await sb.rpc('news_pagina',{chiavi,prima:prima?prima.t:null,prima_id:prima?prima.id:null,quante:30});
    if(error)throw error;
    return data||[];
  },
};
/* ---------- proposte di scambio: ognuno legge le sue; si scrive solo con le funzioni del database ---------- */
async function chiama(funzione,argomenti){const{data,error}=await sb.rpc(funzione,argomenti);if(error)throw error;return data}
const SCAMBI={
  async elenco(){const{data,error}=await sb.from('scambi').select('*').order('id',{ascending:false}).limit(60);if(error)throw error;return data},
  proponi:(a,offre,chiede,crediti)=>chiama('proponi_scambio',{p_a:a,p_offre:offre,p_chiede:chiede,p_crediti:crediti||0}),
  async rispondi(id,accetta,crediti){const esito=await chiama('rispondi_scambio',{p_id:id,p_accetta:accetta,p_crediti:crediti||0});await aggiorna();return esito}, // rose subito aggiornate
  ritira:id=>chiama('ritira_scambio',{p_id:id}),
  visto:id=>chiama('visto_scambio',{p_id:id}),
  ascolta(cambiate){sb.channel('scambi').on('postgres_changes',{event:'*',schema:'public',table:'scambi'},()=>cambiate()).subscribe(stato=>{if(stato==='SUBSCRIBED')cambiate()})},
};
/* ---------- partite NBA: le legge il server (funzione «partite») da ESPN ---------- */
const PARTITE=async corpo=>{
  const{data,error}=await sb.functions.invoke('partite',{body:corpo});
  if(error)throw error;
  return data;
};
async function apriApp(){
  const stato=clone(cache.get('league/state').data);
  const fa=clone((cache.get('league/fa')||{}).data||{});
  const{rose,credits,...resto}=stato;
  window.FANTA_DATA={seed:{...resto,fa},rose:rose||{},credits:credits||{}};
  window.FANTA_INJ=clone((cache.get('league/infortuni')||{}).data)||null;
  window.FANTA={email,team:me.team,isAdmin:!!me.is_admin,signOut:esci,utenti,notifiche:NOTIFICHE,preferiti:PREFERITI,partite:PARTITE,salute:SALUTE,scambi:SCAMBI};
  // vale il dato online; si tiene quello del dispositivo solo se l'amministratore ha modifiche non ancora inviate
  let locale=null;try{locale=JSON.parse(lsGet(KEY))}catch(e){}
  const p=pendenti();
  const tieni=!!(me.is_admin&&locale&&locale.teams&&p['league/state']!==undefined&&p['league/state']===cache.get('league/state').at);
  if(!tieni){lsSet(KEY,JSON.stringify({...stato,fa:{...((locale&&locale.fa)||{}),...fa}}));lsSet(DA_INVIARE,'{}')}
  await new Promise((ok,ko)=>{const s=document.createElement('script');s.src='app.js?v='+cfg.versione;s.onload=ok;s.onerror=()=>ko(new Error('app non caricata'));document.body.appendChild(s)});
  $g('#gate').hidden=true;
  ascolta();
  if(tieni)setTimeout(()=>safe(()=>save()),800);
}
async function importa(file){
  porta('Carico i dati…');
  try{
    const pacco=JSON.parse(await file.text());
    if(!pacco||!pacco.docs||!pacco.docs['league/state'])throw new Error('file non riconosciuto');
    const docs=pacco.docs,stato=docs['league/state'];
    for(const foto of pacco.foto||[]){
      const nuova=await caricaFoto(await(await fetch(foto.dati)).blob());
      Object.values(stato.calendar||{}).forEach(c=>(c.photos||[]).forEach(p=>{if(p.id===foto.id){p.id=nuova.id;p.url=nuova.url}}));
    }
    const righe=Object.entries(docs).map(([path,data])=>({path,data,writer:CLIENT+':'+(++seq)}));
    const{error}=await sb.from('docs').upsert(righe,{onConflict:'path'});
    if(error)throw error;
    location.reload();
  }catch(e){porta('Trasferimento non riuscito: '+(e&&e.message||e),{file:true,esci:true})}
}
async function avvia(){
  if(!window.supabase||!cfg){porta('Non riesco a caricare il sistema di accesso. Controlla la connessione.',{riprova:true});return}
  sb=window.supabase.createClient(cfg.url,cfg.key,{auth:{flowType:'pkce'}});
  const qs=new URLSearchParams(location.search.slice(1)+'&'+location.hash.slice(1));
  const errore=qs.get('error_description'),invito=qs.get('codice');
  window.FANTA_VAI=qs.get('vai')||''; // scheda chiesta toccando una notifica
  if(invito){ // link di invito ricevuto dall'amministratore
    history.replaceState(null,'',location.pathname);$g('#acCode').value=invito;
    porta('Scrivi la tua e-mail e scegli la password.',{attiva:true});return;
  }
  const{data:{session}}=await sb.auth.getSession();
  if(!session){porta(errore?'Accesso non riuscito: '+errore:'Entra per vedere la lega e gestire la tua squadra.',{login:true,errore:!!errore});return}
  if(location.search||location.hash)history.replaceState(null,'',location.pathname); // via i codici di accesso dall'indirizzo
  email=String(session.user.email||'').toLowerCase();
  const{data:riga,error}=await sb.from('allowed_users').select('email,team,is_admin').eq('email',email).maybeSingle();
  if(error){porta('Non riesco a leggere i dati: '+error.message,{riprova:true,esci:true});return}
  if(!riga){porta("L'indirizzo "+email+" non è abilitato. Chiedi all'amministratore di aggiungerlo, oppure esci e usa un altro indirizzo.",{esci:true});return}
  me=riga;
  try{await sb.realtime.setAuth(session.access_token)}catch(e){}
  const{data:righe,error:e2}=await sb.from('docs').select('path,data,updated_at');
  if(e2){porta('Non riesco a leggere i dati: '+e2.message,{riprova:true,esci:true});return}
  (righe||[]).forEach(r=>cache.set(r.path,{data:r.data,at:r.updated_at,mine:false}));
  if(!cache.has('league/state')){
    if(me.is_admin)porta('Il database è ancora vuoto. Carica il file di trasferimento che hai ricevuto.',{file:true,esci:true});
    else porta('La lega non è ancora pronta. Riprova più tardi.',{riprova:true,esci:true});
    return;
  }
  await apriApp();
  sb.auth.onAuthStateChange(evento=>{if(evento==='SIGNED_OUT')location.reload()});
}
$g('#gateGoogle').addEventListener('click',accedi);
$g('#gateLogin').addEventListener('submit',entra);
$g('#gateActivate').addEventListener('submit',attiva);
$g('#toActivate').addEventListener('click',()=>{porta('Scrivi la tua e-mail, il codice ricevuto e scegli la password.',{attiva:true});$g('#acEmail').value=$g('#lgEmail').value});
$g('#toLogin').addEventListener('click',()=>{porta('Entra con e-mail e password.',{login:true});$g('#lgEmail').value=$g('#acEmail').value});
$g('#gateShow').addEventListener('change',e=>['#lgPass','#acPass','#acPass2'].forEach(s=>$g(s).type=e.target.checked?'text':'password'));
$g('#gateOut').addEventListener('click',esci);
$g('#gateRetry').addEventListener('click',()=>location.reload());
$g('#gateFile').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';if(f)importa(f)});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&window.FANTA)aggiorna()});
window.addEventListener('online',()=>{if(window.FANTA)aggiorna()});
setInterval(()=>{if(document.visibilityState==='visible'&&window.FANTA)aggiorna()},45000); // riserva se il tempo reale si interrompe
avvia().catch(e=>{console.error(e);porta('Qualcosa è andato storto: '+(e&&e.message||e),{riprova:true,esci:true})});
})();
