'use strict'
const one = selector => document.querySelector(selector)
const stage = one('#stage'), modal = one('#modal'), player = one('#player')
const icons = {
  pen:'M4 16 16 4l4 4L8 20l-5 1 1-5ZM13 7l4 4',
  full:'M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6',
  reset:'M4 4v6h6M4 10a8.5 8.5 0 1 1 1 7',
  map:'M2 6l6-3 8 3 6-3v15l-6 3-8-3-6 3V6ZM8 3v15M16 6v15',
  compare:'M12 2v20M8 5H3v14h5M16 5h5v14h-5',
  volume:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14',
  mute:'M3 9h4l5-5v16l-5-5H3zM16 9l6 6M16 15l6-6',
  close:'M5 5l14 14M19 5 5 19',
  arrow:'M3 12h17M14 5l7 7-7 7',
  back:'M21 12H4m7-7-7 7 7 7',
  sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
  gold:'M12 4c-11 0-11 7 0 7s11-7 0-7ZM4 8v9c0 5 16 5 16 0V8M4 12c0 5 16 5 16 0',
  card:'M5 5q0-2 2-2h12q2 0 2 2v3h-4M17 19a2 2 0 0 1-2 2H5q-2 0-2-2v-3h10v3q1 4 4 0V5q0-2 2-2M5 5v11M8 8h6m-6 4h4',
  exit:'M4 21V10a8 8 0 1 1 16 0v1M8 21V6l7-3v18H3m13-5h6m-3-3 3 3-3 3',
  pin:'M12 22C9 17 4 14 4 10a8 8 0 1 1 16 0c0 4-5 7-8 12ZM12 7a3 3 0 1 0 0 6 3 3 0 1 0 0-6',
  skip:'M4 5l11 7-11 7V5Zm15 0v14',
  pause:'M8 5v14m8-14v14',
  play:'M6 4l13 8-13 8V4Z',
  hide:'M2 12Q12-2 22 12 12 26 2 12Zm13 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  flag:'M5 22V4q4-3 8-1t7 0v10q-3 2-7 0t-8 1'
}
const icon = key => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[key]}"/></svg>`
document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon))
const actors = {eve:'伊芙', ron:'罗恩', mia:'米娅'}
const art = (who, style='daily') => `<img draggable="false" alt="" src="cast/${who}/${style}.webp">`
const options = {
  hearth: ['A　炉火大厅','点击委托板，或直接找伙伴。选好人后点门口。'],
  window: ['B　窗边会谈','听米娅说说林地的事，用一句话决定谁同行。'],
  table: ['C　行前沙盘','把伊芙或罗恩拖到雾松口，也可以直接点棋子。'],
  map: ['河谷大地图','点地名看沿途风物。沿路行进时可暂停、加速或收起界面。']
}
const blank = () => ({lead:'', note:false})
const halls = {hearth:blank(), window:blank(), table:blank()}
let mode, source='hearth', timer, audio, sound=false, elapsed=0, playing=false, speed=1, frame, lastTick, spot=''
const captain = () => halls[source].lead || 'eve'
const action = id => id === 'eve' ? '亲自随队' : '交给罗恩'
const hide = `<button class="cross" data-act="dismiss" aria-label="关闭">${icon('close')}</button>`
const tabButton = (id, title, cls='') => `<button class="${cls}" data-act="${id}">${title}</button>`
const clock = () => `<div class="clock"><b>${icon('sun')}</b><div>水磨镇 <small>一月三日　08:00</small></div></div>`
const coins = `<div class="coins">${icon('gold')} 542</div>`
function alertUser(message) {
  clearTimeout(timer)
  one('#announce').textContent=message
  timer=setTimeout(()=>one('#announce').textContent='',2300)
}
// Only short, synthesized button sounds. Audio starts on the explicit sound toggle.
function knock() {
  if(!sound || !audio)return
  const t=audio.currentTime, osc=audio.createOscillator(), gain=audio.createGain()
  osc.frequency.setValueAtTime(mode==='table'?330:510,t)
  osc.frequency.exponentialRampToValueAtTime(95,t+.09)
  gain.gain.setValueAtTime(.065,t)
  gain.gain.exponentialRampToValueAtTime(.0001,t+.13)
  osc.connect(gain).connect(audio.destination)
  osc.start(); osc.stop(t+.14)
}
function choose(id) {
  elapsed=0
  halls[mode].lead=id
  halls[mode].note=false
  draw()
  one('[data-act="depart"]')?.focus({preventScroll:true})
}
function hearth({lead, note}) {
  const people=['eve','mia','ron'].map(id=>{
    const active=lead===id || (lead && id==='mia')
    return `<button class="actor ${id} ${active?'selected':''}" data-act="${id}" aria-label="${id==='mia'?'询问米娅':action(id)}">
    ${art(id,'body')}<span>${active?'◆ ':''}${actors[id]}</span></button>`
  }).join('')
  return `<span class="firelight" aria-hidden="true"></span>${clock()}${coins}
    <button data-act="quest" class="board hotspot">${icon('card')}林地驱兽</button>
    <button data-act="${lead?'depart':'quest'}" class="door hotspot ${lead?'ready':''}">${icon('exit')}${lead?'出发':'出城'}</button>
    ${people}
    <div class="campLine">${lead?`<b>${actors[lead]} 与 米娅</b>　前往雾松口 ${tabButton('clear','换人')}`:`<b>米娅</b>　会长，林子里又有动静了。`}</div>
    ${note?`<div class="letter"><h2>林地驱兽</h2><p>两头雾角兽堵住了山口。<br>谁能陪米娅去一趟？</p><strong>雾松口　·　报酬 90 金</strong>
    <div>${choices()}</div>${tabButton('clear','收起')}</div>`:''}`
}
function choices() {
  return ['eve','ron'].map(id=>tabButton(id,art(id)+action(id),'choice')).join('')
}
function talk({lead,note}) {
  const reply=lead==='eve'?'好呀！你提灯，我在前面探路。':'把后背交给我吧，米娅。咱们从旧桥过。'
  return `<div class="chapter">水磨镇　<span>公会大厅</span></div>
    <button class="envelope" data-act="quest" aria-label="委托详情" aria-expanded="${note}">${icon('card')} 林地驱兽</button>
    <div class="bust left ${lead==='ron'?'quiet':''}">${art('mia','body')}</div>
    <div class="bust right ${lead==='ron'?'':'quiet'}">${art(lead||'ron','body')}</div>
    <div class="conversation">
      <b>${lead==='ron'?'罗恩':'米娅'}</b>
      <p>${lead?reply:'雾角兽把运粮的车吓回来了。会长，你跟我去雾松口，还是让罗恩来？'}</p>
      <div>${lead?tabButton('clear','改口')+tabButton('depart','去雾松口　'+icon('arrow'),'go'):choices()}</div>
    </div>
    ${note?`<button data-act="quest" class="brief">林地驱兽　·　报酬 90 金<br>前卫一人，米娅在后方掩护。<small>收起</small></button>`:''}`
}
function table({lead}) {
  const pieces=['eve','ron'].map(id=>`<button data-act="${id}" class="piece ${id} ${lead===id?'placed':''}" aria-pressed="${lead===id}">
    ${art(id)}<span>${actors[id]}</span></button>`).join('')
  return `<div class="task"><b>林地驱兽</b><span>报酬 90 金</span></div>
    <svg class="track" viewBox="0 0 1672 940" preserveAspectRatio="none" aria-hidden="true"><path d="M526 594Q615 517 713 529T883 445Q925 371 1003 378T1150 290" /></svg>
    <b class="mapName town">水磨镇</b><button class="target" data-act="pass"><b class="mapName">雾松口</b>${icon('flag')}</button>
    <div class="piece mia">${art('mia')}<span>米娅</span></div>${pieces}
    <div class="orders">${lead?`${tabButton('clear','撤回')}<strong>${actors[lead]} 与 米娅</strong>${tabButton('depart','出发 '+icon('arrow'),'go')}`:'<strong>选一名队长，带米娅去雾松口</strong>'}</div>`
}

// The path sits on the same 1672 × 940 reference plane as the painted landscape.
const road='M417 574C580 542 414 510 575 498S736 420 891 460S1064 447 1078 414S1244 388 1161 344S1290 287 1345 265S1292 221 1382 216'
const stops = {
  home:['水磨镇','磨坊旁的小路通往旧桥。公会的灯还亮着。'],
  bridge:['雾杉旧桥','桥下就是河港。沿林缘往北，能看见哨塔。'],
  pass:['雾松口','商队在松林前停下。雾角兽留下了两行蹄印。']
}
const duration=14000
function landscape(){
  const lead=captain()
  return `<div class="world">
    <svg class="track" viewBox="0 0 1672 940" preserveAspectRatio="none" aria-hidden="true"><path d="${road}"/><path id="road" d="${road}" pathLength="1"/></svg>
    ${Object.entries(stops).map(([key,[title]])=>tabButton('stop-'+key,icon('pin')+title,'location '+key)).join('')}
    <div id="travellers" aria-hidden="true">${['mia',lead].map(id=>`<i style="background-image:url('cast/${id}/motion.webp')"></i>`).join('')}</div>
    </div>
    <div class="travelClock"><div class="rose">
      <svg viewBox="-50 -50 100 100" aria-label="指北针" role="img">
        <circle r="46" fill="none" stroke="#cbb17c" stroke-width="5" stroke-dasharray="1 5"/>
        <circle r="30" fill="none" stroke="#92714f"/>
        <path d="M-25-25 0-9 25-25 9 0 25 25 0 9-25 25-9 0Z" fill="#986738"/>
        <path d="M0-42 8-8 40 0 8 8 0 40-8 8-40 0-8-8Z" fill="#ffda92"/>
        <path d="M0-42 8-8 0 0Z" fill="#c24c2b"/>
        <path d="M0 0 40 0 8 8ZM0 0 0 40-8 8ZM0 0-40 0-8-8Z" fill="#b77736"/>
        <circle r="6" stroke="#ffe1a7" stroke-width="2" fill="#142428"/>
      </svg>
    </div><section>河谷　<time></time><small>一月三日　晴</small></section></div>
    <div class="objective"><strong>${icon('flag')} 雾松口</strong><small id="distance"></small></div>
    <div class="expedition">${art(lead)}${art('mia')}<div>${actors[lead]} 与 米娅<small>${lead==='eve'?'会长随队':'伙伴派遣'}</small></div></div>
    <div class="sail">
      ${tabButton('return',icon('back')+' 大厅')}
      ${tabButton('travel','启程','go')}
      ${tabButton('speed',speed+'×')}
      <button data-act="skip" aria-label="直接抵达" title="直接抵达">${icon('skip')}</button>
    </div>
    <button class="eye" aria-pressed="false" data-act="hide" aria-label="切换地图界面" title="切换地图界面">${icon('hide')}</button>
    <aside id="sight" hidden></aside>`
}
function updateTravel() {
  const roadPath=one('#road'), t=elapsed/duration
  const pos=roadPath.getPointAtLength(t * roadPath.getTotalLength())
  const crew=one('#travellers')
  crew.style.left=100*pos.x/1672+'%'
  crew.style.top=100*pos.y/940+'%'
  crew.classList.toggle('walking',playing)
  one('.location.pass').classList.toggle('approach',t>.7)
  roadPath.style.strokeDasharray=`${t} 1`
  const mins=480+Math.round(t*60)
  one('time').textContent=String(Math.floor(mins/60)).padStart(2,'0')+':'+String(mins%60).padStart(2,'0')
  one('#distance').textContent=t===1?'已抵达':t===0?'途经雾杉旧桥':'还需 '+(540-Math.min(mins,539))+' 分钟'
}
function tick(now) {
  if(!playing)return
  elapsed=Math.min(duration,elapsed+Math.min(150,now-lastTick)*speed)
  lastTick=now
  if(elapsed>=duration){setTravel(false);return}
  updateTravel()
  frame=requestAnimationFrame(tick)
}
function setTravel(on) {
  cancelAnimationFrame(frame)
  playing=on
  if(on) {
    if(elapsed===duration)elapsed=0
    spot=''
    lastTick=performance.now()
    frame=requestAnimationFrame(tick)
  }
  const done=elapsed===duration
  one('[data-act="travel"]').innerHTML=playing?icon('pause')+' 暂停':done?'再走一次':icon('play')+(elapsed?' 继续':' 启程')
  one('[data-act="skip"]').disabled=done
  one('[data-act="speed"]').disabled=done
  const info=one('#sight')
  info.hidden=!spot&&!done
  info.innerHTML=info.hidden?'':spot?`<b>${stops[spot][0]}</b><p>${stops[spot][1]}</p>${tabButton('unfocus','收起')}`:
    `<b>已抵达雾松口</b><p>${captain()==='eve'?'米娅放轻了脚步。“会长，听见了吗？”':'罗恩捎来口信。“我们看见蹄印了。”'}</p>${tabButton('return','回大厅换个方案')}`
  updateTravel()
}
function stopTravel() {
  cancelAnimationFrame(frame)
  playing=false
}
function draw() {
  stopTravel()
  stage.className=mode
  const [title,tip]=options[mode]
  one('#tip').textContent=tip
  one('#announce').textContent=''
  stage.setAttribute('aria-label',title)
  document.title=title+' · 无尽公会交互提案'
  stage.innerHTML=mode==='map'?landscape():({hearth,window:talk,table})[mode](halls[mode])
  if(mode==='map')setTravel(false)
  if(mode==='table')wirePieces()
  if(mode==='window' && halls.window.note)one('.brief').focus({preventScroll:true})
  if(mode==='hearth' && halls.hearth.note){
    const paper=one('.letter')
    for(const child of stage.children)if(child!==paper)child.inert=true
    paper.querySelector('button').focus({preventScroll:true})
  }
  for(const tab of document.querySelectorAll('nav a'))tab.setAttribute('aria-current',tab.hash==='#'+mode?'page':'false')
}
function route() {
  if(modal.open)modal.close()
  const key=location.hash.slice(1)
  mode=Object.hasOwn(options,key)?key:'hearth'
  if(mode!=='map'){
    if(source!==mode)elapsed=0
    source=mode
  }
  spot=''
  draw()
}
function wirePieces() {
  const target=one('.target')
  for(const el of stage.querySelectorAll('button.piece')){
    let origin=null, dragging=false
    function finish(){
      origin=null
      el.style.removeProperty('transform')
      el.classList.remove('lift')
      target.classList.remove('lit')
    }
    el.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0)return
      dragging=false
      origin=[e.clientX,e.clientY]
      el.setPointerCapture(e.pointerId)
    }
    el.onpointermove=e=>{
      if(!origin||!el.hasPointerCapture(e.pointerId))return
      const x=e.clientX-origin[0], y=e.clientY-origin[1]
      if(Math.hypot(x,y)<6&&!dragging)return
      dragging=true
      el.style.transform=`translate(${x}px,${y}px) scale(1.07)`
      el.classList.add('lift')
      target.classList.add('lit')
    }
    el.onpointercancel=finish
    el.onpointerup=e=>{
      if(!origin)return
      const zone=target.getBoundingClientRect()
      const hit=Math.hypot(e.clientX-zone.left-zone.width/2,e.clientY-zone.top-zone.height/2)<zone.width*.86
      finish()
      if(!dragging)return
      if(hit){knock();choose(el.dataset.act)}
      else alertUser('请放在雾松口的旗标上')
    }
    el.onclick=e=>{if(dragging&&e.detail){e.stopPropagation();dragging=false}}
  }
}
const storeKey='guild.hall.concepts.v1'
let opinion={}
try {
  const saved=JSON.parse(localStorage.getItem(storeKey))
  if(saved && typeof saved==='object')opinion=saved
} catch {}
function remember() {
  try {localStorage.setItem(storeKey,JSON.stringify(opinion))}
  catch {one('#saveState').textContent='仅本页暂存，请复制反馈'}
}
function openTool(title, body) {
  if(playing)setTravel(false)
  modal.innerHTML=`<h2 id="modalTitle">${title}</h2>${hide}${body}`
  modal.showModal()
}
function review(){
  const choices=['hearth','window','table']
  openTool('我喜欢的大厅',`<form>
    <fieldset>${choices.map(key=>`<label><input type="radio" name="pick" value="${key}">${options[key][0]}</label>`).join('')}</fieldset>
    <label for="memo">想保留、删掉或混搭哪些部分？</label>
    <textarea id="memo" rows="4" maxlength="2000" placeholder="也可以单独说说大地图和 HUD"></textarea>
    <small id="saveState">仅保存在本机。复制后发给开发者。</small>
    <button type="button" class="go" data-act="copy">复制反馈</button>
    <output aria-live="polite"></output></form>`)
  const radios=modal.querySelectorAll('input')
  for(const radio of radios){
    radio.checked=radio.value===opinion.pick
    radio.onchange=()=>{opinion.pick=radio.value;remember()}
  }
  one('#memo').value=opinion.note||''
  one('#memo').oninput=e=>{opinion.note=e.target.value;remember()}
}
async function copyOpinion() {
  const favorite=Object.hasOwn(halls,opinion.pick)?options[opinion.pick][0]:'暂未决定'
  const text='无尽公会 · 大厅倾向　'+favorite+'\n'+(opinion.note||'')
  try {
    await navigator.clipboard.writeText(text)
    one('output').textContent='已复制'
  } catch {
    const field=document.createElement('textarea')
    field.readOnly=true
    field.value=text
    one('output').replaceChildren(field)
    field.select()
  }
}
function reset() {
  elapsed=0
  if(mode!=='map')halls[mode]=blank()
  else {speed=1;spot=''}
  draw()
  stage.focus({preventScroll:true})
}
function closePanel() {
  if(mode==='map'){
    if(stage.classList.contains('clean'))act('hide')
    else if(spot){spot='';setTravel(false)}
    else if(playing)setTravel(false)
    else location.hash=source
  }else if(halls[mode].note){halls[mode].note=false;draw();one('[data-act="quest"]')?.focus()}
  else if(halls[mode].lead)reset()
}
function goToMap() {
  elapsed=0; speed=1
  location.hash='map'
}
function act(key){
  if(key!=='sound')knock()
  switch(key){
    case 'quest': case 'mia':
      halls[mode].note=!halls[mode].note
      draw()
      if(!halls[mode].note)one('[data-act="quest"]').focus({preventScroll:true})
      break
    case 'eve': case 'ron': choose(key);break
    case 'pass': if(halls.table.lead)goToMap();else alertUser('点击伊芙或罗恩，或把棋子拖到这里'); break
    case 'clear':closePanel();break
    case 'depart':goToMap();break
    case 'return': location.hash=source; break
    case 'reset':reset();break
    case 'travel':setTravel(!playing);break
    case 'speed': speed=speed===1?2:speed===2?4:1;one('[data-act="speed"]').textContent=speed+'×';break
    case 'skip':elapsed=duration;spot='';setTravel(false);break
    case 'unfocus':spot='';setTravel(false);break
    case 'hide':
      one('.eye').setAttribute('aria-pressed',String(stage.classList.toggle('clean')))
      break
    case 'sound':
      if(!window.AudioContext){alertUser('此浏览器不支持音效');break}
      audio??=new AudioContext()
      audio.resume()
      sound=!sound
      one('[data-act="sound"]').innerHTML=icon(sound?'volume':'mute')
      one('[data-act="sound"]').setAttribute('aria-pressed',String(sound))
      knock()
      break
    case 'before':
      modal.className='before'
      openTool('原版实机 · '+(mode==='map'?'河谷地图':'公会大厅'),`<img src="../realm/borough/${mode==='map'?'kittrip-leader':'audit-1280-overview'}.webp" alt="原版画面">`)
      break
    case 'review':review();break
    case 'copy':copyOpinion();break
    case 'dismiss':modal.close();break
    case 'full':
      if(document.fullscreenElement)document.exitFullscreen()
      else if(player.requestFullscreen)player.requestFullscreen().catch(()=>player.classList.toggle('expanded'))
      else player.classList.toggle('expanded')
      break
    default:
      if(key.startsWith('stop-')){
        spot=spot===key.slice(5)?'':key.slice(5)
        setTravel(false)
      }
  }
}
one('[data-act="sound"]').innerHTML=icon('mute')
modal.addEventListener('close',()=>modal.className='')
modal.addEventListener('click',e=>{
  if(e.target!==modal)return
  const bounds=modal.getBoundingClientRect()
  if(e.clientX<bounds.left||e.clientX>bounds.right||e.clientY<bounds.top||e.clientY>bounds.bottom)modal.close()
})
document.addEventListener('click',e=>{
  const button=e.target.closest('button[data-act]')
  if(button)act(button.dataset.act)
})
document.addEventListener('keydown',e=>{
  if(modal.open||e.ctrlKey||e.metaKey||e.altKey)return
  if(e.key==='Escape'){
    if(player.classList.contains('expanded'))player.classList.remove('expanded')
    else if(!document.fullscreenElement)closePanel()
  }
  if(e.code==='Space' && mode==='map' && !e.target.closest('button,a')){
    e.preventDefault()
    if(!e.repeat)act('travel')
  }
})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)setTravel(false)})
window.addEventListener('hashchange',route)
route()
