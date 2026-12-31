'use strict'
// 样本来自手册已登记的游戏原声。盲听和逐项审批各自保存。
const earOptions=['剑刃','弓箭','盾击','听不清']
const earBank=inventory.filter(t=>t.cat==='sfx' && /^asset-snd-(blade|bow|shield)-(leather|plate|wood)-(normal|big)$/.test(t.id))
const earRev=earBank.map(t=>t.rev).join('.')
let trial=null,incomingTrial=null

function cleanTrial(value){
 if(!value||!Array.isArray(value.order)||!Array.isArray(value.answers)||!Array.isArray(value.notes))return null
 const {order,answers,notes,rev}=value,n=earBank.length
 if(n!==18||order.length!==n||new Set(order).size!==n||order.some(id=>!earBank.some(t=>t.id===id)))return null
 if(notes.length!==n||notes.some(s=>typeof s!=='string'||s.length>320)||answers.length>n||
    answers.some(a=>!Number.isInteger(a)||a<0||a>=earOptions.length)||typeof rev!=='string'||rev.length>1000)return null
 return {order,answers,notes,rev}
}
function shuffleTest(){
 const order=earBank.map(t=>t.id)
 for(let i=order.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[order[i],order[j]]=[order[j],order[i]]
 }
 trial={order,rev:earRev,answers:[],notes:order.map(()=>'')}
 save()
 audition()
 $('#earPlay')?.focus()
}
function earScore(){
 const heard=trial.answers.map((a,i)=>{
  const clip=byId.get(trial.order[i])
  return {clip,guess:earOptions[a],right:clip.section===earOptions[a],memo:trial.notes[i]}
 })
 return {heard,count:heard.filter(r=>r.right).length}
}
function earReport(){
 if(!trial)return ''
 const {heard,count}=earScore()
 const complete=heard.length===trial.order.length
 const heading='## 武器盲听'+(trial.rev===earRev?'':' · 旧版样本')+'\n\n'
 if(!complete)return heading+'已记录 '+heard.length+' / '+trial.order.length+'。可用进度备份继续，完成后揭晓。\n\n'
 return heading+'辨认正确 '+count+' / '+heard.length+'。使用原声，独立于审阅结论。\n\n'+heard.map(({clip,guess,memo},i)=>
  (i+1)+'. ['+clip.label+']('+baseURL+linkTo(clip)+')　听到「'+guess+'」'+(memo?'\n\n   > '+memo.replace(/[\r\n]/g,' ').replace(/[<>]/g,x=>x==='<'?'＜':'＞'):'')).join('\n\n')+'\n\n'
}
function earPrint(){
 if(!trial)return ''
 const {heard,count}=earScore()
 const n=trial.order.length
 const heading='<h2>武器盲听'+(trial.rev===earRev?'':' · 旧版样本')+'</h2>'
 if(heard.length!==n)return '<section>'+heading+'<p>已记录 '+heard.length+' / '+n+'，全部听完再对照。</p></section>'
 return '<section>'+heading+'<p>辨认正确 '+count+' / '+n+'</p>'+heard.map(({clip,guess,memo},i)=>
  '<article><h3>'+(i+1)+'　'+escapeHtml(clip.label)+'　听到「'+guess+'」</h3>'+
  (memo?'<blockquote>'+escapeHtml(memo)+'</blockquote>':'')+'</article>').join('')+'</section>'
}
function audition(){
 const n=earBank.length
 el.innerHTML='<section class="ear"><div class="sectionHead"><h1><a href="#archive/sfx">‹　音效</a> <em>/</em> 武器盲听</h1><small>独立记录</small></div><div id="earBody"></div></section>'
 const panel=$('#earBody')
 if(n!==18){panel.textContent='样本不齐，请刷新手册。';return}
 const i=trial?.answers.length||0
 const end=i===n
 if(!trial||trial.rev!==earRev&&!end){
  panel.innerHTML='<div class="earStage">'+icon('signal',54)+'<h2>听得出是哪种武器吗？</h2><p>剑刃、弓箭、盾击　·　18 段原声</p>'+
   (trial?'<p>音效版本已变，重新开始将替换上轮未完成的记录。</p>':'<p>顺序随机，可重复听。全部听完再对照。</p>')+
   '<button id="earStart" class="gold">开始盲听</button></div>'
  $('#earStart').onclick=shuffleTest
  return
 }
 if(end){
  const {heard,count}=earScore()
  panel.innerHTML='<div class="earResults"><div class="earHead"><h2>辨认正确　'+count+' / '+n+'</h2><button class="ghost" data-act="export">导出记录</button></div>'+
    (trial.rev!==earRev?'<p>这轮是旧版音效，链接打开当前版本。</p>':'')+
    '<div class="earScores">'+earOptions.slice(0,3).map(label=>{
      const a=heard.filter(r=>r.clip.section===label)
      return '<span>'+label+'　'+a.filter(r=>r.right).length+' / '+a.length+'</span>'
    }).join('')+'</div><ul>'+heard.map(({clip,right,guess,memo},j)=>
      '<li><a href="'+linkTo(clip)+'"><small>'+String(j+1).padStart(2,'0')+'</small>'+escapeHtml(clip.label)+' ↗</a>'+
      '<span class="'+(right?'earYes':'earNo')+'">'+(right?'✓ 一致':'听成「'+guess+'」')+'</span>'+
      (memo?'<p>'+escapeHtml(memo)+'</p>':'')+'</li>').join('')+'</ul><button class="ghost" id="earReset">重新盲听</button></div>'
  $('#earReset').onclick=()=>{
   modal('重新盲听','<p>新一轮将替换本轮听辨记录。已有的素材审批和批注保留。</p><div class="out"><button data-act="backup">先备份</button><button id="earAgain">开始新一轮</button></div>')
   $('#earAgain').onclick=()=>{box.close();shuffleTest()}
  }
  return
 }
 panel.innerHTML='<div class="earStage"><div class="earHead"><b>第 '+(i+1)+' 段　/　'+n+'</b><button class="ghost" id="earPrev" '+(i?'':'disabled')+'>上一段</button></div>'+
  '<progress max="'+n+'" value="'+i+'" aria-label="已作答"></progress>'+
  '<button id="earPlay" class="earPlay" aria-label="播放第 '+(i+1)+' 段">'+icon('signal',46)+'</button>'+
  '<div role="status" id="earStatus">播放本段</div>'+
  '<label for="earMemo">听感批注</label><textarea id="earMemo" maxlength="320" rows="2" placeholder="选填"></textarea>'+
  '<div class="earAnswers">'+earOptions.map((name,j)=>'<button class="ghost" data-guess="'+j+'" disabled>'+name+'</button>').join('')+'</div></div>'
 const play=$('#earPlay'),message=$('#earStatus'),memo=$('#earMemo')
 let audio,timeout
 const stage=trial
 const active=()=>play.isConnected&&stage===trial&&stage.answers.length===i
 const enable=on=>$$('[data-guess]').forEach(button=>button.disabled=!on)
 const discard=()=>{
  clearTimeout(timeout)
  if(!audio)return
  const old=audio
  audio=null
  old.pause();old.removeAttribute('src');old.load();old.remove()
 }
 memo.value=trial.notes[i]
 memo.oninput=()=>{if(active()){trial.notes[i]=memo.value.slice(0,320);save()}}
 $('#earPrev').onclick=()=>{
  if(!active()||!i)return
  discard();trial.answers.pop();save();audition()
  $('#earPlay')?.focus()
 }
 play.onclick=()=>{
  if(!active()||play.disabled)return
  play.disabled=true;enable(false);message.textContent='播放中'
  discard()
  const sound=audio=document.createElement('audio')
  play.before(sound)
  const failed=()=>{
   if(audio!==sound||!active())return
   discard();play.disabled=false;message.textContent='播放失败，点按重试'
  }
  sound.onended=()=>{
   if(audio!==sound||!active())return
   clearTimeout(timeout)
   enable(true);play.disabled=false;message.textContent='选择听到的声音，或再听一遍'
  }
  sound.onerror=failed
  timeout=setTimeout(failed,12000)
  sound.src=byId.get(trial.order[i]).views[0].asset
  sound.play().catch(failed)
 }
 for(const b of $$('[data-guess]'))b.onclick=()=>{
  if(!active()||b.disabled)return
  discard();trial.answers.push(Number(b.dataset.guess));save();audition()
  $('#earPlay')?.focus({preventScroll:true})
 }
}
