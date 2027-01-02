'use strict'
const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q))
const el=$('#content'),box=$('#dialog'),storeKey='guild.vis.v1',gradesUI=['未审','通过','需调整','待定']
const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
let deep=null
let reviews={},current=null,view=0,searchStatus=-2,memory=false,last='palette',pending=null,motion=null,anim,timer
const row=id=>reviews[id]||{vote:0,note:'',ref:0,detail:'',position:null}
const val=(v,n)=>Number.isInteger(v)&&v>=0&&v<n?v:0
const reviewed=()=>topics.filter(t=>row(t.id).vote).length
const linkTo=(t,i=row(t.id).ref)=>'#'+t.id+'/'+i
const titleOf=(t,index)=>t.views[index].name
function reviewDetail(t,r){
 const v=t.views[r.ref],seconds=parseFloat(r.detail)
 const timing=t.asset&&v?.kind==='movie'&&archiveData.timing?.[v.key]
 if(timing&&!r.stale&&r.detail.endsWith('秒')&&Number.isFinite(seconds))return '第 '+(movieIndex(timing,seconds)+1)+' 帧'
 return r.detail
}
const statusText=()=>memory?'本页暂存，请导出备份':'自动保存至此浏览器'
function clean(input){
 if(!input||input.format!==storeKey||typeof input.reviews!=='object'||!input.reviews||Array.isArray(input.reviews))throw Error()
 const obj={}
 for(const [id,r] of Object.entries(input.reviews)){
  if(!byId.has(id)&&/^asset-[A-Za-z0-9_.-]+$/.test(id)){
   if(r&&typeof r.note==='string')obj[id]=r
   continue
  }
  if(!byId.has(id)||!r||typeof r.note!=='string'||val(r.vote,4)!==r.vote||r.ref!==val(r.ref,byId.get(id).views.length))throw Error()
  const target=byId.get(id),stale=!!(target.rev&&r.rev&&target.rev!==r.rev&&(r.stale||r.vote))
  obj[id]={...films.clean(id,r,stale),...(target.rev?{rev:r.rev||target.rev,stale}:{}),vote:stale?0:r.vote,ref:r.ref,note:r.note.slice(0,4000),detail:typeof r.detail==='string'?r.detail.slice(0,60):'',picked:!!r.picked,position:Array.isArray(r.position)&&r.position.length===2&&r.position.every(p=>Number.isFinite(p)&&p>=0&&p<=100)?r.position:null}
 }
 return obj
}
const payload=()=>({format:storeKey,edition,last,reviews,...(trial?{trial}:{})})
try{
 const data=localStorage.getItem(storeKey)
 if(data){const restored=JSON.parse(data);reviews=clean(restored);trial=cleanTrial(restored.trial);if(byId.has(restored.last))last=restored.last}
}catch{memory=true}
function save(){
 try{localStorage.setItem(storeKey,JSON.stringify(payload()));memory=false}catch{memory=true}
 sync()
}
function sync(){
 const count=reviewed()
 $('.counter').hidden=focusMode||!!current?.asset||!!current?.person||!current
 $('.counter').innerHTML=`<i style="--progress:${count*100/topics.length}%"></i><span>${count} / ${topics.length}</span>`
 $('#save').innerHTML=icon('cloud',18)+statusText()
 $('.export').innerHTML=icon('download',18)+'导出审阅'
 const marker=current?.asset||location.hash==='#listen'||(location.hash.startsWith('#archive')||location.hash.startsWith('#realm')||location.hash.startsWith('#qixia'))?'#archive':(current?.person||location.hash.startsWith('#cast'))?'#cast':current?(focusMode?'#home':'#rules'):location.hash.startsWith('#rules')?'#rules':location.hash==='#records'?'#records':'#home'
 for(const a of $$('nav a')){
  const on=a.getAttribute('href')===marker
  a.classList.toggle('on',on);a.setAttribute('aria-current',on?'page':'false')
 }
 if(current){
  const record=row(current.id)
  for(const b of $$('[data-vote]'))b.setAttribute('aria-pressed',record.vote===+b.dataset.vote)
  const target=$('#reference')
  target.innerHTML=record.stale?'素材已更新，请复审':record.note||record.vote||record.picked||record.position?`<span>已关联 · ${titleOf(current,record.ref)}${escapeHtml(record.detail?' · '+reviewDetail(current,record):'')}</span>${record.ref===view?'':`<button data-view="${record.ref}">查看</button>`}`:''
  if(current.asset&&record.ref===view&&!record.stale&&target.firstElementChild&&current.views[view].kind==='movie'){
   const timing=archiveData.timing?.[current.views[view].key],sec=parseFloat(record.detail)
   if(timing&&Number.isFinite(sec)&&record.detail.endsWith('秒')){
    const back=document.createElement('button')
    back.textContent='回看'
    back.onclick=()=>{
     const player=$('.media .film')
     if(player.readyState<1)return
     player.pause()
     const at=movieFrameTime(timing,movieIndex(timing,sec),player.duration)
     player.currentTime=at
     history.replaceState(null,'',linkTo(current,view)+'/s'+Number(at.toFixed(6)))
     player.scrollIntoView({block:'nearest'})
    }
    target.append(back)
   }
  }
 }
}
function notify(t){$('#toast').textContent=t;$('#toast').className='open';clearTimeout(timer);timer=setTimeout(()=>$('#toast').className='',2900)}
let focusMode=false
const two=n=>String(n).padStart(2,'0')
const volURL=i=>'#rules/'+volumes[i].key
const leadURL=(t,v=reviews[t.id]?row(t.id).ref:volumes[t.v].start)=>'#focus/'+t.id+'/'+v
const detailURL=(t,v)=>focusMode?leadURL(t,v):linkTo(t,v)
const done=items=>items.filter(t=>row(t.id).vote).length
const badged=t=>`<span class="badge s${row(t.id).vote}">${row(t.id).stale?'需复审':gradesUI[row(t.id).vote]}</span>`
const hasReview=r=>!!(r.stale||r.vote||r.note||r.picked||r.position||r.marks?.length||r.checked?.length)
const volArt=i=>`<div class="plate art${i}" aria-hidden="true">${[face('nico'),'',
 '<div class="treasures">'+relic('鸢盾')+relic('猎弓')+relic('长藤杖')+'</div><div class="palettebars">'+colors.slice(0,4).map(([n,c])=>'<'+'i style="background:#'+c+'"></i>').join('')+'</div>',face('freya')][i]}</div>`
function visitShelf(){
 const pictures=['ridge-town','pair2','mirror-town']
 return '<div class="visitShelf" aria-label="本批走访">'+canopyChapters.map(({section,links},i)=>{
  const items=links.map(([id])=>byId.get(id)).filter(Boolean)
  if(!items.length)return ''
  const resume=items.find(t=>!row(t.id).vote)||items[0]
  const count=done(items)
  return `<a href="${linkTo(resume)}"><img src="../canopy/${pictures[i]}.webp" alt=""><span><b>${section}</b><small>${count===items.length?'已审完':count?'继续审阅':'本批新增'}　${count} / ${items.length}</small></span><i aria-hidden="true">›</i></a>`
 }).join('')+'</div>'
}
function home(){
 const n=done(leads),next=leads.find(t=>!row(t.id).vote)
 el.innerHTML=`<section class="landing">
 <div class="welcome"><div><div class="kicker">无尽公会　 /　 视觉审阅　 1.3</div><h1>视觉语言手册</h1></div>
 <div class="continue"><small>重点已审　${n} / 4</small><a class="gold" href="${next?leadURL(next):'#records'}">${next?(n?'继续审阅':'开始审阅'):'查看结论'} <span>→</span></a></div></div>
 <a class="farBanner" href="screens.html"><img src="screens/overview.webp" alt=""><div><strong>交互界面图册</strong><span>按功能翻看原图，标记想保留或调整的操作。</span></div><b>查看截图 →</b></a>
 <a class="farBanner" href="valley.html"><img src="riverwalk/overview.webp" alt=""><div><strong>水磨镇至雾松口</strong><span>点地面带队过桥，进镇找莉娜聊聊。</span></div><b>试走河谷 →</b></a>
 <a class="farBanner" href="hall.html"><img src="hall/hearth.webp" alt=""><div><strong>公会大厅 · 交互提案</strong><span>在炉火前、窗边或地图桌旁选人，出发去雾松口。</span></div><b>试用三种方案 →</b></a>
 <a class="farBanner" href="#audit"><img src="${assetPath('realm/borough/link-joined.webp')}" alt=""><div><strong>游玩复查</strong><span>伙伴整备、委托同行、旧桥出战与林地战报</span></div></a>
 <a class="farBanner" href="#qixia"><img src="${assetPath('qixia/street5.webp')}" alt=""><div><strong>栖霞城 · 走街访户</strong><span>${qSummary}</span></div><b>按街区审阅 →</b></a>
 <a class="farBanner" href="#realm"><img src="${assetPath('realm/world.webp')}" alt=""><div><strong>诸城远行</strong><span>10 个地区　·　50 座城市　·　100 家公会　·　1,000 名居民　·　地方委托</span></div><b>分城审阅 →</b></a>
 ${visitShelf()}
 <div class="folioTiles">${volumes.map((v,i)=>`<a class="volume" href="${leadURL(leads[i])}">${volArt(i)}<div class="leaf"><div>${two(i+1)}　 /　 ${v.short}</div><h2>${v.prompt}</h2>${badged(leads[i])}</div></a>`).join('')}</div>
 <div class="under"><a href="#films">${playReview.ico('play')} 四轮操作录像　→</a><a href="#compare">${icon('frame')} 截图对照　→</a><a href="#rules">${icon('book',21)} 分册目录 <small>4 册 · 32 项</small> <span>→</span></a><a href="#cast">人物档案　${painted.length} 人 · ${drafts.length} 份草案 →</a><a href="#archive">资产档案　${inventory.length} 项 →</a>${hasReview(row(last))&&byId.has(last)?`<a href="${linkTo(byId.get(last))}">上次查看　${byId.get(last).label}</a>`:''}</div>
 </section>`
}
function directoryPage(v){
 const vol=volumes[v]
 el.innerHTML=`<div class="catalog"><div class="spines"><h1>分册目录</h1>
 ${volumes.map((x,i)=>`<a href="${volURL(i)}" aria-current="${i===v?'page':'false'}"><span>${two(i+1)}</span><strong>${x.title}</strong><small>${done(x.items)} / 8</small></a>`).join('')}
 <div class="source"><button data-act="credits">版本与依据</button><button data-act="print">打印完整规范</button></div></div>
 <section class="leafPage"><div class="leafHead"><h2>${vol.title}</h2><small>已审　${done(vol.items)} / 8</small></div>
 ${vol.sections.map(([s,ids])=>`<h3>${s}</h3>${ids.map(id=>{const t=byId.get(id);return `<a class="tocRow" href="${linkTo(t)}"><strong>${t.label}${t.primary?'<em>重点</em>':''}</strong><span>${t.title}</span>${badged(t)}<span>›</span></a>`}).join('')}`).join('')}
 </section></div>`
}
function credits(){
 modal('版本与依据',`<p>栖霞城样板　·　资产版次 ${archiveData.rev}</p>
 <h3>沿用标准</h3><p>蓝羽原稿确定人物画风。装备保留八个部位，评级只用字母，技能名与效果标签分开。</p>
 <h3>本轮提案</h3><p>选择色、材质、界面层级和动效节奏供审阅。项目原图保留当前版本的表现。</p>
 <h3>对照资料</h3><p>《31 美术风格与视觉规范》《21 界面与交互设计》《08 角色成长职业技能与装备》、蓝羽原稿与 G1 至 G4 实机记录。</p>`)
}

function typeOf(k){
 return {glyph:'游戏图标',audio:'听审',sheet:'人物原画',draft:'设定草案',img:'项目截图',local:'项目原图',portrait:'透明原画',clip:'实机录像',movie:'场景录像',sprite:'动作图集',expression:'人物原画',house:'原画与场景',guide:'构图示意',identity:'跨尺寸对照',brand:'项目原标'}[k]||'规范提案'
}
function stop(){films.stop();cancelAnimationFrame(anim);motion=null;const v=$('video,audio');if(v)v.pause()}
const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
function detail(t,i){
 current=t;last=t.id;view=i
 const r=row(t.id),v=t.views[i],vol=volumes[t.v]
 if(t.person&&!castItems().includes(t)){castQuery='';castGroup=t.person.group}
 const entry=t.asset?assetNavigation(t):null
 const items=t.asset?entry[0]:t.person?castItems():focusMode?leads:vol.items,idx=items.indexOf(t),prev=items[idx-1],next=items[idx+1]
 const back=t.asset?entry[2]:t.person?('#cast'+(castGroup==='all'?'':'/'+castGroup)):focusMode?'#home':volURL(t.v)
 const parent=t.asset?archiveData.groups[t.cat]:t.person?'人物档案':focusMode?'重点审阅':vol.title
 const dest=next?detailURL(next):t.asset?back:focusMode||t.person?'#records':t.v+1<volumes.length?volURL(t.v+1):'#records'
 const label=next?(t.person?'下一位':focusMode?'下一项 · '+volumes[next.v].short:'下一项'):t.asset?'返回列表':dest==='#records'?'查看记录':'下一册'
 el.innerHTML=`<div class="sectionHead readerTitle"><a href="${back}">‹　${parent}</a><span>/</span><h1>${t.person?t.person.name:focusMode?vol.short+' · '+vol.prompt:t.label}</h1><small>${idx+1} / ${items.length}</small></div>
 <div class="reader"><section class="left">
 <div class="imageTop"><small>${t.asset?archiveData.groups[t.cat]:typeOf(v.kind)}　·　${t.asset&&v.kind==='movie'?'<span data-counter></span>':v.name}</small><div>
 ${!focusMode&&!['draft','audio'].includes(v.kind)?'<button data-act="gray" aria-pressed="false">去色</button>':''}
 ${['img','local','portrait','guide','map','bench','sheet'].includes(v.kind)?'<button data-act="pin" aria-pressed="false">标点</button>':''}
 ${sourceOf(v)&&!['clip','movie','audio'].includes(v.kind)?`<button data-act="zoom">${icon('zoom',17)} 放大</button>`:''}</div></div>
 <div class="media">${t.asset?assetSample(v,t):t.person?personSample(v,t):drawView(v,t)}</div>
 <div class="variants" ${v.kind==="draft"||t.asset&&t.views.length<2?"hidden":""}>${t.views.map((x,j)=>`<button data-view="${j}" aria-pressed="${j===i}">${x.name}</button>`).join('')}</div>
 <div class="footline" ${v.kind==="draft"?"hidden":""}><button data-act="attach">${v.kind==='audio'||t.asset&&v.kind==='movie'?'关联时间点':['sprite','clip','movie'].includes(v.kind)?'关联当前帧':'关联此样本'}</button>${sourceOf(v)?`<a target="_blank" rel="noopener" href="${sourceOf(v)}">${v.kind==='audio'?'打开原声':['clip','movie'].includes(v.kind)?'打开原片':v.kind==='sheet'?'查看高清图':'打开原图'} ↗</a>`:''}</div>
 </section><aside>
 ${t.asset?`<div class="byline">${escapeHtml(t.section)}${t.old?'　·　留档':''}</div><h2>${escapeHtml(t.label)}</h2>
 <p class="features">${escapeHtml(t.rule)}</p>${t.file?`<details class="check"><summary>项目来源</summary><p style="overflow-wrap:anywhere">${escapeHtml(t.file)}</p></details>`:''}`:t.person?personInfo(t):` <div class="byline">${t.id==='blue'?'已定画风 · 执行复核':focusMode?'审阅重点':t.section}</div>
 <h2>${focusMode?vol.question:t.title}</h2><p>${focusMode?vol.hint:t.rule}</p>
 <details class="check"><summary>${focusMode?'设计依据与验收':'验收标准'}</summary>${focusMode?`<p>${t.rule}</p>`:''}<p>${t.test}</p></details>
`}
 <div class="vote">${gradesUI.slice(1).map((label,z)=>`<button data-vote="${z+1}" aria-pressed="false">${icon(['check','pencil','question'][z],17)}${label}</button>`).join('')}</div>
 <textarea id="note" rows="3" maxlength="4000" aria-label="审阅批注" placeholder="批注（选填）"></textarea>
 <div id="reference" aria-live="polite"></div>
 <div class="nextline"><a href="${prev?detailURL(prev):back}">${prev?t.person?'上一位':'上一项':'返回'}</a><a class="gold" href="${dest}">${label} →</a></div>
 ${focusMode?`<a class="fine" href="${volURL(t.v)}">${vol.title}　·　全部 8 项 ↗</a>`:''}
 </aside></div>`

 $('#note').value=r.note
 $('#note').oninput=e=>{const ref=reference();const prev=row(current.id);reviews[current.id]={...prev,note:e.target.value,...((!prev.note&&!prev.vote&&!prev.position&&!prev.picked)?ref:{})};save()}
 if(v.kind==='sprite')initMotion(v.asset)
 if(v.kind==='clip')initMovie(v.asset)
 if(t.asset&&v.kind==='movie')wireAssetMovie(v)
 if(t.asset||t.person)visitLinks(t)
 if(t.asset)wireComparison(t,v)
 if(['movie','audio'].includes(v.kind)&&(deep?.time!=null||r.ref===i&&r.detail.endsWith('秒'))){
  const player=$('video,audio'),sec=deep?.time??parseFloat(r.detail);player.onloadedmetadata=()=>{if(Number.isFinite(sec))player.currentTime=Math.min(player.duration,sec)};if(player.readyState)player.onloadedmetadata()
 }
 if(v.kind==='transition'||v.kind==='reward')runEffect(v.kind)
 showPin()
 save()
}
function reference(){
 const v=current.views[view],vid=$('video,audio')
 let hint=''
 if(v.kind==='clip'&&vid)hint='第 '+(Math.min(v.asset==='shield'?26:34,Math.floor(vid.currentTime*30))+1)+' 帧'
 else if(current.asset&&v.kind==='movie'&&vid)hint=Number((vid.currentTime||0).toFixed(6))+' 秒'
 else if(['movie','audio'].includes(v.kind)&&vid)hint=Number(vid.currentTime||0).toFixed(2)+' 秒'
 else if(motion)hint=$('.moves output').textContent
 const old=row(current.id)
 return {ref:view,detail:hint,position:view===old.ref?old.position:null}
}
function showPin(){
 const old=$('.pin');if(old)old.remove()
 const stored=row(current.id),r=deep&&deep.view===view&&deep.pin?{ref:view,position:deep.pin}:stored
 if(r.ref===view&&r.position)$('.media').insertAdjacentHTML('beforeend',`<button class="pin" title="移除标点" aria-label="移除标点" data-act="unpin" style="left:${r.position[0]}%;top:${r.position[1]}%">${icon('focus',25)}</button>`)
}
function runEffect(kind){
 const quiet=current.views[view].asset==='quiet'||reduce(),win=kind==='transition',u=$(win?'.win':'.drop')
 if(!u||!u.animate)return
 if(win)u.animate([{opacity:1},{opacity:0,transform:quiet?'none':'translateY(8px)',offset:.29,easing:'ease-out'},{opacity:0,transform:quiet?'none':'translateY(8px)',offset:.56,easing:'cubic-bezier(.17,.84,.24,1)'},{opacity:1}],{duration:410})
 else{
  u.animate([{opacity:.05,transform:quiet?'none':'translateY(10px)'},{opacity:1}],{duration:300,easing:'ease-out'})
  if(!quiet)u.querySelector('.shaft').animate([{opacity:0},{opacity:1,offset:.18},{opacity:.18}],{duration:650,fill:'forwards'})
 }
}
const moveLabels=['待机','走','跑','出手','受击','交互']
const dirLabels=['右前','左前','右后','左后']
function initMotion(id){
 const tracks=[[128,8,1600],[0,16,1000],[64,16,680],[160,12,780],[184,6,450],[196,8,880]],labels=moveLabels
 const cvs=$('canvas'),ctx=cvs.getContext('2d'),img=new Image();ctx.imageSmoothingEnabled=false
 const state=motion={track:1,dir:0,time:0,pause:reduce(),render,tracks}
 const saved=row(current.id)
 const info=deep?.move||saved.ref===view&&saved.detail.match(/^(.+?) · (.+?) (\d+) \/ \d+$/)
 if(info){
  const track=labels.indexOf(info[1]),dir=(track<3?dirLabels:['右','左']).indexOf(info[2])
  if(track>=0&&dir>=0&&+info[3]>=1&&+info[3]<=tracks[track][1]){
   state.track=track;state.dir=dir;state.pause=true;state.time=(+info[3]-.99)*tracks[track][2]/tracks[track][1]
  }
 }
 let old=performance.now()
 function render(){
  const [base,num,dur]=tracks[state.track],frame=Math.floor(state.time/dur*num)%num,idx=base+state.dir*num+frame
  if(img.naturalWidth){ctx.clearRect(0,0,128,128);ctx.drawImage(img,(idx%16)*128,Math.floor(idx/16)*128,128,128,0,0,128,128)}
  $('.moves output').textContent=labels[state.track]+' · '+(state.track<3?['右前','左前','右后','左后']:['右','左'])[state.dir]+' '+(frame+1)+' / '+num
 }
 function tick(now){
  if(!cvs.isConnected)return
  const [,num,dur]=tracks[state.track]
  if(!state.pause){state.time=(state.time+Math.min(65,now-old))%dur;render()}
  old=now;anim=requestAnimationFrame(tick)
 }
 img.onload=()=>{if(cvs.isConnected)render()}
 img.src=id.includes('/')?id:'../'+(houseData[id]?'':'g2/')+id+'-motion.png'
 motionAct('init');anim=requestAnimationFrame(tick)
}
function motionAct(act){
 if(!motion)return
 const s=motion, [,n,d]=s.tracks[s.track]
 if(act==='freeze')s.pause=!s.pause
 if(act==='direction')s.dir=(s.dir+1)%(s.track<3?4:2)
 if(act==='step'){s.pause=true;s.time=((Math.floor(s.time*n/d)+1)%n+.01)*d/n}
 if(typeof act==='number'){s.track=act;s.time=0;s.dir%=s.track<3?4:2}
 $('[data-act="freeze"]').textContent=s.pause?'播放':'暂停'
 $$('[data-track]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.track===s.track))
 s.render()
}
let seekFrame
function initMovie(id){
 const video=$('video'),output=$('.transport output'),count=id==='shield'?27:35
 const selected=row(current.id),saved=selected.ref===view&&selected.detail.match(/^第 (\d+) 帧$/)
 const first=deep?.frame??(saved?+saved[1]-1:(id==='shield'?12:13))
 let pos=0
 const show=()=>output.textContent=(pos+1)+' / '+count+' 帧'
 seekFrame=cmd=>{
  video.pause()
  pos=Math.min(count-1,Math.max(0,['-1','+1'].includes(cmd)?pos+Number(cmd):Number(cmd)))
  video.currentTime=(pos+.1)/30;show()
 }
 video.ontimeupdate=()=>{pos=Math.min(count-1,Math.floor(video.currentTime*30));show()}
 video.onloadedmetadata=()=>{if(video.isConnected&&video.paused)seekFrame(String(first))}
 show()
}
function referenceText(t,r){
 return [titleOf(t,r.ref),reviewDetail(t,r),r.position?'标点 '+r.position.map(x=>x.toFixed(1)+'%').join(' / '):''].filter(Boolean).join(' · ')
}
function records(){
 const chosen=t=>searchStatus===-2?hasReview(row(t.id)):searchStatus===-1||row(t.id).vote===searchStatus||searchStatus===4&&(row(t.id).note||row(t.id).marks?.length)||searchStatus===5&&row(t.id).stale
 const items=allItems.filter(chosen),tally=allItems.filter(t=>hasReview(row(t.id))).length
 const filters=[[-2,'已记录',tally],[2,'需调整'],[3,'待定'],[1,'通过'],[0,'未审'],[4,'有批注'],[5,'需复审',allItems.filter(t=>row(t.id).stale).length],[-1,'全部',allItems.length]]
 el.innerHTML=`<div class="sectionHead"><h1>审阅记录</h1><small>重点 ${done(leads)} / 4　·　规范 ${reviewed()} / 32　·　${castSummary()}　·　${archiveTotal()}</small><button class="ghost" data-act="import">导入备份</button></div>
 <div class="filters">${filters.map(([k,s,n])=>`<button data-filter="${k}" aria-pressed="${searchStatus===k}">${s}　${n??allItems.filter(t=>k===4?row(t.id).note||row(t.id).marks?.length:row(t.id).vote===k).length}</button>`).join('')}</div>
 ${bookSets.map(([title,entries])=>{
  const chunk=entries.filter(chosen)
  return chunk.length?`<h3 class="logHead">${title}</h3><div class="log">${chunk.map(t=>{const r=row(t.id);return `<a class="s${r.vote}" href="${films.recordLink(t.id)||linkTo(t)}"><span>${t.primary?'重点':t.section}</span><strong>${t.label}</strong><div><small>${r.marks?.length?r.marks.length+' 条时间批注':hasReview(r)?escapeHtml(referenceText(t,r)):t.title}</small>${r.note?`<p>${escapeHtml(r.note)}</p>`:''}</div><b>${r.stale?'需复审':gradesUI[r.vote]}</b></a>`}).join('')}</div>`:''
 }).join('')||`<div class="empty"><p>${!tally?'还没有审阅记录':'没有符合条件的记录'}</p><a href="#home">返回重点审阅 →</a></div>`}
 ${done(leads)===leads.length&&reviewed()<32?`<div class="under"><a href="#rules">${icon('book')} 继续查看分册 →</a></div>`:''}`
}
function printBook(){
 const paper=document.createElement('div')
 paper.className='rulebook hardcopy'
 paper.innerHTML=`<div class="brief"><h1>无尽公会 · 视觉语言手册</h1><p>栖霞城样板　1.3　·　已审 ${reviewed()} / 32</p>
 <h2>重点审阅</h2>${leads.map(t=>`<p>${volumes[t.v].title}　·　${t.label}　·　${gradesUI[row(t.id).vote]}</p>`).join('')}<h2>基础色表</h2>${swatches()}</div>${volumes.flatMap((v,i)=>v.sections.map(([s,ids])=>`<section><h2>${two(i+1)}　${v.title}　/　${s}</h2>${ids.map(id=>{
 const t=byId.get(id),r=row(id)
 return `<article><h3>${t.label}　·　${t.title}</h3><p>${t.rule}</p><p class="guide">${t.test}</p>${hasReview(r)?`<blockquote>${gradesUI[r.vote]}　${escapeHtml(referenceText(t,r))}<br>${escapeHtml(r.note)}</blockquote>`:''}</article>`
 }).join('')}</section>`)).join('')}`
 paper.insertAdjacentHTML('beforeend',peoplePrint()+archivePrint()+earPrint())
 document.body.append(paper)
 window.addEventListener('afterprint',()=>paper.remove(),{once:true})
 window.print()
}
function render(){
 stop()
 if(box.open)box.close()
 const path=location.hash.slice(1).split('/')
 focusMode=path[0]==='focus'&&!!byId.get(path[1])?.primary
 const [page,raw,extra='']=focusMode?path.slice(1):path
 const parts=extra.split(',').map(Number)
 const unit=/^m([0-5])-([0-3])-(\d{1,2})$/.exec(extra)
 deep={view:+raw,time:/^s[0-9]+(?:[.][0-9]+)?$/.test(extra)?+extra.slice(1):null,move:unit?[null,moveLabels[unit[1]],(+unit[1]<3?dirLabels:['右','左'])[unit[2]],unit[3]]:null,pin:parts.length===2&&parts.every(n=>Number.isFinite(n)&&n>=0&&n<=100)?parts:null,frame:/^f[0-9]+$/.test(extra)?+extra.slice(1):null}
 current=null
 document.body.classList.toggle('comparing',page==='compare'||page==='films')
 if(page==='films')films.open(raw,extra)
 else if(page==='compare')playReview.pick(raw)
 else if(byId.has(page)){
  const t=byId.get(page)
  detail(t,raw===undefined?(focusMode&&!reviews[t.id]?volumes[t.v].start:row(t.id).ref):val(+raw,t.views.length))
 }else if(page==='archive')library(raw,extra)
 else if(page==='audit')qixiaIndex('audit')
 else if(page==='qixia')qixiaIndex(raw)
 else if(page==='realm')realmIndex(raw)
 else if(page==='listen')audition()
 else if(page==='cast')castIndex(raw)
 else if(page==='rules')directoryPage(Math.max(0,volumes.findIndex(v=>v.key===raw)))
 else if(page==='records'){searchStatus=-2;records()}
 else home()
 document.title=(current?current.label:page==='audit'?'游玩复查':page==='qixia'?'栖霞城':page==='realm'?'诸城远行':page==='films'?'操作录像对照':page==='compare'?'四轮实机对照':page==='archive'?'资产档案':page==='listen'?'武器盲听':page==='cast'?'人物档案':page==='records'?'审阅记录':page==='rules'?'分册目录':'视觉语言手册')+' · 无尽公会'
 sync()
}

function modal(title,inside,cls=''){
 box.className=cls
 box.innerHTML=`<div class="modalhead"><h2>${title}</h2><button data-act="close" aria-label="关闭">${icon('close')}</button></div>${inside}`
 if(!box.open)box.showModal()
 box.scrollTop=0
}
function exportBox(){
 modal('导出审阅',`<p>重点审阅 ${done(leads)} / 4 项，规范 ${reviewed()} / 32 项。人物档案　${castSummary()}。　${archiveTotal()}。${trial?'盲听 '+trial.answers.length+' / '+trial.order.length+'。':''}批注和选择保存在当前浏览器，导出备份可在其他设备继续。</p>
 <div class="out"><button data-act="md"><b>审阅意见　.md</b><small>仅导出有记录的项目，含批注与样本链接</small></button>
 <button data-act="backup"><b>进度备份　.json</b><small>导入本页后继续审阅</small></button>
 <button data-act="print"><b>打印本机记录</b><small>规范、人物和资产的审阅记录</small></button>
 <a class="blank" href="manual.pdf" target="_blank" rel="noopener"><b>视觉与人物分册 1.2　.pdf　↗</b><small>21 页插图与可勾选表格，不含本机意见</small></a></div>`)
}
function report(){
 let md='# 无尽公会 · 视觉语言审阅稿 '+edition+'\n\n[在线手册]('+baseURL+')　·　资产版次 '+archiveData.rev+'\n\n'+'规范 '+reviewed()+' / 32　·　'+castSummary()+'　·　'+archiveTotal()+'\n\n'+gradesUI.map((s,i)=>s+' '+allItems.filter(t=>row(t.id).vote===i).length).join('　')+'\n\n'
 md+='蓝羽画风、八部位、评级字母、技能名与效果标签分离为已定要求。组件样张与建议参数供审阅，未标记的条目不视为通过。\n\n'
 if(leads.some(t=>hasReview(row(t.id))))md+='## 重点结论\n\n'+leads.filter(t=>hasReview(row(t.id))).map(t=>'- '+volumes[t.v].title+' · '+t.label+'　'+gradesUI[row(t.id).vote]).join('\n')+'\n\n'
 let seenVolume=-1,seenSection=''
 for(const t of allItems){
  if(!hasReview(row(t.id)))continue
  const bucket=t.asset?archiveData.groups[t.cat]:t.person?'人物档案':volumes[t.v].title
  if(seenVolume!==bucket){seenVolume=bucket;seenSection='';md+='## '+bucket+'\n\n'}
  if(seenSection!==t.section){seenSection=t.section;md+='### '+t.section+'\n\n'}
  const r=row(t.id),v=t.views[r.ref],src=sourceOf(v)
  const frame=r.detail.match(/^第 (\d+) 帧$/)
  const m=r.detail.match(/^(.+?) · (.+?) (\d+) \/ \d+$/)
  const track=m&&moveLabels.indexOf(m[1])
  const pose=m?'/m'+track+'-'+(track<3?dirLabels:['右','左']).indexOf(m[2])+'-'+m[3]:''
  const extra=r.detail.endsWith('秒')&&Number.isFinite(parseFloat(r.detail))?'/s'+parseFloat(r.detail):r.position?'/'+r.position.map(x=>x.toFixed(2)).join(','):frame?'/f'+(+frame[1]-1):pose
  md+='#### '+t.label+'　·　'+(r.stale?'需复审':gradesUI[r.vote])+(r.picked?'　·　已选样本':'')+'\n\n['+referenceText(t,r)+']('+baseURL+linkTo(t)+extra+')'+(src?'　[查看素材]('+new URL(src,baseURL).href+')':'')+'\n\n'
  if(r.note)md+=r.note.split('\n').map(line=>'> '+line.replace(/[<>]/g,x=>x==='<'?'＜':'＞')).join('\n')+'\n\n'
  if(!r.note)md+='\n'
 }
 return md+films.report(true)+earReport()
}
function download(json,comparison=false){
 const a=document.createElement('a')
 const url=URL.createObjectURL(new Blob([json?JSON.stringify(payload(),null,2):'\ufeff'+(comparison==='films'?films.report():comparison?playReview.report():report())],{type:json?'application/json':'text/markdown;charset=utf-8'}))
 a.href=url;a.download=comparison==='films'?'无尽公会-四轮操作录像批注.md':comparison?'无尽公会-四轮实机对照意见.md':'无尽公会-视觉语言-'+(json?'进度.json':'审阅.md')
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000);box.close()
}
$('#file').onchange=async e=>{
 const file=e.target.files[0];e.target.value=''
 if(!file)return
 try{
  if(file.size>32000000)throw Error()
  const data=JSON.parse((await file.text()).replace(/^\uFEFF/,''))
  pending=clean(data)
  incomingTrial=cleanTrial(data.trial)
  const entries=Object.keys(pending)
  if(!entries.length&&!incomingTrial)throw Error()
  const overlaps=entries.filter(k=>reviews[k]).length
  modal('合并审阅记录',`<p>备份中有 ${entries.length} 项。${incomingTrial?'含盲听 '+incomingTrial.answers.length+' / 18。'+(trial?'本机也有一轮盲听。':''):''}与本机重合 ${overlaps} 项，其他已有意见会保留。</p><div class="out"><button data-act="merge">保留本机重合项</button><button data-act="replace">使用备份中的重合项</button></div>`)
 }catch{notify('请选用本页导出的有效进度备份')}
}
function pauseVisual(){
 if($('video,audio'))$('video,audio').pause()
 if(motion&&!motion.pause)motionAct('freeze')
}
document.addEventListener('focusin',e=>{if(e.target.id==='note')pauseVisual()})
document.addEventListener('click',e=>{
 const b=e.target.closest('button'),a=e.target.closest('a')
 if(a){if(a.hasAttribute('data-annotate'))window.addEventListener('hashchange',()=>$('#note')?.focus(),{once:true})
 if(a.getAttribute('href')==='#archive'&&a.closest('nav')){Object.assign(activeList,{word:'',sub:'',status:'',era:'',page:0});if(location.hash==='#archive')library()}
 if(a.matches('[href="#cast"]')&&!a.closest('.readerTitle')){castQuery='';if(location.hash==='#cast')castIndex()}if(box.open)box.close();if(a.getAttribute('href')==='#records'&&location.hash==='#records'){searchStatus=-2;records()}return}
 if(e.target.closest('.media.marking')&&!e.target.closest('.pin')){
  deep=null;const stage=$('.media'),rect=stage.getBoundingClientRect()
  reviews[current.id]={...row(current.id),...reference(),position:[(e.clientX-rect.left)*100/rect.width,(e.clientY-rect.top)*100/rect.height]}
  stage.classList.remove('marking');$('[data-act="pin"]').setAttribute('aria-pressed',false)
  showPin();save();notify('已关联标点，再点标点可移除');return
 }
 if(!b)return
 const d=b.dataset,act=d.act
 if('loop' in d){const v=$('audio');v.loop=!v.loop;b.setAttribute('aria-pressed',v.loop);return}
 if('filter' in d){searchStatus=+d.filter;records();return}
 if('view' in d){
  history.replaceState(null,'',detailURL(current,+d.view));render()
  $('[data-view="'+d.view+'"]').focus({preventScroll:true});return
 }
 if('vote' in d){
  pauseVisual()
  const r=row(current.id),ref=reference(),vote=r.vote===+d.vote&&r.ref===view&&r.detail===ref.detail?0:+d.vote
  reviews[current.id]={...r,vote,...ref,...(current.rev?{rev:current.rev,stale:false}:{})};save();showPin();return
 }
 if('track' in d){motionAct(+d.track);return}
 if('frame' in d){seekFrame(d.frame);return}
 switch(act){
  case 'records':location.hash='records';break
  case 'credits':credits();break
  case 'zoom':modal(current.label+' · '+current.views[view].name,pic(sourceOf(current.views[view]),current.label),'light');break
  case 'close':box.close();break
  case 'gray':b.setAttribute('aria-pressed',$('.media').classList.toggle('gray'));break
  case 'pin':b.setAttribute('aria-pressed',$('.media').classList.toggle('marking'));if($('.media.marking'))notify('点画面标记希望调整的位置');break
  case 'unpin':deep=null;if(reviews[current.id])reviews[current.id].position=null;history.replaceState(null,'',detailURL(current,view));showPin();save();break
  case 'attach':pauseVisual();reviews[current.id]={...row(current.id),...reference(),picked:true};save();showPin();notify('已关联当前样本');break
  case 'skill':$('.skillDetail').hidden=!$('.skillDetail').hidden;b.setAttribute('aria-expanded',!$('.skillDetail').hidden);break
  case 'window':case 'reward':runEffect(act==='window'?'transition':'reward');break
  case 'direction':case 'step':case 'freeze':motionAct(act);break
  case 'slow':{const v=$('video');v.playbackRate=.25;v.currentTime=0;v.play().catch(()=>notify('请使用播放器或打开原片'));break}
  case 'export':exportBox();break
  case 'md':case 'backup':download(act==='backup');break
  case 'import':$('#file').click();break
  case 'merge':case 'replace':
   if(incomingTrial&&(!trial||act==='replace'))trial=incomingTrial
   incomingTrial=null
   reviews=act==='merge'?{...pending,...reviews}:{...reviews,...pending};pending=null;box.close();searchStatus=-2;save();render();notify('已合并审阅记录');break
  case 'print':if(box.open)box.close();$('.hardcopy')?.remove();printBook();break
 }
})
box.addEventListener('click',e=>{if(e.target===box)box.close();else if(box.className==='light'&&e.target.tagName==='IMG')box.classList.toggle('max')})
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);el.focus({preventScroll:true})})
window.addEventListener('storage',e=>{if(e.key===storeKey&&e.newValue)try{const restored=JSON.parse(e.newValue);reviews=clean(restored);trial=cleanTrial(restored.trial);if(document.activeElement!==$('#note')&&document.activeElement!==$('#cr-input')&&document.activeElement!==$('#fv-note'))render()}catch{}})
render()
