'use strict'
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const svg=(body,s=19,color='currentColor')=>'<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="'+color+'" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+body+'</svg>'
const ic=(s,n,c)=>svg(ICONS[s],n,c)
const logo='<svg viewBox="0 0 38 39" aria-hidden="true"><defs><linearGradient id="y" x2="0.6" y2="1"><stop stop-color="#b3a3ff"/><stop offset="1" stop-color="#7355ff"/></linearGradient></defs><path d="M0 4h10l8 13-5 8z" fill="#beaeff"/><path d="M27 4h11L24 27v8l-10 4V26z" fill="url(#y)"/><path d="M14 26l10 1v8l-10 4z" fill="#7254f4"/></svg>'
const flag=m=>m=='TR'?'<svg class="flag" width="19" height="13" viewBox="0 0 30 20"><path fill="#e42239" d="M0 0h30v20H0z"/><circle fill="white" cx="11" cy="10" r="5.6"/><circle fill="#e42239" cx="12.6" cy="10" r="4.6"/><path fill="white" d="m15 10 5-2.2-3 4.9V7.3l3 4.9z"/></svg>':'<svg class="flag" width="19" height="13" viewBox="0 0 30 20"><path fill="#17468f" d="M0 0h30v20H0z"/><path stroke="white" stroke-width="4" d="M0 0l30 20M30 0 0 20"/><path stroke="#d82d4b" stroke-width="2" d="M0 0l30 20M30 0 0 20"/><path stroke="white" stroke-width="7" d="M0 10h30M15 0v20"/><path stroke="#d82d4b" stroke-width="4" d="M0 10h30M15 0v20"/></svg>'
const net=p=>p=='YouTube'?'<svg width="20" height="16" viewBox="0 0 24 18"><rect x="0" y="1" width="24" height="16" rx="5" fill="#ff253d"/><path d="M10 5v8l7-4z" fill="white"/></svg>':'<svg width="16" height="17" viewBox="0 0 24 24"><defs></defs>'+['#20e8e3','#fe386c','white'].map((c,i)=>'<path transform="translate('+[-1,1,0][i]+','+[-1,1,0][i]+')" d="M13 2h4q0 5 6 5v4q-4 0-6-2v7a7 7 0 1 1-8-7v4a3 3 0 1 0 4 3z" fill="'+c+'"/>').join('')+'</svg>'
const mark=x=>x=='Claude'?svg('<path d="M12 2v20M2 12h20M5 5l14 14M5 19 19 5M8 3l8 18M3 8l18 8M3 16l18-8M8 21l8-18"/>',17,'#f29264'):x=='ChatGPT'?svg(Array.from({length:6},(_,i)=>'<path transform="rotate('+i*60+' 12 12)" d="M8 14V6a5 5 0 0 1 9-1"/>').join(''),17,'#d5d6df'):svg('<path d="M5 5v14m5-14v5l4-3V5m0 14v-5l-4 3v2M19 5v14"/>',17,'#d3fc79')
const btn=(html,a,id='',cl='soft',label='')=>'<button type="button" data-a="'+a+'" data-id="'+esc(id)+'" class="'+cl+'" '+(label?'aria-label="'+esc(label)+'" title="'+esc(label)+'"':'')+'>'+html+'</button>'
const ib=(icon,a,label,id='',c='ib')=>btn(ic(icon),a,id,c,label)
const pick=(key,opts,val,label,extra='')=>'<select aria-label="'+label+'" id="'+key+'" '+extra+'>'+opts.map(v=>{let [k,t]=Array.isArray(v)?v:[v,v];return '<option value="'+esc(k)+'" '+(k===val?'selected':'')+'>'+esc(t)+'</option>'}).join('')+'</select>'
const tag=(s,c='var(--vio)')=>'<span class="tag" style="--t:'+c+'">'+s+'</span>'
const fmt=v=>Number(v).toLocaleString('tr-TR',{maximumFractionDigits:1})
const day=d=>new Date(d).toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric',weekday:'long',timeZone:'Europe/Istanbul'})
const at=()=>new Date().toLocaleString('tr-TR',{dateStyle:'short',timeStyle:'short',timeZone:'Europe/Istanbul'})
const MS=['TR','EN'],NETS=['YouTube','TikTok'],TOOLS=['Higgsfield','ChatGPT','Claude'],TYPES=['Sinematik hareket','İllüstrasyon','Hareketli şema']
const STAGES=['Fikir','Senaryo','Animasyon','Kurgu','Kalite','Onay','Onaylandı','Yayında']
const COLORS=['var(--vio)','var(--blue)','var(--vio)','var(--good)','var(--orange)','var(--orange)','var(--good)','var(--good)']
const owners=[1,11,16,23,29,25,32,37]
const criteria=['Kitle uyumu','İlk kare','İzlemeyi sürdürme','Benzer videolar','Özgünlük'],max=[3,2.5,2,1.5,1]
const topics=[
['Kara deliğe düşersek ne olur?','Uzay','TR',0,38,[2.9,2.4,1.9,1.4,1],'Bir kara deliğe yaklaşan son ışık ışınını takip et.','Olay ufkuna yaklaştıkça iki gözlemcinin gördüğü farkı göster.'],
['Okyanusun en derininde ne var?','Doğa','TR',0,42,[2.8,2.4,1.9,1.3,.9],'Güneş ışığının bittiği yerde hayat da biter mi?','Derinlik arttıkça değişen canlıları katman katman göster.'],
['Why do we forget our dreams?','Bilim','EN',1,32,[2.8,2.3,1.8,1.3,.9],'You just lived a whole story. Where did it go?','Show how a dream can fade during the first few waking moments.'],
['Tokyo neden hiç uyumuyor?','Şehir','TR',0,35,[2.6,2.1,1.7,1.2,.9],'Son tren kalktığında Tokyo’da kimler hâlâ çalışıyor?','Gece vardiyasının şehri sabaha nasıl hazırladığını göster.'],
['How many colors can we see?','Bilim','EN',2,28,[2.5,2.2,1.7,1.4,.8],'These two squares look different. Are they?','Remove the surrounding colors to reveal the illusion.'],
['Piramitler nasıl inşa edildi?','Tarih','TR',1,40,[2.5,2,1.8,1.4,.8],'Bir taş bloğu tepeye nasıl çıkarırdın?','Bir rampa varsayımını animasyonla açıkla.'],
['Could you hear sound on Mars?','Uzay','EN',0,37,[2.7,2.3,1.8,1.1,.9],'What would a clap sound like on Mars?','Compare sound in two different atmospheres.'],
['Şimşek neden zikzak çizer?','Doğa','TR',2,26,[2.6,2.3,1.8,1.2,.9],'Gökyüzünden yere düz bir çizgi daha kısa olmaz mıydı?','Dallanan elektrik boşalmasını yavaşlatıp göster.'],
['Inside a microchip','Teknoloji','EN',2,36,[2.7,2.2,1.8,1.1,.9],'Zoom into a chip until a transistor fills the frame.','Trace a single signal through a simplified switch.'],
['Mars’ta bir gün kaç saat?','Uzay','TR',2,31,[2.6,2.2,1.8,1.1,.9],'Mars’ta saatin bir gün sonra ne kadar şaşar?','İki gezegenin dönüşünü yan yana göster.'],
['How whales talk across oceans','Doğa','EN',0,43,[2.6,2.2,1.8,1.1,.9],'Can a whale hear a friend beyond the horizon?','Visualize a call travelling underwater.'],
['İnsan gözü nasıl odaklanır?','Bilim','TR',2,28,[2.6,2.2,1.8,1.1,.9],'Yakındaki parmağınla uzaktaki bir cisme sırayla bak.','Göz merceğinin değişimini kesit üzerinde göster.'],
['What happens inside a storm?','Doğa','EN',0,41,[2.6,2.2,1.8,1.1,.9],'A thundercloud is a huge electrical machine.','Compare charge distribution inside the cloud.']
]
const seed=()=>({version:1,market:'all',read:false,events:[],jobs:topics.map(([title,cat,m,t,d,parts,hook,end],i)=>{
const st=[0,0,0,2,3,1,5,5,0,0,0,7,7][i]
return {id:'s'+i,title,cat,m,t,d,parts,hook,end,st,owner:owners[st],art:[0,1,2,3,4,5,6,7,8,6,1,4,7][i],nets:[0,1,2,9,10].includes(i)?NETS:[NETS[i%2]],approved:st==7?[NETS[i%2]]:[],published:st==7?{[NETS[i%2]]:{views:i==11?84600:44000,time:'Örnek yayın'}}:{},log:[],v:1,demo:true}
})})
let db,localOK=true
const key='yuksivo.ui.v1'
try{const ham=localStorage.getItem(key);if(ham)try{db=JSON.parse(ham)}catch{}
 if(!valid(db)){if(ham)localStorage.setItem(key+'.bozuk',ham);db=seed()}}catch{db=seed();localOK=false}
const pages={home:['LayoutDashboard','Genel bakış'],ideas:['Lightbulb','Fikir havuzu'],studio:['Clapperboard','Üretim'],review:['CircleCheckBig','Onay merkezi'],library:['LibraryBig','Yayın arşivi'],team:['UsersRound','AI ekibi'],stats:['ChartNoAxesCombined','Performans'],academy:['FlaskConical','Akademi'],settings:['Settings','Ayarlar']}
let page='home',tab='all',dept='all',query='',notice,active='',videoUrl='',secili=null,backSearch=''
const jobs=()=>db.jobs.filter(j=>db.market=='all'||db.market==j.m)
const ideas=()=>jobs().filter(j=>j.st===0).sort((a,b)=>score(b)-score(a)||b.parts[1]-a.parts[1])
const work=()=>jobs().filter(j=>j.st>0&&j.st<5)
const approvals=()=>jobs().filter(j=>[5,6].includes(j.st))
const pubs=()=>jobs().filter(j=>j.st==7)
const cocuk=j=>/^(Çocuk|Ebeveyn)/.test(j.cat||''),ogretir=j=>(j.source||'').match(/^Öğretir: (.+?)\.? Güven /)?.[1]||'' // çocuk fikrinde önce ne öğrettiği yazılır
const views=arr=>arr.reduce((n,j)=>n+Object.values(j.published).reduce((s,v)=>s+v.views,0),0)
function score(j){let total=0,weight=0;j.parts.forEach((v,i)=>{if(v!==null){total+=v;weight+=max[i]}});return weight?Math.round(total/weight*100+1e-8)/10:-1}
const points=j=>score(j)<0?'—':score(j).toFixed(1).replace('.',',')
const avatar=x=>'<span class="avatar mini" style="--tint:'+['#51436c','#335d65','#5a4564','#344e78','#725141'][x%5]+'">'+esc(TEAM[x].name[0])+'</span>'
const art=j=>'<span class="art" style="--pos:'+(j.art%3*50)+'% '+(Math.floor(j.art/3)*50)+'%"></span>'
const thumb=j=>'<span class="thumb">'+art(j)+'</span>'
const marketPick=(cl='')=>'<div class="picker '+cl+'">'+ic('Globe2',17)+pick('market'+cl,[['all','Tüm pazarlar'],['TR','Türkiye'],['EN','Global']],db.market,'Pazar seç')+'</div>'
const empty=s=>'<div class="empty">'+ic('CircleDashed',29)+esc(s)+'</div>'
const count=n=>n?'<span class="counter">'+n+'</span>':''
const currencies=n=>n>999999?fmt(n/1e6)+' Mn':n>=1000?fmt(n/1000)+' B':fmt(n)
function notify(msg){const el=$('#toast');el.textContent=msg;if(el.showPopover){el.popover='manual';if(el.matches(':popover-open'))el.hidePopover();el.showPopover()}el.className='appear';clearTimeout(notice);notice=setTimeout(()=>el.className='',3200)}
function save(msg,j){
 if(msg){const row={time:at(),note:msg,title:j?.title||'Stüdyo',id:j?.id||''};db.events.unshift(row);db.events.length=Math.min(120,db.events.length);db.read=false;if(j)j.log.unshift(row)}
 try{localStorage.setItem(key,JSON.stringify(db));localOK=true}catch{localOK=false}
 if(localOK)window.BULUT?.kaydet()
 if(!localOK)notify('Tarayıcıya kaydedilemedi. Ayarlardan yedek al.')
}
function go(p){closeDlg();page=p;tab='all';dept='all';query='';document.body.classList.remove('showmenu');draw();window.scrollTo(0,0)}
function nav(p,mobile=false){
 let [i,title]=pages[p];return btn(ic(i,mobile?21:19)+(mobile?({home:'Ana sayfa',ideas:'Fikirler',studio:'Üretim',review:'Onay',team:'Ekip'})[p]:title)+(p=='review'&&!mobile?count(approvals().length):''),'go',p,(mobile?'':'navbtn ')+(page==p?'active':''))
}
function draw(){
 $('#side').innerHTML='<div class="brand">'+logo+'YUKSIVO'+ib('X','menu','Menüyü kapat')+'</div>'+[['STÜDYO','home','ideas','studio','review','library'],['YÖNETİM','team','academy','stats']].map(([label,...list])=>'<div class="navgroup"><div class="navcap">'+label+'</div>'+list.map(p=>nav(p)).join('')+'</div>').join('')+'<div class="sideend">'+btn('<span class="orb">'+ic('Sparkles',19)+'</span><span>Atlas<small>AI Genel Müdürü</small></span>','atlas','','atlasbtn')+'<div class="footline"></div>'+nav('settings')+'</div>'
 $('#bar').innerHTML='<div class="bread row">'+ib(innerWidth<=1050?'Menu':'PanelLeft','menu','Kenar menüsü')+'<span class="vline"></span>'+pages[page][1]+btn(db.jobs.some(j=>j.demo)?'Prova':window.BULUT?'Hesap':'Yerel','go','settings','preview')+'</div><div class="tools row">'+btn(ic('Search',17)+'<span>Stüdyoda ara</span><span class="key">Ctrl K</span>','search','','search','Stüdyoda ara')+ib('Bell','alerts','Bildirimler','',db.read?'ib':'ib bell')+'<span class="vline"></span>'+btn('MY','go','settings','avatar','Mert Yüksel · Ayarlar')+'</div>'
 $('#mobile').innerHTML=['home','ideas','studio','review','team'].map(x=>nav(x,true)).join('')
 $('#page').innerHTML=({home,ideas:ideaPage,studio,review:reviewPage,library,team:()=>teamPage(false),stats:analytics,academy:()=>teamPage(true),settings})[page]()+'<p class="pagefoot">'+(db.jobs.some(j=>j.demo)?'Prova modu · Örnek video ve performans verileri. ':'')+(localOK?window.BULUT?'Değişiklikler hesabına kaydedilir.':'Değişiklikler bu tarayıcıda saklanır.':'Kalıcı kayıt kapalı. Yedek al.')+'</p>'
 document.title=pages[page][1]+' · YUKSIVO'
}
function intro(title,sub,act=''){return '<div class="intro spread"><div class="grow"><h1>'+title+'</h1><p>'+sub+'</p></div><div class="actions">'+act+'</div></div>'}
const newBtn=()=>btn(ic('Plus',18)+'Yeni fikir','new','','primary')
const aiBtn=()=>window.BULUT?btn('<span class="vio">'+ic('Sparkles',18)+'</span>Yeni fikir AI','ai')+btn('<span class="vio">'+ic('Blocks',18)+'</span>Yeni fikir AI Çocuklar','ai','cocuk'):''
function chart(vals,c,n){
 let p=vals.map((v,i)=>[i*11,38-32*(v-Math.min(...vals))/Math.max(1,Math.max(...vals)-Math.min(...vals))])
 let path='M'+p[0];for(let i=1;i<p.length;i++){let a=p[i-1],b=p[i];path+=' C'+(a[0]+4)+','+a[1]+' '+(b[0]-4)+','+b[1]+' '+b}
 return '<svg class="spark" viewBox="0 0 110 45" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="c'+n+'" x2="0" y2="1"><stop stop-color="'+c+'" stop-opacity=".29"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></linearGradient></defs><path d="'+path+'L110 45H0Z" fill="url(#c'+n+')"/><path d="'+path+'" fill="none" stroke="'+c+'" stroke-linecap="round" stroke-width="2"/></svg>'
}
function stats(){return '<div class="stats">'+[
 ['Lightbulb','Video fikirleri',ideas().length,'#aa90ff','ideas',[1,2,1.3,3.5,3,5,4,4.5,6,5.6,7]],
 ['Clapperboard','Üretimde',work().length,'#63a7ff','studio',[2,2,3,2.3,5,4.5,3.8,5.8,5.5,6,7.5]],
 ['CircleCheckBig','Onay bekleyen',approvals().length,'#ffb55b','review',[1,3,2.7,3,2,5,4.2,4.8,4,6,5]],
 ['Eye','Görüntülenme',currencies(views(jobs())),'#50d4af','stats',[0,2,1.4,3.2,2.9,5,4,5.2,7.5,6.8,9]]
 ].map(([i,s,n,c,p,v],k)=>btn('<span class="row"><span class="tile" style="--t:'+c+'">'+ic(i,19)+'</span>'+s+'</span><span class="statval">'+n+'</span>'+(jobs().some(j=>j.demo)?chart(v,c,k):''),'go',p,'stat')).join('')+'</div>'}
function cover(j,canSave=true){return '<div class="cover">'+art(j)+'<span class="score">'+ic('TrendingUp',16)+points(j)+'<small>/10</small></span>'+(canSave?ib('Bookmark','bookmark',j.fav?'Kayıttan çıkar':'Kaydet',j.id,'save'+(j.fav?' on':'')):'')+'<span class="time">0:'+String(j.d).padStart(2,'0')+'</span></div>'}
function card(j){return '<article class="idea" data-a="detail" data-id="'+j.id+'" role="button" tabindex="0" aria-label="'+esc(j.title)+'">'+cover(j)+'<div class="cardbody"><h3>'+esc(j.title)+'</h3>'+(ogretir(j)?'<p class="ogretir">Öğretir: '+esc(ogretir(j).replace(/, (yetişkinle birlikte, )?MEB.*/,')'))+'</p>':'')+'<div class="metas"><span class="meta">'+flag(j.m)+j.m+'</span><span class="vline"></span><span class="net">'+j.nets.map(net).join('')+'</span><span class="brandmark">'+mark(TOOLS[j.t])+TOOLS[j.t]+'</span></div></div></article>'}
function progress(j){return '<div class="progress" style="--t:'+COLORS[j.st]+'"><div class="spread"><span style="color:var(--t)">'+STAGES[j.st]+'</span><span class="muted">%'+j.st*20+'</span></div><div class="track"><span style="width:'+j.st*20+'%"></span></div></div>'}
const meta=j=>'<small>'+j.nets.map(net).join('')+j.m+' · '+esc(TEAM[j.owner].name)+'</small>'
function item(j){return btn(thumb(j)+'<div class="grow"><span class="ititle">'+esc(j.title)+'</span>'+meta(j)+'</div>'+(j.st==7?tag(fmt(views([j]))+' izlenme','var(--good)'):j.st>=5?'<span class="tag">'+(j.st==6?'Yayın kaydı':'İncele')+'</span>':j.st?progress(j):tag(points(j)+'/10')),'detail',j.id,'item')}
function panel(title,list,to){return '<section class="panel '+to+'"><div class="panelhd spread"><h2>'+title+'</h2>'+btn('Tümünü gör','go',to,'link')+'</div>'+(list.length?list.map(item).join(''):empty('Bu aşamada video yok.'))+'</section>'}
function home(){return intro('Merhaba, Mert',ic('CalendarDays',16)+day(new Date()),marketPick()+newBtn())+stats()+'<section class="section"><div class="sectionhd spread"><h2><span class="vio">'+ic('Sparkles',21)+'</span>Öne çıkan fikirler</h2>'+marketPick('mobilepick')+btn('Tümünü gör','go','ideas','link')+'</div><div class="cards homecards">'+(ideas().slice(0,3).map(card).join('')||empty('Yeni bir fikir ekle.'))+'</div></section><div class="bottom">'+panel('Üretim akışı',work().slice(0,3),'studio')+panel('Onay bekleyenler',approvals().slice(0,3),'review')+'</div>'}
const tabs=opts=>'<div class="tabs">'+opts.map(([v,t])=>btn(t,'tab',v,v==tab?'sel':'')).join('')+'</div>'
function ideaPage(){let arr=ideas().filter(j=>tab=='all'||tab=='saved'&&j.fav||tab=='genel'&&!cocuk(j)||tab=='cocuk'&&cocuk(j)||String(j.t)==tab)
return intro('Fikir havuzu','Puanlar editoryal önceliği gösterir.',newBtn()+aiBtn())+'<div class="filterbar">'+tabs([['all','Tümü'],['genel','Genel'],['cocuk','Çocuklar'],['saved','Kaydedilenler'],...TOOLS.map((s,i)=>[String(i),s])])+marketPick()+'</div><div class="cards">'+(arr.map(card).join('')||empty('Bu filtrede fikir yok.'))+'</div>'}
function studio(){return intro('Üretim','Görevi açarak sorumlusunu ve aşamasını güncelle.',marketPick())+'<div class="cards boardgrid">'+[[1],[2],[3,4]].map((st,i)=>{let arr=work().filter(j=>st.includes(j.st));return '<section class="board"><h3 class="spread">'+['Senaryo','Animasyon','Kurgu ve kalite'][i]+tag(arr.length)+'</h3>'+(arr.map(item).join('')||empty('Henüz görev yok.'))+'</section>'}).join('')+'</div><div class="section">'+btn('Fikir havuzunu aç','go','ideas','primary')+'</div>'}
function reviewPage(){return intro('Onay merkezi','Her yayın hedefi ve video sürümü ayrı onaylanır.',marketPick())+'<section class="panel review">'+(approvals().map(item).join('')||empty('Onay bekleyen video yok.'))+'</section>'}
function library(){return intro('Yayın arşivi','Yayını elle doğrulanan videolar',marketPick())+'<section class="panel">'+(pubs().map(item).join('')||empty('Henüz yayın kaydı yok.'))+'</section>'}
function analytics(){
let rows=MS.flatMap(m=>NETS.map(n=>{let arr=jobs().filter(j=>j.m==m&&j.published[n]);return [m,n,arr.length,arr.reduce((s,j)=>s+j.published[n].views,0)]})).filter(x=>db.market=='all'||db.market==x[0])
return intro('Performans','Her hesap kendi yayın kayıtlarıyla ölçülür.',marketPick())+'<div class="twocol">'+rows.map(([m,n,total,v])=>'<div class="panel stack"><div class="row">'+net(n)+'<b>'+n+'</b>'+flag(m)+m+'</div><strong class="pct">'+fmt(v)+'</strong><span class="hint">Görüntülenme · '+total+' yayın</span></div>').join('')+'</div><div class="section">'+panel('Yayın sonuçları',pubs(),'library')+'</div><p class="hint section">Görüntülenmeleri yayın kartından elle güncelleyebilirsin. Ana sayfadaki çizgiler prova moduna ait temsili grafiklerdir.</p>'
}
const tested=x=>Object.keys(x.tests).length>0
const matches=(s,q)=>s.toLocaleLowerCase('tr').includes(q.trim().toLocaleLowerCase('tr'))||s.toLowerCase().includes(q.trim().toLowerCase())
function person(x){const i=TEAM.indexOf(x);return btn(avatar(i)+'<span class="grow"><span class="ititle">'+esc(x.name)+'</span><small>'+esc(x.role)+'</small><small>'+x.id+' · '+(tested(x)?'Prova yapıldı':'Sınav bekliyor')+'</small></span>','person',i,'person')}
function people(){return TEAM.filter(x=>(dept=='all'||x.department==dept)&&(tab=='all'||(tab=='yes')==tested(x))&&matches([x.name,x.role,x.department,x.id].join(' '),query)).map(person).join('')||empty('Sonuç bulunamadı.')}
function teamPage(academy){return intro(academy?'Akademi':'AI ekibi',academy?'11 rol sınandı · 37 rol bekliyor · 75 puanlı yanıt':'Genel Müdürlük ve 18 departmanda 48 rol')+'<div class="filterbar">'+(academy?tabs([['all','Tümü'],['yes','Prova yapıldı'],['no','Sınav bekliyor']]):pick('dept',[['all','Tüm birimler'],...new Set(TEAM.map(x=>x.department))],dept,'Birim','class="depart"'))+'<input type="search" class="depart" id="people" aria-label="Çalışan ara" placeholder="İsim, rol veya kod ara" value="'+esc(query)+'"></div><div class="teamgrid" id="peoplelist">'+people()+'</div>'}
function settings(){return intro('Ayarlar','Mert Yüksel · CEO')+'<div class="stack">'+(window.BULUT?'<section class="panel stack"><h2>Hesap</h2><p class="txt">Kayıtların hesabında saklanır, telefonunda ve bilgisayarında aynı görünür. Çıkış yapınca bu cihazdaki kopya silinir.</p><div class="actions"><span class="tag" id="hesapdurum" style="--t:'+(BULUT.durum=='tamam'?'var(--good)':'var(--orange)')+'">'+BULUT.metin()+'</span>'+btn('Çıkış yap','signout')+'</div></section>':'')+'<section class="panel stack"><h2>Çalışma alanı</h2><p class="txt">Videoları ve görevleri elle yönettiğin Seviye 2 provası. Bu arayüz dışarıya görev göndermez, harcama yapmaz ve paylaşım başlatmaz. Yerel LumenCore veritabanı ayrı çalışır.</p><div class="actions">'+marketPick()+tag(localOK?'Bu tarayıcıya kayıt açık':'Depolama kapalı')+'</div></section><section class="panel stack"><h2>Yedek ve Obsidian</h2><p class="txt">Fikirlerini, onaylarını ve iş geçmişini diğer cihaza taşımak için JSON yedeği kullan. Önizlediğin medya dosyaları yedeğe eklenmez. Günlük raporunu Markdown olarak Obsidian’a aktarabilirsin.</p><div class="actions">'+btn(ic('Download')+'Yedek al','backup')+btn(ic('Upload')+'Yedek yükle','restore')+btn(ic('FileText')+'Obsidian raporu','md','','primary')+'</div><input type="file" hidden id="import" accept=".json,application/json"></section><section class="panel stack"><h2>Örnek içerikler</h2><p class="txt">Örnek videoları gizlemek için temiz bir çalışma alanına geç. Kendi eklediğin fikirler ve ekip kayıtları kalır.</p><div class="row">'+(db.jobs.some(j=>j.demo)?btn('Örnekleri kaldır','clean','','danger'):btn('Örnekleri yükle','examples'))+'</div></section></div>'}
function closeDlg(){if($('#dlg').open)$('#dlg').close();if(videoUrl){URL.revokeObjectURL(videoUrl);videoUrl=''}}
function openDlg(title,body){
 let d=$('#dlg');d.innerHTML='<div class="dh spread"><h2 id="dlgtitle">'+esc(title)+'</h2>'+ib('X','close','Kapat')+'</div><div class="dc">'+body+'</div>';if(!d.open)d.showModal();d.scrollTop=0
}
function field(label,inner){return '<label class="field">'+label+inner+'</label>'}
function input(id,txt='',maxlen=140,props='required'){return '<input id="'+id+'" value="'+esc(txt)+'" maxlength="'+maxlen+'" '+props+'>'}
function area(id,txt=''){return '<textarea id="'+id+'" rows="3" maxlength="2400">'+esc(txt)+'</textarea>'}
const submit=label=>'<button type="submit" class="primary">'+label+'</button>'
const form=(id,fields,action)=>'<form class="stack" id="'+id+'">'+fields+'<div class="actions">'+btn('Vazgeç','close','','plain')+submit(action)+'</div></form>'
function personDlg(i){
 let x=TEAM[i],res=Object.entries(x.tests)
 openDlg(x.name+' · '+x.id,'<section><h2>'+esc(x.role)+'</h2><p class="hint">'+esc(x.department)+' · Yöneticisi '+esc(x.reports_to)+'</p></section><section class="box"><h3>Yazılı prova</h3>'+(res.length?res.map(([mod,scores])=>'<div class="spread"><span class="txt">'+mod+'</span>'+tag(scores.join(' / '),Math.min(...scores)<85?'var(--orange)':'var(--good)')+'</div>').join('')+'<small>Olağan görev / Eksik veri / Yetki sınırı · Her biri en az 85/100</small>':'<p class="hint">Henüz sınava girmedi.</p>')+'</section><section><div class="spread"><h3>Özel talimat · v'+x.prompt_version+'</h3>'+btn(ic('Copy',15)+'Kopyala','copy',i,'link')+'</div><div class="box prompt">'+esc(x.system_prompt)+'</div></section>')
}
const value=s=>$('#'+s).value.trim()
function parts(){return max.map((_,i)=>value('p'+i)===''?null:Number(value('p'+i)))}
function updateGrade(){let s=parts(),w=s.reduce((a,v,i)=>a+(v==null?0:max[i]),0);$('#grade').textContent=points({parts:s})+'/10 · Kapsam %'+Math.round(10*w);$('#provider').innerHTML=mark(TOOLS[value('type')])+' '+TOOLS[value('type')]}
function edit(j){
 active=j?.id||''
 const n=j||{title:'',cat:'',m:db.market=='all'?'TR':db.market,d:35,t:0,parts:[],nets:NETS,art:0}
 openDlg(j?'Fikri düzenle':'Yeni fikir',form('ideaform',
 field('Video başlığı',input('title',n.title,100,'required placeholder="İzleyici hangi sorunun yanıtını arıyor?"'))+
 '<div class="twocol">'+field('Pazar',pick('lang',[['TR','Türkiye · TR'],['EN','Global · EN']],n.m,'Pazar'))+field('Süre (saniye)',input('seconds',n.d,2,'type="number" min="1" max="59" required'))+'</div>'+
 '<div class="row">'+NETS.map((v,i)=>'<label class="checkrow"><input type="checkbox" id="net'+i+'" '+(n.nets.includes(v)?'checked':'')+'>'+net(v)+v+'</label>').join('')+'</div>'+
 field('Açılış cümlesi',input('hook',n.hook,300,''))+field('Finaldeki cevap',input('end',n.end,300,''))+
 '<div class="twocol">'+field('Görsel anlatım',pick('type',TYPES.map((t,i)=>[String(i),t]),String(n.t),'Anlatım'))+field('Kapak örneği',pick('art',['Uzay','Okyanus','Beyin','Şehir','Göz','Tarih','Astronot','Fırtına','Çip'].map((v,i)=>[String(i),v]),String(n.art),'Kapak'))+'</div><div class="row hint">Önerilen araç <span class="row" id="provider"></span></div>'+
 '<div class="spread"><b>Potansiyel</b><span class="green small" id="grade"></span></div><small>Bilmediğin ölçütü boş bırak. Puan başarı yüzdesi değildir.</small><div class="twocol">'+criteria.map((s,i)=>field(s+' · '+fmt(max[i]),input('p'+i,n.parts[i]??'',5,'type="number" min="0" max="'+max[i]+'" step="0.1" placeholder="—"'))).join('')+'</div>'+field('Kaynak veya not',area('source',n.source))+'<div id="issue" class="orange"></div>',j?'Değişiklikleri kaydet':'Fikri kaydet'))
 updateGrade()
}
const why=['Kamera hareketi ve sahne geçişleri için sinematik klip.','Tutarlı sahne çizimleri ve sonradan hareketlendirme.','Veri ve mekanizmaları anlatmak için kodla çizilen şema.']
// Onay, seçilen dosyanın parmak izine (sha256) bağlıdır. Başka dosya seçilince eski onay o dosya için geçerli sayılmaz.
const onayli=(j,n)=>j.approved.includes(n)&&(!secili||secili.iz===j.dosya?.iz)
function hedefler(j){
 return (j.dosya?'<p class="hint">Onaylanan dosya · '+esc(j.dosya.ad)+' · '+j.dosya.iz.slice(0,8)+'</p>':'')+
 (secili?'<p class="hint">'+(!secili.iz?'Dosya okunuyor…':'Seçilen dosya · '+esc(secili.ad)+' · '+secili.iz.slice(0,8))+(secili.iz&&j.approved.length&&secili.iz!==j.dosya?.iz?'<br><span class="orange">Bu dosya henüz onaylanmadı. Önceki onay bu dosya için geçerli değil.</span>':'')+'</p>':'')+j.nets.map(n=>{
 let yes=onayli(j,n),pub=j.published[n]
 return '<section class="box"><div class="spread"><span class="row">'+net(n)+n+' '+j.m+'</span>'+tag(pub?'Yayında':yes?'Onaylandı':'Karar bekliyor',pub||yes?'var(--good)':'var(--orange)')+'</div>'+(pub?'<div class="hint">'+fmt(pub.views)+' görüntülenme · '+esc(pub.time)+'</div>':'')+'<div class="actions">'+(pub||yes?btn(pub?'Ölçümü güncelle':'Yayını kaydet','publish',n):btn(ic('Check',17)+'Sürümü onayla','approve',n,'primary'))+'</div></section>'
 }).join('')
}
async function dosyaSec(j,f){
 const s=secili={id:j.id,ad:f.name,iz:''}
 if(videoUrl)URL.revokeObjectURL(videoUrl)
 videoUrl=URL.createObjectURL(f);$('#player').src=videoUrl;$('#player').hidden=false;$('#hedefler').innerHTML=hedefler(j)
 try{const h=await crypto.subtle.digest('SHA-256',await f.arrayBuffer());s.iz=[...new Uint8Array(h)].map(b=>b.toString(16).padStart(2,'0')).join('')}
 catch{if(secili===s){secili=null;notify('Dosya okunamadı. Yeniden seç.')}}
 if((secili===s||!secili)&&active===j.id&&$('#hedefler'))$('#hedefler').innerHTML=hedefler(j)
}
function onayla(j,n){
 if(!secili||secili.id!==j.id)return notify('Önce onaylayacağın video dosyasını seç.')
 if(!secili.iz)return notify('Dosya okunuyor, birazdan yeniden dene.')
 if(secili.iz!==j.dosya?.iz){
  if(Object.keys(j.published).length)return notify('Bu sürüm yayımlandı. Farklı dosya onaylanamaz.')
  if(j.approved.length){j.approved=[];j.v++;j.st=5;save('Dosya değişti · önceki onaylar sıfırlandı',j)}
  j.dosya={ad:secili.ad,iz:secili.iz}
 }
 if(!j.approved.includes(n))j.approved.push(n)
 if(j.approved.length===j.nets.length)j.st=6
 save(n+' '+j.m+' · v'+j.v+' onaylandı · '+j.dosya.ad+' · '+j.dosya.iz.slice(0,8),j);draw();detail(j)
}
function detail(j){
 active=j.id
 if(secili&&secili.id!==j.id)secili=null
 const id=j.id,live=j.st>0&&j.st<5
 let actions='',more=''
 if(!j.st){actions=ib('Trash2','remove','Fikri sil',id)+btn('Düzenle','edit',id)+btn(ic('Clapperboard',17)+'Üretime al','start',id,'primary')}
 if(live){
 more='<section class="box">'+progress(j)+field('Tek sorumlu',pick('owner',TEAM.slice(0,47).map((x,i)=>[String(i),x.name+' · '+x.role]),String(j.owner),'Görev sahibi'))+field('Teslim notu',area('task',j.task))+'<div class="actions">'+btn('Kaydet','task',id)+'</div></section>'
 actions=btn(j.st==1?'Fikirlere döndür':'Önceki aşama','prev',id)+btn(j.st==4?'Onaya sun':STAGES[j.st+1]+' aşamasına geç','next',id,'primary')
 }
 if(j.st>=5){
 more='<div class="stack"><h3>Yayın hedefleri · v'+j.v+'</h3>'+(j.st<7?'<p class="hint">Önizleme için kendi video dosyanı seç. Dosya yalnızca bu ekranda oynatılır. Onay yalnızca seçtiğin dosya için geçerlidir ve paylaşım başlatmaz.</p><input type="file" accept="video/*" id="media"><video class="reviewvideo" id="player" controls playsinline hidden></video>':'')+'<div class="stack" id="hedefler">'+hedefler(j)+'</div></div>'
 if(!Object.keys(j.published).length)actions=btn('Revizyon iste','revise',id)
 }
 openDlg(STAGES[j.st]+' · '+j.m,cover(j,false)+'<section><div class="row wrap">'+tag(j.demo?'Örnek içerik':(j.cat||'Kendi fikrim'))+j.nets.map(net).join('')+flag(j.m)+'<small>'+j.d+' sn · v'+j.v+'</small></div><h2 class="title">'+esc(j.title)+'</h2></section>'+
 (j.note?'<div class="box txt"><b>Revizyon</b><br>'+esc(j.note)+'</div>':'')+
 (j.st>=5?more+'<div class="actions">'+actions+'</div>':'')+
 '<section>'+(ogretir(j)?'<p class="txt"><b>Ne öğretir?</b><br>'+esc(ogretir(j))+'</p>':'')+'<p class="txt"><b>İlk cümle</b><br>'+esc(j.hook||'Henüz yazılmadı')+'</p><p class="txt"><b>Final</b><br>'+esc(j.end||'Henüz yazılmadı')+'</p></section>'+
 '<section class="box"><div class="row">'+mark(TOOLS[j.t])+'<b>'+TOOLS[j.t]+'</b>'+tag('Öneri')+'</div><p class="txt">'+why[j.t]+'</p><p class="hint">Ses önerisi · ElevenLabs</p></section>'+
 (j.st<5?more+'<div class="actions">'+actions+'</div>':'')+
 '<details><summary>Potansiyel · '+points(j)+'/10</summary><div class="stack box">'+criteria.map((s,i)=>'<div class="spread txt">'+s+'<b>'+(j.parts[i]===null?'—':fmt(j.parts[i]))+' / '+fmt(max[i])+'</b></div>').join('')+'<p class="hint">Kapsam %'+Math.round(10*max.reduce((s,v,i)=>s+(j.parts[i]==null?0:v),0))+' · '+esc(j.demo?'Temsili puanlar. Gerçek araştırma bekleniyor.':j.source||'Kanıt kaydedilmedi.')+'</p></div></details>'+
 (j.st>=5&&j.task?'<p class="txt">Teslim notu · '+esc(j.task)+'</p>':'')+(j.log.length?'<section><h3>Geçmiş</h3>'+historyView(j.log)+'</section>':''))
 if(secili&&videoUrl&&j.st>=5&&j.st<7){$('#player').src=videoUrl;$('#player').hidden=false}
}
const historyView=arr=>arr.map(e=>'<div class="history"><small>'+esc(e.time)+' · '+esc(e.title)+'</small><p>'+esc(e.note)+'</p></div>').join('')
function showSearch(q){
 let arr=db.jobs.filter(j=>matches(j.title+' '+j.m,q)),members=TEAM.filter(x=>matches(x.name+' '+x.role+' '+x.id,q))
 $('#results').innerHTML=arr.map(item).join('')+members.map(person).join('')||empty('Sonuç yok.')
}
// Yeni fikir AI: istek ortak kayda yazılır, bilgisayardaki app/arastir.js araştırır, fikirler kasadan gelir
const AIADIM=['Son bir ayda çok izlenenlere bakılıyor','Yeni fikirler yazılıyor','Benzer videolarla karşılaştırılıyor','Fikirler havuza ekleniyor']
const AIHATA={7:'YouTube verisi alınamadı. Bilgisayarının internet bağlantısını kontrol edip tekrar dene.',8:'Bilgisayarındaki Claude yanıt vermedi. Oturumu kapanmış veya kullanım hakkı dolmuş olabilir.',9:'Araştırma tamamlanamadı. Biraz sonra tekrar dene.'}
let aiSaat
async function ai(tur){ // tur: 'cocuk' ya da boş
 if(!db.istek||db.istek.bitti){
 aiPencere(0,false,tur)
 let d;try{d=await BULUT.arastirma()}catch{closeDlg();return notify('Sunucuya ulaşılamadı. Bağlantını kontrol edip tekrar dene.')}
 db.istek={no:Math.floor(d.surum/10)+1,zaman:Date.now(),...(tur&&{tur})};save()
 }
 aiBak(true)
}
async function aiBak(ac){
 clearTimeout(aiSaat)
 if(!db.istek||db.istek.bitti)return
 let d;try{d=await BULUT.arastirma()}catch{}
 const {no,tur}=db.istek,son=d?Math.floor(d.surum/10):0,adim=son==no?d.surum%10:son>no?5:0 // son>no: başka cihazdan yeni istek başlamış, bu bitmiş
 if(adim>=5){
 try{if(adim==5)await BULUT.kasa()}catch{aiSaat=setTimeout(aiBak,5000);return}
 const yeni=db.jobs.filter(j=>j.istek==no),sonuc=adim==5?yeni.length+' yeni fikir havuza eklendi.':AIHATA[adim]
 db.istek={no,bitti:true};save('Yeni fikir AI'+(tur?' Çocuklar':'')+' · '+sonuc)
 if($('#dlg').open&&!$('#aidurum'))notify(sonuc) // başka pencere açıksa araya girme
 else aiSonuc(yeni,sonuc,tur)
 return
 }
 if(ac===true||$('#dlg').open&&$('#aidurum'))aiPencere(adim,!adim&&d&&Date.now()-new Date(d.zaman)>180000,tur)
 aiSaat=setTimeout(aiBak,3000)
}
function aiPencere(adim,kapali,tur){
 const su=Math.max(1,adim),govde=kapali?'<div class="empty">'+ic('Monitor',29)+'Bilgisayarın kapalı görünüyor. İsteğin kaydedildi, bilgisayar açılınca araştırma kendiliğinden başlar.</div>'
 :'<div class="box stack">'+AIADIM.map((s,i)=>'<div class="row txt'+(i<su?'':' muted')+'"><span class="'+(i+1<su?'aitamam':i+1==su?'aidon':'')+'">'+ic(i+1<su?'Check':i+1==su?'Loader':'CircleDashed',18)+'</span>'+s+'</div>').join('')+'</div><p class="hint">Genelde 2 dakika sürer. Pencereyi kapatabilirsin, fikirler hazır olunca burada açılır.</p>'
 if(!$('#dlg').open||!$('#aidurum'))openDlg(tur?'Çocuk fikirleri araştırılıyor':'Yeni fikirler araştırılıyor','<div id="aidurum" class="stack" role="status"></div>')
 const e=$('#aidurum');if(e.dataset.adim!=adim+'|'+!!kapali){e.dataset.adim=adim+'|'+!!kapali;e.innerHTML=govde}
}
function aiSonuc(yeni,sonuc,tur){
 openDlg(yeni.length?(tur?'Yeni çocuk fikirleri hazır':'Yeni fikirler hazır'):'Yeni fikir AI'+(tur?' Çocuklar':''),'<div id="aidurum" class="stack"><p class="txt">'+esc(sonuc)+(yeni.length?' Ayrıntısını görmek istediğine dokun.':'')+'</p>'+(yeni.length?'<div class="box">'+yeni.map(j=>btn(thumb(j)+'<div class="grow"><span class="ititle">'+esc(j.title)+'</span><small>'+esc(ogretir(j)?'Öğretir: '+ogretir(j):j.hook)+'</small></div>'+tag(points(j)+'/10'),'detail',j.id,'item')).join('')+'</div>':'')+'<div class="actions">'+btn('Kapat','close')+btn(ic('Sparkles',17)+(yeni.length?'Yeniden araştır':'Tekrar dene'),'ai',tur||'','primary')+'</div></div>')
}
function atlas(){
 let lead=ideas()[0]
 openDlg('Atlas · Günlük özet','<div class="row"><span class="orb">'+ic('Sparkles')+'</span><div><b>Merhaba, Mert</b><div class="hint">Paneldeki kayıtlardan hazırlanan özet</div></div></div><p class="txt">'+esc(day(new Date()))+' · '+(db.market=='all'?'Tüm pazarlar':db.market)+'</p><div class="stack">'+(lead?'<div class="box"><h3>En yüksek puanlı fikir</h3>'+item(lead)+'<p class="txt">'+esc(TOOLS[lead.t])+' · '+why[lead.t]+'</p></div>':'')+'<div class="reply">'+work().length+' video üretimde. '+approvals().length+' video onay ve yayın sırasında. '+(approvals().length?'Önce bekleyen sürümleri incele.':lead?'Sıradaki fikri inceleyebilirsin.':'Yeni bir fikir ekleyebilirsin.')+'</div>'+btn('Onay merkezini aç','go','review')+btn('Üretim akışını gör','go','studio')+btn('Obsidian raporunu indir','md','','primary')+'</div><p class="hint">Bu özet tarayıcıda hazırlanır. Harici AI servisi bağlı değil.</p>')
}
function download(body,ext){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([body],{type:ext=='md'?'text/markdown;charset=utf-8':'application/json'}));a.download='YUKSIVO_'+new Date().toISOString().slice(0,10)+'.'+ext;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),10000)}
function md(){
 const clean=s=>String(s).replace(/[<>\u005b\u005d#*_`|]/g,' ').replace(/\s+/g,' ')
 download(['# YUKSIVO · Stüdyo raporu',day(new Date())+' · '+(db.market=='all'?'Tüm pazarlar':db.market),'## Videolar',...jobs().map(j=>'### '+clean(j.title)+(j.demo?' · Örnek':'')+'\n\n- '+j.m+' · '+j.nets.join(' + ')+' · v'+j.v+'\n- '+STAGES[j.st]+' · '+TEAM[j.owner].name+' · '+TOOLS[j.t]+' · '+points(j)+'/10\n- Açılış · '+clean(j.hook)+'\n- Final · '+clean(j.end)+'\n- Not · '+clean(j.task||j.source||'')+'\n- Onaylanan · '+(j.approved.join(', ')||'Yok')+'\n- Görüntülenme · '+fmt(views([j]))),'## Son işlemler',...db.events.slice(0,30).map(e=>'- '+clean(e.time+' · '+e.title+' · '+e.note))].join('\n\n'),'md')
}
function validLog(a){return Array.isArray(a)&&a.every(x=>x&&['title','time','note','id'].every(k=>typeof x[k]=='string'))}
function valid(d){
const int=(n,l,h)=>Number.isInteger(n)&&n>=l&&n<=h
return d?.version===1&&['all',...MS].includes(d.market)&&validLog(d.events)&&Array.isArray(d.jobs)&&new Set(d.jobs.map(j=>j.id)).size===d.jobs.length&&d.jobs.every(j=>j&&typeof j.id=='string'&&/^[a-zA-Z0-9-]+$/.test(j.id)&&typeof j.title=='string'&&MS.includes(j.m)&&int(j.st,0,7)&&int(j.art,0,8)&&int(j.v,1,1e6)&&int(j.owner,0,46)&&int(j.d,1,59)&&int(j.t,0,2)&&Array.isArray(j.nets)&&j.nets.length>0&&j.nets.every(v=>NETS.includes(v))&&Array.isArray(j.approved)&&j.approved.every(v=>j.nets.includes(v))&&j.published&&Object.keys(j.published).every(n=>j.approved.includes(n)&&int(j.published[n].views,0,1e12))&&Array.isArray(j.parts)&&j.parts.length==5&&j.parts.every((p,i)=>p===null||Number.isFinite(p)&&p>=0&&p<=max[i])&&validLog(j.log)&&(j.dosya===undefined||typeof j.dosya?.ad=='string'&&/^[0-9a-f]{64}$/.test(j.dosya.iz)))
}
function confirmBox(title,txt,action,label){openDlg(title,'<p class="txt">'+esc(txt)+'</p><div class="actions">'+btn('Vazgeç','close','','soft')+btn(label,action,'','primary')+'</div>')}
function move(j,st){j.st=st;j.owner=owners[st];save(STAGES[st]+' · '+TEAM[j.owner].name+' sorumlu',j);closeDlg();draw();notify(STAGES[st]+' · '+TEAM[j.owner].name)}
let imported=null
function action(a,id){
 let j=db.jobs.find(x=>x.id===id)||db.jobs.find(x=>x.id===active)
 switch(a){
 case 'menu': document.body.classList.toggle(innerWidth>1050?'fold':'showmenu');break
 case 'go':go(id);break
 case 'close':closeDlg();break
 case 'tab':tab=id;draw();break
 case 'detail':detail(j);break
 case 'new':edit();break
 case 'ai':ai(id);break
 case 'edit':edit(j);break
 case 'atlas':atlas();document.body.classList.remove('showmenu');break
 case 'remove':confirmBox('Fikri sil','“'+j.title+'” havuzdan silinecek.','delete','Sil');break
 case 'delete':db.jobs=db.jobs.filter(x=>x.id!==active);save('Fikir silindi',j);closeDlg();draw();break
 case 'bookmark':j.fav=!j.fav;save();draw();notify(j.fav?'Kaydedilenlere eklendi':'Kayıtlardan çıkarıldı');break
 case 'start':move(j,1);break
 case 'prev':case 'next':case 'task':
  j.owner=Number(value('owner'));j.task=value('task')
  if(a=='task'){save('Görev güncellendi · '+TEAM[j.owner].name,j);closeDlg();draw();notify('Görev kaydedildi')}
  else{if(j.task)save('Teslim · '+j.task,j);move(j,j.st+(a=='next'?1:-1))}break
 case 'approve':onayla(j,id);break
 case 'revise':openDlg('Revizyon iste',form('reviseform','<p class="txt">Yeni sürüm için eski onaylar sıfırlanır.</p>'+field('İlgili aşama',pick('revisionStage',[[1,'Senaryo'],[2,'Animasyon'],[3,'Kurgu']].map(([k,v])=>[String(k),v]),'3','Aşama'))+field('Zaman kodu ve değişiklik','<textarea id="note" required maxlength="1200" rows="4" placeholder="00.08 · Kamera hareketini yavaşlat."></textarea>'),'Revizyona gönder'));break
 case 'publish':{
 let pub=j.published[id]
 openDlg(id+' '+j.m+' · v'+j.v,form('pubform','<p class="txt">Bu form yalnızca elle yaptığın paylaşımın kaydını tutar.</p><input type="hidden" id="network" value="'+id+'">'+field('Yayın bağlantısı',input('url',pub?.url,600,'type="url" required placeholder="https://..."'))+field('Gerçek yayın zamanı',input('date',pub?.date,50,'type="datetime-local" required'))+field('Görüntülenme',input('views',pub?.views??0,13,'type="number" min="0" max="1000000000000" required'))+'<div id="issue" class="orange"></div>','Kaydet'));break}
 case 'alerts':db.read=true;save();draw();openDlg('Bildirimler','<section><h3>Karar bekleyenler</h3>'+(approvals().map(item).join('')||empty('Bekleyen karar yok.'))+'</section><section><h3>Son işlemler</h3>'+(historyView(db.events.slice(0,10))||'<p class="hint">Yeni işlem yok.</p>')+'</section>');break
 case 'search':openDlg('Stüdyoda ara','<input type="search" id="search" placeholder="Video, kişi veya rol" aria-label="Ara"><div class="searchresults" id="results"></div>');showSearch('');$('#search').focus();break
 case 'person':personDlg(+id);break
 case 'copy':navigator.clipboard?.writeText(TEAM[id].system_prompt).then(()=>{$('[data-a="copy"]').textContent='Kopyalandı'}).catch(()=>{$('[data-a="copy"]').textContent='Elle seçip kopyala'});if(!navigator.clipboard)$('[data-a="copy"]').textContent='Elle seçip kopyala';break
 case 'md':md();break
 case 'backup':download(JSON.stringify(db,null,2),'json');break
 case 'restore':$('#import').click();break
 case 'restoreOk':if(imported){db=imported;imported=null;save();go('home');notify('Yedek yüklendi')}break
 case 'signout':confirmBox('Çıkış yap',BULUT.bekliyor()?'Henüz hesabına kaydedilmemiş değişiklikler var. Şimdi çıkarsan bunlar silinir.':'Bu cihazdaki kopya silinir. Kayıtların hesabında kalır.','signoutOk','Çıkış yap');break
 case 'signoutOk':BULUT.cikis();break
 case 'clean':confirmBox('Örnekleri kaldır','Örnek içerikler üstünde yaptığın değişiklikler de silinir. Kendin oluşturduğun fikirler korunur.','clear','Kaldır');break
 case 'clear':db.jobs=db.jobs.filter(j=>!j.demo);db.events=db.events.filter(e=>!/^s\d+$/.test(e.id));save();closeDlg();draw();break
 case 'examples':db.jobs.push(...seed().jobs.filter(j=>!db.jobs.some(x=>x.id===j.id)));save();go('home');break
 }}
document.addEventListener('click',e=>{let b=e.target.closest('[data-a]');if(b)action(b.dataset.a,b.dataset.id);else if(e.target==$('#dlg')){let r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDlg()}})
document.addEventListener('keydown',e=>{
 if(e.key=='Escape')document.body.classList.remove('showmenu')
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()=='k'&&!$('#dlg').open){e.preventDefault();action('search')}
 if(['Enter',' '].includes(e.key)&&e.target.matches('article.idea')){e.preventDefault();e.target.click()}
})
document.addEventListener('input',e=>{
 const x=e.target
 if(x.id=='search')showSearch(x.value)
 if(x.id=='people'){query=x.value;$('#peoplelist').innerHTML=people()}
 if(x.closest('#ideaform'))updateGrade()
})
document.addEventListener('change',async e=>{
 const x=e.target
 if(x.id.startsWith('market')){db.market=x.value;save();draw()}
 if(x.id=='dept'){dept=x.value;$('#peoplelist').innerHTML=people()}
 if(x.id=='media'&&x.files[0]){const j=db.jobs.find(v=>v.id==active);if(j)await dosyaSec(j,x.files[0])}
 if(x.id=='import'&&x.files[0]){
 try{if(x.files[0].size>10000000)throw Error();let d=JSON.parse(await x.files[0].text());if(!valid(d))throw Error();imported=d;confirmBox('Yedeği yükle',d.jobs.length+' kayıt mevcut stüdyo verilerinin yerini alacak.','restoreOk','Yükle')}catch{notify('Geçersiz veya çok büyük yedek.')}x.value=''}
})
$('#dlg').addEventListener('close',()=>{secili=null;if(videoUrl){URL.revokeObjectURL(videoUrl);videoUrl=''}})
document.addEventListener('submit',e=>{
 e.preventDefault();const j=db.jobs.find(x=>x.id==active)
 if(e.target.id=='ideaform'){
 let nets=NETS.filter((n,i)=>$('#net'+i).checked)
 if(!nets.length||!value('title')){$('#issue').textContent='Başlık ve en az bir yayın hedefi gerekli.';return}
 const n=j||{id:'u'+Date.now(),approved:[],published:{},owner:1,st:0,log:[],v:1}
 Object.assign(n,{title:value('title'),m:value('lang'),t:Number(value('type')),d:Number(value('seconds')),art:Number(value('art')),hook:value('hook'),end:value('end'),source:value('source'),nets,parts:parts()})
 if(!j)db.jobs.unshift(n)
 if(db.market!=n.m)db.market='all'
 save(j?'Fikir güncellendi':'Yeni fikir eklendi',n);go('ideas');detail(n)
 }
 if(e.target.id=='reviseform'&&value('note')){j.v++;j.note=value('note');j.approved=[];delete j.dosya;save('Revizyon · '+j.note,j);move(j,+value('revisionStage'))}
 if(e.target.id=='pubform'){
 const n=value('network'),date=value('date'),url=value('url')
 if(!/^https?:\/\//i.test(url)||new Date(date).getTime()>Date.now()){$('#issue').textContent='Geçerli bir bağlantı ve geçmiş bir zaman gir.';return}
 j.published[n]={views:Number(value('views')),time:new Date(date).toLocaleString('tr-TR'),date,url};if(j.nets.every(m=>j.published[m])){j.st=7;j.owner=37}
 save(n+' · Yayın kaydı güncellendi',j);closeDlg();draw();notify('Yayın kaydı güncellendi')}
})
// veri.js varsa kasadaki fikirleri bir kez ekler; kullanıcının değiştirdiği veya sildiği kaydı ezmez
function kasaAl(){
 if(typeof KASA=='undefined')return
 if(!db.kasa)db.jobs=db.jobs.filter(j=>!j.demo||j.log.length||j.fav)
 const alinan=db.kasa||[],yeni=KASA.filter(k=>!alinan.includes(k.id)&&!db.jobs.some(j=>j.id===k.id))
 if(db.kasa&&KASA.every(k=>alinan.includes(k.id)))return
 db.jobs.unshift(...yeni);db.kasa=[...new Set([...alinan,...KASA.map(k=>k.id)])];save()
}
window.addEventListener('storage',e=>{if(e.key==key&&e.newValue){try{let d=JSON.parse(e.newValue);if(valid(d)){db=d;closeDlg();draw();notify('Diğer sekmedeki kayıtlar yüklendi.');aiBak()}}catch{}}})
kasaAl()
draw()
aiBak()
