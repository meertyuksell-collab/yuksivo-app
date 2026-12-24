'use strict'
// Giriş ve ortak kayıt. config.js'de url boşsa giriş istenmez, yerel team.js ve veri.js kullanılır.
// Ekip talimatları ve fikirler yalnız girişten sonra sunucudan gelir; team.js ve veri.js yayımlanmaz.
;(()=>{
const A=window.AYAR||{},el=s=>document.querySelector(s)
const KAYIT='yuksivo.ui.v1',SURUM='yuksivo.surum',BEKLIYOR='yuksivo.bekliyor',CAKISMA='yuksivo.cakisma',OTURUM='oturum'
const oku=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}}
const betik=src=>new Promise((tamam,hata)=>{const s=document.createElement('script');s.src=src;s.onload=tamam;s.onerror=()=>hata(new TypeError(src));document.body.append(s)})
const ac=async()=>{el('#giris')?.remove();el('#shell').hidden=false;await betik('app.js')}

if(!A.url){betik('team.js').then(()=>betik('veri.js').catch(()=>{})).then(ac);return}

let oturum=oku(OTURUM),acik=false,gonderiyor=false,zaman
const bekliyor=()=>localStorage.getItem(BEKLIYOR)==='1'
const sorun=kod=>Object.assign(Error('istek '+kod),{kod})

async function kimlik(tur,govde){
 const r=await fetch(A.url+'/auth/v1/token?grant_type='+tur,{method:'POST',headers:{apikey:A.anon,'Content-Type':'application/json'},body:JSON.stringify(govde)})
 if(!r.ok)throw Object.assign(sorun(r.status),{kimlik:r.status<429})
 const {access_token,refresh_token}=await r.json()
 oturum={access_token,refresh_token};localStorage.setItem(OTURUM,JSON.stringify(oturum))
}
async function api(yol,ayar={},tekrar=true){
 const r=await fetch(A.url+'/rest/v1/studyo?'+yol,{...ayar,headers:{apikey:A.anon,Authorization:'Bearer '+oturum.access_token,'Content-Type':'application/json',Prefer:'return=representation'}})
 if(r.status===401&&tekrar){
  const son=oku(OTURUM)
  if(son&&son.access_token!==oturum.access_token)oturum=son // başka sekme yenilemiş
  else await kimlik('refresh_token',{refresh_token:oturum.refresh_token})
  return api(yol,ayar,false)
 }
 if(!r.ok)throw sorun(r.status)
 return r.json()
}
const uzak=async()=>(await api('ad=eq.kayit&select=veri,surum'))[0]

const METIN={tamam:'Tüm değişiklikler kaydedildi',bekle:'Kaydediliyor…',hata:'Bağlantı bekleniyor · değişiklikler bu cihazda',oturum:'Oturum kapandı · sayfayı yenileyip giriş yap'}
const BULUT=window.BULUT={durum:'tamam',bekliyor,metin:()=>METIN[BULUT.durum],
 kaydet(){localStorage.setItem(BEKLIYOR,'1');goster('bekle');clearTimeout(zaman);zaman=setTimeout(gonder,700)},
 // "Yeni fikir AI": kasa satırında surum araştırmanın adımı, zaman bilgisayarın son sinyali (app/arastir.js)
 arastirma:async()=>(await api('ad=eq.kasa&select=surum,zaman'))[0],
 async kasa(){window.KASA=(await api('ad=eq.kasa&select=veri'))[0].veri;kasaAl();draw()},
 async cikis(){
  clearTimeout(zaman)
  await fetch(A.url+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey:A.anon,Authorization:'Bearer '+oturum.access_token}}).catch(()=>{})
  for(const k of [OTURUM,KAYIT,SURUM,BEKLIYOR,CAKISMA,'veri'])localStorage.removeItem(k)
  location.reload()
 }}
function goster(d){BULUT.durum=d;const e=el('#hesapdurum');if(e){e.textContent=METIN[d];e.style.setProperty('--t',d=='tamam'?'var(--good)':'var(--orange)')}}

function al(satir){
 const metin=JSON.stringify(satir.veri)
 localStorage.setItem(KAYIT,metin);localStorage.setItem(SURUM,satir.surum);localStorage.removeItem(BEKLIYOR)
 if(acik)window.dispatchEvent(new StorageEvent('storage',{key:KAYIT,newValue:metin}))
}
// ponytail: çakışmada sunucudaki kazanır, yerel hali CAKISMA'da durur; iki cihaz sık aynı anda yazarsa iş bazında birleştirme gerekir
function cakisma(satir){localStorage.setItem(CAKISMA,localStorage.getItem(KAYIT));al(satir);if(acik)notify('Diğer cihazdaki kayıt daha yeni. O yüklendi, son değişikliğini kontrol et.')}

async function gonder(){
 if(gonderiyor)return
 gonderiyor=true;clearTimeout(zaman)
 try{
  while(bekliyor()){
   const metin=localStorage.getItem(KAYIT),surum=Number(localStorage.getItem(SURUM))||0,veri=JSON.parse(metin)
   if(!valid(veri))throw Error('geçersiz kayıt gönderilmedi')
   const yeni=surum
    ?await api('ad=eq.kayit&surum=eq.'+surum+'&select=surum',{method:'PATCH',body:JSON.stringify({veri,surum:surum+1,zaman:new Date().toISOString()})})
    :await api('select=surum',{method:'POST',body:JSON.stringify({ad:'kayit',veri,surum:1})}).catch(e=>{if(e.kod===409)return [];throw e})
   if(!yeni.length){cakisma(await uzak());break}
   localStorage.setItem(SURUM,yeni[0].surum)
   if(localStorage.getItem(KAYIT)===metin)localStorage.removeItem(BEKLIYOR)
  }
  goster('tamam')
 }catch(e){console.warn(e);goster(e.kimlik?'oturum':'hata');if(!e.kimlik)zaman=setTimeout(gonder,15000)}
 finally{gonderiyor=false}
}
async function tazele(){
 if(!acik||document.hidden||gonderiyor)return
 if(bekliyor())return gonder()
 try{
  const [s]=await api('ad=eq.kayit&select=surum')
  if(!s||s.surum<=Number(localStorage.getItem(SURUM))||el('#dlg').open)return
  const satir=await uzak()
  if(!bekliyor()&&!el('#dlg').open){al(satir);notify('Diğer cihazdaki değişiklikler yüklendi.')}
 }catch(e){if(e.kimlik)goster('oturum')}
}

async function baslat(){
 const satirlar=Object.fromEntries((await api('select=ad,veri,surum')).map(s=>[s.ad,s])),kayit=satirlar.kayit
 if(!satirlar.ekip)throw sorun('veri')
 window.TEAM=satirlar.ekip.veri;window.KASA=satirlar.kasa?.veri||[]
 if(!kayit){localStorage.removeItem(SURUM);if(localStorage.getItem(KAYIT))localStorage.setItem(BEKLIYOR,'1')}
 else if(!bekliyor())al(kayit)
 else if(kayit.surum!==Number(localStorage.getItem(SURUM)))cakisma(kayit)
 await ac();acik=true
 if(bekliyor())gonder()
 document.addEventListener('visibilitychange',tazele);window.addEventListener('focus',tazele);window.addEventListener('online',tazele);setInterval(tazele,60000)
}

const UYARI={parola:'E-posta veya parola yanlış. Tekrar dene.',bag:'Sunucuya ulaşılamadı. İnternet bağlantını kontrol edip tekrar dene.',cok:'Çok fazla deneme yapıldı. Birkaç dakika sonra tekrar dene.',veri:'Giriş yapıldı ama stüdyo verisi bulunamadı. Bilgisayarda eşitlemeyi çalıştır.',diger:'Sunucu yanıt vermedi. Biraz sonra tekrar dene.'}
function uyar(k){const u=el('#girisuyari');u.hidden=!k;u.textContent=UYARI[k]||'';u.className='uyari'+(k&&k!='parola'?' bag':'')}
const neden=e=>e.kimlik?'parola':e instanceof TypeError?'bag':e.kod===429?'cok':['veri',403,404].includes(e.kod)?'veri':'diger'
function mesgul(m){const b=el('#girisdugme');b.disabled=m;b.textContent=m?'Giriş yapılıyor…':'Giriş yap'}

el('#girisform').addEventListener('submit',async e=>{
 e.preventDefault();uyar();mesgul(true)
 try{await kimlik('password',{email:el('#eposta').value.trim(),password:el('#parola').value});await baslat()}
 catch(h){console.warn(h);if(el('#giris')){uyar(neden(h));mesgul(false)}}
})
el('#goster').addEventListener('click',e=>{const p=el('#parola'),a=p.type=='password';p.type=a?'text':'password';e.target.textContent=a?'Gizle':'Göster';e.target.setAttribute('aria-label',a?'Parolayı gizle':'Parolayı göster')})

const formuAc=()=>{el('#giris').hidden=false}
if(!oturum)formuAc()
else baslat().catch(e=>{console.warn(e);if(!el('#giris'))return;if(e.kimlik){localStorage.removeItem(OTURUM);oturum=null}else uyar(neden(e));formuAc()})
})()
