'use strict'
// 保持章节与图号顺序。样板、剧透各自独立。
const catalog = [
  ["guild", "大厅与日常", [
    ["screen-overview", "公会大厅"],
    ["screen-book", "公会手册"],
    ["screen-talk", "大厅交谈"],
    ["screen-slice", "戏票与夜班"],
    ["screen-market", "商行试验与第一张车票"],
    ["screen-notices", "莉娜的便笺"],
    ["realm-lamp-home", "新伙伴入驻"],
    ["realm-lamp-chat", "在大厅找人"],
    ["roomplay-return-members", "回到休息室"],
  ]],
  ["quest", "委托与周边", [
    ["screen-tasks", "委托桌"],
    ["screen-nearby", "周边手图"],
    ["screen-gathercheck", "进林采麻确认"],
    ["screen-hunt", "林地驱兽与同行人选"],
    ["screen-gather", "采集矿石与小队派遣"],
    ["screen-escort", "商队护送条款"],
    ["screen-brief1", "线索"],
    ["screen-brief2", "风险"],
    ["screen-brief3", "人选"],
    ["screen-brief4", "分账"],
    ["screen-brief5", "失手"],
    ["screen-brief6", "前情"],
    ["audit-watch-shift", "安排夜班"],
    ["audit-watch-lamp", "暂存提灯"],
    ["audit-watch-eve", "会长亲自接班"],
    ["audit-watch-room", "井口续行"],
  ]],
  ["team", "编队与派遣", [
    ["screen-squads", "出勤小队"],
    ["audit-kittrip-leader", "选择同行者"],
    ["audit-kittrip-gear", "核对随队装备"],
    ["audit-kittrip-choose", "出发前换招"],
    ["audit-kittrip-dispatch", "五人派遣"],
    ["roadplay-carry", "随队物资"],
    ["g4-dutyBow", "借调队员"],
    ["g4-dutyReserve", "替补轮换"],
    ["audit-duty-bench", "在途占用"],
    ["audit-watch-home", "等待交班"],
  ]],
  ["member", "伙伴与契约", [
    ["screen-members", "伙伴名册"],
    ["screen-ron", "罗恩的行装与照料"],
    ["screen-openmemberbuild", "个人训练"],
    ["audit-watch-soup", "查看伙伴去向"],
    ["screen-chapter1", "契约与工资"],
    ["audit-link-journal", "个人出勤手记"],
    ["audit-region-bench", "招募轮换"],
    ["realm-lamp-terms0", "地区伙伴签约"],
    ["realm-lamp-file", "地区伙伴档案"],
    ["g4-guestOffer", "转会申请"],
    ["g4-guestAway", "外会名册"],
    ["g4-guestHome", "回到原公会"],
    ["screen-policy", "公会契约"],
  ]],
  ["growth", "属性与职业", [
    ["attr-stats", "六维属性"],
    ["attr-allocated", "分配点数"],
    ["attr-preview", "推荐分配"],
    ["attr-refund", "退还点数"],
    ["g4-drillTeam", "多人重训"],
    ["merit-inspect", "预览评级权益"],
    ["merit-receipts", "签收评级凭据"],
    ["formplay-doctor", "试转医师"],
    ["g4-jobHistory", "转职履历"],
    ["audit-region-lia-4", "天赋分支"],
    ["pathplay-branch", "比较变式"],
    ["formplay-amps", "两式增幅"],
    ["audit-link-ultimate", "终结技"],
    ["audit-region-upgrade", "招式升阶"],
  ]],
  ["skill", "战技与背包", [
    ["screen-memberskills", "罗恩的战技"],
    ["audit-region-lia-0", "地区伙伴战技"],
    ["clearcast-detail", "查看招式详情"],
    ["clearcast-bar", "拖入栏位"],
    ["clearcast-ready", "四槽装配"],
    ["pathplay-try", "试招"],
    ["pathplay-rules", "个人战术"],
    ["pathplay-route", "整套试配"],
    ["clearcast-pack", "随身背包"],
    ["clearcast-filter", "筛选物品"],
    ["audit-region-pocket", "随身绷带"],
    ["clearcast-reading", "从书本研习"],
    ["clearcast-learned", "学会新招"],
  ]],
  ["gear", "穿戴与锻造", [
    ["screen-membergear", "装备与背包双窗"],
    ["audit-region-lia-3", "八部位穿戴"],
    ["wearplay-compare", "悬停比较"],
    ["wearplay-locked", "锁定装备"],
    ["wearplay-borrow", "借用武器"],
    ["g4-kitNet", "个人套装"],
    ["g4-kitConflict", "实物冲突"],
    ["wearplay-blueprints", "工坊图样"],
    ["smith-draftpreview", "锻台改造"],
    ["smith-bow", "校准猎弓"],
    ["smith-weapon", "替伙伴选武器"],
    ["shopplay-forge", "精制鸢盾"],
    ["g4-castSeal", "传世题铭"],
  ]],
  ["business", "补给、工坊与研习", [
    ["screen-shop", "补给铺"],
    ["shopplay-counter", "店内贡献库"],
    ["shopplay-order", "公共采购"],
    ["shopplay-redeem", "个人兑换"],
    ["shopplay-history", "核对流水"],
    ["screen-research", "工坊"],
    ["screen-yard", "训练场与林地战术"],
    ["sewing-build", "扩建工位"],
    ["sewing-shift", "选择班次"],
    ["sewing-queued", "开工前撤单"],
    ["sewing-plan", "备货方针"],
    ["sewing-bill", "入库与领用"],
    ["shelfplay-study", "研究桌"],
    ["shelfplay-shelf", "借阅书架"],
    ["shelfplay-stock", "私藏上架"],
    ["shelfplay-drag", "拖动预约"],
    ["shelfplay-double", "中止研习"],
    ["shelfplay-journal", "借阅记录"],
  ]],
  ["river", "河谷行军", [
    ["screen-map", "河谷地图与镇内入口"],
    ["screen-riverpolicy", "全境与行进操作"],
    ["screen-riverletters", "五会来信"],
    ["screen-riverplantask_hunt_001", "雾松口行前试排"],
    ["roadplay-both", "两队并行"],
    ["roadplay-take", "接管队伍"],
    ["roadplay-hold", "收到封路消息"],
    ["audit-duo-bridge", "岔口选路"],
    ["roadplay-back", "交还行军"],
    ["roadplay-site", "抵达林口"],
    ["resume-hunt", "待命接管"],
    ["site-other", "切换到采场队"],
    ["resume-denied", "切队受阻"],
    ["audit-duo-log", "归队核账"],
  ]],
  ["site", "出勤现场", [
    ["screen-trail", "雾杉林寻迹"],
    ["route-guide", "提灯引路"],
    ["site-tracks", "发现幼兽"],
    ["site-choice", "白石阶选路"],
    ["site-risk", "罗恩驱兽"],
    ["site-paused", "中途暂离"],
    ["site-foot", "回到白石阶"],
    ["site-home", "确认返程"],
    ["site-half", "装矿车"],
    ["site-wheel", "重试发车"],
  ]],
  ["battle", "战斗与接管", [
    ["orders-hold", "巡防布阵"],
    ["orders-caravan", "贴车护送"],
    ["orders-lead", "亲往开战"],
    ["ordersplay-pair", "暂停集火"],
    ["ordersplay-split", "临时改令"],
    ["ordersplay-release", "撤回个人命令"],
    ["ordersplay-help", "指挥帮助"],
    ["orders-stay", "退出前确认"],
    ["orders-patrol", "派遣中接管"],
    ["orders-resend", "交接未保存"],
    ["orders-retry", "结算失败重试"],
    ["orders-mapafter", "结算成功"],
  ]],
  ["raid", "六人远征与战报", [
    ["screen-squad", "六人远征"],
    ["g2-reviewsReading-provisions", "约定分配"],
    ["lionplay-lion-open", "远征出战"],
    ["g4-dualRoutes", "双队出战"],
    ["g4-dualHandoff", "自动切队"],
    ["g3-Guard", "护航与代受"],
    ["lionplay-lion-lock", "指定守位"],
    ["lionplay-lion-group", "五人集火"],
    ["lionplay-lion-part", "分组交还"],
    ["lionplay-lion-result", "战后成长"],
    ["lionplay-lion-rewards", "核对分账"],
    ["ordersplay-replay", "回看旧战"],
    ["ordersplay-seek", "拖动回放"],
    ["audit-link-chain", "查看技能连携"],
  ]],
  ["loot", "分配与归队", [
    ["shopplay-drops", "分配掉落"],
    ["claim-cape", "与穿戴中装备比较"],
    ["claim-keep", "预选留用"],
    ["claim-donate", "拖到捐献"],
    ["claim-sell", "出售"],
    ["claim-full", "背包已满"],
    ["shopplay-store", "公会仓库"],
    ["audit-returnkit-both", "归队簿"],
    ["audit-returnkit-ron", "签收升级"],
    ["audit-returnkit-lia", "回看出发时的招式"],
    ["audit-returnkit-armor", "追查装备去向"],
    ["audit-returnkit-tuoya", "回到本人档案"],
  ]],
  ["travel", "商路与诸城远行", [
    ["roadplay-caravan", "商队全图"],
    ["roadplay-blocked", "筛选受阻商队"],
    ["roadplay-close", "跟随商队"],
    ["roadplay-preview", "改道预览"],
    ["roadplay-order", "承接协运"],
    ["roads-arrive", "到站收款"],
    ["roads-other", "他会接单"],
    ["realm-trip-world", "十区远行图"],
    ["audit-duo-offer", "定位目的城"],
    ["realm-trip-journey", "跟队过海"],
    ["audit-duo-alert", "跨区路况"],
    ["realm-trip-contract", "地方公会急单"],
    ["canopy-cedar-routes", "七会运单"],
    ["canopy-drive", "合运"],
    ["audit-gift-loft-after", "回礼寄存"],
    ["audit-gift-all", "跨城代收"],
  ]],
  ["town", "街道与居民", [
    ["screen-walk", "水磨镇沿河走访"],
    ["qcity-play-gate", "栖霞城内导航"],
    ["qcity-play-well", "门牌与路口"],
    ["qcity-play-rest", "等候与时钟"],
    ["qcity-play-conversation", "打听同住者"],
    ["qcity-play-upper", "上楼寻人"],
    ["qcity-play-market", "市集选柜台"],
    ["realm-trip-found", "跨区找人"],
    ["realm-lamp-board", "雪夜航灯线索"],
    ["realm-lamp-deed0", "当面交件"],
    ["offline-host-frost", "阅读来信"],
    ["flags-route", "分送信号旗"],
    ["flags-offer-salt", "码头配舱"],
    ["canopy-felt-wheel", "杉桥绞盘"],
  ]],
  ["craft", "地方生产与交付", [
    ["qcity-play-cocoons", "蚕房采购"],
    ["qcity-play-weaver", "缫丝织绸"],
    ["audit-silk-stock", "素绸压花"],
    ["audit-silk-plate", "花绸留版"],
    ["audit-silk-pearl", "约同行换珠"],
    ["audit-silk-bank", "钱庄兑换"],
    ["qcity-play-tide-drag", "鱼羹下锅"],
    ["qcity-play-tide-cook", "选择回礼"],
    ["qcity-play-cake-pour", "蜜罐烤饼"],
    ["qcity-play-oven-sold", "茶楼捎话"],
    ["realm-water-pipe", "分水槽旁路铜管"],
    ["realm-water-kiln", "试烧滤壶"],
    ["realm-water-running", "四会轮供"],
    ["realm-block-6-tour-feedshop1", "驯马师配鞍"],
    ["realm-block-30-tour-spruce0-plane", "削制鹿哨"],
    ["realm-block-34-tour-lace0-pull", "编织绳梯"],
  ]],
  ["local", "地方现场操作", [
    ["offline-light", "长明炉回灯"],
    ["offline-sail", "艇模辨风"],
    ["realm-block-8-tour-piper0-post", "夜哨挂铃"],
    ["realm-block-8-tour-small-piper1-post", "领奏夜舞"],
    ["realm-block-9-tour-dart0-aim", "迎风射箭"],
    ["realm-block-9-tour-small-dart1-aim", "远靶预瞄"],
    ["realm-block-26-tour-dog-move", "松犬绳"],
    ["realm-block-26-tour-small-ice-move", "拉动货橇"],
    ["realm-block-30-tour-spruce0-move", "吹哨引鹿"],
    ["realm-block-31-tour-cage-pull", "拉笼收蜂"],
    ["realm-block-31-tour-small-brake-pull", "坡道放车"],
    ["realm-block-33-tour-timber0-aim", "分木闸"],
    ["realm-block-34-tour-lace0-lift", "崖边吊绳"],
  ]],
  ["accounts", "排班、月结与赛季", [
    ["screen-month", "公会账房"],
    ["cashplay-next", "本期预测"],
    ["cashplay-bill", "收付明细"],
    ["audit-booking-short", "工资不足"],
    ["audit-bill-pay", "补发旧薪"],
    ["audit-booking-future", "预排河港白班"],
    ["audit-booking-edit", "改约工位"],
    ["audit-booking-confirm", "跨月前核对"],
    ["audit-booking-posted", "交班回执"],
    ["cashplay-closed", "结清上月"],
    ["cashplay-summary", "逐月对账"],
    ["screen-years", "五年评定"],
    ["audit-year", "年评履约"],
    ["audit-cup-scout", "赛前踏勘"],
    ["audit-cup-pair", "公会大战配装"],
    ["audit-ward-ready", "确定出赛与留守"],
    ["audit-cup-skill", "逐轮战况"],
    ["audit-cup-desk", "回查赛程"],
  ]],
  ["save", "存读档与设置", [
    ["screen-start", "启动与开档"],
    ["screen-archive", "见闻与存档"],
    ["screen-record1", "公会日记"],
    ["screen-record2", "收支凭据"],
    ["screen-record3", "委托与战报"],
    ["screen-record4", "南门旧案"],
    ["folio-saved", "另存进度"],
    ["resume-start", "继续上次行程"],
    ["shelf-next", "存档翻页"],
    ["folio-found", "按地点查找"],
    ["folio-backup", "只看备份"],
    ["folio-compare", "恢复前核对"],
    ["resume-preview", "找回上次备份"],
    ["screen-settings", "旅途设置"],
    ["volume-channels", "音乐音量"],
    ["volume-discard", "放弃修改"],
  ]],
  ["finale", "第五年交接（含剧透）", [
    ["offline-book-live", "奖杯与借据"],
    ["offline-book-idle", "受挫后留在大厅"],
  ]],
  ["style", "已确认样板", [
    ["estuary-preview-start", "晨雾开场"],
    ["estuary-preview-choose", "河谷选角"],
    ["riverwalk-test-overview", "水磨镇港区"],
    ["riverwalk-test-pass", "雾松口"],
    ["riverwalk-test-chart", "行旅地图"],
    ["riverwalk-test-pause", "暂停"],
    ["riverwalk-test-town", "原版斜俯视水磨镇"],
    ["riverwalk-test-approach", "走近交互"],
    ["riverwalk-test-people", "城镇人物列表"],
    ["riverwalk-test-talk", "立绘对白"],
    ["estuary-preview-bag", "人物与背包"],
    ["estuary-preview-skills", "技能拖放"],
  ]],
]
// 编号供讨论时引用，原档 ID 用于定位证据，私有批注按原档 ID 存放。
const $ = id => document.getElementById(id)
const dialog = document.querySelector('dialog')
const nav = document.querySelector('nav')
const storage = 'countless-guilds.screen-review.1'
const filters = [$('search'), $('source'), $('marks')]
const isSpecial = key => ['style','finale'].includes(key)
const pad = n => String(n).padStart(2,'0')
const fail = () => { $('gallery').textContent = '图册读取失败，请刷新页面或重新下载完整审阅包。' }
const make = (tag, cls, text) => {
  const el = document.createElement(tag)
  el.className = cls
  el.textContent = text
  return el
}
let chapter = 'all', cards = [], visible = [], active, owner, saved = {}, local = true
try { saved = JSON.parse(localStorage.getItem(storage)) || {} } catch { local = false }
const note = item => saved[item.id] || {}
const marked = item => !!(note(item).decision || note(item).memo)
function init() {
  const index = new Map(archiveData.items.map(r => [r[2],r]))
  const groups = [['all','全部常规实机'], ...catalog]
  for (const [n,[key,name,items]] of catalog.entries()) {
    items.forEach(([id,title],i) => {
      const record = index.get(id)
      const path = record[4][0]
      const source = key === 'style' ? '网页样板' : id.startsWith('screen-') ? '本次实机' : '留档实机'
      const src = (path.startsWith(':') ? path.slice(1) : '../'+path) + '?v=' + record.at(-1)
      cards.push({id,title,key,name,source,src,ext:path.split('.').at(-1),code:String.fromCharCode(65+n)+pad(i+1),keywords:[record[1],record[3]].join(' ')})
    })
  }
  const real = cards.filter(c=>c.key!=='style')
  const now = real.filter(c=>c.source==='本次实机').length
  $('summary').textContent = '实机 '+real.length+' 张　·　本次采集 '+now+'　留档 '+(real.length-now)+'　·　网页样板另列'
  for (const [key,name,items] of groups) {
    const a = make('a','switch',name)
    a.href = '#'+key
    a.append(make('span','',items?.length ?? cards.filter(c=>!isSpecial(c.key)).length))
    nav.append(a)
    $('chapters').add(new Option(name,key))
  }
  go()
}
function draw() {
  const [q,source,progress] = filters.map(f=>f.value.trim())
  visible = cards.filter(c=>{
    if (chapter==='all' ? isSpecial(c.key) : chapter!==c.key) return false
    if (source && c.source!==source) return false
    if (progress==='已记录' ? !marked(c) : progress==='待整理' ? marked(c) : progress && note(c).decision!==progress) return false
    const text = [c.name,c.title,c.code,c.keywords,note(c).memo].join(' ').toLowerCase()
    return q.toLowerCase().split(/\s+/).every(word=>text.includes(word))
  })
  $('chapters').value=chapter
  for (const a of nav.children) {
    if (a.hash==='#'+chapter) a.setAttribute('aria-current','page')
    else a.removeAttribute('aria-current')
  }
  $('count').textContent = visible.length+' 张'
  $('download').disabled = !visible.length || packing
  $('export').disabled = !visible.length
  $('hint').textContent = chapter==='style' ? '已确认整体风格。以下为网页样板，交互流程仍在梳理。' :
    chapter==='all' ? '按功能选取代表画面。留档实机来自此前版本，部分布局可能有变化。结局与网页样板单列。' :
    chapter==='finale' ? '本章包含第五年剧情结果。' : ''
  const gallery = $('gallery')
  gallery.replaceChildren()
  if (!visible.length) gallery.append(make('p','','没有符合条件的界面，请调整筛选。'))
  for (const [key,name] of catalog) {
    const group = visible.filter(c=>c.key===key)
    if (!group.length) continue
    const section = document.createElement('section')
    const header = make('div','heading','')
    header.append(make('b','',group[0].code[0]), make('h2','',name), make('small','',group.length+' 张'))
    const grid = make('div','grid','')
    for (const item of group) {
      const button = make('button','tile','')
      button.id = 'card-'+item.code
      button.dataset.kind=item.source
      const img = new Image()
      img.alt=''
      img.loading='lazy'
      img.decoding='async'
      img.onerror = () => { img.alt='图片未能加载，请点击重试' }
      img.src=item.src
      const cap = make('div','caption','')
      cap.append(make('small','id',item.code),make('span','',item.title))
      if (marked(item)) cap.append(make('em','',note(item).decision || '已记录'))
      cap.append(make('small','',item.source))
      button.append(img,cap)
      button.onclick=()=>{ owner=item.code; location.hash=item.code }
      grid.append(button)
    }
    section.append(header,grid)
    gallery.append(section)
  }
}
function change(key,clear=true) {
  chapter=key
  if(clear) filters.forEach(f=>f.value='')
  draw()
  window.scrollTo(0,0)
}
function go() {
  const key = location.hash.slice(1)
  const target = cards.find(c=>c.code===key)
  if (target) {
    if (!visible.includes(target)) change(target.key)
    show(target)
  } else {
    if (dialog.open) dialog.close()
    const next = catalog.some(c=>c[0]===key) ? key : 'all'
    if (key==='current') {
      $('source').value='本次实机'
      $('search').value=$('marks').value=''
      change('all',false)
    } else if (!active || next!==chapter) change(next)
    if (active) restore()
  }
}
function show(item) {
  active=item
  const idx=visible.indexOf(item)
  $('prev').disabled=idx===0
  $('next').disabled=idx===visible.length-1
  $('position').textContent = [item.name,item.source,(idx+1)+' / '+visible.length].join('　·　')
  $('title').textContent = item.code+'　'+item.title
  $('original').href = item.src
  $('record').href = 'index.html#asset-'+item.id+'/0'
  const img=$('full')
  $('load').textContent='正在加载…'
  img.onload=()=>{ $('load').textContent='' }
  img.onerror=()=>{ $('load').textContent='加载失败，可打开原图重试' }
  img.src=item.src
  img.alt=item.title
  $('decision').value=note(item).decision || ''
  $('memo').value=note(item).memo || ''
  $('saved').textContent=local ? '仅保存在此浏览器' : '临时记录，请及时导出'
  if(!dialog.open) dialog.showModal()
}
function restore() {
  const code=owner || active.code
  active=owner=null
  draw()
  const dest = $('card-'+code) || $('search')
  dest.focus({preventScroll:true})
  if (dest.getBoundingClientRect().top<76 || dest.getBoundingClientRect().bottom>innerHeight) dest.scrollIntoView({block:'center'})
}
function listHash() {
  return chapter==='all' && $('source').value==='本次实机' ? '#current' : '#'+chapter
}
function close() {
  dialog.close()
  history.replaceState(null,'',listHash())
  restore()
}
function step(delta) {
  const item=visible[visible.indexOf(active)+delta]
  if (item) {
    history.replaceState(null,'','#'+item.code)
    show(item)
  }
}
function update() {
  saved[active.id]={decision:$('decision').value,memo:$('memo').value}
  if (!marked(active)) delete saved[active.id]
  try {
    localStorage.setItem(storage,JSON.stringify(saved))
    $('saved').textContent='已保存在此浏览器'
  } catch { local=false; $('saved').textContent='临时记录，请及时导出' }
}
$('decision').onchange=$('memo').oninput=update
$('prev').onclick=()=>step(-1)
$('next').onclick=()=>step(1)
$('close').onclick=close
dialog.oncancel=e=>{e.preventDefault();close()}
dialog.onkeydown=e=>{
  if (['INPUT','SELECT'].includes(e.target.tagName)) return
  if(e.key==='ArrowLeft') step(-1)
  if(e.key==='ArrowRight') step(1)
}
window.addEventListener('hashchange',go)
$('chapters').onchange=e=>{location.hash=e.target.value}
$('clear').onclick=()=>{change(chapter); history.replaceState(null,'','#'+chapter)}
filters.forEach(f=>f.oninput=()=>{
  if (f===$('source') && (f.value==='网页样板' || (chapter==='style' && f.value))) {
    chapter=f.value==='网页样板' ? 'style' : 'all'
  }
  history.replaceState(null,'',listHash())
  draw()
  window.scrollTo(0,0)
})
const saveFile = (blob,name) => {
  const link=document.createElement('a')
  link.href=URL.createObjectURL(blob)
  link.download=name
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),60000)
}
function table(list,privateNotes) {
  const rows=[['编号','功能','画面','来源','链接','决定','整理意见']]
  for(const item of list) {
    const info = privateNotes ? note(item) : {}
    rows.push([item.code,item.name,item.title,item.source,location.href.split('#')[0]+'#'+item.code,info.decision||'',info.memo||''])
  }
  const cell=s=>'"'+(/^[\s]*[=+@-]/.test(s)?"'":'')+s.replaceAll('"','""')+'"'
  return '\uFEFF'+rows.map(row=>row.map(cell).join(',')).join('\r\n')
}
$('export').onclick=()=>saveFile(new Blob([table(visible,true)],{type:'text/csv;charset=utf-8'}),'无尽公会-交互整理.csv')

// 原图已压缩。用 ZIP 的存储模式打包，不重新编码图片，也不上传个人批注。
const utf8 = new TextEncoder()
const crcTable = Uint32Array.from({length:256},(_,c)=>{
  for(let i=0;i<8;i++) c=(c>>>1)^((c&1)?0xedb88320:0)
  return c
})
function zip(files) {
  let offset=0, size=0
  const body=[],directory=[]
  for(const [name,data] of files) {
    const path=utf8.encode(name)
    let crc=0xffffffff
    for(const byte of data) crc=(crc>>>8)^crcTable[(crc^byte)&255]
    const header=new DataView(new ArrayBuffer(30))
    header.setUint32(0,0x04034b50,true)
    header.setUint16(4,20,true)
    header.setUint16(6,0x800,true)
    header.setUint16(12,33,true)
    header.setUint32(14,~crc,true)
    header.setUint32(18,data.length,true)
    header.setUint32(22,data.length,true)
    header.setUint16(26,path.length,true)
    body.push(header,path,data)
    const entry=new DataView(new ArrayBuffer(46))
    entry.setUint32(0,0x02014b50,true)
    entry.setUint16(4,20,true)
    new Uint8Array(entry.buffer,6,26).set(new Uint8Array(header.buffer,4))
    entry.setUint32(42,offset,true)
    directory.push(entry,path)
    size+=46+path.length
    offset+=30+path.length+data.length
  }
  const end=new DataView(new ArrayBuffer(22))
  end.setUint32(0,0x06054b50,true)
  end.setUint16(8,files.length,true)
  end.setUint16(10,files.length,true)
  end.setUint32(12,size,true)
  end.setUint32(16,offset,true)
  return new Blob([...body,...directory,end],{type:'application/zip'})
}
let packing=false
$('download').onclick=async()=>{
  const button=$('download')
  const items=visible.slice()
  const files=[['界面索引.csv',utf8.encode(table(items,false))]]
  packing=button.disabled=true
  const ctrl=new AbortController()
  button.textContent='正在打包…'
  let current
  try {
    for(let i=0;i<items.length;i+=4) {
      files.push(...await Promise.all(items.slice(i,i+4).map(async item=>{
        const res=await fetch(item.src,{signal:ctrl.signal})
        if(!res.ok || !res.headers.get('content-type')?.startsWith('image/')) {
          current=item.code
          throw new Error()
        }
        const file=item.code+' '+item.title.replace(/[\\/:*?"<>|]/g,'·')+' · '+item.source+'.'+item.ext
        return [item.code[0]+' '+item.name+'/'+file,new Uint8Array(await res.arrayBuffer())]
      })))
      button.textContent=(files.length-1)+' / '+items.length
    }
    saveFile(zip(files),'无尽公会-交互原图-'+items.length+'.zip')
    button.textContent='下载原图包'
  } catch {
    ctrl.abort()
    button.textContent=(current||'打包')+'失败，点击重试'
  } finally {
    packing=false
    button.disabled=!visible.length
  }
}
try { init() } catch(err) { fail(); console.error(err) }
