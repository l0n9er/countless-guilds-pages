'use strict'
// 仅描述这一轮的游玩顺序、观察区域和差异。图片、版次指纹、打分与批注复用资产档案。
const playReview=(()=>{
 const chapters=['角色整备','接单出发','战斗归队','回城经营']
 const groups=[
  [0,'localplay','伊芙与罗恩 · 短途训练','local-skills local-choose local-learned local-equipped local-ultimate local-heal local-healer local-guard local-spring'],
  [0,'formplay','贝伦 · 转职与研习','doctor known missing amps book learned ampafter unlocked white load'],
  [0,'pathplay','艾琳 · 天赋与战术','branch try swap live rules refund route unique job'],
  [0,'wearplay','妮可 · 装备与背包','bag choose wear compare cursor replace locked takeoff bow borrow books inspect mixed blueprints origin pack sole eight'],
  [1,'roadplay','驿路 · 两队出勤','board follow dispatch carry one second both take minute hold caravan blocked close preview order restore back site'],
  [2,'ordersplay','雾松口 · 罗恩与米娅','ready pair split release help solo contact back receipt flow replay seek report'],
  [2,'lionplay','负钟狮 · 六人远征','lion-open lion-pause lion-lock lion-immune lion-group lion-release lion-part lion-all lion-result lion-rewards lion-review lion-windup lion-strike lion-impact'],
  [3,'shopplay','水磨镇 · 补给铺与工坊','counter drops private donate store order redeem history workshop forge honed'],
  [3,'shelfplay','研习室 · 技能书流转','shelves study shelf stock mounted reading double drag queue restored minute taking owner journal'],
  [3,'roomplay','公会 · 伙伴与档案','members lina return-members archive return-archive'],
  [3,'cashplay','账房 · 上月与下月','till other return outside due closed entry summary next bill freight']
 ]
 // 标题 / 改前 / 改后 / 同步放大的中心与倍数 / 优先展示大字 / 标准画面无明显变化
 const notes={
  'local-skills':['查看伊芙的战技','盾击和三招未学技能挤在同一行。','只显示出战的盾击，点「学新招」再看候选。',69,52,1.65],
  'local-learned':['学会飞刃','已学、未学和正在用的招式混排。','盾击仍在出战位，下方只留可换的飞刃。',69,56,1.7],
  'local-equipped':['把飞刃拖入出战位','换招后仍有四张候选卡，飞刃重复出现。','飞刃进入上方出战位，盾击回到可换列表。',69,52,1.7],
  'local-ultimate':['查看终结技','破晓斩和未学的终结技同时列出。','直接查看破晓斩的效果与升级入口。',69,52,1.75],
  'local-guard':['切到罗恩','战技页还列着罗恩没学的招式。','显示普攻精通和罗恩自己的训练点。',69,47,1.75],
  doctor:['试转医师','预览把职业招式也列给了贝伦。','对照已学招式和原有四槽，试转不会送技能。',69,55,1.65],
  missing:['检查医师天赋树','贝伦还没学治疗，天赋树上却能选白芷。','隐藏缺少原招的分支，保留能走的路线。',34,46,1.5],
  amps:['为两式终结技选增幅','右栏混入了尚未掌握的招式。','只列本人可用的增幅，两式都能留空。',84,45,2.1],
  branch:['选择双星矢','选中分支后，树上只有技能节点。','树上增加艾琳的头像，右侧核对变式与连携。',21,49,2.15],
  try:['在天赋树里试招','试招会跳回战技页，原来的路线离开视野。','树留在原位，右侧直接切换原招和双星矢。',83,52,1.9],
  swap:['确认互斥分支','确认替换时，受影响的节点只在树上标出。','确认键上方列出随之变动的招式和连携。',83,73,2.5],
  rules:['检查个人战术','换成双星矢后，规则仍叫「标记」。','规则和留招栏跟着实际变式改名。',38,44,2.1],
  refund:['预览退回天赋','要沿树上的连线找出连带退回的节点。','确认前，右下角并排列出受影响的节点。',82,73,2.5],
  route:['试配整套天赋','树的起点没有成员标识。','从艾琳的头像看路线，右侧保留整套试配。',21,50,2],
  job:['预览职业与出战槽','职业招式与本人当前配置难以区分。','对照艾琳掌握的招式与四个出战位。',69,55,1.75],
  bag:['同时打开装备和背包','格子随物品总数缩小，开窗就选中皮衣。','按窗口宽度排格，首次打开不替玩家选物品。',70,56,1.6],
  choose:['从护甲里选皮衣','筛选护甲时，列表已经替玩家选中第一件。','护甲槽只做筛选，点中山林皮衣后才可装备。',66,60,1.6],
  wear:['穿上山林皮衣','穿上后，操作栏跳到了另一件鳞甲。','左边已穿皮衣，右下方仍可直接卸下它。',71,78,2.1],
  compare:['悬停比较海蓝鳞甲','看鳞甲时，底部的操作对象也跟着变。','浮窗只作比较，卸下按钮仍指向身上的皮衣。',68,61,1.7],
  bow:['比较猎弓和远弦弓','武器排列紧凑，比较窗压住部分候选。','图标拉开间距，悬停可对照妮可手中的弓。',62,58,1.55],
  borrow:['把远弦弓拖到主武器槽','换弓后，右侧继续选中背包里的另一件武器。','主武器槽显示新弓，核对左下角的装备回执。',24,59,1.75],
  books:['在背包里找技能书','书籍图标随背包物品总数缩小。','书仍和其他物品放在一起，筛选后按窗宽换行。',70,57,1.75],
  board:['从大厅查看驿路','右上只写车队总数，容易当成本会在外人数。','本会还没有小队出发，30 支商队另计。',86,24,3.1],
  follow:['试排伊芙同行','名单占满右栏，分账和确认键挤在下沿。','收紧名单，在出发前能看清分账和去向。',85,75,2.3,1,1],
  dispatch:['改为伊芙留厅','改派后，底部按钮贴着小窗边缘。','只列实际报名的人，派遣键上方留出分账信息。',86,72,2.2,1,1],
  carry:['带上绷带再出发','多一行物资后，出发键几乎被挤出小窗。','物资、分账和出发键都能在首屏看到。',86,80,2.65,1,1],
  one:['先派罗恩和米娅','第一队上路后，需要换算剩余时间。','右栏列出本会小队数和雾松口预计抵达时刻。',85,40,2.45],
  second:['安排第二队去采场','小窗中的出发名单把确认键推到底部。','伊芙带塞拉去采场，分账和目的地一起可见。',85,74,2.3,1,1],
  both:['在全境看两队行程','两队只列剩余分钟，谁会先到需要心算。','罗恩队 10:00、伊芙队 09:36，右栏并列显示。',85,48,1.85],
  take:['临时接管罗恩队','接管后，键盘焦点回到右上方的方略。','镜头靠近队伍，焦点留在该队的行军指令。',85,42,2.1],
  hold:['查看 08:30 的封路警报','警报挤掉商队总数，难以判断受阻比例。','本会 2 队、商队 30 支、受阻 10 支分开看。',85,25,2.8,1],
  caravan:['展开五会商路','筛选项用「全部」，不容易分辨统计范围。','首个筛选项改为商队，和本会出勤分开。',85,37,2.9,1],
  blocked:['筛出受阻的商队','筛选后仍用「全部」代表商路范围。','保留商队总数和受阻数，选中苍桐 02。',85,40,2.65,1],
  close:['拉近跟随苍桐 02','上方筛选没有说明统计的是哪类队伍。','拉近仍能读到商队筛选，右侧查看协运状态。',85,40,2.65,1],
  back:['交还罗恩队','镜头拉回后，键盘焦点跳到了方略。','回到全境，焦点停在刚才接管的罗恩队。',85,38,2.55],
  site:['抵达雾松口','到站时需要从上下两行推断另一队在做什么。','首队等候决定，第二队的控制方式和驻留状态仍可见。',85,59,1.95],
  ready:['进入雾松口现场','两个金色主操作并列，交给小队会直接结算。','自动战斗留在现场，快速结算单独放在上方。',83,10,2.65],
  pair:['全队集火金角并列盾','号令与头像下方反复提示列盾。','两张角色卡各自显示目标，号令区只保留当前状态。',34,89,1.8],
  split:['只让米娅改打青角','单选米娅再点青角，两人仍一起打金角。','罗恩继续打金角，米娅的角色卡改为青角。',29,90,1.95],
  solo:['撤销合击后单独派米娅','需要对照底栏才能区分谁收到指令。','米娅锁定青角，罗恩仍自主行动。',28,90,1.95],
  contact:['推进到第一次交锋','进入交锋后，自动与结算仍在争夺焦点。','顶部区分继续战斗与快速结算，底部保留队员指令。',82,10,2.6],
  replay:['从归队簿回放驱兽','长篇战况挡在前面，首屏看不到播放键。','上方直接播放或逐击查看，战况按需展开。',70,30,1.75],
  'lion-open':['六人小队准备出战','最右角色卡和出战键被小窗右沿裁切。','六张卡片和出战键都留在窗口内。',85,86,2.75,1,1],
  'lion-pause':['开场暂停看预警','指挥栏超出右边缘，末位成员信息不全。','预警仍在上方，六名队员都能看全。',83,86,2.55,1,1],
  'lion-lock':['命令芙蕾守位','小窗大字会裁掉右侧指令和希洛的卡片。','守位后仍看得到最右队员与终结技按钮。',84,85,2.7,1,1],
  'lion-immune':['尝试集火受保护的负钟狮','旧版右侧被裁，核对钟扣保护时的指挥状态。','集火未执行，芙蕾保留守位，右端操作完整。',84,86,2.45,1],
  'lion-group':['五人集火叩灯貂','最右成员卡片不完整，难以核对全队指令。','五人转火，芙蕾继续守位，六张卡可同时核对。',80,85,2.1,1],
  'lion-release':['先交还芙蕾','小窗只能看到部分末位成员信息。','一人恢复自主行动，其余五人的指令仍能看全。',83,85,2.4,1,1],
  'lion-part':['只交还乙组','画面右端看不全希洛和终结技按钮。','艾琳和乔里交还后，可核对剩余三人的集火。',83,85,2.45,1,1],
  'lion-all':['交还最后三人','右上角把已经交还的人再次计入，显示 6 人。','只记仍受指挥的 3 人，右上角显示 3 人交还。',90,11,3.2,1],
  'lion-result':['结算负钟狮战果','分账和回看排在长摘要后，拆扣记录重复。','两项操作置顶，战况和六人成长并排展示。',25,26,1.85,1],
  counter:['走进公会补给铺','出勤栏占着右侧，屋内没有贡献库入口。','房间铺满窗口，右侧天平旁能进入贡献库。',77,44,1.85],
  workshop:['回公会使用锻台','进入工坊后，行军信息仍占右侧。','中央锻台和通向研习室的入口同时可见。',69,44,1.6],
  shelves:['走进研习室','室内只有研究桌，无法直接借书。','科技留在研究桌，右后的书架独立办理借阅。',66,38,1.8],
  study:['在桌前查看公会科技','科技面板与右边的出勤栏挤在一起。','收起出勤栏，研究选项横排，关窗后仍在桌前。',68,78,1.55],
  members:['到休息室查看伙伴','点了「查看伙伴」，人物仍站在入口。','走到长桌后打开伙伴卡，能查看塞拉的出战技。',65,55,1.65],
  archive:['上楼翻阅公会档案','点击桌面后，人物停在藏书室门口。','到桌前直接打开存档，保留返回原房间的入口。',66,33,1.55],
  till:['翻阅本月账本','大字把年度评定和右页的翻页键挤出窗口。','左右页收进窗口，能看清付款前后和下一笔。',84,29,2.2,1]
 }
 const steps=[],lookup=new Map()
 for(const [chapter,group,scene,sequence] of groups)for(const key of sequence.split(' ')){
  const ids=[false,true].map(small=>[true,false].map(old=>'asset-'+group+'-'+(old?'before-':'')+(small?'small-':'')+key))
  const item=byId.get(ids[0][1])
  if(!item)continue
  const memo=ids.some(([id])=>byId.has(id))?notes[key]:null, name=memo?.[0]||item.label.split(' · ').at(-1)
  const step={chapter,group,scene,key,ids,name,memo,n:steps.length}
  steps.push(step)
  ids.forEach((pair,size)=>pair.forEach((id,side)=>{
   if(byId.has(id))lookup.set(id,{step,size,side,id})
  }))
 }
 const pairs=steps.filter(s=>s.memo)
 const viewKey='guild.vis.compare.1'
 const glyphs={
  link:'M9 15l6-6m-7 1-3 3a4 4 0 0 0 6 6l3-3m2-2 3-3a4 4 0 0 0-6-6l-3 3',
  play:'M6 4l13 8-13 8z',pause:'M8 5v14M16 5v14',before:'M5 5v14m14-14L8 12l11 7z',after:'M19 5v14M5 5l11 7-11 7z',
  dual:'M2 5h8v14H2zM14 5h8v14h-8z',slide:'M12 2v20M8 6H2v12h6m8 0h6V6h-6M5 12h14m-3-3 3 3-3 3m-8 0-3-3 3-3',
  flip:'M3 8h18l-4-4M21 16H3l4 4',prev:'m15 5-7 7 7 7',next:'m9 5 7 7-7 7',
  road:'m2 6 6-3 8 3 6-3v15l-6 3-8-3-6 3Zm6-3v15m8-12v15',
  battle:'m3 3 4 1 12 13-2 2L4 7Zm11 17 6-6m-2 4 3 3M14 8l3-4 4-1-1 4-4 4M9 15l-3 4-2-2 3-4m3 7-6-6m2 4-3 3',
  home:'m2 11 10-8 10 8m-17-2v12h14V9m-9 12v-7h4v7',plus:'M4 12h16M12 4v16',minus:'M4 12h16',
  grow:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M3 3l6 6m12-6-6 6m6 12-6-6M3 21l6-6'
 }
 const ico=(k,n=18)=>glyphs[k]?'<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+glyphs[k]+'"/></svg>':icon(k,n)
 const hasOld=(s,size)=>lookup.has(s.ids[size][0])
 const preferred=s=>s.memo?.[6]?1:0
 const dest=(s,size=preferred(s),side=1)=>'#compare/'+s.ids[size][hasOld(s,size)?side:1].slice(6)
 const picUrl=id=>byId.get(id).views[0].asset
 const vote=s=>{const vs=s.ids.map(ids=>row(ids[1]).vote);return [2,3,1].find(v=>vs.includes(v))||0}
 const tally=list=>list.filter(vote).length
 const caption=(s,size,side)=>{
  if(!hasOld(s,size))return byId.get(s.ids[size][1]).rule.split(' 隔离')[0]
  if(!size&&s.memo[7])return side?'标准窗口此处基本不变，切到小窗大字看布局差异。':'标准窗口的原布局可以容纳这些操作。'
  return s.memo[1+side]
 }
 const button=(action,title,body,attr='')=>'<button type="button" data-cmp="'+action+'" title="'+title+'" aria-label="'+title+'" '+attr+'>'+body+'</button>'
 let step,size,subject,all=false,mode='',detailOn=false,filter='all',enlarged=false
 const list=()=>all?steps:pairs
 function recall(){
  try{return JSON.parse(localStorage.getItem(viewKey))||{}}catch{return {}}
 }
 function remember(){
  try{localStorage.setItem(viewKey,JSON.stringify({key:step.ids[size][subject],all,mode}))}catch{}
 }
 function pick(raw){
  const prev=recall(),asked=lookup.get('asset-'+raw),found=asked||(!raw&&lookup.get(prev.key))
  step=found?.step||pairs[0]
  size=found?.size??preferred(step)
  subject=found?.side??1
  all=!step.memo||prev.all===true
  mode=['dual','slide','flip'].includes(prev.mode)?prev.mode:'dual'
  detailOn=false
  enlarged=false
  draw()
 }
 function draw(){
  const items=list(),i=items.indexOf(step),pair=hasOld(step,size)
  const quick=items.filter(s=>step.chapter===s.chapter)
  const prev=items[i-1],next=items[i+1]
  const top=chapters.map((title,c)=>{
   const batch=items.filter(s=>s.chapter===c)
   return `<a href="${dest(batch[0])}" class="cr-tab" ${step.chapter===c?'aria-current="step"':''}><i>${ico(['crest','road','battle','home'][c],23)}</i><span><small>第${'一二三四'[c]}轮</small>${title}</span><em data-cr-count="${c}"></em></a>`
  }).join('')
  const controls=pair?`<div class="cr-set" aria-label="对比模式">${['并排','滑动','切换'].map((name,j)=>{const m=['dual','slide','flip'][j];return button(m,name+'对比',ico(m)+'<span>'+name+'</span>','aria-pressed="'+(mode===m)+'"')}).join('')}</div>`:''
  el.innerHTML=`<section id="cr">
   <div class="cr-mast"><a class="cr-brand" href="#archive" title="返回资产档案"><img src="../tower.svg" alt="">无尽公会</a><span class="cr-brandline"></span><b>实机对照</b><a class="fv-link" href="${films.link(step)}">${ico("play",15)} 视频对照</a>
    <div class="cr-total"><span></span><meter min="0" max="${items.length}" value="0" aria-label="已审操作"></meter></div>
    <div class="cr-topbuttons">${button('outline','审阅目录',ico('list')+'<span>目录</span>')}${button('out','导出审阅',ico('download')+'<span>导出</span>')}</div>
   </div>
   <div class="cr-tabs" role="navigation" aria-label="游玩流程">${top}</div>
   <div class="cr-hd"><div><div class="cr-path">${two(i+1)} / ${items.length}<i></i>${step.scene}</div><h1>${step.name}</h1></div>
    <div class="cr-bar">
     <div class="cr-set" aria-label="游戏窗口">${['标准','小窗大字'].map((s,n)=>button('sz'+n,(n?'1024 × 576 ':'1280 × 720 ')+s,s,'aria-pressed="'+(n===size)+'"')).join('')}</div>
     ${controls}
     ${button('focus','同步放大变化位置',ico('focus')+'<span>看细节</span>','aria-pressed="'+detailOn+'"')}
     ${button('large','大图对照',ico('grow',18))}
    </div>
   </div>
   <div id="cr-stage"></div>
   <div class="cr-review">
    <div class="cr-voting"><div class="cr-subject">${pair?'<div role="group" aria-label="批注对象"></div>':'<strong>修改后</strong>'}<small class="cr-hint"></small></div>
     <div class="cr-grades">${['通过','需调整','待定'].map((v,n)=>button('rate'+(n+1),v,'<i></i>'+v,'aria-pressed="false"')).join('')}</div>
    </div>
    <label class="cr-note"><span>${ico('pencil',15)} 批注<small id="cr-saved" role="status"></small></span><textarea id="cr-input" maxlength="4000" rows="2" aria-label="本图批注"></textarea></label>
    <div class="cr-travel">
     <div>${prev?`<a href="${dest(prev)}" title="上一项 · ${prev.name}" aria-label="上一项">${ico('prev',20)}</a>`:button('none','已是第一项',ico('prev',20),'disabled')}${next?`<a class="cr-next" href="${dest(next)}">下一项 ${ico('next')}</a>`:button('outline','查看进度','查看进度','class="cr-next"')}</div>
     <small>${next?next.name:'已到最后一项'}</small>
    </div>
   </div>
   <div class="cr-ribbon"><h2>${chapters[step.chapter]}<small>本轮流程</small></h2>
    <div class="cr-modes">${button('scope','切换审阅范围',all?'全部流程 · '+steps.length:'只看对照 · '+pairs.length)}${button('outline','查看所有步骤',ico('list')+' 目录')}</div>
   </div>
   <div class="cr-strip">${quick.map(s=>{
    const src=s.ids[preferred(s)][1]
    return `<a href="${dest(s)}" data-cr-step="${s.n}" ${step===s?'aria-current="step"':''}><img loading="lazy" decoding="async" src="${picUrl(src)}" alt=""><span>${s.name}</span><i></i></a>`
   }).join('')}</div>
   <div class="cr-foot"><a href="#archive">${ico('prev',15)} 资产档案</a><a href="#records">审阅记录</a><span>${size?'1024 × 576 · 小窗大字':'1280 × 720 · 标准'}　·　${pair?'同一操作':'流程补图'}${step.key==='carry'?' · 独立携物分支':''}</span>
    <a href="#${step.ids[size][subject]}/0" id="cr-source">查看原图与标点 ↗</a>
   </div></section>`
  const strip=$('.cr-strip'),here=$('.cr-strip [aria-current]')
  strip.scrollLeft=Math.max(0,here.offsetLeft-strip.clientWidth/2+here.offsetWidth/2)
  $('#cr-input').oninput=e=>{
   const id=step.ids[size][subject]
   reviews[id]={...row(id),note:e.target.value,rev:row(id).rev||byId.get(id).rev}
   save();progress()
  }
  stage()
  edit(subject)
 }
 function progress(){
  const items=list(),n=tally(items)
  $('.cr-total span').textContent='已审 '+n+' / '+items.length
  $('.cr-total meter').value=n
  for(const node of $$('[data-cr-count]')){
   const group=items.filter(s=>s.chapter===+node.dataset.crCount)
   node.textContent=tally(group)+' / '+group.length
  }
  for(const node of $$('[data-cr-step]')){
   const s=steps[+node.dataset.crStep],v=vote(s)
   node.dataset.grade=v
   node.querySelector('i').textContent=v?gradesUI[v]:s.ids.flat().some(id=>row(id).note)?'批注':s.memo?'':'补图'
  }
  for(const b of $$('#cr [data-cmp^="rate"]'))b.setAttribute('aria-pressed',row(step.ids[size][subject]).vote===+b.dataset.cmp.at(-1))
  for(const b of $$('.cr-subject button')){
   const r=row(step.ids[size][+b.dataset.cmp.at(-1)])
   b.querySelector('i').textContent=r.vote?['','✓','!','?'][r.vote]:r.note?'•':''
  }
  $('#cr-saved').textContent=memory?'仅本页暂存，请导出':'自动保存到本机'
 }
 function edit(side){
  subject=side
  const id=step.ids[size][side],t=byId.get(id),r=row(id)
  const area=$('.cr-subject div')
  if(area)area.innerHTML=[1,0].map(n=>button('on'+n,'审阅修改'+(n?'后':'前'),(n?'新版':'旧版')+'审阅<i></i>','aria-pressed="'+(side===n)+'"')).join('')
  $('.cr-hint').textContent=r.stale?'图已更新，请复审':size?'小窗大字':'标准'
  $('#cr-input').value=r.note
  $('#cr-input').placeholder='对修改'+(side?'后':'前')+'的画面留下意见…'
  $('#cr-source').href=linkTo(t,0)
  const hash=dest(step,size,side)
  if(location.hash!==hash)history.replaceState(null,'',hash)
  remember();progress()
 }
 function mark(v){
  const id=step.ids[size][subject],r=row(id)
  reviews[id]={...r,vote:r.vote===v?0:v,rev:byId.get(id).rev,stale:false}
  save();progress()
 }
 function stage(){
  const pair=hasOld(step,size),layout=pair?mode:'single'
  const label=n=>n?'修改后':'修改前'
  const frame=n=>{
   const id=step.ids[size][n]
   return `<div class="cr-frame cr-side${n}"><img alt="${label(n)} · ${step.name}" src="${picUrl(id)}" draggable="false" fetchpriority="high"></div>`
  }
  const badge=n=>'<span class="cr-tag cr-tag'+n+'">'+label(n)+'</span>'
  const txt=n=>`<div class="cr-copy">${badge(n)}<span>${caption(step,size,n)}</span></div>`
  const panels=layout==='dual'?[0,1].map(n=>`<div class="cr-panel"><div class="cr-window">${frame(n)}</div>${txt(n)}</div>`).join(''):
   `<div class="cr-window">${frame(1)}${pair?frame(0):''}${layout==='slide'?`
    <div class="cr-cut"><i>‹　›</i></div>
    <input type="range" min="0" max="100" value="50" aria-label="拖动分隔线比较修改前后">`:
    layout==='flip'?`<div class="cr-set cr-flip">${[0,1].map(n=>button('show'+n,'查看'+label(n),label(n))).join('')}</div>`:''}</div>
    <div class="cr-caption">${pair?txt(0):'<div class="cr-only">'+(step.memo?'此尺寸未留旧图，切至小窗大字对照。':'流程补图 · 仅有修改后的实机记录')+'</div>'}${txt(1)}</div>`
  const mount=$('#cr-stage')
  mount.innerHTML=`<div id="cr-plates" class="cr-${layout}" data-side="${subject}">${panels}</div>`
  if(enlarged)$('#cr-large-mount').append($('#cr-plates'))
  const slider=$('#cr-plates input')
  if(slider)slider.oninput=e=>$('#cr-plates').style.setProperty('--split',e.target.value+'%')
  for(const img of $$('#cr-plates img')){
   const error=()=>{const parent=img.closest('.cr-frame');if(!parent||parent.querySelector('button'))return
    parent.insertAdjacentHTML('beforeend',button('retry','重新加载','载入失败 · 重试'))}
   img.onerror=error
   if(img.complete&&!img.naturalWidth)error()
  }
  if(layout==='flip')flip(subject)
  zoom(detailOn?(pair?step.memo[5]:2):1)
 }
 function flip(n){
  $('#cr-plates').dataset.side=n
  for(const b of $$('.cr-flip button'))b.setAttribute('aria-pressed',+b.dataset.cmp.at(-1)===n)
 }
 let scale=1,cx=50,cy=50
 function zoom(z,center=true){
  const board=$('#cr-plates')
  scale=Math.min(5,Math.max(1,z))
  if(center){
   cx=step.memo?.[3]??50;cy=step.memo?.[4]??50
  }
  const delta=50/scale
  cx=Math.min(100-delta,Math.max(delta,cx));cy=Math.min(100-delta,Math.max(delta,cy))
  board.style.setProperty('--dx',(50-cx*scale)+'%');board.style.setProperty('--dy',(50-cy*scale)+'%')
  board.style.setProperty('--z',scale)
  board.classList.toggle('cr-zoom',scale>1)
  for(const b of $$('[data-cmp="focus"]'))b.setAttribute('aria-pressed',scale>1)
  if(enlarged)$('#cr-percent').textContent=Math.round(100*scale)+'%'
  for(const pane of $$('.cr-window')){
   let grab=null
   pane.onpointerdown=e=>{
    if(scale===1||e.target.closest('button,input')||e.button!==0)return
    grab=[cx,cy,e.clientX,e.clientY]
    pane.setPointerCapture(e.pointerId)
   }
   pane.onpointermove=e=>{
    if(!grab||!pane.hasPointerCapture(e.pointerId))return
    cx=grab[0]-(e.clientX-grab[2])*100/scale/pane.clientWidth
    cy=grab[1]-(e.clientY-grab[3])*100/scale/pane.clientHeight
    const left=Math.min(100-50/scale,Math.max(50/scale,cx)),top=Math.min(100-50/scale,Math.max(50/scale,cy))
    board.style.setProperty('--dx',(50-left*scale)+'%')
    board.style.setProperty('--dy',(50-top*scale)+'%')
    cx=left;cy=top
   }
   pane.onlostpointercapture=()=>{grab=null}
  }
 }
 function full(){
  const pair=hasOld(step,size)
  const layout=pair?['dual','slide','flip'].map((k,i)=>button(k,['并排','滑动','切换'][i],ico(k),'aria-pressed="'+(mode===k)+'"')).join(''):''
  modal(step.name,`<div class="cr-fullbar">
   <div class="cr-set">${layout}</div>
   ${button('focus','看细节',ico('focus')+' 看细节')}
   <div class="cr-set">${button('minus','缩小',ico('minus'))}<button data-cmp="fit" id="cr-percent" title="复位"></button>${button('plus','放大',ico('plus'))}</div>
   <a href="${picUrl(step.ids[size][subject])}" target="_blank" rel="noopener" title="打开当前批注对象原图" id="cr-file">原图 ↗</a>
   </div><div id="cr-large-mount"></div>`,'cr-large')
  enlarged=true
  $('#cr-large-mount').append($('#cr-plates'))
  zoom(scale,false)
  box.addEventListener('close',()=>{
   enlarged=false
   if(!$('#cr-stage')||!$('#cr-large-mount #cr-plates'))return
   $('#cr-stage').append($('#cr-plates'))
   const main=$('#cr .cr-bar')
   for(const b of main.querySelectorAll('[data-cmp="dual"],[data-cmp="slide"],[data-cmp="flip"]'))b.setAttribute('aria-pressed',b.dataset.cmp===mode)
   $('#cr .cr-bar [data-cmp="large"]').focus({preventScroll:true})
  },{once:true})
 }
 function choose(s,n=preferred(s),side=1){
  if(box.open)box.close()
  remember()
  const url=dest(s,n,side)
  if(url===location.hash)return
  else location.hash=url
 }
 function directory(){
  modal('游玩流程',`<div class="cr-options">
   <div class="cr-set">${button('pairs','只看前后对照','前后对照 '+pairs.length,'aria-pressed="'+(!all)+'"')}${button('all','含流程补图','全部步骤 '+steps.length,'aria-pressed="'+all+'"')}</div>
   <label><select id="cr-filter" aria-label="按结论筛选">${['全部','未审','通过','需调整','待定','有批注'].map((n,i)=>'<option value="'+['all','0','1','2','3','note'][i]+'">'+n+'</option>').join('')}</select></label>
   </div><div class="cr-index"></div>
   <p class="cr-legend">按游玩顺序串联各轮隔离实机记录，含不同角色与分支。每个操作任一新版给出结论即计入进度，各尺寸和旧图独立保存。有不同结论时优先标出需调整项。</p>`,'cr-directory')
  $('#cr-filter').value=filter
  $('#cr-filter').onchange=e=>{filter=e.target.value;entries()}
  entries()
  const selected=$('.cr-index [aria-current]')
  if(selected)selected.scrollIntoView({block:'center'})
 }
 function entries(){
  const items=list()
  const html=chapters.map((title,c)=>{
   const group=items.filter(s=>s.chapter===c)
   const rows=group.filter(s=>filter==='all'||(filter==='note'?s.ids.flat().some(id=>row(id).note):+filter===vote(s)))
   if(!rows.length)return ''
   return `<div class="cr-section"><h3>${title}<small>${tally(group)} / ${group.length}</small></h3>${rows.map(s=>{
    const reply=s.ids.flat().find(id=>row(id).note)
    const match=filter==='note'?reply:['1','2','3'].includes(filter)?s.ids.flatMap(ids=>ids.slice(1)).find(id=>row(id).vote===+filter):null
    const target=lookup.get(match)
    const badge=n=>{
     const r=row(s.ids[n][1])
     return '<em data-grade="'+r.vote+'">'+(n?'大字':'标准')+' '+(r.stale?'复审':gradesUI[r.vote])+'</em>'
    }
    return `<a href="${dest(s,target?.size,target?.side)}" ${step===s?'aria-current="step"':''}><small>${two(items.indexOf(s)+1)}</small><span>${s.name}${s.memo?'':' <small>补图</small>'}</span>${s.ids.flat().some(id=>row(id).note)?ico('pencil',14):''}${badge(0)}${badge(1)}</a>`
   }).join('')}</div>`
  }).join('')
  $('.cr-index').innerHTML=html||'<p>这个筛选下暂无记录。</p>'
 }
 function output(){
  modal('导出实机对照',`<p>本机已审 ${tally(pairs)} / ${pairs.length} 个对照操作。导出包含四轮全部已填记录，按操作、窗口和版本分开列出。</p>
   <div class="out">${button('markdown','导出对照意见','<b>四轮对照意见　.md</b><small>附前后实机图和返回审阅的链接</small>')}
    <button data-act="backup"><b>备份全部进度　.json</b><small>包含本机整本手册的批注和勾选</small></button>
    ${button('load','导入进度','<b>导入进度</b><small>从手册的 JSON 备份恢复</small>')}
   </div>`)
 }
 function report(){
  const out=['# 无尽公会 · 四轮实机对照','[在线对照]('+baseURL+'#compare)　·　已审 '+tally(pairs)+' / '+pairs.length+' 个对照操作。补图另列，未审不计通过。']
  for(const [n,title] of chapters.entries()){
   const blocks=[]
   for(const s of steps.filter(x=>x.chapter===n)){
    const entries=[]
    for(const [j,pair] of s.ids.entries()){
     const records=[]
     for(const [k,id] of pair.entries()){
      const r=row(id)
      if(!byId.has(id)||!hasReview(r))continue
      const extra=r.position&&!r.stale?'/'+r.position.map(v=>v.toFixed(2)).join(','):''
      records.push('- ['+(k?'修改后':'修改前')+']('+baseURL+dest(s,j,k)+')　'+(r.stale?'需复审':gradesUI[r.vote])+(extra?'　[标点]('+baseURL+'#'+id+'/0'+extra+')':'')+(r.note?'\n\n'+r.note.split('\n').map(line=>'> '+line.replaceAll('<','＜').replaceAll('>','＞')).join('\n')+'\n':''))
     }
     if(records.length)entries.push('**'+(j?'小窗大字':'标准窗口')+'**　'+pair.map((id,k)=>byId.has(id)?'['+(k?'新图':'旧图')+']('+new URL(picUrl(id),baseURL).href+')':'').join('　')+'\n\n'+records.join('\n'))
    }
    if(entries.length)blocks.push('### '+s.scene+' · '+s.name+(s.memo?'':'（补图）')+'\n\n'+entries.join('\n\n'))
   }
   if(blocks.length)out.push('## 第'+'一二三四'[n]+'轮　'+title,...blocks)
  }
  return out.join('\n\n')+'\n'
 }
 function switchMode(k){
  mode=k
  remember()
  for(const b of $$('.cr-set button'))if(['dual','slide','flip'].includes(b.dataset.cmp))b.setAttribute('aria-pressed',b.dataset.cmp===mode)
  stage()
 }
 function act(k){
  const n=+k.at(-1)
  if(k==='outline'){filter='all';directory()}
  else if(k==='out')output()
  else if(k==='load'){box.close();$('#file').click()}
  else if(k==='markdown')download(false,true)
  else if(k.startsWith('sz'))choose(step,n,subject)
  else if(k.startsWith('rate'))mark(n)
  else if(k.startsWith('on')||k.startsWith('show')){
   edit(n)
   if(mode==='flip')flip(n)
   if(enlarged)$('#cr-file').href=picUrl(step.ids[size][subject])
  }else if(['dual','slide','flip'].includes(k))switchMode(k)
  else if(k==='large')full()
  else if(k==='fit'||k==='focus'||k==='plus'||k==='minus'){
   detailOn=k==='focus'?scale===1:k==='plus'||(k==='minus'&&scale>1.5)
   zoom(k==='plus'?scale+.5:k==='minus'?scale-.5:detailOn?(step.memo?.[5]||2):1,k==='focus'||k==='fit')
  }else if(['scope','all','pairs'].includes(k)){
   const prev=step
   all=k==='scope'?!all:k==='all'
   if(!all&&!step.memo){
    const near=pairs.filter(s=>s.group===step.group)
    step=near.find(s=>s.n>prev.n)||near.at(-1)
    size=preferred(step);subject=1;detailOn=false
   }
   draw()
   if(k!=='scope'){filter='all';directory()}
   else window.scrollTo(0,0)
  }
 }
 document.addEventListener('click',e=>{
  if(!$('#cr')||$('#fv'))return
  const b=e.target.closest('[data-cmp]')
  if(b){
   if(b.dataset.cmp==='retry'){
    const img=b.parentNode.querySelector('img');b.remove();img.src=img.src;return
   }
   act(b.dataset.cmp)
  }else if(e.target.closest('#cr-stage .cr-frame')&&scale===1)full()
  else if(e.target.closest('.cr-index a, .cr-strip a, .cr-tabs a')?.hash===location.hash)window.scrollTo(0,0)
 })
 document.addEventListener('keydown',e=>{
  if(!$('#cr')||$('#fv')||box.open||e.defaultPrevented||e.ctrlKey||e.altKey||e.metaKey||e.target.closest('textarea,input,select,[contenteditable]'))return
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   const items=list(),to=items[items.indexOf(step)+(e.key==='ArrowRight'?1:-1)]
   if(to){e.preventDefault();choose(to)}
  }
 })
 return {pick,report,lookup,steps,pairs,chapters,ico}
})()
