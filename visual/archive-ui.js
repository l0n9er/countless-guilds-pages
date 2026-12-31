'use strict'
// 媒体键是跨站和离线包共用的相对编号。详情与导出使用同一个解析器。
const assetPath=key=>{
 if(key.startsWith('#'))return ''
 if(key.startsWith(':'))return key.slice(1)
 for(const [prefix,url] of Object.entries(archiveData.roots))if(key.startsWith(prefix))return url+key.slice(prefix.length)
 return '../'+key
}
const assetView=(key,j)=>{
 const kind=key.startsWith('#')?'glyph':/\.(mp4|webm)$/.test(key)?'movie':/\.(wav|ogg|m4a)$/.test(key)?'audio':'sheet'
 return {kind,asset:assetPath(key),key,name:({glyph:'图标',audio:'原声',movie:key.startsWith('@atlas/fx')?'游戏内演示':'录像',sheet:j?'参考图':'画面'})[kind]}
}
const archiveGroups=Object.entries(archiveData.groups)
const inventory=archiveData.items.map(([cat,section,key,label,media,rule,old,file,rev])=>{
 const t={asset:true,id:'asset-'+key,cat,section,label,old,file,rule,rev,title:archiveData.groups[cat]+' · '+section,views:media.map(assetView)}
 const origin=archiveData.origins?.routes[key]
 if(origin){
  t.origin=origin
  t.views.forEach((v,i)=>v.name=archiveData.origins.stages[i])
 }
 byId.set(t.id,t)
 return t
})
const categorySets=archiveGroups.map(([cat,label])=>[label,inventory.filter(t=>t.cat===cat)])
allItems.push(...inventory)
bookSets.push(...categorySets)
const covers={land:'sky-sunset.webp',rooms:'@atlas/rooms/lobby.webp',gear:'g4/kitGear.webp',goods:'new-salt-detail.webp',fx:'g3/arrow.webp',ui:'g4/kitHome.png',music:'new-evening.webp',sfx:'new-astral-detail.webp',studio:'new-dyer-work.webp'}
const archiveTotal=()=>`资产 ${done(inventory)} / ${inventory.length}`
const activeList={cat:'',sub:'',word:'',status:'',era:'',page:0}
let lastListing=null
const perPage=18
let flattened=''
const tileStyle=(url,index,cols,rows)=>`background-image:url("${url}");background-size:${cols*100}% ${rows*100}%;background-position:${(index%cols)*100/(cols-1)}% ${Math.floor(index/cols)*100/(rows-1)}%`
function assetGlyph(key){
 const k=key.slice(1)
 if(RELICS[k])return relic(k)
 const tile=k.startsWith('tile'),style=tile?tileStyle(assetPath(archiveData.tiles),+k.slice(4),4,3):tileStyle('../g2/heraldry.png',archiveData.glyphs[k],10,11)
 return `<i class="relic" aria-hidden="true" style='${style}'></i>`
}
function archiveMatch(t){
 const {cat,sub,word,status,era}=activeList,r=row(t.id)
 if(cat&&cat!==t.cat||sub&&sub!==t.section||era&&t.old!==Number(era))return false
 if(status==='note'&&!r.note||status==='again'&&!r.stale||status!==''&&Number.isFinite(+status)&&r.vote!==+status)return false
 return !word||[t.title,t.label,t.rule,t.file,t.id].join(' ').toLowerCase().includes(word.trim().toLowerCase())
}
const assetList=()=>inventory.filter(archiveMatch)
const assetURL=(group,sub='')=>'#archive'+(group?'/'+group+(sub?'/'+encodeURIComponent(sub):''):'')
const opt=(key,title,choice)=>`<option value="${escapeHtml(key)}" ${choice===key?'selected':''}>${escapeHtml(title)}</option>`
function assetArt(t){
 const v=t.views[0]
 if(v.kind==='glyph')return assetGlyph(v.key)
 if(v.kind==='audio')return `<div class="listen">${wave(t)}<b>▶</b></div>`
 if(v.kind==='movie')return `<video muted playsinline preload="metadata" src="${v.asset}#t=0.38"></video><i class="play">▶</i>`
 return `<img loading="lazy" alt="" decoding="async" src="${v.asset}">`
}
function wave(t){
 const list=archiveData.waves?.[t.id.slice(6)]
 return list?`<div class="wave">${list.map(h=>`<i style="height:${Math.max(4,h)}%"></i>`).join('')}</div>`:''
}
function library(cat='',raw=''){
 let sub=''
 try{sub=decodeURIComponent(raw)}catch{}
 if(!Object.hasOwn(archiveData.groups,cat))cat=''
 const sections=[...new Set(inventory.filter(t=>t.cat===cat).map(t=>t.section))]
 if(!sections.includes(sub))sub=''
 if(cat!==activeList.cat||sub!==activeList.sub)flattened=''
 if(cat!==activeList.cat||sub!==activeList.sub)Object.assign(activeList,{cat,sub,word:'',status:'',era:'',page:0})
 const label=archiveData.groups[cat],a=activeList
 el.innerHTML=`<section class="vault"><div class="sectionHead"><h1>${cat?`<a href="#archive">‹　资产档案</a> <em>/</em> ${label}`:'资产档案'}</h1>
 <small>${archiveTotal()}</small>${cat==='sfx'?'<a class="textLink" href="#listen">武器盲听 ↗</a>':'<a class="textLink" href="#cast">人物档案 ↗</a>'}</div>
 <div class="findbar">
 <input type="search" maxlength="70" id="look" placeholder="${cat?'在'+label+'中查找':'搜索所有资产'}" aria-label="搜索资产">
 ${cat?`<select id="part" aria-label="二级分类">${opt('','全部分组',sub)}${sections.map(s=>opt(s,s+'　'+inventory.filter(t=>t.cat===cat&&t.section===s).length,sub)).join('')}</select>`:''}
 <select id="era" aria-label="版本范围">${[['','全部版本'],['0','当前'],['1','留档与提案']].map(([k,s])=>opt(k,s,a.era)).join('')}</select>
 <select id="statusFilter" aria-label="审阅状态">${[['','全部状态'],['0','未审'],['again','需复审'],['2','需调整'],['1','通过'],['3','待定'],['note','有批注']].map(([k,s])=>opt(k,s,a.status)).join('')}</select>
 <button id="clearAsset">重置</button></div><div id="results"></div></section>`
 $('#look').value=a.word
 const filter=(k,v)=>{a[k]=v;a.page=0;listGrid()}
 $('#look').oninput=e=>filter('word',e.target.value)
 $('#statusFilter').onchange=e=>filter('status',e.target.value)
 $('#era').onchange=e=>filter('era',e.target.value)
 if(cat)$('#part').onchange=e=>{a.sub=e.target.value;a.page=0;flattened=a.sub?'':a.cat;history.replaceState(null,'',assetURL(cat,a.sub));listGrid()}
 $('#clearAsset').onclick=()=>{flattened='';Object.assign(a,{word:'',sub:'',era:'',status:'',page:0});history.replaceState(null,'',assetURL(cat));library(cat)}
 listGrid()
}
function listGrid(){
 const a=activeList,wrap=$('#results')
 if(!a.cat&&!a.word&&!a.status&&!a.era){
  lastListing=null
  wrap.innerHTML=`<div class="shelf">${categorySets.map(([label,list],j)=>{
   const cat=list[0].cat,n=done(list)
   return `<a href="${assetURL(cat)}"><img src="${assetPath(covers[cat])}" alt=""><div><small>${two(j+1)}　/　${new Set(list.map(t=>t.section)).size} 组</small><h2>${label}</h2><span>${n} / ${list.length} 已审</span></div><i style="width:${n/list.length*100}%"></i></a>`
  }).join('')}</div>`
  return
 }
 const list=assetList()
 if(a.cat&&!a.sub&&!a.word&&!a.status&&!a.era&&flattened!==a.cat){
  const subs=[...new Set(list.map(t=>t.section))]
  lastListing=null
  wrap.innerHTML=`<div class="pagebar"><span>${subs.length} 组　·　${list.length} 项</span><button id="expandAll">逐项查看 →</button></div>
  <div class="groupGrid">${subs.map(name=>{
   const bucket=list.filter(t=>t.section===name),cover=bucket.find(t=>!t.old)||bucket[0]
   return `<a href="${assetURL(a.cat,name)}"><div class="sample ${cover.views[0].kind}">${assetArt(cover)}</div>
   <div><h3>${escapeHtml(name)}</h3><small>已审 ${done(bucket)} / ${bucket.length}</small></div><b>›</b></a>`
  }).join('')}</div>`
  $('#expandAll').onclick=()=>{flattened=a.cat;listGrid()}
  return
 }
 const pages=Math.ceil(list.length/perPage)
 lastListing=list
 a.page=Math.min(a.page,Math.max(0,pages-1))
 const pager=`<div class="pagebar">${a.cat?`<button data-allgroups>‹ 分组</button>`:''}<span>${list.length} 项　·　已审 ${done(list)}</span>
 ${pages>1?`<button data-turn="-1" ${a.page?'':'disabled'}>‹ 上一页</button><small>${a.page+1} / ${pages}</small><button data-turn="1" ${a.page+1===pages?'disabled':''}>下一页 ›</button>`:''}</div>`
 wrap.innerHTML=pager+`<div class="assetGrid">${list.slice(a.page*perPage,(a.page+1)*perPage).map(t=>{
  const r=row(t.id)
  return `<article><a href="${linkTo(t)}"><div class="sample ${t.views[0].kind}">${assetArt(t)}${t.old?'<small>留档</small>':''}</div>
  <div class="tileName"><small>${escapeHtml(a.cat?t.section:t.title)}</small><h3>${escapeHtml(t.label)}</h3></div></a>
  <div class="tileActions">${badged(t)}<button aria-label="勾选通过 ${escapeHtml(t.label)}" data-pass="${t.id}" aria-pressed="${r.vote===1}">${icon('check',16)}</button>
  <a href="${linkTo(t)}" data-annotate title="批注" aria-label="批注 ${escapeHtml(t.label)}">${icon('pencil',16)}${r.note?' 已批注':' 批注'}</a></div></article>`
 }).join('')||'<div class="empty">没有符合条件的项目</div>'}</div>`+(pages>1?pager:'')
 $$('[data-allgroups]').forEach(b=>b.onclick=()=>{flattened='';$('#clearAsset').click();window.scrollTo(0,0)})
 $$('[data-turn]').forEach(b=>b.onclick=()=>{a.page+=Number(b.dataset.turn);listGrid();window.scrollTo(0,0)})
 $$('[data-pass]').forEach(b=>b.onclick=()=>{
  const t=byId.get(b.dataset.pass),r=row(t.id)
  reviews[t.id]={...r,rev:t.rev,stale:false,vote:r.vote===1?0:1}
  save();listGrid();$('.vault .sectionHead small').textContent=archiveTotal()
 })
}
// 资产录像按原片时间定位。保留以秒为单位的历史批注和分享地址。
function movieStart(timing,index){
 return timing.at?timing.at[index]:timing.start+index*timing.step
}
function movieIndex(timing,seconds){
 let low=0,high=timing.count
 while(low+1<high){
  const mid=Math.floor((low+high)/2)
  if(movieStart(timing,mid)<=seconds+1e-6)low=mid
  else high=mid
 }
 return low
}
// 跳到帧内，防止时间取整后再次停在上一帧。
function movieFrameTime(timing,pos,duration){
 const start=movieStart(timing,pos)
 const end=pos+1<timing.count?movieStart(timing,pos+1):duration
 return start+Math.max(0,end-start)*.25
}
// 可直接对照同一次出勤的不同状态、同一笔订单的两种选择或实录的新旧版本。两边独立审阅。
// 两次同档出勤的分支时长不同。帧号从零开始，分支分别按实际操作和回执定位。
const routeChapters={
 'w3route/turn.mp4':{frames:[0,156,245,393,506,588],action:'引路',count:639},
 'w3route/lead.mp4':{frames:[0,156,245,368,549,631],action:'交锋',count:682}
}
function routeMarks(v,timing){
 const marks=routeChapters[v.key]
 return marks&&marks.count===timing?.count&&timing.step===1/15?marks:null
}
function routeStage(marks,frame){
 return marks.frames.reduce((index,start,i)=>frame>=start?i:index,0)
}
const archivePairs=[
 {"ids":["asset-folio-first","asset-folio-old-first"],"labels":["看新版","看旧版"]},
 {"ids":["asset-folio-hover","asset-folio-home"],"labels":["看井口集合的备份","看交班前"]},
 {"ids":["asset-folio-found","asset-folio-old-found"],"labels":["看新版结果","看旧版结果"]},
 {"ids":["asset-folio-compare","asset-folio-narrow"],"labels":["看主备差异","看小窗名单"]},
 {"ids":["asset-folio-one","asset-folio-backup"],"labels":["看同名两份","只看上次备份"]},
 {"ids":["asset-folio-saved","asset-folio-focus"],"labels":["看保存回执","看收起后焦点"]},
 {"ids":["asset-shelf-first","asset-shelf-next"],"labels":["看第一页","看下一页"]},
 {"ids":["asset-shelf-query","asset-shelf-empty"],"labels":["看搜索结果","看没有结果"]},
 {"ids":["asset-shelf-both","asset-shelf-backups"],"labels":["看同名主备","看备份页"]},
 {"ids":["asset-resume-start","asset-resume-old-start"],"labels":["看新版","看旧版"]},
 {"ids":["asset-resume-slots","asset-resume-old-slots"],"labels":["看新版","看旧版"]},
 {"ids":["asset-resume-named","asset-resume-compact"],"labels":["看命名档","看默认入口"]},
 {"ids":["asset-resume-arrive","asset-resume-old-arrive"],"labels":["看到站队伍","看旧版"]},
 {"ids":["asset-resume-cart","asset-resume-old-cart"],"labels":["看矿车焦点","看旧焦点"]},
 {"ids":["asset-resume-hunt","asset-resume-general"],"labels":["看雾松口","看原入口"]},
 {"ids":["asset-resume-bill","asset-resume-old-bill"],"labels":["看零点入口","看旧版"]},
 {"ids":["asset-resume-preview","asset-resume-backup"],"labels":["看两份进度","看读回结果"]},
 {"ids":["asset-resume-denied","asset-resume-retry"],"labels":["看写入受阻","看重试结果"]},
 {"ids":["asset-duet-first","asset-duet-old"],"labels":["看两处操作","看旧版"]},
 {"ids":["asset-duet-map","asset-duet-arrive"],"labels":["看全境","看采场队"]},
 {"ids":["asset-duet-cart","asset-duet-stuck"],"labels":["看修正后","看修正前"]},
 {"ids":["asset-duet-both","asset-duet-back"],"labels":["看接战前","看交还后"]},
 {"ids":["asset-duet-patrol","asset-duet-order"],"labels":["看出发阵容","看集火与列盾"]},
 {"ids":["asset-duet-leave","asset-duet-resume"],"labels":["看退出交锋","看回到矿车"]},
 {"ids":["asset-duet-full","asset-duet-guard"],"labels":["看先交矿","看余下一队"]},
 {"ids":["asset-duet-home","asset-duet-book"],"labels":["看两队归来","看归队簿"]},
 {"ids":["asset-midnight-report","asset-midnight-old"],"labels":["看新版月报","看旧版月报"]},
 {"ids":["asset-midnight-due","asset-midnight-before"],"labels":["看新版预测","看旧版预测"]},
 {"ids":["asset-midnight-hunt","asset-midnight-next"],"labels":["看第二笔","看次月"]},
 {"ids":["asset-midnight-minute","asset-midnight-resume"],"labels":["看付款前","看付款后"]},
 {"ids":["asset-midnight-map","asset-midnight-home"],"labels":["看暂停处","看下一站"]},
 {"ids":["asset-midnight-two","asset-midnight-choose"],"labels":["看付款前","看两队入口"]},
 {"ids":["asset-midnight-selected","asset-midnight-hold"],"labels":["看第二队","看付款回执"]},
 {"ids":["asset-midnight-wait","asset-midnight-forest"],"labels":["看月报","看现场"]},
 {ids:['asset-fades-trip','asset-fades-old'],labels:['切到新版','切到旧版'],stops:[['出门遇敌',2.40],['折返接战',7.15]]},
 ...['guard','bell','last'].map(part=>({
  ids:['asset-lionmix-'+part,'asset-lionmix-'+part+'-old'],labels:['切到新版','切到旧版']
 })),
 {ids:['asset-route-turn','asset-route-lead'],labels:['看引路','看交锋']},
 {ids:['asset-route-guide','asset-route-aim'],labels:['看引路','看集火']},
 {ids:['asset-route-settled','asset-route-old'],labels:['看新取景','看旧取景']},
 {ids:['asset-route-wall','asset-route-roof'],labels:['看塔后','看屋后']},
 {ids:['asset-route-canopy','asset-route-open'],labels:['看树冠','看开阔处']},
 {ids:['asset-route-clear','asset-route-zoom'],labels:['看跟队','看拉近']},
 {ids:['asset-route-stair','asset-route-drive'],labels:['引路回执','交锋回执']},
 {ids:['asset-route-small','asset-route-plain'],labels:['大字引路','大字交锋']},
 {ids:['asset-route-report','asset-route-ore'],labels:['林地详情','采场详情']},
 {ids:['asset-orders-pair','asset-orders-restored'],labels:['看集火','看撤回']},
 {ids:['asset-orders-ready','asset-orders-before'],labels:['看新版布阵','看旧版布阵']},
 {ids:['asset-orders-guard','asset-orders-stay'],labels:['看锁定','看离场']},
 {ids:['asset-orders-patrol','asset-orders-order'],labels:['看托管','看接管']},
 {ids:['asset-orders-resend','asset-orders-handoff'],labels:['看交接失败','看回到地图']},
 {ids:['asset-orders-retry','asset-orders-keep'],labels:['看重试','看保留']},
 {ids:['asset-orders-hold','asset-orders-flank'],labels:['看盾前弓后','看分路']},
 {ids:['asset-orders-caravan','asset-orders-caravanswap'],labels:['看贴车','看截击']},
 {ids:['asset-site-tracks','asset-site-old-mia'],labels:['看新焦点','看旧焦点']},
 {ids:['asset-site-choice','asset-site-old-fork'],labels:['看新路牌','看旧路牌']},
 {ids:['asset-site-paused','asset-site-other'],labels:['看林地队','看采场队']},
 {ids:['asset-site-home','asset-site-retry'],labels:['看归群','看重试']},
 {ids:['asset-site-risk','asset-site-wagon'],labels:['看兽群','看窑路']},
 {ids:['asset-site-half','asset-site-full'],labels:['看半车','看满车']},
 {ids:['asset-roster-guard','asset-roster-token'],labels:['看立绘','看物件']},
 {ids:['asset-roster-trail','asset-roster-stone'],labels:['看雾松口','看采场']},
 {ids:['asset-roster-light','asset-roster-escort'],labels:['看派遣','看亲往']},
 {ids:['asset-roster-sent','asset-roster-pair'],labels:['看一队','看两队']},
 {ids:['asset-roster-paid','asset-roster-book'],labels:['看回执','看明细']},
 {ids:['asset-return-prior','asset-return-south'],labels:['旧版首帧','新版首帧']},
 {ids:['asset-follow-ride','asset-formation-ride'],labels:['旧版同帧','新版同帧']},
 {ids:['asset-follow-south','asset-formation-south'],labels:['旧版对照','新版对照']},
 {ids:['asset-fork-passed','asset-fork-changed'],labels:['切到北桥','切到南桥']},
 {ids:['asset-fork-delivery','asset-fork-south'],labels:['切到北桥','切到南桥']}
]
// 切换身份时保留同一件事。每人使用自己的审阅记录，画面只引用既有城镇。
function wireOrigin(t,v){
 const stage=t.views.indexOf(v)
 const [,heading,story]=t.origin.beats[stage]
 const links=Object.entries(archiveData.origins.routes).map(([key,who])=>{
  const other=byId.get('asset-'+key)
  return `<a href="${linkTo(other,stage)}" ${other===t?'aria-current="page"':''}><b>${escapeHtml(who.hero)}</b><small>${escapeHtml(who.city)}</small></a>`
 })
 const panel=document.createElement('div')
 panel.className='origin'
 panel.innerHTML=`<div class="originTitle">剧情提案　/　雪地信号旗</div>
  <div class="originPeople" role="navigation" aria-label="换主角看同一件事">${links.join('')}</div>
  <section class="originBeat" aria-live="polite"><h2>${escapeHtml(heading)}</h2><p>${escapeHtml(story)}</p></section>`
 const bar=$('.left .variants')
 bar.setAttribute('role','group')
 bar.setAttribute('aria-label','选择开局或信号旗的去向')
 panel.querySelector('.originBeat').before(bar)
 $('.left .imageTop').before(panel)
 $('.left .imageTop small').textContent='场景参考 · 已有画面'
 $('.reader aside .byline').textContent='主线构想　/　待审'
}
function wireComparison(t,v){
 if(t.id==="asset-refit-nico")return refitNico()
 if(t.origin)return wireOrigin(t,v)
 const pair=archivePairs.find(p=>p.ids.includes(t.id))
 if(!pair)return
 if(t.id.startsWith('asset-folio-')){
  const steps=[['first','新旧总览'],['hover','指向预览'],['found','按地点找'],['compare','恢复对照'],['one','同名主备'],['saved','另存定位']]
  const nav=document.createElement('div')
  nav.setAttribute('role','navigation')
  nav.className='folioSteps'
  nav.setAttribute('aria-label','公会见闻分项审阅')
  for(const [key,label] of steps){
   const entry=byId.get('asset-folio-'+key)
   if(!entry)continue
   const link=document.createElement('a')
   link.href=linkTo(entry,0)
   link.textContent=label
   if(pair.ids.includes(entry.id))link.setAttribute('aria-current','page')
   nav.append(link)
  }
  $('.left .imageTop').before(nav)
 }
 const next=1-pair.ids.indexOf(t.id),target=byId.get(pair.ids[next])
 if(!target||target.views[0]?.kind!==v.kind)return
 const video=$('.media .film'),timing=archiveData.timing?.[v.key],other=archiveData.timing?.[target.views[0].key]
 const marks=routeMarks(v,timing),alt=routeMarks(target.views[0],other)
 if(video&&(!timing||!other||timing.step!==other.step||timing.at||other.at))return
 if(video&&timing.count!==other.count&&!(marks&&alt))return
 const audio=$('.media audio')
 if(audio&&pair.stops){
  const bar=$('.variants')
  bar.hidden=false
  bar.replaceChildren()
  bar.setAttribute('role','group')
  bar.setAttribute('aria-label','试听场景')
  for(const [label,time] of pair.stops){
   const jump=document.createElement('button')
   jump.textContent=label
   jump.dataset.listenAt=time
   jump.onclick=()=>{
    // 从转场前开始听。音源尚未就绪时，避免原有批注位置覆盖刚选的停点。
    audio.onloadedmetadata=null
    audio.currentTime=time
    audio.play().catch(()=>{})
   }
   bar.append(jump)
  }
 }
 const button=document.createElement('button')
 button.textContent=pair.labels[next]
 button.dataset.compare=target.id
 button.title=target.label
 button.onclick=()=>{
  let url=linkTo(target,0)
  const playing=audio&&!audio.paused&&!audio.ended
  if(audio){
   // 成对音频按相同采样切段。暂停时保留停点，听完切版则从头开始。
   url+='/s'+Number((audio.ended?0:audio.currentTime).toFixed(6))
   audio.pause()
  }
  if(video){
   if(video.readyState<1)return
   video.pause()
   const frame=movieIndex(timing,video.currentTime)
   // 共享开场可以同帧比较。不同长度的行动按节点切换，返程后再对齐相对帧。
   let dest=frame
   if(marks&&alt&&frame>=253){
    const stage=routeStage(marks,frame)
    dest=alt.frames[stage]+(stage>=4?frame-marks.frames[stage]:0)
   }
   url+='/s'+Number((movieStart(other,dest)+other.step*.5).toFixed(6))
  }
  const gray=$('.media').classList.contains('gray')
  history.replaceState(null,'',url)
  render()
  if(audio){
   const replacement=$('.media audio')
   replacement.loop=audio.loop
   $('[data-loop]').setAttribute('aria-pressed',String(audio.loop))
   if(playing)replacement.play().catch(()=>{})
  }
  if(gray)$('[data-act="gray"]').click()
  $('[data-compare]')?.focus({preventScroll:true})
 }
 $('.imageTop>div').prepend(button)
}
function wireAssetMovie(v){
 const video=$('.film'),timing=archiveData.timing?.[v.key],counter=$('[data-counter]')
 const controls=$$('[data-time]')
 if(!timing){
  counter.textContent=v.name
  controls.forEach(button=>button.hidden=true)
  return
 }
 const marks=routeMarks(v,timing)
 const stops=[]
 if(marks){
  const bar=$('.variants')
  bar.hidden=false
  bar.replaceChildren()
  bar.setAttribute('aria-label','出勤阶段')
  bar.setAttribute('role','group')
  const labels=['大厅','出发','岔路',marks.action,'返程','归队']
  marks.frames.forEach((frame,i)=>{
   const b=document.createElement('button')
   b.textContent=labels[i]
   b.dataset.stage=i
   b.onclick=()=>{
    video.pause()
    video.currentTime=movieFrameTime(timing,frame,video.duration)
    update()
   }
   bar.append(b)
   stops.push(b)
  })
 }
 const index=()=>movieIndex(timing,video.currentTime||0)
 let last=-1
 const update=()=>{
  const pos=index()
  if(video.readyState>=1&&pos===last)return
  if(video.readyState>=1)last=pos
  if(marks){
   const selected=routeStage(marks,pos)
   stops.forEach((b,i)=>{
    b.disabled=video.readyState<1
    b.setAttribute('aria-pressed',String(i===selected))
   })
  }
  counter.textContent=(pos+1)+' / '+timing.count+' 帧'
  for(const button of controls){
   button.disabled=!(video.readyState>=1)||(button.dataset.time==='-1'?pos===0:pos===timing.count-1)
  }
 }
 for(const button of controls)button.onclick=()=>{
  video.pause()
  const pos=Math.min(timing.count-1,Math.max(0,index()+Number(button.dataset.time)))
  video.currentTime=movieFrameTime(timing,pos,video.duration)
  update()
 }
 video.ontimeupdate=video.onseeked=video.onloadeddata=video.onpause=video.onended=update
 if(video.requestVideoFrameCallback){
  let pending=null
  const frame=()=>{
   pending=null
   if(!video.isConnected||video.paused)return
   update()
   pending=video.requestVideoFrameCallback(frame)
  }
  video.onplay=()=>{if(pending===null)pending=video.requestVideoFrameCallback(frame)}
 }
 update()
}
function assetSample(v,t){
 if(v.kind==='glyph')return `<div class="bigGlyph">${assetGlyph(v.key)}</div>`
 if(v.kind==='movie')return `<video class="film" controls playsinline preload="metadata" src="${v.asset}"></video><div class="transport"><button data-time="-1">‹ 上一帧</button><button data-act="slow">慢放</button><button data-time="1">下一帧 ›</button></div>`
 if(v.kind==='audio'){
  const fallback=v.asset.endsWith('.ogg')?`<source src="${v.asset.slice(0,-4)}.m4a" type="audio/mp4">`:''
  return `<div class="audition"><div>${wave(t)}<audio controls preload="metadata"><source src="${v.asset}">${fallback}</audio><button data-loop aria-pressed="false">循环</button></div></div>`
 }
 return `<button class="picture" data-act="zoom" aria-label="放大原图">${pic(v.asset,escapeHtml(t.label))}</button>`
}
function assetNavigation(t){
 if(!lastListing?.includes(t)){
  Object.assign(activeList,{cat:t.cat,sub:t.section,word:'',status:'',era:'',page:0});lastListing=assetList()
 }
 const index=lastListing.indexOf(t)
 activeList.page=Math.floor(index/perPage)
 return [lastListing,index,assetURL(activeList.cat,activeList.sub)]
}
function archivePrint(){
 return categorySets.map(([label,items])=>{
  const chosen=items.filter(t=>hasReview(row(t.id)))
  if(!chosen.length)return ''
  return `<section><h2>${label}　·　${done(items)} / ${items.length}</h2>${chosen.map(t=>{
   const r=row(t.id)
   return `<article><h3>${escapeHtml(t.label)} · ${r.stale?'需复审':gradesUI[r.vote]}</h3><p>${escapeHtml(t.section)} · ${escapeHtml(referenceText(t,r))}</p><blockquote>${escapeHtml(r.note)}</blockquote></article>`
  }).join('')}</section>`
 }).join('')
}

// 手册中的独立交互稿。道具与画稿来自公开图集，试换只保留到离开本条目。
function refitNico(){
 const arms=['猎弓','远弦弓','短弓']
 const wear=[['主武器','猎弓','猎弓'],['头饰','蓝羽发簪','pin'],['护甲','海蓝鳞甲','scale'],['披风','绯叶短披风','mantle'],
  ['下装','行旅长裤','breeches'],['靴子','踏蓝靴','indigo'],['指环','翠枝戒','band'],['饰品','铰盘扣','capstan']]
 const ranges=[4,5,3]
 const wrap=document.createElement('div')
 wrap.className='refit'
 wrap.innerHTML=`
 <section class="fitStage" aria-label="妮可换弓交互稿">
  <div class="fitHero">
   <div class="fitName"><strong>妮可</strong><span>猎弓手　/　突破</span></div>
   <div class="fitBust"><img src="../g2/nico.png" alt="蓝羽发簪的妮可" draggable="false"></div>
   <div class="fitSlots">${wear.map(([place,name,key],i)=>`<button data-slot="${i}" aria-label="${place} · ${name}" title="${place} · ${name}">${relic(key)}</button>`).join('')}</div>
   <div class="fitWorn"><span>主武器</span><b>猎弓</b></div>
  </div>
  <div class="fitBag">
   <div class="fitTitle"><strong>随身背包</strong><span>主武器</span></div>
   <div class="fitBows">${arms.map((key,i)=>`<button data-arm="${i}" draggable="true">${relic(key)}<b>${key}</b><small></small></button>`).join('')}</div>
   <div class="fitChanges" aria-live="polite" aria-atomic="true"></div>
   <button class="fitLink" aria-expanded="false"></button>
   <div class="fitRules" hidden>
    <div>个人战术　·　第一顺位</div>
    <button data-rule="0">${relic('pull')}<span>精英在场</span>→  横牵 <b></b></button>
    <button data-rule="1">${relic('interrupt')}<span>敌人蓄力</span>→  打断 <b></b></button>
   </div>
   <div class="fitActions"><button class="fitBack">↶　撤销</button><button class="fitUse"></button></div>
  </div>
 </section>
 <div class="fitCaption"><span>交互提案　·　仅试换主武器与第一条战术</span><button>批注 ↓</button></div>`
 $('.reader').before(wrap)
 $('.left .imageTop small').textContent='标注底图　·　换弓前'
 const get=q=>wrap.querySelector(q),all=q=>Array.from(wrap.querySelectorAll(q))
 const slots=all('[data-slot]'),bows=all('[data-arm]'),rules=all('[data-rule]')
 const link=get('.fitLink'),back=get('.fitBack'),use=get('.fitUse'),tray=get('.fitRules')
 let arm=0,rule=0,preview=1,inspected=0,dragged=null
 const history=[]
 function inspect(i){
  const [part,name]=wear[i]
  get('.fitWorn span').textContent=part
  get('.fitWorn b').textContent=i?name:arms[arm]
  slots.forEach((s,j)=>s.classList.toggle('selected',i===j))
 }
 function changes(){
  const id=preview
  const blocked=id===1&&rule===0
  const value=(v,b)=>v===b?'<b>'+b+'</b>':`<span>${v}</span><i>→</i><b>${b}</b>`
  const speed=i=>i===2?'轻快':'常速'
  const span=i=>['标准','远','近'][i]
  const change=(a,b)=>b===a?'':b>a?'plus':'minus'
  const bar='<span class="fitScale" aria-hidden="true">'+[1,2,3,4,5].map(k=>`<i class="${k<=ranges[id]?k<=ranges[arm]?'hit':'gain':k<=ranges[arm]?'loss':''}"></i>`).join('')+'</span>'
  get('.fitChanges').innerHTML=`
   <div class="${change(ranges[arm],ranges[id])}">普攻射程 ${bar} ${value(span(arm),span(id))}</div>
   <div class="${change(arm===2,id===2)}">移动速度 ${value(speed(arm),speed(id))}</div>
   <div class="${change(arm!==1,id!==1)}">横牵 ${value(arm===1?'停用':'可用',id===1?'停用':'可用')}</div>`
  bows.forEach((b,i)=>{
   b.classList.toggle('preview',i===id)
   b.classList.toggle('equipped',i===arm)
   b.setAttribute('aria-pressed',i===preview)
   b.querySelector('small').textContent=i===arm?'✓ 已装备':i===id?'预览':''
  })
  link.classList.toggle('blocked',blocked)
  link.innerHTML=relic(rule?'interrupt':'pull')+`<span>${rule?'敌人蓄力 → 打断':'精英在场 → 横牵'}</span><b>${blocked?(arm===id?'已暂停':'将暂停'):'生效'}</b><i aria-hidden="true">${tray.hidden?'›':'⌄'}</i>`
  rules.forEach((b,i)=>{
   b.setAttribute('aria-pressed',i===rule)
   b.querySelector('b').textContent=i===rule?'✓':i===0&&id===1?'暂停':''
  })
  use.textContent=id===arm?'已装备 · '+arms[id]:'换上'+arms[id]
  use.disabled=id===arm
  back.disabled=history.length===0
 }
 function restore(a,r){
  arm=a;rule=r;preview=arm;inspected=0
  slots[0].innerHTML=relic(arms[arm])
  slots[0].title='主武器 · '+arms[arm]
  slots[0].setAttribute('aria-label',slots[0].title)
  inspect(0);changes()
 }
 function apply(a,r){
  if(a===arm&&r===rule)return
  history.push([arm,rule])
  restore(a,r)
 }
 function choose(i){
  preview=i;inspected=0;inspect(0);changes()
 }
 slots.forEach((s,i)=>{
  s.onclick=()=>{inspected=i;inspect(i);if(!i)bows[preview].focus({preventScroll:true})}
  s.onpointerenter=()=>inspect(i)
  s.onpointerleave=()=>inspect(inspected)
  s.onfocus=()=>inspect(i)
  s.onblur=()=>inspect(inspected)
 })
 function endDrag(){dragged=null;wrap.classList.remove('fitDragging')}
 bows.forEach((b,i)=>{
  b.onclick=()=>choose(i)
  b.ondblclick=()=>apply(i,rule)
  b.onpointerenter=e=>{if(e.pointerType==='mouse'&&dragged===null)choose(i)}
  b.onfocus=()=>choose(i)
  b.ondragstart=e=>{choose(i);dragged=i;e.dataTransfer.setData('text/plain',arms[i]);wrap.classList.add('fitDragging')}
  b.ondragend=endDrag
  b.onkeydown=e=>{
   if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();bows[(i+(e.key==='ArrowRight'?1:2))%3].focus()}
  }
 })
 slots[0].ondragover=e=>{if(dragged!==null)e.preventDefault()}
 slots[0].ondrop=e=>{if(dragged===null)return;e.preventDefault();apply(dragged,rule);endDrag()}
 link.onclick=()=>{tray.hidden=!tray.hidden;link.setAttribute('aria-expanded',!tray.hidden);changes()}
 rules.forEach((b,i)=>b.onclick=()=>{
  if(i!==rule){history.push([arm,rule]);rule=i}
  tray.hidden=true;link.setAttribute('aria-expanded',false);changes();link.focus({preventScroll:true})
 })
 use.onclick=()=>{apply(preview,rule);link.focus({preventScroll:true})}
 back.onclick=()=>{if(history.length)restore(...history.pop())}
 get('.fitCaption button').onclick=()=>$('#note').focus()
 wrap.onkeydown=e=>{
  if(e.key!=='Escape')return
  e.preventDefault()
  if(!tray.hidden){link.click();link.focus()}else choose(arm)
 }
 inspect(0);changes()
}
