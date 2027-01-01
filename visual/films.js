'use strict'
// 每个片段是一个双画面视频流。画面、步进、批注和深链接共用从零开始的呈现帧号。
const films=(()=>{
 const {chapters,ico,pairs}=playReview
 const fps=20,sides=['两版','修改前','修改后']
 // 节点起始帧
 const routes=[
  ["training","伊芙 · 学习与装配",259,[["local-skills",0],["local-learned",61],["local-equipped",114],["local-ultimate",159],["local-guard",192]]],
  ["career","贝伦 · 转职与增幅",225,[["doctor",0],["missing",64],["amps",139]]],
  ["talent","艾琳 · 天赋与战术",524,[["branch",0],["try",59],["swap",165],["rules",225],["refund",284],["route",409],["job",468]]],
  ["wear","妮可 · 装备与背包",337,[["bag",0],["choose",44],["wear",95],["compare",128],["bow",169],["borrow",230],["books",281]]],
  ["dispatch","驿路 · 安排同行",111,[["board",0],["follow",40],["dispatch",68]]],
  ["supply","出发前 · 携带物资",104,[["carry",0]]],
  ["road","两队并行 · 接管与封路",626,[["one",0],["second",64],["both",127],["take",198],["hold",227],["caravan",356],["blocked",385],["close",413],["back",480],["site",530]]],
  ["orders","雾松口 · 临场改令",301,[["ready",0],["pair",46],["split",118],["solo",170],["contact",264]]],
  ["replay","归队簿 · 回放交锋",199,[["replay",0]]],
  ["lion","负钟狮 · 六人远征",633,[["lion-open",0],["lion-pause",34],["lion-lock",67],["lion-immune",100],["lion-group",148],["lion-release",178],["lion-part",209],["lion-all",242],["lion-result",284]]],
  ["shops","补给铺 · 分配与锻造",537,[["counter",0],["workshop",325]]],
  ["study","研习室 · 上架与预约",516,[["shelves",0],["study",70]]],
  ["desks","休息室 · 伙伴与档案",497,[["members",0],["archive",247]]],
  ["till","账房 · 核账与返回",193,[["till",0]]]
 ]
 // 节点结束
 const clips=routes.map(([slug,title,length,points],index)=>{
  const cues=points.map(([key,frame])=>({step:pairs.find(s=>s.key===key),key,frame}))
  return {slug,title,index,length,cues,chapter:cues[0].step.chapter,id:'asset-tape-'+slug}
 })
 const at=(clip,n)=>clip.cues.filter(c=>c.frame<=n).at(-1)
 const path=(clip,n=0)=>'#films/'+clip.slug+'/'+n
 const clock=n=>two(Math.floor(n/fps/60))+':'+two(Math.floor(n/fps)%60)+'.'+two(n%fps*5)
 const clipOf=id=>clips.find(c=>c.id===id)
 const marks=c=>row(c.id).marks||[]
 const checked=c=>row(c.id).checked||[]
 const total=(list=clips)=>list.reduce((v,c)=>v+checked(c).length,0)
 const count=list=>list.reduce((v,c)=>v+c.cues.length,0)
 const recordLink=id=>clipOf(id)?path(clipOf(id),marks(clipOf(id))[0]?.frame):''
 function link(step){
  const clip=clips.find(c=>c.cues.some(q=>q.step===step))
  if(clip)return path(clip,clip.cues.find(q=>q.step===step).frame)
  const closest=clips.find(c=>c.cues.some(q=>q.step.group===step.group))||clips.find(c=>c.chapter===step.chapter)
  return closest?path(closest):'#films'
 }
 // 进度备份沿用手册的资产 ID 和版次。每帧可分别给两版和各单侧留意见。
 function clean(id,r,stale){
  const c=clipOf(id)
  if(!c)return {}
  const items=new Map()
  if(Array.isArray(r.marks))for(const m of r.marks){
   if(!m||!Number.isInteger(m.frame)||m.frame<0||m.frame>=c.length||![0,1,2].includes(m.side)||typeof m.text!=='string'||!m.text.trim())continue
   items.set(m.frame+'-'+m.side,{frame:m.frame,side:m.side,text:m.text.slice(0,2000)})
  }
  return {marks:[...items.values()].sort(order),checked:!stale&&Array.isArray(r.checked)?c.cues.map(q=>q.key).filter(k=>r.checked.includes(k)):[]}
 }
 function order(a,b){return a.frame-b.frame||a.side-b.side}
 function report(append=false){
  let body=''
  for(const c of clips){
   const notes=marks(c),done=checked(c)
   if(!done.length&&!notes.length)continue
   body+='### '+chapters[c.chapter]+' · '+c.title+'\n\n'
   for(const q of c.cues){
    const mine=notes.filter(m=>at(c,m.frame)===q)
    if(!mine.length&&!done.includes(q.key))continue
    body+='- ['+(done.includes(q.key)?'x':' ')+'] ['+q.step.name+']('+baseURL+path(c,q.frame)+')\n'
    for(const m of mine){
     body+='  - ['+clock(m.frame)+' · 第 '+(m.frame+1)+' 帧 · '+sides[m.side]+']('+baseURL+path(c,m.frame)+')\n'
     body+=m.text.split('\n').map(l=>'    > '+l.replace(/([\\<>\[\]`*_])/g,'\\$1')).join('\n')+'\n'
    }
   }
   body+='\n'
  }
  if(append&&!body)return ''
  return (append?'\n## ':'# ')+'无尽公会 · 四轮操作录像\n\n[在线对照]('+baseURL+'#films)　已审 '+total()+' / '+count(clips)+'　·　'+fps+' 帧 / 秒　·　时间从各片段开头算起\n\n'+body
 }
 let session=null,rate=1,continuous=true,mode=0,advanceTo=''
 function stop(){session?.dispose();session=null}
 function open(slug,start){
  const c=clips.find(k=>k.slug===slug)||clips[0]
  const autoplay=advanceTo===c.slug
  advanceTo=''
  session=player(c,val(Number(start),c.length),autoplay)
 }
 const btn=(key,title,art,extra='')=>`<button type="button" data-fv="${key}" aria-label="${title}" title="${title}" ${extra}>${art}</button>`
 function player(c,first,autoplay){
  const {index,length,id,chapter}=c,last=length-1,next=clips[index+1],previous=clips[index-1]
  const asset=byId.get(id)
  const href=q=>'#compare/'+(byId.has(q.step.ids[1][1])?q.step.ids[1][1]:q.step.ids[0][1]).slice(6)
  const tabs=chapters.map((name,j)=>{
   const list=clips.filter(k=>k.chapter===j)
   return `<a class="cr-tab" href="${path(list[0])}" ${chapter===j?'aria-current="step"':''}><i>${ico(['crest','road','battle','home'][j],21)}</i><span><small>第${'一二三四'[j]}轮</small>${name}</span><em data-round="${j}"></em></a>`
  }).join('')
  const panels=[1,2].map(i=>`<div class="fv-pane"><div><b>${sides[i]}</b><span id="fv-label${i}"></span></div><canvas width="1024" height="576" aria-label="${sides[i]}的游戏画面"></canvas></div>`).join('')
  el.innerHTML=`<section id="cr"><div id="fv">
   <div class="cr-mast"><a class="cr-brand" href="#archive" title="返回资产档案"><img src="../tower.svg" alt="">无尽公会</a><span class="cr-brandline"></span><b>操作录像</b>
    <a class="fv-link" id="fv-photo" href="${href(at(c,first))}">${ico('dual',16)} 截图对照</a>
    <div class="cr-total"><span></span><meter min="0" max="${count(clips)}" aria-label="录像已审操作"></meter></div>
    <div class="cr-topbuttons">${btn('list','流程目录',ico('list')+'<span>目录</span>')}${btn('export','导出审阅',ico('download')+'<span>导出</span>')}</div>
   </div>
   <div class="cr-tabs" role="navigation" aria-label="游玩流程">${tabs}</div>
   <div class="fv-head">
    <div class="fv-name"><div class="cr-path">${two(index+1)} / ${clips.length} <i></i>${c.title}</div><h1 id="fv-title"></h1></div>
    <div class="cr-set">${['同步对照','改前','改后'].map((label,i)=>btn('mode'+i,label,(i?'':ico('dual',16))+label)).join('')}</div>
    <div class="fv-next">${previous?`<a href="${path(previous)}" aria-label="上一段" title="${previous.title}">${ico('prev')}</a>`:''}
     ${next?`<a href="${path(next)}" aria-label="下一段" title="${next.title}">下一段${ico('next')}</a>`:'<a href="#films">回到开头</a>'}</div>
   </div>
   <div id="fv-screen">
    <video muted playsinline preload="auto" aria-hidden="true" tabindex="-1"></video>
    <div id="fv-frames">${panels}</div>
    <div id="fv-load" role="status">载入实录…</div>
   </div>
   <div class="fv-player">
    <div class="fv-timebar"><input id="fv-range" aria-label="播放位置" type="range" min="0" max="${last}" step="1" value="${first}">
     <div class="fv-ticks">${c.cues.slice(1).map(q=>`<i style="left:${q.frame*100/last}%" title="${q.step.name}"></i>`).join('')}</div><div id="fv-pins"></div>
    </div>
    <div class="fv-controls">
     <div>${btn('before','上一帧',ico('before',20))}${btn('play','播放',ico('play',23))}${btn('after','下一帧',ico('after',20))}</div>
     <div class="fv-numbers"><span><strong id="fv-time"></strong> / ${clock(length)}</span><small id="fv-frame"></small></div>
     <div class="fv-right"><label><input type="checkbox" id="fv-auto" ${continuous?'checked':''}>连播</label>
      <select aria-label="播放速度" id="fv-rate">${[.25,.5,.75,1,1.5,2].map(n=>`<option value="${n}" ${n===rate?'selected':''}>${n}×</option>`).join('')}</select>
      ${btn('copy','复制此帧链接',ico('link')+'<span>复制链接</span>')}
      ${btn('note','暂停并批注',ico('pencil')+'<span>批注</span>')}
     </div>
    </div>
   </div>
   <div id="fv-cues" aria-label="操作节点">${c.cues.map(q=>`<button type="button" data-jump="${q.frame}"><small>${clock(q.frame).slice(3)}s</small>${q.step.name}</button>`).join('')}</div>
   <div class="fv-mini">
    ${previous?`<a href="${path(previous)}">${ico('prev',16)}上一段</a>`:'<a href="#compare">截图</a>'}
    ${btn('share','复制当前时间链接',ico('link',16)+'复制链接')}
    ${next?`<a href="${path(next)}">下一段${ico('next',16)}</a>`:'<a href="#films">回到开头</a>'}
   </div>
   <div id="fv-review">
    <div class="fv-left">
     <div class="fv-sub"><strong id="fv-anchor"></strong><div class="cr-set">${sides.map((name,i)=>btn('side'+i,'批注'+name,name)).join('')}</div>
     <label class="fv-check"><input id="fv-check" type="checkbox">本项已审</label></div>
     <textarea id="fv-note" rows="2" maxlength="2000" aria-label="当前帧批注" placeholder="点击暂停，在这一帧写下意见…"></textarea>
     <div class="fv-save"><span id="fv-saved" role="status"></span>${btn('erase','删除当前批注','删除这条批注','hidden')}</div>
    </div>
    <div class="fv-ledger"><div><b>本段批注 <span id="fv-count"></span></b>${btn('marks','全部批注','查看全部 ↗')}</div><div id="fv-marks"></div></div>
   </div>
   <div class="cr-foot"><a href="#archive">${ico('prev',15)} 资产档案</a>${btn('about','录制说明','录制说明')}<span>空格 播放 / 暂停　← → 逐帧　·　20 帧 / 秒　·　静音实录</span></div>
  </div></section>`
  const root=$('#fv'),v=root.querySelector('video'),range=$('#fv-range'),note=$('#fv-note'),check=$('#fv-check')
  const control=k=>root.querySelector('[data-fv="'+k+'"]')
  const views=$$('#fv canvas').map(canvas=>canvas.getContext('2d',{alpha:false}))
  let frame=first,point,side=0,alive=true,raf,callback,requested=first
  const place=()=>{if(alive&&location.hash!==path(c,frame))history.replaceState(null,'',path(c,frame))}
  const write=data=>{
   reviews[id]={...row(id),rev:asset.rev,stale:false,...data}
   save()
   $('#fv-saved').textContent=statusText()
  }
  function stats(){
   root.querySelector('.cr-total span').textContent=total()+' / '+count(clips)
   root.querySelector('meter').value=total()
   for(const b of root.querySelectorAll('[data-round]')){
    const list=clips.filter(k=>k.chapter===+b.dataset.round)
    b.textContent=total(list)+' / '+count(list)
   }
   root.querySelectorAll('[data-jump]').forEach((b,i)=>b.classList.toggle('done',checked(c).includes(c.cues[i].key)))
  }
  function pickMode(i){
   mode=i
   $('#fv-frames').dataset.mode=i
   for(let j=0;j<3;j++)control('mode'+j).setAttribute('aria-pressed',i===j)
  }
  function pickSide(i){
   side=i
   for(let j=0;j<3;j++)control('side'+j).setAttribute('aria-pressed',i===j)
   const m=marks(c).find(m=>m.frame===frame&&m.side===side)
   note.value=m?.text||''
   control('erase').hidden=!m
  }
  function refresh(){
   const items=marks(c)
   $('#fv-count').textContent=items.length
   $('#fv-pins').innerHTML=[...new Set(items.map(m=>m.frame))].map(f=>`<button data-pin="${f}" aria-label="回看 ${clock(f)}" title="${clock(f)}" style="left:${100*f/last}%"></button>`).join('')
   $('#fv-marks').innerHTML=items.map((m,i)=>`<button data-mark="${i}"><time>${clock(m.frame)}</time><span>${sides[m.side]}</span><em>${escapeHtml(m.text)}</em></button>`).join('')||'<small>写下批注后，点时间点回看。</small>'
   control('erase').hidden=!items.some(m=>m.frame===frame&&m.side===side)
  }
  function storeNote(){
   const items=marks(c).filter(m=>m.frame!==frame||m.side!==side)
   if(note.value.trim())items.push({frame,side,text:note.value})
   write({marks:items.sort(order)})
   refresh()
  }
  function updateLabels(){
   let a='',b=''
   if(c.slug==='shops'&&frame>=97&&frame<325){
    a='旧版没有贡献库入口'
    b=frame<152?'走向贡献库':frame<215?'贝伦留书':frame<280?'捐出织金线':'打开仓库'
   }else if(c.slug==='study'&&frame>=140&&frame<393){
    a='旧版没有借阅书架'
    b=frame<185?'走向借阅书架':frame<267?'技能书上架':frame<314?'拖入芙蕾研习':'拖入艾琳预约'
   }else if(c.slug==='training'&&point.key==='local-equipped'){
    a='点击装配';b='拖入出战位'
   }else if(c.slug==='replay'&&frame>=54){
    a='滚动战况列表';b=frame<110?'播放与暂停':frame<133?'定位交锋':'展开与收起战况'
   }else if(c.slug==='desks'&&(frame>=105&&frame<176||frame>=438)){
    a='旧版仍停在房间内';b=frame<176?'查看伙伴':'翻阅档案'
   }
   for(const [i,label] of [a,b].entries()){
    const target=$('#fv-label'+(i+1))
    if(target.textContent!==label)target.textContent=label
   }
  }
  function centerCue(){
   const b=root.querySelector('[data-jump][aria-current]')
   if(!b)return
   const r=b.parentElement
   if(b.offsetLeft<r.scrollLeft||b.offsetLeft+b.offsetWidth>r.scrollLeft+r.clientWidth)r.scrollLeft=b.offsetLeft-12
  }
  function reflect(n,force=false){
   if(!force&&n===frame)return
   frame=n
   range.value=n
   range.style.setProperty('--pct',100*n/last+'%')
   $('#fv-time').textContent=clock(n)
   $('#fv-anchor').textContent=clock(n)
   $('#fv-frame').textContent='第 '+(n+1)+' / '+length+' 帧'
   control('before').disabled=!n
   control('after').disabled=n===last
   const current=at(c,n)
   if(current!==point||force){
    point=current
    $('#fv-title').textContent=point.step.name
    $('#fv-photo').href=href(point)
    check.checked=checked(c).includes(point.key)
    for(const b of root.querySelectorAll('[data-jump]')){
     if(+b.dataset.jump===point.frame){
      b.setAttribute('aria-current','step')
     }else b.removeAttribute('aria-current')
    }
    centerCue()
   }
   updateLabels()
   const selected=marks(c).find(m=>m.frame===n)
   pickSide(selected?.side??side)
  }
  // 在同一次绘制中从同一解码帧取两半。暂停后以最后已呈现的帧为准。
  const clamp=n=>Math.max(0,Math.min(n,last))
  function draw(n){
   if(!alive||v.readyState<2||v.seeking)return
   for(const [i,ctx] of views.entries())ctx.drawImage(v,i*1024,0,1024,576,0,0,1024,576)
   $('#fv-load').hidden=true
   reflect(n)
  }
  function watch(){
   if(!alive||v.paused)return
   if(v.requestVideoFrameCallback){
    callback=v.requestVideoFrameCallback((_,meta)=>{
     if(!alive||v.paused)return
     if(Math.abs(v.currentTime-meta.mediaTime)<.15)draw(clamp(Math.round(meta.mediaTime*fps)))
     watch()
    })
   }else{
    raf=requestAnimationFrame(()=>{
     if(!alive||v.paused)return
     const n=clamp(Math.floor(v.currentTime*fps))
     if(n!==frame)draw(n)
     watch()
    })
   }
  }
  function cancel(){
   if(callback!==undefined)v.cancelVideoFrameCallback(callback)
   if(raf!==undefined)cancelAnimationFrame(raf)
   callback=raf=undefined
  }
  function playbackUI(){
   const b=control('play'),name=v.paused?'播放':'暂停'
   b.setAttribute('aria-label',name)
   b.title=name+' · 空格'
   b.innerHTML=ico(v.paused?'play':'pause',23)
  }
  function pause(){
   v.pause()
   cancel()
   playbackUI()
   place()
  }
  function seek(n){
   requested=clamp(n)
   v.pause()
   cancel()
   playbackUI()
   reflect(requested,true)
   place()
   if(v.readyState>=1)v.currentTime=(requested+.25)/fps
  }
  async function play(){
   if(frame===last)seek(0)
   if(document.activeElement===note)note.blur()
   if(!v.seeking&&v.readyState>=1&&Math.abs(v.currentTime*fps-frame)>1)v.currentTime=(frame+.25)/fps
   try{await v.play()}catch(e){if(alive&&e.name!=='AbortError')notify('点击播放继续')}
  }
  const toggle=()=>v.paused?play():pause()
  function go(n,s){
   seek(n)
   if(s!==undefined)pickSide(s)
  }
  function navigate(to,n,s){
   if(c===to){go(n,s);return}
   location.hash=path(to,n)
  }
  function directory(notesOnly){
   pause()
   const sections=chapters.map((title,i)=>{
    const list=clips.filter(k=>k.chapter===i)
    const content=list.map(k=>{
     const links=notesOnly?marks(k).map(m=>`<button data-to="${k.slug}" data-at="${m.frame}" data-side="${m.side}"><time>${clock(m.frame)}</time>${sides[m.side]}　${escapeHtml(m.text)}</button>`).join(''):
      k.cues.map(q=>`<button data-to="${k.slug}" data-at="${q.frame}"><time>${clock(q.frame)}</time>${q.step.name}${checked(k).includes(q.key)?'　✓':''}</button>`).join('')
     return links?`<div><strong>${k.title}</strong><small>${clock(k.length)}</small><div>${links}</div></div>`:''
    }).join('')
    return content?`<section><h3>第${'一二三四'[i]}轮　${title}</h3>${content}</section>`:''
   }).join('')
   modal(notesOnly?'全部时间批注':'游玩流程',`<div class="fv-dir ${notesOnly?'notes':''}">${sections||'<p>还没有时间批注。</p>'}</div>`,'cr-directory')
   box.querySelectorAll('[data-to]').forEach(b=>b.onclick=()=>{
    const d=b.dataset
    box.close()
    navigate(clips.find(k=>k.slug===d.to),+d.at,d.side===undefined?undefined:+d.side)
   })
  }
  function action(k){
   if(k.startsWith('mode')){pickMode(+k.at(-1));return}
   if(k.startsWith('side')){pause();pickSide(+k.at(-1));note.focus();return}
   switch(k){
    case 'before':seek(frame-1);break
    case 'after':seek(frame+1);break
    case 'play':toggle();break
    case 'note':pause();note.focus();break
    case 'erase':{
     pause()
     modal('删除这条批注？',`<p>${clock(frame)}　${sides[side]}</p><div class="out"><button id="fv-confirm">确认删除</button><button data-act="close">取消</button></div>`)
     $('#fv-confirm').onclick=()=>{box.close();note.value='';storeNote()}
     break
    }
    case 'share':case 'copy':
     pause()
     navigator.clipboard?.writeText(location.href).then(()=>notify('已复制此帧链接'),()=>notify('复制地址栏即可回到此帧'))
     if(!navigator.clipboard)notify('复制地址栏即可回到此帧')
     break
    case 'list':directory(false);break
    case 'marks':directory(true);break
    case 'export':
     pause()
     modal('导出审阅',`<div class="out"><button id="fv-out"><b>录像批注　.md</b><small>含勾选结果、时间、帧号与回看链接</small></button>
      <button data-act="backup"><b>手册进度　.json</b><small>全部审阅记录，含截图和录像</small></button><button data-act="import">导入进度备份</button></div>`)
     $('#fv-out').onclick=()=>download(false,'films')
     break
    case 'about':
     pause()
     modal('录制说明','<p>两版游戏在独立副本中运行，脚本送入鼠标和按键。金圈标出按下，画面左侧显示按键。按游玩顺序选取存档和情境，各段可独立回看。</p><p>每侧 1024 × 576，大字模式，固定每秒 20 帧，无声。键盘操作由脚本定位控件后送入按键。单条视频同时保存两版画面。按相同操作目标对齐，各版按实际入口执行，旧版缺少入口时保留房间画面。不同版本的行走和响应时间可能不同。</p><p>每项可单独勾选，每帧可分别批注两版、改前或改后。记录自动保存在当前浏览器，分享链接只定位画面。换设备请导出并导入进度备份。</p>')
     break
    case 'retry':requested=frame;v.load();break
   }
  }
  function keys(e){
   if(!alive||box.open||e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented||e.target.closest('textarea,select,[contenteditable]'))return
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();seek(frame+(e.key==='ArrowLeft'?-1:1))}
   if(e.code==='Space'&&!e.target.closest('input[type=checkbox]')){e.preventDefault();if(!e.repeat)toggle()}
  }
  root.onclick=e=>{
   const b=e.target.closest('button')
   if(!b){if(e.target.tagName==='CANVAS')toggle();return}
   const d=b.dataset
   if(d.fv)action(d.fv)
   if(d.jump!==undefined)go(+d.jump)
   if(d.pin!==undefined)go(+d.pin)
   if(d.mark!==undefined){
    const m=marks(c)[+d.mark]
    go(m.frame,m.side)
    note.focus({preventScroll:true})
   }
  }
  range.oninput=()=>seek(+range.value)
  $('#fv-auto').onchange=e=>continuous=e.target.checked
  $('#fv-rate').onchange=e=>{rate=+e.target.value;v.playbackRate=rate}
  check.onchange=()=>{
   pause()
   const list=checked(c).filter(k=>k!==point.key)
   if(check.checked)list.push(point.key)
   write({checked:list})
   stats()
  }
  note.onfocus=pause
  note.oninput=storeNote
  v.onloadedmetadata=()=>{
   if(!alive)return
   v.playbackRate=rate
   if(requested)v.currentTime=(requested+.25)/fps
  }
  v.onloadeddata=()=>{
   if(!alive)return
   if(!v.seeking)draw(requested)
   if(autoplay){autoplay=false;play()}
  }
  v.onseeked=()=>{if(alive&&!v.seeking)draw(clamp(Math.floor(v.currentTime*fps)))}
  v.onplaying=()=>{if(alive){cancel();watch();playbackUI()}}
  v.onpause=()=>{if(alive){cancel();playbackUI()}}
  v.onended=()=>{
   if(!alive)return
   draw(last)
   place()
   if(continuous&&next){advanceTo=next.slug;location.hash=path(next)}
  }
  v.onerror=()=>{
   if(!alive)return
   const msg=$('#fv-load')
   msg.hidden=false
   msg.innerHTML='录像加载失败　'+btn('retry','重试','重新加载')+`　<a href="${href(point)}">查看截图</a>`
  }
  pickMode(mode)
  refresh()
  stats()
  reflect(first,true)
  $('#fv-saved').textContent=statusText()
  window.addEventListener('resize',centerCue)
  document.addEventListener('keydown',keys)
  v.muted=true
  v.src=asset.views[0].asset
  return {dispose(){
   alive=false
   window.removeEventListener('resize',centerCue)
   document.removeEventListener('keydown',keys)
   cancel()
   v.pause()
   v.removeAttribute('src')
   v.load()
  }}
 }
 return {open,stop,link,clean,report,recordLink,clips}
})()
