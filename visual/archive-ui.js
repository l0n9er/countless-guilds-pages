'use strict'
// 媒体键是跨站和离线包共用的相对编号。详情与导出使用同一个解析器。
const assetPath=key=>{
 if(key.startsWith('#'))return ''
 if(key.startsWith(':'))return key.slice(1)
 for(const [prefix,url] of Object.entries(archiveData.roots))if(key.startsWith(prefix))return url+key.slice(prefix.length)
 return '../'+key+((key.startsWith('realm/')||key.startsWith('qixia/'))?'?v='+archiveData.rev:'')
}
const assetView=(key,j)=>{
 const kind=key.startsWith('#')?'glyph':/\.(mp4|webm)$/.test(key)?'movie':/\.(wav|ogg|m4a)$/.test(key)?'audio':'sheet'
 return {kind,asset:assetPath(key),key,name:({glyph:'图标',audio:'原声',movie:key.startsWith('@atlas/fx')?'游戏内演示':'录像',sheet:j?'参考图':'画面'})[kind]}
}
const archiveGroups=Object.entries(archiveData.groups)
const inventory=archiveData.items.map(([cat,section,key,label,media,rule,old,file,rev])=>{
 const t={asset:true,id:'asset-'+key,cat,section,label,old,file,rule,rev,title:archiveData.groups[cat]+' · '+section,views:media.map(assetView)}
 const model=key.match(/^art-(.+)-motion$/)
 if(model){
  const actor=byId.get("person-"+model[1])
  if(actor?.views.some(v=>v.kind==="sprite"&&v.asset===t.views[0].asset)){
   t.performer=actor
   t.views[0].name="原图集"
   t.views.push({...t.views[0],name:"逐帧动作",kind:"sprite"})
  }
 }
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
const covers={residents:'realm/roster.webp',events:'realm/choice.webp',land:'sky-sunset.webp',rooms:'@atlas/rooms/lobby.webp',gear:'g4/kitGear.webp',goods:'new-salt-detail.webp',fx:'g3/arrow.webp',ui:'g4/kitHome.png',music:'new-evening.webp',sfx:'new-astral-detail.webp',studio:'new-dyer-work.webp'}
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
 if(status==='note'&&!r.note&&!r.marks?.length||status==='again'&&!r.stale||status!==''&&Number.isFinite(+status)&&r.vote!==+status)return false
 return !word||[t.title,t.label,t.rule,t.file,t.id].join(' ').toLowerCase().includes(word.trim().toLowerCase())
}
const assetList=()=>inventory.filter(archiveMatch)
const assetURL=(group,sub='')=>'#archive'+(group?'/'+group+(sub?'/'+encodeURIComponent(sub):''):'')
const opt=(key,title,choice)=>`<option value="${escapeHtml(key)}" ${choice===key?'selected':''}>${escapeHtml(title)}</option>`
function assetArt(t){
 const v=t.views[0]
 if(v.kind==='glyph')return assetGlyph(v.key)
 if(v.kind==='audio')return `<div class="listen">${wave(t)}<b>▶</b></div>`
 const poster={'qixia/stairs.mp4':'upper','qixia/trade.mp4':'printing','qixia/walk.mp4':'before-well'}[v.key]
 if(poster)return `<img loading="lazy" src="${assetPath('qixia/'+poster+'.webp')}" alt=""><i class="play">▶</i>`
 if(v.key.startsWith('realm/borough/')&&v.kind==='movie'){
  const covers={gait4:'pace4',gait5:'pace5',fishpot:'tide-drag',fishdock:'small-bare-buyer',fishwalk:'zhuangyin',hearthcake:'cake-pour',teafeast:'small-teapot-pour',frosttrail:'dog-move',icecargo:'small-ice-road',lamplift:'sled-lift',reinlead:'rein-rope',swarmlift:'cage-pull',waxbrake:'small-brake-pull',hornpath:'spruce0-move',axlecart:'small-spruce1-rotate',hart:'trail0-signal',wheelwright:'small-trail1-motion',cliff:'lace0-pull',packfruit:'small-lace1-balance',beams:'timber0-aim',spars:'small-timber1-aim',whistler:'dart0-aim',longshot:'small-dart1-aim',sentinel:'piper0-night',embers:'small-piper1-night',flour:'at5-01',weft:'small-family5-1',courier:'at6-01',ribbon:'small-yard7-1',gallop:'banner',packs:'s7t1-used',buckles:'s23t0-used',pearls:'reef1',palace:'small-family23',wheels:'family15'}
  const name=v.key.split('/').pop().split('.')[0]
  return `<img loading="lazy" src="${assetPath('realm/borough/'+covers[name]+'.webp')}" alt=""><i class="play">▶</i>`
 }
 if(v.key.startsWith('realm/finish/')&&v.kind==='movie')return `<img loading="lazy" src="${t.views[2].asset}" alt=""><i class="play">▶</i>`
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
 <small>${archiveTotal()}</small><a class="textLink" href="screens.html">交互图册 ↗</a><a class="textLink" href="valley.html#start">开场选角 ↗</a><a class="textLink" href="valley.html">试走河谷 ↗</a><a class="textLink" href="valley.html#town">进水磨镇 ↗</a><a class="textLink" href="hall.html">大厅提案 ↗</a><a class="textLink" href="#qixia">栖霞城 ↗</a><a class="textLink" href="#realm">诸城远行 ↗</a><a class="textLink" href="#films">操作录像 ↗</a><a class="textLink" href="#asset-canopy-ridge-town/0">杉桥上街 ↗</a><a class="textLink" href="#asset-canopy-trade/0">七会商路 ↗</a><a class="textLink" href="#asset-canopy-mirror-town/0">镜泉城 ↗</a><a class="textLink" href="#asset-cedar-town/0">鹿过杉桥 ↗</a><a class="textLink" href="#asset-flags-map-faded0/0">雪地信号旗 ↗</a><a class="textLink" href="#asset-visits-frost-gate/0">两城回访 ↗</a><a class="textLink" href="#compare">截图对照 ↗</a>${cat==='sfx'?'<a class="textLink" href="#listen">武器盲听 ↗</a>':'<a class="textLink" href="#cast">人物档案 ↗</a>'}</div>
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
  <a href="${linkTo(t)}" data-annotate title="批注" aria-label="批注 ${escapeHtml(t.label)}">${icon('pencil',16)}${r.note||r.marks?.length?' 已批注':' 批注'}</a></div></article>`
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
 'realm/borough/courier.mp4':{frames:[0,54,69,288,340,374,573,609,735,771,939,975,1031,1197,1227],labels:['选城','入城','街图','找哈娜','驮鞍架','平衡装鞍','换马驿','接急信','试骑棚','双马接驳','快信铺','试鞍交货','回信','回访','街巷'],fps:15,count:1240},
 'realm/borough/ribbon.mp4':{frames:[0,54,69,269,310,344,494,530,653,689,813,849,905,943,1005,1035],labels:['选城','入城','街图','找乌兰','晾毡楼','锁边','染毡院','染线','织户小院','留终点旗','赛场大帐','交货','回信','赛道','回访','街巷'],fps:15,count:1048},
 'realm/borough/gallop.mp4':{frames:[0,30,176,211,245,441,475,575,608,721,783,1005,1097,1134,1213],labels:['飞蹄','去处','牧户围院','奶饼','商路','赛场大帐','彩旗','看台','升旗','赛道','次日','马厩','验货','入账','回访'],fps:15,count:1232},
 'realm/borough/packs.mp4':{frames:[0,30,165,218,258,360,413],labels:['到货','街图','收货人','织户小院','装架','回访','双桶'],fps:15,count:434},
 'realm/borough/flour.mp4':{frames:[0,54,69,267,311,345,542,578,668,704,886,922,978,1010,1043,1111,1247],labels:['选城','入城','街图','找乌特','风轮阁','调磨','双轮风磨','磨燕麦','挑粮亭','压草饼','粮商后仓','装车','回信','街巷','飞蹄','口粮','找赛恩'],fps:15,count:1270},
 'realm/borough/weft.mp4':{frames:[0,54,69,339,392,426,709,745,854,890,988,1024,1080,1112,1145,1213,1345],labels:['选城','入城','街图','找奥布','屋顶晒场','合股','双轮风磨','借风纺线','绕线作坊','量脚','毡靴铺','装车','回信','街巷','绯帐','毡靴','收货人'],fps:15,count:1368},
 'realm/borough/sentinel.mp4':{frames:[0,52,82,117,152,307,338,409,526,558,612,665,746,777,814,866,946,982,1025],labels:['选城','入城','草坡','挂哨','街图','牧铃院','缝铃带','夜哨坡','守望棚','挂铃','归羊','天亮','点羊','交铃','远行图','青弦','装响箭','换货','回访'],fps:15,count:1044},
 'realm/borough/embers.mp4':{frames:[0,52,82,117,152,306,337,408,520,552,603,656,795,826,863,915,1017,1053,1096],labels:['选城','入城','草坡','领奏','街图','试笛坊','磨笛孔','踏歌坪','大帐','吹笛','散场前','晨光','上阁楼','收谱','远行图','青弦','校弦','换货','回访'],fps:15,count:1115},
 'realm/borough/whistler.mp4':{frames:[0,52,67,225,250,273,292,309,312,321,372,421,515,550,622,766,883],labels:['选城','到达','街图','左靶','脱靶','风偏','压风','松弦','击中','领草','射道','弦巷','送牧草','换奶饼','入夜','饮马棚','再试射'],fps:15,count:924},
 'realm/borough/longshot.mp4':{frames:[0,52,67,225,242,271,274,283,334,383,488,523,592,725,851,978],labels:['选城','到达','街图','右靶','预瞄','松弦','命中','取弦','回廊','弦巷','送弦','换辔绳','登阁','入夜','弓匠家','换靶'],fps:15,count:1019},
 'realm/borough/beams.mp4':{frames:[0,52,67,186,260,277,293,400,432,536,568,644,869,903,949,1002,1063,1116,1147,1179],labels:['选城','到达','街图','分木闸','拖杆','放闸','短杉','锯梁','方梁','梁行','发车','入夜','木匠阁','取余料','出发','藤萝','救援会','交撑杆','面包','藤梯'],fps:15,count:1198},
 'realm/borough/spars.mp4':{frames:[0,52,67,230,263,456,502,537,553,660,692,802,834,910,1153,1187,1233,1286,1328,1364,1395,1427],labels:['选城','到达','街图','熬脂','松脂','分木闸','选槽','放闸','整杉','削桅','桅杆','桅木铺','发车','入夜','通铺','取铆钉','出发','藤萝','藤编','交桅索','辔绳','货篓'],fps:15,count:1446},
 'realm/borough/cliff.mp4':{frames:[0,52,67,198,227,327,358,410,446,605,639,677,867,897,1037,1070,1116,1168,1227,1283,1312,1344],labels:['选城','到达','街巷','收藤棚','湿藤','编架','试绕','穿档','绳梯','吊台','拉绳','接人','编户院','补带','登楼','药草','出发','鹿门','林社','交草篮','收药','药箱'],fps:15,count:1363},
 'realm/borough/packfruit.mp4':{frames:[0,52,67,199,227,381,410,510,554,590,735,769,783,841,1038,1071,1117,1169,1215,1266,1295,1327],labels:['选城','到达','街巷','果干铺','果脯','收藤棚','湿藤','编架','绕篓','货篓','驮篓铺','装果','配平','发驮','登楼','木料','出发','鹿门','木轮','交果篓','铆钉','路粮'],fps:15,count:1346},
 'realm/borough/hart.mp4':{frames:[0,63,89,157,246,274,393,436,514,603,662,715,778,813,863,937,1037,1094,1122,1173,1233,1334],labels:['选城','到达','街巷','卸木埠','刨木坊','寄存','杉木桥','交货','回埠','工坊','鹿鸣里','入夜','吹哨','过桥','收蹄','木工家','次日','回信','出发','蜂蜜城','会馆','养蜂场'],fps:15,count:1346},
 'realm/borough/wheelwright.mp4':{frames:[0,63,89,157,246,274,393,436,514,603,647,735,770,820,919,1019,1076,1104,1155,1211,1271],labels:['选城','到达','街巷','卸木埠','刨木坊','寄存','杉木桥','交货','回埠','工坊','验轮','抬手','转轮','停稳','刨台','次日','回信','出发','蜂蜜城','会馆','养蜂场'],fps:15,count:1283},
 'realm/borough/reinlead.mp4':{frames:[0,167,230,295,367,409,531,568,709,745,914,950],labels:['三路会车','马厩院','认粮袋','牵缰','卸货','粮车先行','次晨约定','回驿','登楼','领青果','牧户围院','奶饼'],fps:15,count:967},
 'realm/borough/gait4.mp4':{frames:[0,12,27,42,91,112],labels:['起步','前迈','落脚','停步','折返','回走'],fps:24,count:119},
 'realm/borough/gait5.mp4':{frames:[0,12,27,42,91,112],labels:['起步','前迈','落脚','停步','折返','回走'],fps:24,count:119},
 'realm/borough/fishpot.mp4':{frames:[0,219,381,407,567,629,680,712,849,881],labels:['商路','汤铺','香料铺','拿货','备料','拖入','选去向','换鱼','饭馆','收款'],fps:15,count:884},
 'realm/borough/fishdock.mp4':{frames:[0,203,271,361,388,429,566,598],labels:['商路','挑鱼','买空','到店','交鱼','选去向','卖羹','收款'],fps:15,count:601},
 'realm/borough/fishwalk.mp4':{frames:[0,27,84,94,128,193],labels:['还筐','过街','放筐','挑罐','去冰窖','交罐'],fps:15,count:200},
 'realm/borough/hearthcake.mp4':{frames:[0,246,315,366,431,457,614,641,884,916,1168],labels:['商路', '台座', '交蜜', '售出', '次晨', '寻礼', '托盘', '领取', '送货', '入账', '复访'],fps:15,count:1171},
 'realm/borough/teafeast.mp4':{frames:[0,203,272,323,388,414,568,595,741,773,904],labels:['商路', '台座', '交蜜', '售出', '次晨', '寻礼', '托盘', '领取', '送货', '入账', '复访'],fps:15,count:907},
 'realm/borough/frosttrail.mp4':{frames:[0,39,226,264,390,497,611,682,791,820,886,922,972],labels:['到城', '街巷', '上楼', '编绳结', '训犬场', '牵引', '出发', '雪道', '次晨', '找人', '回礼', '领取', '复访'],fps:15,count:977},
 'realm/borough/icecargo.mp4':{frames:[0,39,226,264,412,535,649,720,829,858,946,982,1031,1053,1253,1291],labels:['到城', '街巷', '上楼', '编绳结', '货栈', '牵引', '出发', '雪道', '次晨', '找人', '回礼', '领取', '复访', '去飞蹄', '驯马师家', '配鞍'],fps:15,count:1295},
 'realm/borough/lamplift.mp4':{frames:[0,10,63,92,143,191,238,296,361,408,474,528,573,609,660,803],labels:['浇灯','收灯','入夜','街图','驿口','进摊','选去向','往左拖','装车','出门','驿舍','次晨','找陆杉','取松脂','复访','取竹篾'],fps:15,count:807},
 'realm/borough/swarmlift.mp4':{frames:[0,63,89,261,296,395,430,567,632,704,875,910,1005,1057,1153,1184,1344,1381,1674,1711],labels:['选城','到达','街巷','篾棚','劈篾','分巢人家','编笼','蜂院','收蜂','落箱','蜂蜡台','封罐','傍晚','蜂社','次晨','归队','藏笼楼','回礼','蜜换砖','蜡砖'],fps:15,count:1725},
 'realm/borough/waxbrake.mp4':{frames:[0,63,89,237,272,356,421,493,723,758,899,948,1058,1167,1204,1285,1437,1549,1586,1802,1839],labels:['选城','到达','街巷','铜模','压砖','车栈','下坡','卸车','蜂蜡台','浇灯','傍晚','烛会','车匠家','晾灯阁','绞灯芯','次晨','备灯','余篾','回礼','篾编笼','蜂笼'],fps:15,count:1853},
 'realm/borough/hornpath.mp4':{frames:[0,63,89,310,341,541,572,657,722,794,979,1044,1116,1225,1271,1322,1435,1466,1497,1550,1613,1667,1755,1786,1817,1956,2016],labels:['选城','到达','街巷','木料行','取坯','寝楼','摹样','裁坯','向左','鹿哨','望鹿台','引鹿','开路','哨岭','相约','次晨','巡林院','回礼','出发','蜂蜜城','蜂社','待开门','开张','交图','陈列','炼蜡房','压蜡封'],fps:15,count:2032},
 'realm/borough/axlecart.mp4':{frames:[0,63,89,310,341,498,563,635,752,783,921,986,1058,1162,1227,1299,1344,1390,1441,1627,1658,1689,1742,1801,1846,1925,1956,1987],labels:['选城','到达','街巷','木料行','取坯','裁坯','向右','车毂','油坊','轴油','轮匠铺','装辐','木轮','磅房','推车','过磅','运木坡','相约','次晨','通铺','回礼','出发','蜂蜜城','烛会','待开门','开张','交轮','陈列'],fps:15,count:2003},
 'realm/borough/buckles.mp4':{frames:[0,30,146,183,223,323,360],labels:['入城','街巷','收货人','纸行','试水','回访','信囊'],fps:15,count:381},
 'realm/borough/pearls.mp4':{frames:[0,161,324,507,704,805,928,1029,1149,1272,1326,1379,1494,1592,1630,1686,1836,1867,2037,2074],labels:['公会','商路','买茧','织绸','银礁','采贝','养珠院','活结','串珠','交付','换珠','回信','收货处','验珠','收款','嵌珠','包扣','确认商路','收货','补路引'],fps:15,count:2097},
 'realm/borough/wheels.mp4':{frames:[0,113,128,354,393,410,591,727,872,954,1084,1188,1353,1370],labels:['公会','入城','街图','入夜','轮匠寝楼','请教','升降机','排水','送药','回信','开工','同行','饭堂','铜管'],fps:15,count:1385},
 'realm/borough/palace.mp4':{frames:[0,113,128,401,438,455,741,912,1097,1179,1308,1385,1528,1652,1728,1838],labels:['公会','入城','街图','夜访','藏书阁','校书灯','货栈','纸行','信使馆','回信','笔铺','茶棚','抄契','等开门','验副本','交蜡封'],fps:15,count:1853},
 'realm/guild.mp4':{frames:[0,47,80,128,227,275,333,350,432,553,679],labels:['公会','远行','领航员','熟手','生产街','炼油棚','接单','货源','回执','搭运','银礁城'],fps:15,count:702},
 'qixia/stairs.mp4':{frames:[0,161,273,367,420,464,528,611,834,920,1189],labels:['公会','钟门','柳井','绣绷','歇脚','归家','桑绵','二楼','木匠家','玩具阁','出巷'],fps:15,count:1206},
 'qixia/trade.mp4':{frames:[0,161,178,344,389,534,674,721,881,940,974,1175],labels:['公会','钟门','商路','蚕房','买茧','织绸','印花','取货','交货','入账','歇脚','次日'],fps:15,count:1206},
 'qixia/walk.mp4':{frames:[0,161,285,322,371,434,476,535,585,622],labels:['驿路','钟门','柳井里','空院','绣绷','歇脚','夜归','桑绵','缪绫','出门'],fps:15,count:638},
 'realm/echo.mp4':{frames:[0,147,279,491,654,967,1319,1696,1986],labels:['出发','商街','牧人家','风草坡','托雅','柳橙','杜芙','平安信','回公会'],fps:20,count:1998},
 'realm/skills.mp4':{frames:[0,20,60,96,140],labels:['开场','归牧','鸣镝','错钟','恢复行动'],fps:30,count:201},
 'w3route/turn.mp4':{frames:[0,156,245,393,506,588],action:'引路',count:639},
 'w3route/lead.mp4':{frames:[0,156,245,368,549,631],action:'交锋',count:682}
}
function routeMarks(v,timing){
 const marks=v.key.startsWith('realm/finish/')?{frames:[0,10,18,27],labels:['起手','蓄力','命中','收势'],fps:30,count:42}:routeChapters[v.key]
 return marks&&marks.count===timing?.count&&timing.step===1/(marks.fps||15)?marks:null
}
function routeStage(marks,frame){
 return marks.frames.reduce((index,start,i)=>frame>=start?i:index,0)
}
const flagTrail=inventory.filter(q=>q.id.startsWith('asset-flags-'))
const cedarTrail=inventory.filter(q=>q.id.startsWith('asset-cedar-'))
// 章节内按实际到访顺序阅读，人物档案、全景、对照图各用自己的审阅编号。
const canopyStops={
 street:[['asset-house-ridge','悬廊全景']],
 carvehome:[['person-xinyu','辛榆档案'],['asset-house-carvehome','木雕人家']],
 weavehome:[['person-xutang','许棠档案'],['asset-house-weavehome','织娘家']],
 bellhome:[['person-tangduo','唐铎档案'],['asset-house-bellhome','铜铃匠家']],
 hearthhome:[['asset-house-hearthhome','林家老屋']],
 herbhome:[['asset-house-herbhome','种子阁']],
 nafu:[['person-nafu','娜芙档案'],['asset-house-mirror','坊内全景']]
}
const canopyTrail=inventory.filter(q=>q.id.startsWith('asset-canopy-'))
const canopyChapters=['杉桥上街','七会商路','镜泉城首访'].map(section=>{
 const links=canopyTrail.filter(t=>t.section===section).flatMap(t=>[
  [t.id,t.label.split(' · ').at(-1)],...(canopyStops[t.id.slice('asset-canopy-'.length)]||[])
 ])
 return {section,links}
})
const archivePairs=[
 ...[
  ['ridge-town','ridge-night','上街日景','上街夜景'],['street','lanterns','点灯前','点灯后'],
  ['herbhome','herbhome-night','看留信','夜访林芷'],['hearthhome','hearthhome-night','看留信','夜访林渡'],
  ['soft','clear','看毡铃','看铜铃'],['ring','rang','鸣铃前','收架后'],
  ['solo','pair2','看独运','看合运'],['cedar-solo','payment','独运结算','合运结算'],
  ['girls','three-aids','姐妹接应','三方接力'],['mirror-town','mirror-night','盐池日景','盐池夜景'],
  ['glint','aligned','借光前','借光后'],['choice','small-choice','看标准窗口','看大字窗口'],
  ['light','drain','走栈道','开水闸'],['copy','tools','留画稿','捞工具']
 ].map(([a,b,x,y])=>({ids:[a,b].map(k=>'asset-canopy-'+k),labels:[x,y]})),
 ...[
  ['town','night','看日间','看夜景'],['tracks','open','看旧栅','看通道'],
  ['rack','stored','看收架前','看收架后'],['broken','repair','看撞坏','看修复'],
  ['gate','miss','看正常开栅','看断绳'],['joint','both','看托付前','看合力后'],
  ['hoist','small-hoist','看标准窗口','看大字窗口'],['rush','yard','看绞楼','看晒场'],
  ['quay','guwei','看盐仓','找顾苇']
 ].map(([a,b,x,y])=>({ids:[a,b].map(k=>'asset-cedar-'+k),labels:[x,y]})),
 ...[
  ['map-faded0','map-dyer0','看旧旗','看新旗'],['start','patch','看染前','看补旗'],
  ['route','small-route','看标准窗口','看大字窗口'],['noship','rescue','看无空舱','看预留舱'],
  ['result-frost','result-salt','看霜铃引路','看白鹭分运'],['offer-salt','reserved','看当日船期','看次月留舱'],
  ['signed-frost','signed-amber','看白崖','看琥珀'],['relay','map-patch0','看转送','看补旗']
 ].map(([a,b,x,y])=>({ids:[a,b].map(k=>'asset-flags-'+k),labels:[x,y]})),
 ...['frost','amber'].flatMap(city=>[
  ['gate','home','看交付前','看交付后'],['start','done','交付前','交付后'],
  ['reply','other','对照回信','对照回信'],
  ['night','detail','看夜景','看近景']
 ].map(([a,b,x,y])=>({ids:[a,b].map(k=>'asset-visits-'+city+'-'+k),labels:[x,y]}))),
 {"ids":["asset-pathplay-refund","asset-pathplay-before-refund"],"labels":["看新版","看旧版"]},
 {"ids":["asset-pathplay-small-refund","asset-pathplay-before-small-refund"],"labels":["看新版","看旧版"]},
 {"ids":["asset-pathplay-route","asset-pathplay-before-route"],"labels":["看新版","看旧版"]},
 {"ids":["asset-pathplay-small-route","asset-pathplay-before-small-route"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roadplay-follow","asset-roadplay-before-follow"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roadplay-small-follow","asset-roadplay-before-small-follow"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roadplay-dispatch","asset-roadplay-before-dispatch"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roadplay-small-dispatch","asset-roadplay-before-small-dispatch"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roadplay-one","asset-roadplay-before-one"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roadplay-small-one","asset-roadplay-before-small-one"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roadplay-second","asset-roadplay-before-second"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roadplay-small-second","asset-roadplay-before-small-second"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roadplay-caravan","asset-roadplay-before-caravan"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roadplay-small-caravan","asset-roadplay-before-small-caravan"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roadplay-blocked","asset-roadplay-before-blocked"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roadplay-small-blocked","asset-roadplay-before-small-blocked"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roadplay-close","asset-roadplay-before-close"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roadplay-small-close","asset-roadplay-before-small-close"],"labels":["看新版","看旧版"]},
 {"ids":["asset-ordersplay-solo","asset-ordersplay-before-solo"],"labels":["看新版","看旧版"]},
 {"ids":["asset-ordersplay-small-solo","asset-ordersplay-before-small-solo"],"labels":["看新版","看旧版"]},
 {"ids":["asset-ordersplay-contact","asset-ordersplay-before-contact"],"labels":["看新版","看旧版"]},
 {"ids":["asset-ordersplay-small-contact","asset-ordersplay-before-small-contact"],"labels":["看新版","看旧版"]},
 {"ids":["asset-lionplay-lion-pause","asset-lionplay-before-lion-pause"],"labels":["看新版","看旧版"]},
 {"ids":["asset-lionplay-small-lion-pause","asset-lionplay-before-small-lion-pause"],"labels":["看新版","看旧版"]},
 {"ids":["asset-lionplay-small-lion-immune","asset-lionplay-before-small-lion-immune"],"labels":["看新版","看旧版"]},
 {"ids":["asset-lionplay-small-lion-group","asset-lionplay-before-small-lion-group"],"labels":["看新版","看旧版"]},
 {"ids":["asset-lionplay-lion-release","asset-lionplay-before-lion-release"],"labels":["看新版","看旧版"]},
 {"ids":["asset-lionplay-small-lion-release","asset-lionplay-before-small-lion-release"],"labels":["看新版","看旧版"]},
 {"ids":["asset-lionplay-lion-part","asset-lionplay-before-lion-part"],"labels":["看新版","看旧版"]},
 {"ids":["asset-lionplay-small-lion-part","asset-lionplay-before-small-lion-part"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roomplay-members","asset-roomplay-before-members"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roomplay-small-members","asset-roomplay-before-small-members"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roomplay-archive","asset-roomplay-before-archive"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roomplay-small-archive","asset-roomplay-before-small-archive"],"labels":["看新版","看旧版"]},
 {"ids":["asset-shopplay-counter","asset-shopplay-before-counter"],"labels":["看新版","看旧版"]},
 {"ids":["asset-shopplay-small-counter","asset-shopplay-before-small-counter"],"labels":["看新版","看旧版"]},
 {"ids":["asset-shopplay-workshop","asset-shopplay-before-workshop"],"labels":["看新版","看旧版"]},
 {"ids":["asset-shopplay-small-workshop","asset-shopplay-before-small-workshop"],"labels":["看新版","看旧版"]},
 {"ids":["asset-shelfplay-shelves","asset-shelfplay-before-shelves"],"labels":["看新版","看旧版"]},
 {"ids":["asset-shelfplay-small-shelves","asset-shelfplay-before-small-shelves"],"labels":["看新版","看旧版"]},
 {"ids":["asset-shelfplay-study","asset-shelfplay-before-study"],"labels":["看新版","看旧版"]},
 {"ids":["asset-shelfplay-small-study","asset-shelfplay-before-small-study"],"labels":["看新版","看旧版"]},
 {"ids":["asset-cashplay-till","asset-cashplay-before-till"],"labels":["看新版","看旧版"]},
 {"ids":["asset-cashplay-small-till","asset-cashplay-before-small-till"],"labels":["看新版","看旧版"]},
 {"ids":["asset-ordersplay-ready","asset-ordersplay-before-ready"],"labels":["看新版","看旧版"]},
 {"ids":["asset-ordersplay-small-ready","asset-ordersplay-before-small-ready"],"labels":["看新版","看旧版"]},
 {"ids":["asset-ordersplay-pair","asset-ordersplay-before-pair"],"labels":["看新版","看旧版"]},
 {"ids":["asset-ordersplay-small-pair","asset-ordersplay-before-small-pair"],"labels":["看新版","看旧版"]},
 {"ids":["asset-ordersplay-split","asset-ordersplay-before-split"],"labels":["看新版","看旧版"]},
 {"ids":["asset-ordersplay-small-split","asset-ordersplay-before-small-split"],"labels":["看新版","看旧版"]},
 {"ids":["asset-ordersplay-replay","asset-ordersplay-before-replay"],"labels":["看新版","看旧版"]},
 {"ids":["asset-ordersplay-small-replay","asset-ordersplay-before-small-replay"],"labels":["看新版","看旧版"]},
 {"ids":["asset-lionplay-lion-open","asset-lionplay-before-lion-open"],"labels":["看新版","看旧版"]},
 {"ids":["asset-lionplay-small-lion-open","asset-lionplay-before-small-lion-open"],"labels":["看新版","看旧版"]},
 {"ids":["asset-lionplay-lion-lock","asset-lionplay-before-lion-lock"],"labels":["看新版","看旧版"]},
 {"ids":["asset-lionplay-small-lion-lock","asset-lionplay-before-small-lion-lock"],"labels":["看新版","看旧版"]},
 {"ids":["asset-lionplay-lion-all","asset-lionplay-before-lion-all"],"labels":["看新版","看旧版"]},
 {"ids":["asset-lionplay-small-lion-all","asset-lionplay-before-small-lion-all"],"labels":["看新版","看旧版"]},
 {"ids":["asset-lionplay-lion-result","asset-lionplay-before-lion-result"],"labels":["看新版","看旧版"]},
 {"ids":["asset-lionplay-small-lion-result","asset-lionplay-before-small-lion-result"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roadplay-board","asset-roadplay-before-board"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roadplay-small-board","asset-roadplay-before-small-board"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roadplay-carry","asset-roadplay-before-carry"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roadplay-small-carry","asset-roadplay-before-small-carry"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roadplay-both","asset-roadplay-before-both"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roadplay-small-both","asset-roadplay-before-small-both"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roadplay-take","asset-roadplay-before-take"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roadplay-small-take","asset-roadplay-before-small-take"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roadplay-hold","asset-roadplay-before-hold"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roadplay-small-hold","asset-roadplay-before-small-hold"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roadplay-back","asset-roadplay-before-back"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roadplay-small-back","asset-roadplay-before-small-back"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roadplay-site","asset-roadplay-before-site"],"labels":["看新版","看旧版"]},
 {"ids":["asset-roadplay-small-site","asset-roadplay-before-small-site"],"labels":["看新版","看旧版"]},
 {"ids":["asset-wearplay-bag","asset-wearplay-before-bag"],"labels":["看新版","看旧版"]},
 {"ids":["asset-wearplay-small-bag","asset-wearplay-before-small-bag"],"labels":["看新版","看旧版"]},
 {"ids":["asset-wearplay-choose","asset-wearplay-before-choose"],"labels":["看新版","看旧版"]},
 {"ids":["asset-wearplay-small-choose","asset-wearplay-before-small-choose"],"labels":["看新版","看旧版"]},
 {"ids":["asset-wearplay-wear","asset-wearplay-before-wear"],"labels":["看新版","看旧版"]},
 {"ids":["asset-wearplay-small-wear","asset-wearplay-before-small-wear"],"labels":["看新版","看旧版"]},
 {"ids":["asset-wearplay-compare","asset-wearplay-before-compare"],"labels":["看新版","看旧版"]},
 {"ids":["asset-wearplay-small-compare","asset-wearplay-before-small-compare"],"labels":["看新版","看旧版"]},
 {"ids":["asset-wearplay-bow","asset-wearplay-before-bow"],"labels":["看新版","看旧版"]},
 {"ids":["asset-wearplay-small-bow","asset-wearplay-before-small-bow"],"labels":["看新版","看旧版"]},
 {"ids":["asset-wearplay-borrow","asset-wearplay-before-borrow"],"labels":["看新版","看旧版"]},
 {"ids":["asset-wearplay-small-borrow","asset-wearplay-before-small-borrow"],"labels":["看新版","看旧版"]},
 {"ids":["asset-wearplay-books","asset-wearplay-before-books"],"labels":["看新版","看旧版"]},
 {"ids":["asset-wearplay-small-books","asset-wearplay-before-small-books"],"labels":["看新版","看旧版"]},
 {"ids":["asset-formplay-missing","asset-formplay-before-missing"],"labels":["看新版","看旧版"]},
 {"ids":["asset-formplay-small-missing","asset-formplay-before-small-missing"],"labels":["看新版","看旧版"]},
 {"ids":["asset-formplay-doctor","asset-formplay-before-doctor"],"labels":["看新版","看旧版"]},
 {"ids":["asset-formplay-small-doctor","asset-formplay-before-small-doctor"],"labels":["看新版","看旧版"]},
 {"ids":["asset-formplay-amps","asset-formplay-before-amps"],"labels":["看新版","看旧版"]},
 {"ids":["asset-formplay-small-amps","asset-formplay-before-small-amps"],"labels":["看新版","看旧版"]},
 {"ids":["asset-pathplay-branch","asset-pathplay-before-branch"],"labels":["看新版","看旧版"]},
 {"ids":["asset-pathplay-small-branch","asset-pathplay-before-small-branch"],"labels":["看新版","看旧版"]},
 {"ids":["asset-pathplay-try","asset-pathplay-before-try"],"labels":["看新版","看旧版"]},
 {"ids":["asset-pathplay-small-try","asset-pathplay-before-small-try"],"labels":["看新版","看旧版"]},
 {"ids":["asset-pathplay-swap","asset-pathplay-before-swap"],"labels":["看新版","看旧版"]},
 {"ids":["asset-pathplay-small-swap","asset-pathplay-before-small-swap"],"labels":["看新版","看旧版"]},
 {"ids":["asset-pathplay-rules","asset-pathplay-before-rules"],"labels":["看新版","看旧版"]},
 {"ids":["asset-pathplay-small-rules","asset-pathplay-before-small-rules"],"labels":["看新版","看旧版"]},
 {"ids":["asset-pathplay-job","asset-pathplay-before-job"],"labels":["看新版","看旧版"]},
 {"ids":["asset-pathplay-small-job","asset-pathplay-before-small-job"],"labels":["看新版","看旧版"]},
 {"ids":["asset-localplay-local-skills","asset-localplay-before-local-skills"],"labels":["看新版","看旧版"]},
 {"ids":["asset-localplay-small-local-skills","asset-localplay-before-small-local-skills"],"labels":["看新版","看旧版"]},
 {"ids":["asset-localplay-local-learned","asset-localplay-before-local-learned"],"labels":["看新版","看旧版"]},
 {"ids":["asset-localplay-small-local-learned","asset-localplay-before-small-local-learned"],"labels":["看新版","看旧版"]},
 {"ids":["asset-localplay-local-equipped","asset-localplay-before-local-equipped"],"labels":["看新版","看旧版"]},
 {"ids":["asset-localplay-small-local-equipped","asset-localplay-before-small-local-equipped"],"labels":["看新版","看旧版"]},
 {"ids":["asset-localplay-local-ultimate","asset-localplay-before-local-ultimate"],"labels":["看新版","看旧版"]},
 {"ids":["asset-localplay-small-local-ultimate","asset-localplay-before-small-local-ultimate"],"labels":["看新版","看旧版"]},
 {"ids":["asset-localplay-local-guard","asset-localplay-before-local-guard"],"labels":["看新版","看旧版"]},
 {"ids":["asset-localplay-small-local-guard","asset-localplay-before-small-local-guard"],"labels":["看新版","看旧版"]},
 {"ids":["asset-clearcast-loadout","asset-clearcast-before-loadout"],"labels":["看新版","看旧版"]},
 {"ids":["asset-clearcast-small-loadout","asset-clearcast-before-small-loadout"],"labels":["看新版","看旧版"]},
 {"ids":["asset-clearcast-choose","asset-clearcast-before-choose"],"labels":["看新版","看旧版"]},
 {"ids":["asset-clearcast-small-choose","asset-clearcast-before-small-choose"],"labels":["看新版","看旧版"]},
 {"ids":["asset-clearcast-bar","asset-clearcast-before-bar"],"labels":["看新版","看旧版"]},
 {"ids":["asset-clearcast-small-bar","asset-clearcast-before-small-bar"],"labels":["看新版","看旧版"]},
 {"ids":["asset-clearcast-pack","asset-clearcast-before-pack"],"labels":["看新版","看旧版"]},
 {"ids":["asset-clearcast-small-pack","asset-clearcast-before-small-pack"],"labels":["看新版","看旧版"]},
 {"ids":["asset-clearcast-filter","asset-clearcast-before-filter"],"labels":["看新版","看旧版"]},
 {"ids":["asset-clearcast-small-filter","asset-clearcast-before-small-filter"],"labels":["看新版","看旧版"]},
 {"ids":["asset-clearcast-book","asset-clearcast-before-book"],"labels":["看新版","看旧版"]},
 {"ids":["asset-clearcast-small-book","asset-clearcast-before-small-book"],"labels":["看新版","看旧版"]},
 {"ids":["asset-clearcast-reading","asset-clearcast-before-reading"],"labels":["看新版","看旧版"]},
 {"ids":["asset-clearcast-small-reading","asset-clearcast-before-small-reading"],"labels":["看新版","看旧版"]},
 {"ids":["asset-clearcast-learned","asset-clearcast-before-learned"],"labels":["看新版","看旧版"]},
 {"ids":["asset-clearcast-small-learned","asset-clearcast-before-small-learned"],"labels":["看新版","看旧版"]},
 {"ids":["asset-clearcast-full","asset-clearcast-before-full"],"labels":["看新版","看旧版"]},
 {"ids":["asset-clearcast-small-full","asset-clearcast-before-small-full"],"labels":["看新版","看旧版"]},
 {"ids":["asset-fieldstudy-skills","asset-fieldstudy-before-skills"],"labels":["看新版","看旧版"]},
 {"ids":["asset-fieldstudy-small-skills","asset-fieldstudy-before-small-skills"],"labels":["看新版","看旧版"]},
 {"ids":["asset-fieldstudy-learned","asset-fieldstudy-before-learned"],"labels":["看新版","看旧版"]},
 {"ids":["asset-fieldstudy-small-learned","asset-fieldstudy-before-small-learned"],"labels":["看新版","看旧版"]},
 {"ids":["asset-fieldstudy-equipped","asset-fieldstudy-before-equipped"],"labels":["看新版","看旧版"]},
 {"ids":["asset-fieldstudy-small-equipped","asset-fieldstudy-before-small-equipped"],"labels":["看新版","看旧版"]},
 {"ids":["asset-fieldstudy-ultimate","asset-fieldstudy-before-ultimate"],"labels":["看新版","看旧版"]},
 {"ids":["asset-fieldstudy-small-ultimate","asset-fieldstudy-before-small-ultimate"],"labels":["看新版","看旧版"]},
 {"ids":["asset-fieldstudy-guard","asset-fieldstudy-before-guard"],"labels":["看新版","看旧版"]},
 {"ids":["asset-fieldstudy-small-guard","asset-fieldstudy-before-small-guard"],"labels":["看新版","看旧版"]},
 {"ids":["asset-fieldstudy-member","asset-fieldstudy-before-member"],"labels":["看新版","看旧版"]},
 {"ids":["asset-fieldstudy-small-member","asset-fieldstudy-before-small-member"],"labels":["看新版","看旧版"]},
 {"ids":["asset-tech-loadout","asset-tech-before-loadout"],"labels":["看新版","看旧版"]},
 {"ids":["asset-tech-small-loadout","asset-tech-before-small-loadout"],"labels":["看新版","看旧版"]},
 {"ids":["asset-tech-reading","asset-tech-before-reading"],"labels":["看新版","看旧版"]},
 {"ids":["asset-tech-small-reading","asset-tech-before-small-reading"],"labels":["看新版","看旧版"]},
 {"ids":["asset-tech-learned","asset-tech-before-learned"],"labels":["看新版","看旧版"]},
 {"ids":["asset-tech-small-learned","asset-tech-before-small-learned"],"labels":["看新版","看旧版"]},
 {"ids":["asset-tech-graduate","asset-tech-before-graduate"],"labels":["看新版","看旧版"]},
 {"ids":["asset-tech-small-graduate","asset-tech-before-small-graduate"],"labels":["看新版","看旧版"]},
 {"ids":["asset-tech-multi","asset-tech-before-multi"],"labels":["看新版","看旧版"]},
 {"ids":["asset-tech-small-multi","asset-tech-before-small-multi"],"labels":["看新版","看旧版"]},
 {"ids":["asset-tech-full","asset-tech-before-full"],"labels":["看新版","看旧版"]},
 {"ids":["asset-tech-small-full","asset-tech-before-small-full"],"labels":["看新版","看旧版"]},
 {"ids":["asset-tech-member","asset-tech-before-member"],"labels":["看新版","看旧版"]},
 {"ids":["asset-tech-small-member","asset-tech-before-small-member"],"labels":["看新版","看旧版"]},
 {"ids":["asset-manualbar-inspect","asset-manualbar-before-inspect"],"labels":["看新版","看旧版"]},
 {"ids":["asset-manualbar-small-inspect","asset-manualbar-before-small-inspect"],"labels":["看新版","看旧版"]},
 {"ids":["asset-manualbar-replace","asset-manualbar-before-replace"],"labels":["看新版","看旧版"]},
 {"ids":["asset-manualbar-small-replace","asset-manualbar-before-small-replace"],"labels":["看新版","看旧版"]},
 {"ids":["asset-manualbar-swap","asset-manualbar-before-swap"],"labels":["看新版","看旧版"]},
 {"ids":["asset-manualbar-small-swap","asset-manualbar-before-small-swap"],"labels":["看新版","看旧版"]},
 {"ids":["asset-manualbar-returned","asset-manualbar-before-returned"],"labels":["看新版","看旧版"]},
 {"ids":["asset-manualbar-small-returned","asset-manualbar-before-small-returned"],"labels":["看新版","看旧版"]},
 {"ids":["asset-manualbar-job","asset-manualbar-before-job"],"labels":["看新版","看旧版"]},
 {"ids":["asset-manualbar-small-job","asset-manualbar-before-small-job"],"labels":["看新版","看旧版"]},
 {"ids":["asset-formstudy-locked","asset-formstudy-before-locked"],"labels":["看新版","看旧版"]},
 {"ids":["asset-formstudy-small-locked","asset-formstudy-before-small-locked"],"labels":["看新版","看旧版"]},
 {"ids":["asset-formstudy-branch","asset-formstudy-before-branch"],"labels":["看新版","看旧版"]},
 {"ids":["asset-formstudy-small-branch","asset-formstudy-before-small-branch"],"labels":["看新版","看旧版"]},
 {"ids":["asset-formstudy-conflict","asset-formstudy-before-conflict"],"labels":["看新版","看旧版"]},
 {"ids":["asset-formstudy-small-conflict","asset-formstudy-before-small-conflict"],"labels":["看新版","看旧版"]},
 {"ids":["asset-formstudy-ultimate","asset-formstudy-before-ultimate"],"labels":["看新版","看旧版"]},
 {"ids":["asset-formstudy-small-ultimate","asset-formstudy-before-small-ultimate"],"labels":["看新版","看旧版"]},
 {"ids":["asset-formstudy-unknown","asset-formstudy-before-unknown"],"labels":["看新版","看旧版"]},
 {"ids":["asset-formstudy-small-unknown","asset-formstudy-before-small-unknown"],"labels":["看新版","看旧版"]},
 {"ids":["asset-formstudy-both","asset-formstudy-before-both"],"labels":["看新版","看旧版"]},
 {"ids":["asset-formstudy-small-both","asset-formstudy-before-small-both"],"labels":["看新版","看旧版"]},
 {"ids":["asset-formstudy-art","asset-formstudy-before-art"],"labels":["看新版","看旧版"]},
 {"ids":["asset-formstudy-small-art","asset-formstudy-before-small-art"],"labels":["看新版","看旧版"]},
 {"ids":["asset-merit-entry","asset-merit-before-entry"],"labels":["看新版","看旧版"]},
 {"ids":["asset-merit-small-entry","asset-merit-before-small-entry"],"labels":["看新版","看旧版"]},
 {"ids":["asset-merit-inspect","asset-merit-before-inspect"],"labels":["看新版","看旧版"]},
 {"ids":["asset-merit-small-inspect","asset-merit-before-small-inspect"],"labels":["看新版","看旧版"]},
 {"ids":["asset-merit-back","asset-merit-before-back"],"labels":["看新版","看旧版"]},
 {"ids":["asset-merit-small-back","asset-merit-before-small-back"],"labels":["看新版","看旧版"]},
 {"ids":["asset-merit-4","asset-merit-before-4"],"labels":["看新版","看旧版"]},
 {"ids":["asset-merit-small-4","asset-merit-before-small-4"],"labels":["看新版","看旧版"]},
 {"ids":["asset-merit-5","asset-merit-before-5"],"labels":["看新版","看旧版"]},
 {"ids":["asset-merit-small-5","asset-merit-before-small-5"],"labels":["看新版","看旧版"]},
 {"ids":["asset-merit-7","asset-merit-before-7"],"labels":["看新版","看旧版"]},
 {"ids":["asset-merit-small-7","asset-merit-before-small-7"],"labels":["看新版","看旧版"]},
 {"ids":["asset-merit-8","asset-merit-before-8"],"labels":["看新版","看旧版"]},
 {"ids":["asset-merit-small-8","asset-merit-before-small-8"],"labels":["看新版","看旧版"]},
 {"ids":["asset-attr-stats","asset-attr-before-stats"],"labels":["看新版","看旧版"]},
 {"ids":["asset-attr-small-stats","asset-attr-before-small-stats"],"labels":["看新版","看旧版"]},
 {"ids":["asset-attr-allocated","asset-attr-before-allocated"],"labels":["看新版","看旧版"]},
 {"ids":["asset-attr-small-allocated","asset-attr-before-small-allocated"],"labels":["看新版","看旧版"]},
 {"ids":["asset-attr-suggest","asset-attr-before-suggest"],"labels":["看新版","看旧版"]},
 {"ids":["asset-attr-small-suggest","asset-attr-before-small-suggest"],"labels":["看新版","看旧版"]},
 {"ids":["asset-claim-cape","asset-claim-before-cape"],"labels":["看新版","看旧版"]},
 {"ids":["asset-claim-small-cape","asset-claim-before-small-cape"],"labels":["看新版","看旧版"]},
 {"ids":["asset-claim-keep","asset-claim-before-keep"],"labels":["看新版","看旧版"]},
 {"ids":["asset-claim-small-keep","asset-claim-before-small-keep"],"labels":["看新版","看旧版"]},
 {"ids":["asset-claim-shop","asset-claim-before-shop"],"labels":["看新版","看旧版"]},
 {"ids":["asset-claim-small-shop","asset-claim-before-small-shop"],"labels":["看新版","看旧版"]},
 {"ids":["asset-kit-orders","asset-kit-before-orders"],"labels":["看新版","看旧版"]},
 {"ids":["asset-kit-small-orders","asset-kit-before-small-orders"],"labels":["看新版","看旧版"]},
 {"ids":["asset-kit-bag","asset-kit-before-bag"],"labels":["看新版","看旧版"]},
 {"ids":["asset-kit-gear","asset-kit-before-gear"],"labels":["看新版","看旧版"]},
 {"ids":["asset-kit-small-bag","asset-kit-before-small-bag"],"labels":["看新版","看旧版"]},
 {"ids":["asset-kit-small-gear","asset-kit-before-small-gear"],"labels":["看新版","看旧版"]},
 {"ids":["asset-kit-hint","asset-kit-worn"],"labels":["看悬停","看换装后"]},
 {"ids":["asset-kit-small-hint","asset-kit-small-worn"],"labels":["看悬停","看换装后"]},
 {"ids":["asset-kit-arts","asset-kit-small-arts"],"labels":["看标准","看大字"]},
 {"ids":["asset-kit-smith","asset-kit-small-smith"],"labels":["看标准","看大字"]},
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
function visitLinks(t){
 // 角色总评和逐件修改各用一条记录。返回档案时仍看同一张图或动作。
 for(const {key,city,actor,met,atelier,training} of realmRecruits){
  const pieces=actor.views.map(v=>byId.get('asset-art-'+key+'-'+v.asset.split('/').pop().split('.')[0]))
  const index=t===actor?view:pieces.indexOf(t)
  if(index<0)continue
  const piece=pieces[index]
  const other=t===actor?(piece?linkTo(piece,piece.performer?1:0):''):linkTo(actor,index)
  const nav=document.createElement('div')
  nav.className='folioSteps cityVisits'
  nav.setAttribute('role','navigation')
  nav.setAttribute('aria-label','诸城招募')
  nav.innerHTML=`<a href="#realm/${city}">${realmBook.cities[city].name}</a>
   ${atelier?`<a href="${linkTo(atelier)}">工坊</a>`:''}<a href="${linkTo(met,0)}">招募过程</a>
   ${training?`<a href="${linkTo(training)}">战技训练</a>`:''}
   ${other?`<a href="${other}">${t===actor?'单项审阅':'回到人物档案'}</a>`:''}`
  $('.left .imageTop').before(nav)
  return
 }
 if(t.id.startsWith('asset-qcity-')){qixiaTrail(t);return}
 if(t.id.startsWith('asset-realm-')){realmTrail(t);return}
 const city=t.person?({ayan:'frost',cenxia:'amber'})[t.person.key]:t.id.match(/^asset-visits-(frost|amber)-/)?.[1]
 const flags=t.id==='person-guwei'||t.id.startsWith('asset-flags-')
 const cedar=['person-lindu','person-linzhi','asset-house-cedar','asset-house-garden','asset-house-salt'].includes(t.id)||t.id.startsWith('asset-cedar-')
 const chapter=canopyChapters.find(c=>c.links.some(([id])=>id===t.id))
 if(!city&&!flags&&!cedar&&!chapter)return
 const north=city==='frost',nav=document.createElement('div')
 nav.className='folioSteps cityVisits'
 nav.setAttribute('role','navigation')
 nav.setAttribute('aria-label',chapter?chapter.section:cedar?'鹿过杉桥':flags?'雪地信号旗':'两城回访')
 function add(id,label){
  const point=byId.get(id)
  if(!point)return
  const link=document.createElement('a')
  link.href=linkTo(point,0)
  link.textContent=label
  if(id===t.id)link.setAttribute('aria-current','page')
  nav.append(link)
 }
 if(chapter){
  for(const [id,label] of chapter.links)add(id,label)
  for(const other of canopyChapters){
   if(other!==chapter&&other.links.length)add(other.links[0][0],'去'+other.section+' →')
  }
  if(chapter.section==='杉桥上街')add('asset-cedar-town','回鹿过杉桥 →')
 }else if(cedar){
  for(const point of cedarTrail){
   const key=point.id.slice('asset-cedar-'.length)
   add(point.id,point.label.split(' · ').at(-1))
   if(key==='mill')add('asset-house-cedar','绞楼全景')
   if(key==='west')add('asset-house-garden','药房全景')
   if(key==='quay')add('asset-house-salt','盐仓全景')
   if(key==='lindu')add('person-lindu','林渡档案')
   if(key==='linzhi')add('person-linzhi','林芷档案')
   if(key==='guwei')add('person-guwei','顾苇档案')
  }
 }else if(flags){
  add('person-guwei','顾苇')
  if(t.id==='person-guwei')add('asset-cedar-guwei','查看驻地')
  for(const point of flagTrail)add(point.id,point.label.split(' · ').at(-1))
 }else{
  add('person-'+(north?'ayan':'cenxia'),north?'阿砚':'岑夏')
  for(const [key,label] of [['gate','街口'],['start','进馆'],['letter','接信'],['receipt','交付'],['reply','回信'],['other',north?'只救一队':'商货先行'],['small','小窗'],['done','馆内变化'],['home','回到街口'],['detail','近景'],['night','夜景']]){
   add('asset-visits-'+city+'-'+key,label)
  }
  add('asset-visits-'+(north?'amber':'frost')+'-gate',north?'去琥珀城 →':'去白崖城 →')
 }
 $('.left .imageTop').before(nav)
 const current=nav.querySelector('[aria-current]')
 if(current)nav.scrollLeft=current.offsetLeft-(nav.clientWidth-current.clientWidth)/2
}
function wireComparison(t,v){
 if(t.id.startsWith('asset-tape-')){
  const back=document.createElement('a')
  back.href=films.recordLink(t.id)
  back.textContent='同步播放与逐帧批注'
  back.className='cr-return'
  $('.left .imageTop').before(back)
 }
 const skillSections=[
  ["asset-tech-","技能研习",[["loadout","战技库"],["study","选书"],["reading","研习中"],["learned","学会坠星"],["comet","拖入新招"],["graduate","学会治疗"],["multi","同时入栏"],["full","全部掌握"],["member","成员概览"]]],
  ["asset-manualbar-","四槽操作",[["inspect","点按查看"],["empty","先点空槽"],["replace","替换预览"],["swap","两招换位"],["hold","留招"],["returned","试演返回"],["job","转职预览"]]],
  ["asset-formstudy-","天赋与终结",[["locked","查前置"],["branch","点亮变式"],["conflict","互斥检查"],["ultimate","空增幅"],["unknown","未学预览"],["both","分别增幅"],["art","切换终结"]]]
 ]
 const sections=[
  ["asset-wearplay-","八件穿戴",[["bag","实机双窗"],["choose","点选皮衣"],["wear","穿上皮衣"],["compare","悬停比对"],["cursor","手柄浏览"],["replace","换上鳞甲"],["locked","锁定"],["takeoff","卸回行囊"],["bow","挑选主武器"],["borrow","借用远弦弓"],["books","书籍筛选"],["inspect","选书详情"],["mixed","混排查看"],["blueprints","工坊图样"],["origin","产地筛选"],["pack","独立背包"],["sole","唯一头饰"],["eight","八件齐备"]]],
  ["asset-formplay-","本人招式",[["missing","医师天赋"],["doctor","试转医师"],["known","原有招式"],["amps","两式增幅"],["book","从书研习"],["learned","完读之后"],["ampafter","增幅新增"],["unlocked","分支开放"],["white","试招白芷"],["load","拖入第四槽"]]],
  ["asset-pathplay-","天赋与战术",[["branch","对照变式"],["try","直接试招"],["swap","互换预览"],["live","出战槽位"],["rules","个人战术"],["refund","退回预览"],["route","整套试配"],["unique","独门进阶"],["job","职业预览"]]],
  ["asset-localplay-","短途招式",[["local-skills","出战盾击"],["local-choose","学新招"],["local-learned","学会飞刃"],["local-equipped","换上飞刃"],["local-ultimate","终结技"],["local-heal","选择治愈"],["local-healer","换上治愈"],["local-guard","罗恩原招"],["local-spring","拖入春回"]]],
  ["asset-clearcast-","战技与背包",[["loadout","战技首页"],["choose","点选掩护"],["detail","招式详情"],["bar","拖入招式"],["ready","四槽齐备"],["pack","混合背包"],["filter","筛选物品"],["book","查看坠星"],["reading","开始研习"],["library","图书室"],["queue","队友预约"],["progress","在读提示"],["learned","学会新招"],["replace","装入坠星"],["full","全部掌握"]]],
  ["asset-fieldstudy-","伙伴训练",[["skills","战技库"],["learned","学会飞刃"],["equipped","拖入出战槽"],["ultimate","独立终结"],["heal","另选治愈"],["healer","装配治愈"],["guard","罗恩的招式"],["spring","学会春回"],["member","伙伴档案"]]],
  ...skillSections,
  ['asset-merit-','评级与签收',[["entry","首次登记"],["inspect","预览 B"],["back","返回原位"],["ledger","图书室返回"],["4","第 4 单"],["5","第 5 单"],["7","第 7 单"],["8","达到 S"],["receipts","签收凭据"],["past","回看 D"]]],
  ['asset-attr-','六属性',[["stats","六维"],["allocated","感知加点"],["preview","推荐预览"],["suggest","应用推荐"],["hover","敏捷预览"],["short","点数不足"],["solo","独自成组"],["lock","穿戴要求"],["refund","退点预览"],["bill","撤回前"]]],
  ['asset-claim-','战利品',[["cape","同位对比"],["keep","留用"],["kept","入包后"],["donate","捐献"],["store","公库"],["shop","商家"],["empty","空位"],["locked","锁定"],["full","满包"],["away","在途"],["sell","出售"],["book","技能书"]]]
 ]
 const journeys=[["asset-roomplay-","长桌前的伙伴与档案",[["members","查看伙伴"],["lina","切换伙伴"],["return-members","回到休息室"],["archive","翻阅档案"],["return-archive","回到藏书室"]]],["asset-shopplay-","公会补给铺",[["counter","走到贡献库"],["drops","两份掉落"],["private","个人留书"],["donate","捐出织金线"],["store","仓库现货"],["order","公共采购"],["redeem","个人兑换"],["history","核对流水"],["workshop","工坊"],["forge","精制鸢盾"],["honed","保留原件"]]],["asset-shelfplay-","研习室借阅",[["shelves","进入研习室"],["study","研究桌"],["shelf","借阅书架"],["stock","私藏上架前"],["mounted","书主与栏位"],["reading","芙蕾研习"],["double","中止前确认"],["drag","拖动预约"],["queue","预约顺序"],["restored","读档后"],["minute","最后一分钟"],["taking","自动接读"],["owner","书主再查"],["journal","借阅记录"]]],["asset-cashplay-","账房与跨月",[["till","核账"],["other","下一笔"],["return","回到柜台"],["outside","回水磨镇"],["due","南门线月末"],["closed","结清上月"],["entry","翻阅出勤"],["summary","逐月对账"],["next","本期预测"],["bill","收付明细"],["freight","次月首单"]]],["asset-ordersplay-","雾松口指挥",[["ready","进入现场"],["pair","两人集火"],["split","临时改令"],["release","撤回一人"],["help","指挥帮助"],["solo","只派米娅"],["contact","推进到交锋"],["back","带回战果"],["receipt","两队归账"],["flow","驱兽凭据"],["replay","旧战回看"],["seek","拖到交手"],["report","查看战况"]]],["asset-lionplay-","负钟狮远征",[["lion-open","出战整备"],["lion-pause","自动开场"],["lion-lock","芙蕾守位"],["lion-immune","钟扣护体"],["lion-group","五人集火"],["lion-release","交还一人"],["lion-part","交还乙组"],["lion-all","交还余下三人"],["lion-result","结算与成长"],["lion-rewards","核对分账"],["lion-review","回看"],["lion-windup","起手"],["lion-strike","出手"],["lion-impact","收势"]]],["asset-roadplay-","双队与商路",[["board","驿路总览"],["follow","伊芙同行"],["dispatch","伙伴派遣"],["carry","带物资"],["one","首队出发"],["second","伊芙出发"],["both","两队并行"],["take","接管罗恩队"],["minute","封路前"],["hold","封路时"],["caravan","五会商路"],["blocked","受阻商队"],["close","跟随"],["preview","预览改道"],["order","承接协运"],["restore","返回小队"],["back","交还行军"],["site","到达林口"]]]]
 const section=journeys.concat(sections).find(([prefix])=>t.id.startsWith(prefix))
 if(section){
  const [prefix,title,steps]=section
  const nav=document.createElement('div')
  nav.className='folioSteps'
  nav.setAttribute('role','navigation')
  nav.setAttribute('aria-label',title+'分项审阅')
  if(playReview.lookup.has(t.id)){
   const back=document.createElement('a')
   back.href='#compare/'+t.id.slice(6)
   back.textContent='实机对照'
   $('.left .imageTop').before(back)
   back.className='cr-return'
  }
  const key=t.id.slice(prefix.length).replace(/^before-/,'')
  const small=key.startsWith('small-'),base=key.replace(/^small-/,'')
  const add=(id,label)=>{
   const entry=byId.get(id)
   if(!entry)return
   const link=document.createElement('a')
   link.href=linkTo(entry,0)
   link.textContent=label
   if(t.id===id)link.setAttribute('aria-current','page')
   nav.append(link)
  }
  for(const [k,label] of steps)add(prefix+(small?'small-':'')+k,label)
  add(prefix+(t.id.includes('-before-')?'before-':'')+(small?'':'small-')+base,small?'看标准':'看小窗大字')
  if(skillSections.includes(section)){
   add('asset-clearcast-'+(small?'small-':'')+'loadout','本版战技')
   for(const [other,label,items] of skillSections){
    if(other!==prefix)add(other+(small?'small-':'')+items[0][0],label)
   }
  }
  if(journeys.includes(section))add('asset-duet-map','两队同到')
  else add('asset-kit-'+(small?'small-':'')+'bag','装备与背包')
  $('.left .imageTop').before(nav)
 }
 if(t.id.startsWith('asset-duet-')||t.id.startsWith('asset-roster-')){
  const nav=document.createElement('div')
  nav.className='folioSteps'
  const jump=document.createElement('a')
  jump.textContent='双队与商路'
  jump.href=linkTo(byId.get('asset-roadplay-'+(globalThis.innerWidth<700?'small-':'')+'board'),0)
  nav.append(jump)
  for(const [key,label,start] of [["roomplay","长桌前的伙伴与档案","members"],["shopplay","公会补给铺","counter"],["shelfplay","研习室借阅","shelves"],["cashplay","账房与跨月","till"],['ordersplay','雾松口指挥','ready'],['lionplay','负钟狮远征','lion-open']]){
   const point=document.createElement('a')
   point.textContent=label
   point.href=linkTo(byId.get('asset-'+key+'-'+(globalThis.innerWidth<700?'small-':'')+start),0)
   nav.append(point)
  }
  $('.left .imageTop').before(nav)
 }
 if(t.id.startsWith('asset-kit-')||t.id==='asset-refit-nico'){
  if(t.id==='asset-kit-nico')refitNico()
  const nav=document.createElement('div')
  nav.setAttribute('role','navigation')
  nav.className='folioSteps'
  nav.setAttribute('aria-label','装备与背包分项审阅')
  const steps=[['nico','新版交互稿'],['bag','实机总览'],['gear','主武器'],['hint','悬停'],['worn','换装后'],['small-bag','小窗'],['small-gear','小窗武器'],['small-hint','小窗对照'],['arts','旧版战技'],['smith','工艺'],['orders','小组方针'],['small-orders','小窗方针'],['pendant','普通伙伴']]
  for(const [key,label] of steps){
   const entry=byId.get('asset-kit-'+key)
   if(!entry)continue
   const link=document.createElement('a')
   link.href=linkTo(entry,0)
   link.textContent=label
   if(t.id===entry.id)link.setAttribute('aria-current','page')
   nav.append(link)
  }
  const size=t.id.startsWith('asset-kit-small-')?'small-':''
  for(const [prefix,section,key] of sections){
   const entry=byId.get(prefix+size+key[0][0])
   if(!entry)continue
   const link=document.createElement('a')
   link.href=linkTo(entry,0)
   link.textContent=section
   nav.append(link)
  }
  $('.left .imageTop').before(nav)
 }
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
  if(v.key.startsWith('realm/finish/')){
   const swap=document.createElement('button')
   swap.dataset.alternate=''
   swap.textContent=view===0?'同帧看旧版':'同帧看新版'
   swap.onclick=()=>{
    const target=1-view
    video.pause()
    const sec=movieFrameTime(timing,movieIndex(timing,video.currentTime),video.duration)
    history.replaceState(null,'',linkTo(current,target)+'/s'+sec.toFixed(6))
    render()
    $('[data-alternate]')?.focus({preventScroll:true})
   }
   bar.append(swap)
  }
  bar.setAttribute('aria-label',marks.labels?'录像章节':'出勤阶段')
  bar.setAttribute('role','group')
  const labels=marks.labels||['大厅','出发','岔路',marks.action,'返程','归队']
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
 if(v.kind==='sprite'&&t.performer)return personSample(v,t.performer)
 if(t.cat==='residents'&&(!t.id.startsWith('asset-qcity-')||v===t.views[0]))return '<button class="picture localResident" data-act="zoom" aria-label="放大像素人物">'+pic(v.asset,escapeHtml(t.label))+'</button>'
 if(v.kind==='glyph')return `<div class="bigGlyph">${assetGlyph(v.key)}</div>`
 if(v.kind==='movie')return `<video class="film" controls playsinline preload="metadata" src="${v.asset}"></video><div class="transport"><button data-time="-1">‹ 上一帧</button><button data-act="slow">慢放</button><button data-time="1">下一帧 ›</button></div>`
 if(v.kind==='audio'){
  const fallback=v.asset.endsWith('.ogg')?`<source src="${v.asset.slice(0,-4)}.m4a" type="audio/mp4">`:''
  return `<div class="audition"><div>${wave(t)}<audio controls preload="metadata"><source src="${v.asset}">${fallback}</audio><button data-loop aria-pressed="false">循环</button></div></div>`
 }
 return `<button class="picture" data-act="zoom" aria-label="放大原图">${pic(v.asset,escapeHtml(t.label))}</button>`
}
function assetNavigation(t){
 if(t.id.startsWith('asset-audit-'))return [auditItems,auditItems.indexOf(t),'#audit']
 if(t.id.startsWith('asset-qcity-')){
  const i=qBlocks.findIndex(group=>group.includes(t)),path=i<0?qTour:qBlocks[i]
  return [path,path.indexOf(t),i<0?'#qixia':'#qixia/'+i]
 }
 if(t.id.startsWith('asset-realm-')&&!lastListing?.includes(t)){
  const i=realmContext(t),path=i<0?realmRoute(t):realmStops[i]
  return [path,path.indexOf(t),i<0?'#realm':'#realm/'+i]
 }
 if(t.id.startsWith('asset-canopy-'))return [canopyTrail,canopyTrail.indexOf(t),assetURL(t.cat,t.section)]
 if(t.id.startsWith('asset-cedar-'))return [cedarTrail,cedarTrail.indexOf(t),assetURL(t.cat,t.section)]
 if(t.id.startsWith('asset-flags-'))return [flagTrail,flagTrail.indexOf(t),assetURL(t.cat,t.section)]
 if(t.id.startsWith('asset-visits-')){
  const path=inventory.filter(q=>q.id.startsWith('asset-visits-'))
  return [path,path.indexOf(t),assetURL(t.cat,t.section)]
 }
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

// 手册中的独立交互稿
// 交互稿只处理实物归属。每件实物在身上、包内二者中只出现一次。
function refitNico(){
 const parts=['主武器','头饰','护甲','披风','下装','靴子','指环','饰品']
 const items={
  '猎弓':[0,'猎弓','射程　标准'],'远弦弓':[0,'远弦弓','射程　远'],'短弓':[0,'短弓','射程　近　·　疾行'],
  pin:[1,'蓝羽发簪','力量 +1'],cap:[1,'林地毡帽','感知 +2'],
  scale:[2,'海蓝鳞甲','体质 +2'],aster:[2,'夜巡星衣','敏捷 +2'],hide:[2,'山林皮衣','体质 +1'],
  mantle:[3,'绯叶短披风','魅力 +1'],fleece:[3,'雪线斗篷','体质 +2'],
  breeches:[4,'行旅长裤','敏捷 +1'],greaves:[4,'银甲护腿','体质 +2'],
  indigo:[5,'踏蓝靴','体质 +2'],spur:[5,'流星战靴','敏捷 +2'],
  band:[6,'翠枝戒','智力 +1'],seal:[6,'狮心指环','力量 +2'],
  capstan:[7,'铰盘扣','力量 +2'],glass:[7,'测星镜','力量 +2'],spool:[7,'双生线轴','敏捷 +2']
 }
 const worn=['猎弓','pin','scale','mantle','breeches','indigo','band','capstan']
 const bag=['aster','远弦弓','glass','seal','greaves','spur','fleece','spool','短弓','cap','hide',...Array(9).fill(null)]
 const wrap=document.createElement('div')
 wrap.className='refit'
 wrap.innerHTML=`<section class="fitStage" aria-label="装备与背包交互稿">
  <div class="fitHero">
   <div class="fitName"><strong>妮可</strong><span>猎弓手</span><button aria-label="关闭装备" data-close="0">×</button></div>
   <div class="fitBust"><img src="../g2/nico.png" alt="蓝羽发簪的妮可" draggable="false"></div>
   <div class="fitSlots">${parts.map((_,i)=>`<button data-slot="${i}"></button>`).join('')}</div>
   <div class="fitWorn"></div>
  </div>
  <div class="fitBag">
   <div class="fitTitle"><strong>随身背包</strong><span></span><button aria-label="关闭背包" data-close="1">×</button></div>
   <div class="fitCells">${bag.map((_,i)=>`<button data-cell="${i}"></button>`).join('')}</div>
   <div class="fitReceipt" role="status"></div>
  </div>
  <div class="fitTip" hidden></div>
 </section>
 <div class="fitCaption"><span>交互提案　·　装备与背包</span><button data-open="0" hidden>打开装备</button><button data-open="1" hidden>打开背包</button><button class="fitNote">批注 ↓</button></div>`
 $('.reader').before(wrap)
 $('.left .imageTop small').textContent='标注底图　·　装备与背包'
 const get=q=>wrap.querySelector(q),all=q=>Array.from(wrap.querySelectorAll(q))
 const slots=all('[data-slot]'),cells=all('[data-cell]'),tip=get('.fitTip'),stage=get('.fitStage')
 const panes=[get('.fitHero'),get('.fitBag')]
 const groups=[slots,cells],inventory=[worn,bag]
 let dragged=null,picked=null
 function clear(){
  tip.hidden=true;picked=null;dragged=null
  for(const el of [...cells,...slots])el.classList.remove('destination','carrying')
 }
 function show(group,index,active=false){
  if(dragged||picked&&!active)return
  const key=inventory[group][index],el=groups[group][index]
  tip.hidden=true
  if(!key)return
  const [part,name,effect]=items[key]
  const other=worn[part]
  const label=group?'穿戴':'卸下'
  tip.innerHTML=`<div>${relic(key)}<div><small>${parts[part]}　·　${group?'随身':'已装备'}</small><strong>${name}</strong><span>${effect}</span></div></div>`+
   (group&&other?`<div>${relic(other)}<div><small>已装备</small><strong>${items[other][1]}</strong><span>${items[other][2]}</span></div></div>`:'')+
   (active?'<button class="fitMove">'+label+'</button>':'')
  if(active)get('.fitMove').onclick=()=>move(group,index)
  tip.hidden=false
  tip.classList.toggle('active',active)
  const s=stage.getBoundingClientRect(),b=el.getBoundingClientRect()
  let left=b.left-s.left-tip.offsetWidth-12,top=b.top-s.top-4
  if(left<4)left=b.right-s.left+10
  if(left+tip.offsetWidth>s.width-8){
   left=(s.width-tip.offsetWidth)*.5
   top=b.top-s.top-tip.offsetHeight-9
   if(top<4)top=b.bottom-s.top+8
  }
  tip.style.left=Math.floor(left)+'px'
  tip.style.top=Math.max(4,Math.min(top,s.height-tip.offsetHeight-8))+'px'
 }
 function render(note=''){
  clear()
  groups.forEach((buttons,g)=>buttons.forEach((b,i)=>{
   const key=inventory[g][i]
   b.innerHTML=key?relic(key):g?'':'<span>'+parts[i]+'</span>'
   const words=key?parts[items[key][0]]+' · '+items[key][1]+' · '+items[key][2]:(g?'背包空格':'未装备 · '+parts[i])
   b.setAttribute('aria-label',words)
   b.draggable=!!key;b.classList.toggle('fitEmpty',!key)
  }))
  get('.fitWorn').textContent='已穿戴　'+worn.filter(Boolean).length+' / 8'
  get('.fitTitle span').textContent=bag.filter(Boolean).length+' / '+bag.length
  get('.fitReceipt').textContent=note
 }
 function move(g,i,to=-1){
  const key=inventory[g][i]
  if(!key){clear();return}
  const [part,name]=items[key]
  const dest=g?part:to<0?bag.indexOf(null):to
  if(dest<0||(!g&&bag[dest])||(g&&to>=0&&to!==part)){clear();return}
  const removed=inventory[1-g][dest]
  inventory[g][i]=removed
  inventory[1-g][dest]=key
  render((g?'已穿戴　':'已卸下　')+name+(removed?'　·　'+items[removed][1]+' 已入包':''))
  groups[g][i].focus({preventScroll:true})
  tip.hidden=true
 }
 groups.forEach((buttons,g)=>buttons.forEach((b,i)=>{
  b.onpointerenter=e=>{if(e.pointerType==='mouse')show(g,i)}
  b.onpointerleave=()=>{if(!picked)tip.hidden=true}
  b.onfocus=()=>{if(b.matches(':focus-visible'))show(g,i)}
  b.onblur=()=>{if(!picked)tip.hidden=true}
  b.onclick=()=>{
   if(picked&&picked[0]!==g){move(...picked,i);return}
   if(!inventory[g][i]||picked&&picked[0]===g&&picked[1]===i){clear();return}
   clear();picked=[g,i];b.classList.add('carrying')
   show(g,i,true)
  }
  b.ondblclick=e=>{e.preventDefault();move(g,i)}
  b.onkeydown=e=>{
   if(e.key==='Enter'){e.preventDefault();if(!e.repeat)move(g,i);return}
   const cols=getComputedStyle(b.parentElement).gridTemplateColumns.split(' ').length
   const offset={ArrowLeft:-1,ArrowRight:1,ArrowUp:-cols,ArrowDown:cols}[e.key]
   if(offset){e.preventDefault();clear();buttons[i+offset]?.focus()}
  }
  b.ondragstart=e=>{
   const key=inventory[g][i]
   if(!key){e.preventDefault();return}
   clear();dragged=[g,i]
   e.dataTransfer.setData('text/plain',items[key][1])
   b.classList.add('carrying')
   if(g)slots[items[key][0]].classList.add('destination')
   else cells.forEach((el,j)=>el.classList.toggle('destination',!bag[j]))
  }
  b.ondragend=clear
  b.ondragover=e=>{
   if(!dragged)return
   const [src,j]=dragged
   if(src===g?g:!g?items[bag[j]][0]===i:!bag[i])e.preventDefault()
  }
  b.ondrop=e=>{
   if(!dragged)return
   e.preventDefault()
   const [src,j]=dragged
   if(src!==g)move(src,j,i)
   else if(g){[bag[j],bag[i]]=[bag[i],bag[j]];render()}
   else clear()
  }
 }))
 function toggle(i,hide){
  clear()
  panes[i].hidden=hide;get('[data-open="'+i+'"]').hidden=!hide
  stage.classList.toggle('single',panes.some(p=>p.hidden))
  stage.classList.toggle('shut',panes.every(p=>p.hidden))
  ;(hide?get('[data-open="'+i+'"]'):groups[i][0]).focus({preventScroll:true})
 }
 panes.forEach((pane,i)=>{
  get('[data-close="'+i+'"]').onclick=()=>toggle(i,true)
  get('[data-open="'+i+'"]').onclick=()=>toggle(i,false)
 })
 wrap.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();clear()}}
 wrap.onpointerdown=e=>{if(!e.target.closest('button,.fitTip'))clear()}
 wrap.onfocusout=e=>{if(e.relatedTarget&&!wrap.contains(e.relatedTarget))clear()}
 get('.fitNote').onclick=()=>$('#note').focus()
 render()
}

// 远行名册沿用审阅项的稳定 ID。地区、城镇和检索页共享同一份票与批注。
const realmBook=archiveData.realm
const guildRun=inventory.filter(t=>t.id.startsWith('asset-realm-run-'))
const journeySteps=inventory.filter(t=>t.id.startsWith('asset-realm-trip-'))
const lampSteps=inventory.filter(t=>t.id.startsWith('asset-realm-lamp-'))
const waterSteps=inventory.filter(t=>t.id.startsWith('asset-realm-water-'))
const echoSteps=inventory.filter(t=>t.id.startsWith('asset-realm-echo-'))
const realmRoute=t=>[guildRun,echoSteps,waterSteps,lampSteps,journeySteps].find(route=>route.includes(t))
const realmPoint=(kind,i)=>byId.get('asset-realm-'+kind+i)
const realmWorkshop=city=>realmPoint('shop',city)||realmPoint('water-atelier',city)
// 每条路线各自从 met0 起算。两座旧作坊仍用原编号，城内与剧情共用一张票。
const realmRecruits=[
 ['lamp','lia',0,0],['lamp','gaen',10,1],['lamp','nina',25,2],
 ['water','zhousong',15,0],['water','aziz',40,1],
 ['echo','tuoya',8,0],['echo','liucheng',32,1],['echo','duff',20,2]
].map(([route,key,city,index])=>({
 route,key,city,actor:byId.get('person-'+key),met:byId.get('asset-realm-'+route+'-met'+index),
 atelier:route==='lamp'?null:realmWorkshop(city),
 training:route==='echo'?realmPoint('echo-',key):null
})).filter(p=>p.actor&&p.met)
function recruitCards(route,city){
 return realmRecruits.map(({route:chain,city:id,actor:t,met,atelier,training})=>{
  if(city?city.id!==id:chain!==route)return ''
  const card=`<article class="lampCard">
   <a href="${linkTo(t,0)}"><img alt="" src="${t.views[1].asset}"><div><b>${escapeHtml(t.label)}</b><small>${escapeHtml(t.title)}</small></div></a>
   <div><a href="${linkTo(t,3)}">三视图</a><a href="${linkTo(t,4)}">动作</a><a href="${linkTo(met,0)}">招募</a>${training?`<a href="${linkTo(training,0)}">战技</a>`:''}</div>
  </article>`
  if(training&&!city)return `<div class="echoStop">${card}
   <a href="#realm/${id}">${realmBook.cities[id].name}　·　${realmBook.cities[id].districts[3]}　›</a></div>`
  if(!atelier||city)return card
  return `<section class="farAtelier">${card}
   <a href="${linkTo(atelier)}">${assetArt(atelier)}<b>${escapeHtml(atelier.label)}</b>${badged(atelier)}</a>
  </section>`
 }).join('')
}
function echoChapter(){
 if(!echoSteps.length)return ''
 const next=echoSteps.find(t=>!row(t.id).vote)||echoSteps[0]
 return `<section id="echoChapter" aria-label="千里传声">
  <div class="farTags"><h2>千里传声</h2>
   <a class="farContinue" href="${linkTo(next)}">接着看　${done(echoSteps)} / ${echoSteps.length} ›</a>
   <button type="button" id="jumpCity">查找城市 ↓</button></div>
  <div class="echoFilms">${[['film','三城走访'],['skills','战技演示']].map(([k,label])=>{
   const film=realmPoint('echo-',k)
   return `<a href="${linkTo(film,0)}"><span>▶　${label}</span>${badged(film)}</a>`
  }).join('')}</div>
  <div class="lampCast">${recruitCards('echo')}</div>
 </section>`
}
function waterChapter(){
 if(!waterSteps.length)return ''
 const film=byId.get('asset-realm-water-film')
 const next=waterSteps.find(t=>!row(t.id).vote)||waterSteps[0]
 const scenes=waterSteps.filter(t=>t!==film&&!realmRecruits.some(p=>p.met===t||p.atelier===t))
 return `<section id="waterChapter" aria-label="清水入窑">
  <div class="farTags"><h2>清水入窑</h2>
   ${film?`<a href="${linkTo(film,0)}">▶　实机录像</a>`:''}
   <a class="farContinue" href="#${next.id}">接着看　${done(waterSteps)} / ${waterSteps.length} ›</a></div>
  <div class="lampCast">${recruitCards('water')}</div>
  ${scenes.length?`<details class="farScenes"><summary>分步画面　${done(scenes)} / ${scenes.length}</summary>
   <div>${scenes.map(t=>`<a href="${linkTo(t)}">${escapeHtml(t.label)}${badged(t)}</a>`).join('')}</div></details>`:''}
 </section>`
}
const districtLabels=['生活区','住宅','生产区','工坊']
const realmStops=realmBook.cities.map(c=>[
 ...['city','living','home','industry'].map(k=>realmPoint(k,c.id)),realmWorkshop(c.id),
 ...['issue','guild'].flatMap(k=>[0,1].map(n=>realmPoint(k,2*c.id+n))),
 realmPoint('field',c.id),...Array.from({length:20},(_,j)=>realmPoint('npc',20*c.id+j)),
 ...inventory.filter(t=>t.id.startsWith('asset-realm-block-'+c.id+'-'))
])
const realmTown=t=>realmStops.findIndex(items=>items.includes(t))
for(const batch of realmStops)for(const [index,t] of batch.entries()){
 if(index>=30){
  if(t.id.startsWith('asset-realm-block-26-')&&t.views.length>1){
   const names=t.id.includes('-frost-')?['路过','放犬','送橇']:t.id.includes('-lamp-')?['无灯','送灯']:['正午','夜班']
   t.views.forEach((v,i)=>v.name=names[i])
  }
  else if(t.id.startsWith('asset-realm-block-7-roll')&&t.views.length===2)t.views.forEach((v,i)=>v.name=i?'修改后':'修改前')
  else if(t.id.startsWith('asset-realm-block-6-gates-'))t.views.forEach((v,i)=>v.name=i?'修改后':'修改前')
  else if(t.id.startsWith('asset-realm-block-6-relay-')&&t.views.length===4)t.views.forEach((v,i)=>v.name=['路过','本驿快马','长穗粮马','绯帐驮马'][i])
  else if(/^asset-realm-block-31-(?:lamp|lantern)-/.test(t.id)&&t.views.length===3)t.views.forEach((v,i)=>v.name=['未交灯','挂檐灯','装雪橇灯'][i])
  else if(t.id==='asset-realm-block-31-10022-10022')t.views.forEach((v,i)=>v.name=['原正午','原入夜','清晨','夜市'][i])
  else if(t.id.startsWith('asset-realm-block-31-')&&t.views.length===2){
   const names=t.id.includes('-order-')?['封药罐','制灯烛']:/-(?:slope|gates)-/.test(t.id)?['修改前','修改后']:['正午','入夜']
   t.views.forEach((v,i)=>v.name=names[i])
  }
  else if(t.id==='asset-realm-block-30-waxpot')t.views.forEach((v,i)=>v.name=['修改前','修改后'][i])
  else if(t.id.startsWith('asset-realm-block-30-apiary-'))t.views.forEach((v,i)=>v.name=['收板','次日','第三天'][i])
  else if(t.id.startsWith('asset-realm-block-30-tour-canteen-')&&t.views.length===2){
   t.views.forEach((v,i)=>v.name=['早市','赶收摊'][i])
  }
  else if(t.id.startsWith('asset-realm-block-30-')&&t.views.length===2){
   const names=t.id.includes('-branch-')?['铺兽道','装货车']:(t.id.includes('-mill-')||t.id.includes('-gates-'))?['修改前','修改后']:['正午','入夜']
   t.views.forEach((v,i)=>v.name=names[i])
  }
  else if(t.id.startsWith('asset-realm-block-34-orders-'))t.views.forEach((v,i)=>v.name=['路过','交崖草篮','交山果篓'][i])
  else if(t.id.startsWith('asset-realm-block-34-')&&t.views.length===2){
   const names=t.id.includes('-wake-')?['修改前','修改后']:t.id.includes('-mill-')?['扩建前','扩建后']:t.id.includes('-branch-')?['编绳梯','编货篓']:['正午','入夜']
   t.views.forEach((v,i)=>v.name=names[i])
  }
  else if(t.id.startsWith('asset-realm-block-33-orders-'))t.views.forEach((v,i)=>v.name=['路过','送撑杆','送桅索'][i])
  else if(t.id.startsWith('asset-realm-block-33-')&&t.views.length===2){
   const names=t.id.includes('-wake-')?['修改前','修改后']:t.id.includes('-mill-')?['扩建前','扩建后']:t.id.includes('-branch-')?['漂运屋梁','漂运桅杆']:['正午','入夜']
   t.views.forEach((v,i)=>v.name=names[i])
  }
  else if(t.id.startsWith('asset-realm-block-9-')&&t.views.length===2){
   const names=t.id.includes('-worker-')?['试射后','次日上午']:t.id.endsWith('-wind-watch')?['十五点 · 苏尔','十六点 · 格尔']:t.id.endsWith('-closed')?['夜间歇业','次日开门']:t.id.includes('-exchange-')?['交货前','交货后']:t.id.includes('-local-')?['羊铃与围栏','短笛与赛弓']:['白天','夜间']
   t.views.forEach((v,i)=>v.name=names[i])
  }
  else if(t.id.startsWith('asset-realm-block-8-choice-'))t.views.forEach((v,i)=>v.name=['未接夜班','空手搭手',t.id.includes('-choice-0-')?'带羊铃':'带短笛'][i])
  else if(t.id.startsWith('asset-realm-block-8-relief-'))t.views.forEach((v,i)=>v.name=i?'清晨交接后':'夜班')
  else if(t.id.startsWith('asset-realm-block-8-')&&t.views.length===2)t.views.forEach((v,i)=>v.name=i?'夜间':'白天')
  else if(t.id.includes('-quarter-'))t.views.forEach((v,i)=>v.name=['一月','五月','八月','十月'][i])
  else if(t.id.includes('-coach-'))t.views.forEach((v,i)=>v.name=i?'次日十点':'夜车出发前')
  else if(t.id.includes('-handoff-'))t.views.forEach((v,i)=>v.name=i?'办理前':'办理后')
  else if(t.id.startsWith('asset-realm-block-5-impact-'))t.views.forEach((v,i)=>v.name=(t.id.endsWith('-5')?['路过','压成草饼','请哈彦跟车']:['路过','密织靴帮','带吉兰量脚'])[i])
  else if(t.id.includes('-impact-'))t.views.forEach((v,i)=>v.name=(t.id.startsWith('asset-realm-block-6-')?['路过','双马送信','带格特']:['路过','整批缝鞍罩','分做看台雨挡'])[i])
  else if(t.id.includes('-season-'))t.views.forEach((v,i)=>v.name=['一月清晨',t.id.startsWith('asset-realm-block-6-')?'三月春跑':'七月赛会','入夜'][i])
  else if(t.views.length===2)t.views.forEach((v,i)=>v.name=i?'入夜':'晨市')
  continue
 }
 const views=index>0&&index<5?[districtLabels[index-1],"夜景","改造前"]:{
  land:['街面','地图近景','改造前','上批街面'],rooms:['会馆','外地支援','改造前'],
  events:['当地陈列','邻城收货'],residents:['场景像素造型']
 }[t.cat]
 t.views.forEach((v,i)=>{
  if(v.key.startsWith('realm/borough/')){
   if(v.key.includes('before-'))v.name=v.key.includes('night-')?'扩建前夜景':'扩建前'
   else{
    v.name=v.key.includes('night-')?'扩建夜景':'扩建后'
    if(!v.key.includes('night-'))t.updated=i
   }
  }else v.name=v.asset.includes('before-map')?'地图改造前':index===9?'工坊委托':views[i]
 })
}
let farScale='',farRegion='',farQuery='',farPending=false,browsingTown=-1
// 从城内进旧工坊时沿街走，从分镜进时延续剧情的上一项和下一项。
function realmContext(t){
 const city=realmTown(t)
 return waterSteps.includes(t)&&city!==browsingTown?-1:city
}
const openDistricts=new Set()
function districtReview(points,city){
 if(!points.length)return ''
 const categories=new Map()
 for(const t of points){
  if(!categories.has(t.section))categories.set(t.section,[])
  categories.get(t.section).push(t)
 }
 const seal=t=>`<button class="seal" aria-label="勾选通过 ${escapeHtml(t.label)}" data-confirm="${t.id}" aria-pressed="${row(t.id).vote===1}">${icon('check',17)}</button>`
 const tile=t=>`<article class="stop"><a href="${linkTo(t)}">${assetArt(t)}<div><b>${escapeHtml(t.label)}</b>${badged(t)}</div></a>${seal(t)}</article>`
 const routes={
  30:[['tour-hornpath','削哨引鹿'],['tour-axlecart','装轮过磅'],['tour-canteen-scale','车夫晚饭'],['tour-kinridge618-asked','亲友换班'],['gates-living','新旧街口'],['tour-ridge-mapview30','新版街图']],
  34:[['tour-cliff','放梯接人'],['tour-packfruit','装篓上驮'],['tour-vine697-asked','跟访苏雪'],['mill-ladder-mill-after','寄存对照'],['wake-late','夜间交接'],['orders-ivyforest24','次日派工']],
  33:[['tour-beams','拖闸锯梁'],['tour-spars','熬脂放桅'],['tour-cedar665-asked','跟访樊竹'],['tour-tow-boost','筏工搭手'],['mill-mill-after','寄存对照'],['orders-rafting6','次日派工']],
  9:[['tour-whistler','拖动试射'],['tour-longshot','辅助瞄准'],['wind-watch','同窗交班'],['worker-1','追踪伊雅'],['exchange-0','牧笛来货'],['tour-aim0-raw','晾弦换货']],
  8:[['tour-sentinel','挂铃归羊'],['tour-embers','领奏夜舞'],['choice-0-station','三种去法'],['tour-act1pack-client','青弦换货'],['tour-shift-both','两会收货'],['tour-toya-off','夜访托雅']],
  5:[['tour-flour','风磨粮车'],['tour-weft','毡靴量脚'],['impact-5','承运对照'],['tour-mill0-map','带货'],['quarter-10003','四季']],
  6:[['tour-reinlead','牵缰卸粮 ▷'],['relay-match','两会接单'],['gates-49','马厩对照'],['tour-relay-single','本驿快马'],['tour-small-scarf-chart','双轮送餐'],['tour-courier','春跑送信'],['impact-1','承运对照'],['tour-thread48','换鞍'],['season-13','季节']],
  26:[['tour-frosttrail','头犬进林 ▷'],['tour-icecargo','送橇配鞍 ▷'],['tour-dog-move','牵犬'],['tour-small-ice-road','过湖'],['tour-small-ice-made','配鞍'],['frost-guild','三路承运'],['lamp-261','有灯与无灯']],
  7:[['roll0-pair','雨挡收棚'],['roll1-pair','赛旗下架'],['tour-roll0-work','拆棚绳'],['tour-roll1-work','理旗穗'],['tour-ribbon','织旗'],['tour-packs','试用驮水架'],['tour-gallop','公会带货'],['impact-7','承运对照']]
 }[city.id]
 const shortcuts=city.id===31?`<div role="navigation" class="farTags" aria-label="驿口走访入口">
  <a href="#asset-realm-block-31-tour-lamplift/0">送灯北上 ▷</a>
  <a href="#asset-realm-block-31-tour-small-eave-lift/0">檐下挂灯</a>
  <a href="#asset-realm-block-31-lantern-local/0">蜂场早班</a>
  <a href="#asset-realm-block-31-lantern-north/0">霜蹄承运</a></div>
  <div role="navigation" class="farTags" aria-label="坡车走访入口">
  <a href="#asset-realm-block-31-tour-swarmlift/0">收蜂入箱 ▷</a>
  <a href="#asset-realm-block-31-tour-waxbrake/0">送蜡下坡 ▷</a>
  <a href="#asset-realm-block-31-tour-swarm-mapview31/0">坡道街图 ↗</a></div>
  <div role="navigation" class="farTags" aria-label="黄花坡走访入口">
  <a href="#asset-realm-block-31-tour-jar-bench/0">清早封罐 ↗</a>
  <a href="#asset-realm-block-31-tour-small-lantern-night/0">夜访蜂场 ↗</a>
  <a href="#asset-realm-block-31-tour-small-kinbee628-help/0">午后帮工 ↗</a></div>`:routes?`<div role="navigation" class="farTags journeyLinks" aria-label="街区走访入口">${routes.map(([key,title])=>`<a href="${linkTo(byId.get('asset-realm-block-'+city.id+'-'+key))}">${title} ↗</a>`).join('')}</div>`:''
 return `<div class="farTags"><h2>沿街走访</h2><span>${city.scale}　·　${points.filter(t=>t.cat==='land').length+' 条新街'}</span></div>`+shortcuts+
 [...categories].map(([name,batch],i)=>{
  const key=batch[0].id
  const heading=city.id===30?name.split(' · ').slice(1).join(' · '):name.split(' · ').at(-1)
  const image=(i===0&&batch.find(t=>t.id.includes('-mapview')||t.id.endsWith('-hive-plan')))||batch[0]
  return `<details class="borough" data-key="${key}" ${openDistricts.has(key)||(!i&&!openDistricts.size)?'open':''}>
   <summary>${assetArt(image)}<b>${i?heading:({26:"犬哨湾与冰湖",31:"雪橇驿口与夜市",30:"鹿门木作与蜂蜜城",34:"从晒藤坡到鹿门城",33:"从分木闸到藤萝城",1:"从一匹绸到一颗珠",5:"风磨岭与季集",9:"风旗校场与阴坡弦巷",8:"夜哨坡与踏歌坪",6:"双马送信与牧道运水",7:"看台雨挡与终点旗",15:"跟着轮匠走两岸",23:"驼队进城与旧契归档"})[city.id]}</b><small>${done(batch)} / ${batch.length}</small></summary>
   <div class="streetProof">${batch.map(tile).join('')}</div></details>`
 }).join('')
}

function realmIndex(raw=''){
 lastListing=null
 const total=[...new Set(realmStops.flat().concat(guildRun,journeySteps,lampSteps,waterSteps,echoSteps))]
 const city=/^[0-9]+$/.test(raw)?realmBook.cities[+raw]:null
 browsingTown=city?.id??-1
 const link=(t,subtitle='',label=t.label)=>`<a href="${linkTo(t,t.updated&&!row(t.id).note?t.updated:row(t.id).ref)}">${assetArt(t.updated?{...t,views:[t.views[t.updated]]}:t)}<div><b>${escapeHtml(label)}</b>${subtitle?`<small>${escapeHtml(subtitle)}</small>`:''}</div>${badged(t)}</a>`
 const header=`<div class="sectionHead"><h1><a href="${city?'#realm':'#home'}">‹　${city?'诸城远行':'手册'}</a>　${city?city.name:'诸城远行'}</h1><small>${done(city?realmStops[city.id]:total)} / ${city?realmStops[city.id].length:total.length} 项</small></div>`
 if(city){
  const bucket=realmStops[city.id]
  const street=bucket[0],districts=bucket.slice(1,5)
  const [a,b,g,h,field,...residents]=bucket.slice(5,30)
  const member=t=>{
   const r=row(t.id)
   const who=realmBook.people[+t.id.slice('asset-realm-npc'.length)]
   return `<article>${link(t,who.craft===who.job?'':who.craft)}<button class="seal" aria-label="勾选通过 ${t.label}" data-confirm="${t.id}" aria-pressed="${r.vote===1}">${icon('check',17)}</button></article>`
  }
  el.innerHTML=`<section class="far">${header}<div class="farTags"><span>${city.region}　/　${city.scale}　/　${city.goods}</span><a href="#realm/${(city.id+49)%50}">上一城</a><a href="#realm/${(city.id+1)%50}">下一城 →</a></div>
   ${districtReview(bucket.slice(30),city)}
   ${city.id===31?`<div role="navigation" class="farTags journeyLinks" aria-label="鹿门来货">
    <a href="#asset-realm-block-30-tour-spruce0-display/0">林间蜂社 · 花径图 ↗</a>
    <a href="#asset-realm-block-30-tour-small-spruce1-display/0">金露烛会 · 新轮 ↗</a>
    <a href="#asset-realm-block-30-tour-spruce0-pressed/0">炼蜡房 · 压蜡封 ↗</a>
    <a href="#asset-realm-block-30-apiary-0/0">林间蜂社 · 装蜂箱 ↗</a>
    <a href="#asset-realm-block-30-apiary-1/0">金露烛会 · 晾烛 ↗</a>
    <a href="#asset-realm-block-30-waxpot/1">炼蜡房 · 水浴锅 ↗</a></div>`:''}
   <div class="farPlan">
    <div class="farSpot farMarket">${link(street,'商业区 · '+city.goods,'商街 · '+city.landmark)}</div>
    <div class="farSpot farDistricts">${districts.map((t,i)=>link(t,districtLabels[i],city.districts[i])).join('')}</div>
   </div>
   <div class="farTags"><h2>${city.field[0]}</h2><span>${city.field[4]}　·　${city.field[7]} 月起为旺季</span></div>
   <div class="farSpot farChoices">${link(field,city.field.slice(1,4).join(' · '),'工坊委托')}
   <a href="${linkTo(street,1)}"><img alt="" src="${assetPath('realm/map'+city.id+'.webp')}"><div><b>${city.name} · 地图近景</b><small>外城规模　·　${city.scale}　/　对照改造前</small></div></a></div>
   ${recruitCards(null,city)}
   <div class="farTags"><h2>地方事件</h2><span>${escapeHtml(city.issue)}</span></div>
   <div class="farSpot farChoices">${[a,b].map((t,i)=>link(t,realmBook.cities[city.target].name+' · '+city.results[i])).join('')}</div>
   <div class="farOffices">${[g,h].map((guild,i)=>`<section>${link(guild)}<div class="farResidents">${residents.slice(10*i,10*(i+1)).map(member).join('')}</div></section>`).join('')}</div>
   <div class="farTags"><span>货物送往</span><a href="#realm/${city.target}">${realmBook.cities[city.target].name} →</a></div></section>`
  for(const chapter of $$('.borough'))chapter.ontoggle=()=>{
   if(chapter.open)openDistricts.add(chapter.dataset.key)
   else openDistricts.delete(chapter.dataset.key)
  }
  for(const btn of $$('[data-confirm]'))btn.onclick=()=>{
   const t=byId.get(btn.dataset.confirm),r=row(t.id)
   reviews[t.id]={...r,rev:t.rev,stale:false,vote:r.vote===1?0:1}
   save()
   btn.setAttribute('aria-pressed',row(t.id).vote===1)
   btn.previousElementSibling.querySelector('.badge').outerHTML=badged(t)
   const chapter=btn.closest('.borough')
   if(chapter){
    const part=bucket.filter(x=>x.section===t.section)
    chapter.querySelector('summary small').textContent=done(part)+' / '+part.length
   }
   $('.far .sectionHead small').textContent=done(bucket)+' / '+bucket.length+' 项'
  }
  return
 }
 el.innerHTML=`<section class="far">${header}
 <div class="farSpot">${[26,31,30,34,33,9,8,5,6,7,1,15,23].map((i,k)=>`<a href="#realm/${i}"><img src="${assetPath(i===30?'realm/borough/block10017.webp':'realm/borough/block'+[10024,10023,0,10013,10009,10007,10005,10001,13,16,6,7,9][k]+'.webp')}" alt=""><div><b>${realmBook.cities[i].name}　·　${realmBook.cities[i].scale}</b><small>${['犬哨湾与冰湖','坡车与蜡灯夜市','林阶巷与运木坡','晒藤坡与断崖栈道','分木闸与高岸木市','风旗校场与试弓廊','草坡夜哨与领舞','风磨与羊毛集','换马驿与试马坡','织户与赛马场','采珠与换绸','升降机与轮匠','驼商与双印'][k]}　›</small></div></a>`).join('')}</div>
 <a class="farLead" href="${linkTo(guildRun[0],0)}"><img alt="" src="${assetPath('realm/field0.webp')}">
 <div><small>公会接单　·　${done(guildRun)} / ${guildRun.length}</small><h2>一批灯油的去向</h2><span>找熟手、接委托、随单搭运　→</span></div></a>
 <div class="farTags"><a href="${linkTo(guildRun[3])}">查看货源</a><a href="#realm/15">双轮城</a><a href="#realm/23">双印城</a><button id="jumpTowns">按城查阅 ↓</button></div>
 ${echoChapter()}
 ${waterChapter()}
 <div class="farTags"><h2>雪夜航灯</h2><a href="${linkTo(lampSteps[0],0)}">播放招募实录　›</a><a href="${linkTo(lampSteps.find(t=>!row(t.id).vote)||lampSteps[0])}">接着看　${done(lampSteps)} / ${lampSteps.length}</a></div>
 <div class="lampCast">${recruitCards('lamp')}</div>
 <a class="farLead" href="${linkTo(journeySteps[0],0)}"><img alt="" src="${assetPath('realm/city0.webp')}">
 <div><small>实机走访　·　${done(journeySteps)} / ${journeySteps.length}</small><h2>从鸥灯港到银礁城</h2><span>播放实录，逐项查看接单、托付和跨城回访　→</span></div></a>
 <div class="farTags"><a href="#asset-harbor-old-film/0">改造前实录</a><a href="${linkTo(journeySteps.find(t=>!row(t.id).vote)||journeySteps[0])}">继续走访 ›</a></div>
 <div class="farTags"><h2>城市档案</h2><a href="#archive/residents">居民名册</a><a href="#archive/events">地方事件</a></div>
 <div class="findbar"><input type="search" id="farQuery" placeholder="城市、产业、工种、委托或人名" aria-label="检索远行名册"><select id="farRegion" aria-label="地区"><option value="">全部地区</option>${[...new Set(realmBook.cities.map(c=>c.region))].map(region=>opt(region,region,farRegion)).join('')}</select>
 <select id="farScale" aria-label="城市规模"><option value="">全部规模</option>${['国都','省会','大城市','小城市','小城镇'].map(s=>opt(s,s,farScale)).join('')}</select>
 <button id="farPending" aria-pressed="${farPending}">只看未审完</button><button id="farReset">重置</button></div>
 <div id="farResults"></div></section>`
 function list(){
  const word=farQuery.trim()
  const visible=realmBook.cities.filter(c=>(!farScale||farScale===c.scale)&&(!farRegion||farRegion===c.region)&&(!farPending||done(realmStops[c.id])!==realmStops[c.id].length))
  $('#farResults').innerHTML=visible.map(c=>{
   const items=realmStops[c.id],hits=word?items.filter(t=>t.label.includes(word)||(t.id.startsWith('asset-realm-npc')&&realmBook.people[+t.id.slice('asset-realm-npc'.length)].craft.includes(word))):[]
   if(word&&!hits.length&&![c.scale,c.region,c.name,c.goods,c.landmark,c.issue,...c.field.slice(0,6)].some(s=>s.includes(word)))return ''
   return `<article><a href="#realm/${c.id}"><img src="${assetPath('realm/city'+c.id+'.webp')}" loading="lazy" alt=""><div><span>${c.scale}　·　${c.goods}</span><b>${c.name}<small>${done(items)} / ${items.length}</small></b><small>${c.region}　·　${c.field[0]}</small><progress max="${items.length}" value="${done(items)}"></progress></div></a>
    ${hits.slice(0,4).map(t=>`<a class="farHit" href="${linkTo(t)}">${escapeHtml(t.label)}　›</a>`).join('')}</article>`
  }).join('')||'<p class="empty">没有匹配的城市</p>'
 }
 const jump=$('#jumpCity')
 if(jump)jump.onclick=()=>{$('#farQuery').focus();$('#farQuery').scrollIntoView({block:'center'})}
 $('#farQuery').value=farQuery
 $('#farQuery').oninput=e=>{farQuery=e.target.value;list()}
 $('#jumpTowns').onclick=()=>{$('#farQuery').focus();$('#farQuery').scrollIntoView({block:'center'})}
 $('#farScale').onchange=e=>{farScale=e.target.value;list()}
 $('#farRegion').onchange=e=>{farRegion=e.target.value;list()}
 $('#farPending').onclick=e=>{farPending=!farPending;e.currentTarget.setAttribute('aria-pressed',farPending);list()}
 $('#farReset').onclick=()=>{farRegion=farScale=farQuery='';farPending=false;realmIndex()}
 list()
}
function realmTrail(t){
 const i=realmContext(t),bar=document.createElement('div')
 bar.className='folioSteps cityVisits'
 bar.setAttribute('role','navigation')
 bar.setAttribute('aria-label','诸城远行')
 let related=""
 const trail=i<0?realmRoute(t):t.id.startsWith('asset-realm-block-')?
  realmStops[i].filter(x=>x.section===t.section):realmStops[i].slice(0,10)
 const tag=x=>`<a href="${linkTo(x)}" ${x===t?'aria-current="page"':''}>${escapeHtml(x.label.replace(/^.*? · /,s=>x.cat==='rooms'?'' :s))}</a>`
 if(t.id.startsWith('asset-realm-npc')){
  const person=realmBook.people[+t.id.slice('asset-realm-npc'.length)]
  const peer=realmPoint('npc',person.kin)
  const native=realmRecruits.find(p=>person.id===20*p.city+1)
  if(native)related=`<a href="${linkTo(native.actor,0)}">立绘与动作</a><a href="${linkTo(native.met,0)}">招募</a>
   ${native.atelier?`<a href="${linkTo(native.atelier)}">工坊</a>`:''}`
  trail.splice(1,trail.length-1,realmPoint('guild',person.guild),t,peer)
 }else{
  const owner=realmRecruits.find(p=>p.met===t||p.atelier===t||p.training===t)
  if(owner)related=(i<0?`<a href="#realm/${owner.city}">${realmBook.cities[owner.city].name}</a>`:'')+
   `<a href="${linkTo(owner.actor,0)}">${owner.actor.label} · 档案</a>`+
   (owner.atelier===t?`<a href="${linkTo(owner.met)}">招募</a>`:'')
 }
 if(i===5){
  for(const [branch,id] of [109,114].entries()){
   const resident=realmPoint('npc',id),shift=byId.get('asset-realm-block-5-coach-'+branch)
   if(t===resident||t===shift)trail.splice(trail.indexOf(t)+1,0,t===resident?shift:resident)
  }
 }
 bar.innerHTML='<a href="#realm">十区</a>'+(i<0?'':`<a href="#realm/${i}">${realmBook.cities[i].name}</a>`)+related+trail.map(tag).join('')
 $('.left .imageTop').before(bar)
 const active=bar.querySelector('[aria-current]')
 if(active)bar.scrollLeft=active.offsetLeft-(bar.clientWidth-active.clientWidth)/2
}

// 街面只列入口，室内跟随本宅楼梯；同一人的工作地和住处共用一个审点。
const qBook=archiveData.qixia,qAsset=key=>byId.get('asset-qcity-'+key)
const qFilms=['hearthcake','teafeast','stairs','trade','walk'].map(qAsset)
const qShots=inventory.filter(t=>t.id.startsWith('asset-qcity-play-'))
const qFood=key=>qShots.filter(t=>t.id.startsWith('asset-qcity-play-'+key))
const qCake=qFood('cake-'),qTea=qFood('small-teapot-')
const qNeighbors=qShots.filter(t=>/^asset-qcity-play-(oven|spring|first-tea)-/.test(t.id))
const qDough=qFood('dough-'),qFull=qFood('small-full-')
const qFishFilms=['fishpot','fishdock','fishwalk'].map(qAsset)
const qCatch=qFood('tide-'),qRescue=qFood('small-bare-'),qStreetWalk=qFood('fishway-'),qOldFish=qFood('fish-')
const qLegacy=qShots.filter(t=>![qCatch,qRescue,qStreetWalk,qOldFish,qCake,qTea,qNeighbors,qDough,qFull].some(group=>group.includes(t)))
const qTour=[qFishFilms[0],...qCatch,qFishFilms[1],...qRescue,qFishFilms[2],...qStreetWalk,...qOldFish,qFilms[0],...qCake,qFilms[1],...qTea,...qNeighbors,...qDough,...qFull,...qFilms.slice(2),...qLegacy]
const qDoors=qBook.names.map((_,j)=>qAsset('door'+j))
const qBase=[],qLane=[]
for(const [i,entries] of qBook.fronts.entries())for(const base of entries){
 for(const j of qBook.floors[base]){qBase[j]=base;qLane[j]=i}
}
const qCitizens=qBook.people.map(([home],k)=>{
 const t=qAsset('person'+k)
 t.views.forEach((v,j)=>v.name=(home>=0?['像素形象','住所','当班地','捎话','次日指路']:['像素形象','街景',...(k===106?['占炉','排满','交货后']:['送麦芽','加炉','到茶楼'])])[j])
 if(k===84||k===86)t.views.forEach((v,j)=>v.name=['像素形象','街景',...(k===84?['留鱼','空筐','还筐']:['卸鱼','挑罐','送汤'])][j])
 return t
})
const qLocals=qBook.streets.map((_,i)=>qCitizens.filter((p,k)=>{
 const [home,job]=qBook.people[k]
 return (home>=0?qLane[home]:-job-1)===i
}))
const qBlocks=qBook.fronts.map((entries,i)=>{
 const street=qAsset('street'+i)
 street.views.forEach((v,k)=>v.name=['日间','傍晚','改造前',...(i===6?['祁满还筐','庄银送汤']:['新蜜上架'])][k])
 return [street,...entries.flatMap(j=>qBook.floors[j].map(n=>qDoors[n])),...qLocals[i]]
})
for(const t of [...qShots,...qDoors])if(t.views.length>1){
 const tideViews={30:['留鱼','空筐','午潮','添货'],31:['香料','分羹','补鱼','封罐'],34:['收汤','无汤','冰镇'],51:['冰鲜鱼','鱼羹']}[qDoors.indexOf(t)]
 if(tideViews){
  t.views.forEach((v,i)=>v.name=['原店',...tideViews][i])
  continue
 }
 if([qDoors[68],qDoors[26]].includes(t)){
  t.views.forEach((v,i)=>v.name=['原店','交蜜前','售出','取礼','两单同台','复访',...(t===qDoors[68]?['预订','腾炉','再烤','加炉']:['送麦芽'])][i])
  continue
 }
 if(t.views[1].key.startsWith('realm/borough/')){
  t.views.forEach((v,i)=>v.name=['店内','交货前','交货后','次日'][i])
  continue
 }
 t.views[0].name='当前'
 t.views[1].name='改造前'
}
const qShops=Object.keys(qBook.counters).map(Number)
const qResidents=qBook.people.filter(([home])=>home>=0).length
const qSummary=qBook.streets.length+' 条街　·　'+qBook.fronts.flat().length+' 处入口　·　'+qDoors.length+' 间室内　·　'+qResidents+' 名住户与 '+(qCitizens.length-qResidents)+' 名行人'
const qMembers=j=>qCitizens.filter((p,k)=>qBook.homes.includes(qBase[j])?qBook.people[k][0]===qBase[j]:qBook.people[k][1]===j)
const qShort=t=>t.label.split(' · ').pop()
const qLink=(t,label)=>`<a href="${linkTo(t)}">${escapeHtml(label)}</a>`
function qixiaTrail(t){
 const block=qBlocks.findIndex(items=>items.includes(t))
 const bar=document.createElement('nav')
 bar.className='folioSteps cityVisits'
 bar.setAttribute('aria-label','栖霞城')
 const person=qCitizens.indexOf(t),door=qDoors.indexOf(t)
 let links=block<0?qTour:qBlocks[block].filter(item=>item.cat!=='residents')
 if(person>=0){
  const [home,work]=qBook.people[person]
  links=home>=0?[t,...qBook.floors[home].map(j=>qDoors[j]),qDoors[work]]:[t,qBlocks[block][0]]
 }
 bar.innerHTML='<a href="#qixia">栖霞城</a>'+(block<0?'':'<a href="#qixia/'+block+'">'+qBook.streets[block][0]+'</a>')+links.map(x=>`<a href="${linkTo(x)}" ${t===x?'aria-current="page"':''}>${escapeHtml(x.cat==='land'?x.label.split(' · ')[0]:x.cat==='residents'?x.label:qShort(x))}</a>`).join('')
 $('.left .imageTop').before(bar)
 const target=bar.querySelector('[aria-current]')
 if(target)bar.scrollLeft=target.offsetLeft-(bar.clientWidth-target.clientWidth)/2
 if(door<0)return
 const base=qBase[door],floors=qBook.floors[base],shop=qBook.counters[door]
 const line=(title,parts)=>parts.length?`<div><small>${title}</small>${parts.join('')}</div>`:''
 const family=qBook.homes.includes(base)
 let html=floors.length>1?line('同宅',floors.map((j,k)=>qLink(qDoors[j],(k+1)+' 层 · '+qBook.names[j].split('·').pop()))):''
 html+=line(family?'同住':'当班',qMembers(door).map(p=>qLink(p,p.label.split(' · ')[0])))
 if(shop){
  const sources=new Set(),outlets=new Set()
  for(const [,needs,product] of shop.offers)for(const j of qShops){
   if(j===door)continue
   for(const [,other,goods] of qBook.counters[j].offers){
    if(goods&&needs.includes(goods))sources.add(j)
    if(product&&other.includes(product))outlets.add(j)
   }
  }
  const places=ids=>Array.from(ids,j=>qLink(qDoors[j],qBook.names[j]))
  if(door===68||door===26){
   const other=door===68?26:68
   html+=line('新蜜',[qLink(byId.get('asset-realm-block-31-lantern-local'),'蜂蜜城'),qLink(qFilms[Number(door===26)],'供货录像 ▷')])
   html+=line('次晨',[qLink(qDoors[other],qBook.names[other])])
  }
  html+=line('货源',places(sources))+line('去向',places(outlets))
  if([30,31,34,51].includes(door)){
   html+=line('熟客',[qLink(qCitizens[84],'祁满'),qLink(qCitizens[86],'庄银')])
   html+=line('鱼市',qFishFilms.map((f,i)=>qLink(f,['换鱼 ▷','卖羹 ▷','沿街 ▷'][i])))
  }
  if(door===68)html+=line('熟客',[qLink(qCitizens[106],'池平'),qLink(qCitizens[107],'周酥'),qLink(qDough[0],'早市走访')])
  if(door===26)html+=line('送货',[qLink(qCitizens[107],'周酥')])
  const sales=shop.offers.map(([verb,needs,product,minutes])=>{
   const when={'给池平面包':'09:05–10:55'}[verb]
   const flow=when?'　'+when:needs.length&&product?'　'+needs.join('＋')+' → '+product:''
   return `<p>${escapeHtml(verb+flow)}　·　${minutes} 分钟</p>`
  }).join('')
  html+=`<details><summary>本店业务　${shop.hours}</summary>${sales}${(shop.news||[]).map(s=>'<p>'+escapeHtml(s)+'</p>').join('')}</details>`
 }
 if(html)$('.reader aside .features').insertAdjacentHTML('afterend','<div class="qLinks">'+html+'</div>')
}
const auditGroups=[
 ['归队簿 · 这趟谁穿着甲','查林地驱兽的五人回执，比较莉娅上阵时和回城后选的两式。另一次派遣中罗恩穿甲出门，回来再把甲交给米娅。',['returnkit-ledger', 'returnkit-ron', 'returnkit-lia', 'returnkit-profile', 'returnkit-archive', 'returnkit-vest', 'returnkit-bow', 'returnkit-armor', 'returnkit-soup', 'returnkit-both', 'returnkit-second', 'returnkit-tuoya']],
 ['河谷 · 出发前的整备','去雾松口前，给候补的莉娅换一式终结技。对照取消与应用后的名单，核对同行人、绷带和出发方式。',['kittrip-leader', 'kittrip-lia', 'kittrip-gear', 'kittrip-back', 'kittrip-skills', 'kittrip-choose', 'kittrip-cancel', 'kittrip-applied', 'kittrip-dispatch', 'kittrip-sent']],
 ['谁在公会 · 出勤与归队','米娅出门送汤，这时谁可以换招？从伙伴名册切到远征，等交班再看。另两份旧档分别由塞拉和伊芙守夜。',['watch-soup', 'watch-skills', 'watch-free', 'watch-home', 'watch-shift', 'watch-gear', 'watch-lamp', 'watch-eve', 'watch-room']],
 ['随队整备 · 离线字库','跟随伊芙和莉娅打开出发名单。切换常规与小窗大字，核对标记、实物武器和终结技。再看两套字样和 Windows 程序中读回的两队。',['letter-ready','letter-open','letter-faces','letter-windows']],
 ['余纹 · 两趟白班之间','跟着余纹走完五天，核对钱庄到账、工资缺口和白班时间。再读旧约，查迟到、满额与月结后的两种余额。',['loom-meet', 'loom-one', 'loom-details', 'loom-two', 'loom-five', 'loom-done', 'loom-full', 'loom-promise', 'loom-honor', 'loom-late', 'loom-plate', 'loom-fullbank', 'loom-last', 'loom-short', 'loom-funded', 'loom-receipt']],
 ['鸣盾 · 出赛换招与护盾','从中桥换招回到罗恩本人，再对照旧赛果、雾松口和六人试炼。重点看谁被救护、哪一击消耗护盾，以及什么时候能反击。',['ward-pair', 'ward-rule', 'ward-mark', 'ward-both', 'ward-draft', 'ward-return', 'ward-ready', 'ward-win', 'ward-give', 'ward-block', 'ward-heal', 'ward-hit', 'ward-shield', 'ward-counter']],
 ['赛季复查 · 工资与上场选择','比较两本账。多人公会怎样发齐当月工资，冠军公会为何还欠 8 金。中间再看西墙失利和只换一招的东坡对照。',['bill-gap', 'bill-fund', 'bill-paid', 'bill-debt', 'bill-lose', 'bill-roster', 'bill-single', 'bill-win', 'bill-origin', 'bill-owe', 'bill-pay']],
 ['公会大战 · 出赛整备与留守','从同一份五月存档出发，比较两条培养路线。核对谁穿皮甲、谁留守、第一轮用了哪招，再回大厅看两种结局。',['cup-scout', 'cup-notes', 'cup-pair', 'cup-route', 'cup-keeper', 'cup-skill', 'cup-lost', 'cup-desk', 'cup-record', 'cup-basic', 'cup-advance', 'cup-semi', 'cup-final', 'cup-cup', 'cup-old', 'cup-miss']],
 ['栖霞花绸 · 留版与换珠','接着五月的交班档跑一趟栖霞。从同一早晨选留版或换珠，核对到账时刻，再看打烊和现货怎样改变订单。',['silk-market', 'silk-ordinary', 'silk-yu', 'silk-plate', 'silk-fast', 'silk-second', 'silk-pearl', 'silk-exchange', 'silk-bank', 'silk-paid', 'silk-late', 'silk-closing', 'silk-stock', 'silk-keep']],
 ['两队同图 · 河港与飞蹄城','同一份五月档。米娅在南桥等候时，切回河谷选北桥，再到远行图看伊芙和罗恩还要走多久。',['duo-door', 'duo-dock', 'duo-offer', 'duo-sail', 'duo-alert', 'duo-bridge', 'duo-north', 'duo-moving', 'duo-return', 'duo-arrive', 'duo-paid', 'duo-log']],
 ['河港白班 · 预排与结账','二月预排，三月出发。沿塞拉的两张药铺收条核对分账，再试撤回、晚到和工资不足。',['booking-minute', 'booking-future', 'booking-next', 'booking-schedule', 'booking-saved', 'booking-edit', 'booking-revoked', 'booking-due', 'booking-verify', 'booking-breakdown', 'booking-confirm', 'booking-posted', 'booking-accounts', 'booking-edge', 'booking-late', 'booking-short']],
 ['诸城回礼 · 早班与寄存','同一份辔绳，试早班当面领、正午回原处和街上代收。再到鸥灯港核对六城七份回礼。',['gift-settled', 'gift-wait', 'gift-early', 'gift-early-after', 'gift-loft', 'gift-loft-after', 'gift-street', 'gift-noon', 'gift-saddle', 'gift-honey', 'gift-honey-after', 'gift-stag', 'gift-mixed', 'gift-map', 'gift-all', 'gift-received']],
 ['河谷出勤 · 随队整备','从伊芙同行切到五人报名。跟着莉娅走过月结、归队和换招，对照手中武器与个人实领。',['duty-party', 'duty-manifest', 'duty-roster', 'duty-away', 'duty-arts', 'duty-bench', 'duty-home', 'duty-switch']],
 ['地区伙伴 · 从签约到回城','从旧档接回八位伙伴，核对两式与装备。对照莉娅从旧桥、林地回城后买绷带前后的钱袋。',['region-bench', 'region-bridge', 'region-lia', 'region-lia-arts', 'region-gaen', 'region-gaen-arts', 'region-nina', 'region-nina-arts', 'region-zhousong', 'region-zhousong-arts', 'region-aziz', 'region-aziz-arts', 'region-tuoya', 'region-tuoya-arts', 'region-liucheng', 'region-liucheng-arts', 'region-duff', 'region-duff-arts', 'region-lia-3', 'region-lia-0', 'region-lia-4', 'region-upgrade', 'region-return', 'region-pocket', 'region-beren']],
 ['同一位伙伴 · 从整备到签收','同一份公会进度。先看塞拉的入口，再跟罗恩去旧桥。最后对照林地巡防中的双星与飞刃。',['link-sera', 'link-ron', 'link-gear', 'link-skills', 'link-ultimate', 'link-order', 'link-map', 'link-joined', 'link-deploy', 'link-battle', 'link-pay', 'link-journal', 'link-chart', 'link-back', 'link-report', 'link-mark', 'link-chain', 'link-trained']],
 ['上轮 · 交还与入账','东鱼市不必等人。临时守位交还后继续作战。远征回款计入当月履约。',['soup','resume','books','year']],
 ['旧版对照与待复查项','旧版飞蹄城同一柜台的早班与正午，现可对照「诸城回礼」。再看委托和结算，哪些信息适合收进详情？',['relay-morning','relay-noon','guild-default','outcome']],
 ['地区同伴 · 终结技','每人两招。同帧切换前后版本，听出手和命中。固定触发的战场片段，仍缺专属动作原画。',inventory.filter(t=>t.id.startsWith('asset-audit-finish-')).map(t=>t.id.slice('asset-audit-'.length))],
 ['居民动作','常规画质下停在面包炉前。两段实录均按每秒 24 帧采集。',['gait4','gait5','pace4','pace5']],
 ['接单与出发','对照同一公会的地图、委托与名册。每张图可切换常规窗口和小窗大字。',['overview','tasks','nearby','map','members','squads']],
 ['六人交战','普通试演六个任务各三路，默认自动赢下十七路。这里用旧桥夺药核对守位与交还。',['deploy','order','return','manual']],
 ['经营与存档','核对哪些决定应该由公会作出，哪些日常可以交给伙伴。',['policy','shop','research','month','archive']]
]
const auditItems=auditGroups.flatMap(([, ,keys])=>keys.map(k=>byId.get('asset-audit-'+k)))
for(const t of auditItems){
 const key=t.id.slice('asset-audit-'.length)
 const names=key==='letter-windows'?['读档前','继续出勤']:
  key==='letter-faces'?['正文','标题']:
  key==='link-sera'?['当前','小窗大字','改动前']:key.startsWith('finish-')?['当前','改动前','命中画面']:key==='soup'?['当前','已舍弃的等待方案']:['books','year'].includes(key)?['当前','改动前','小窗大字']:['常规','小窗大字']
 if(t.views.length>1)t.views.forEach((v,i)=>v.name=names[i])
}
function auditFront(tile,head){
 const groups=auditGroups.map(([title,note,keys],i)=>{
  const content=`<p>${escapeHtml(note)}</p><div class="qGrid">${keys.map(k=>tile(byId.get('asset-audit-'+k))).join('')}</div>`
  return i<2?`<section><h2>${title}</h2>${content}</section>`:`<details class="qSteps"><summary>${title}　<small>${keys.length} 项</small></summary>${content}</details>`
 })
 el.innerHTML=`<section class="qBook auditFront">${head}
 <div class="qTitle"><p>从接单到回城</p><a href="valley.html#start">开场选角 ↗</a><a href="valley.html">水磨镇至雾松口 ↗</a><a href="hall.html">试用三款大厅 ↗</a><a href="#qixia">栖霞城</a><a href="#realm">诸城远行</a><a href="#cast">人物</a><a href="#listen">声音</a></div>
 ${groups[0]}
 <div class="qLinks"><small>实机录像</small>${qLink(byId.get('asset-audit-finish-lia-pierce'),'终结技对比 ▷')}${qFishFilms.map((t,i)=>qLink(t,['给船工 ▷','送饭馆 ▷','街上送货 ▷'][i])).join('')}</div>
 ${groups.slice(1).join('')}
 </section>`
}

function qixiaIndex(raw){
 lastListing=null
 const i=/^\d+$/.test(raw)&&Number(raw)<qBlocks.length?Number(raw):-1
 const all=[...qTour,...qBlocks.flat()],bucket=raw==='audit'?auditItems:i<0?all:qBlocks[i]
 const counter=()=>done(bucket)+' / '+bucket.length+' 项'
 const head=`<div class="sectionHead"><h1><a href="${i<0?'#home':'#qixia'}">‹　${i<0?'手册':'栖霞城'}</a>　${raw==='audit'?'游玩复查':i<0?'栖霞城':qBook.streets[i][0]}</h1><small>${counter()}</small></div>`
 const tile=(t,title=t.label,subtitle='')=>`<article class="qt ${t.cat}"><a href="${linkTo(t)}">${assetArt(t)}<div><b>${escapeHtml(title)}</b>${subtitle?`<small>${escapeHtml(subtitle)}</small>`:''}${badged(t)}</div></a><button class="seal" aria-label="勾选通过 ${escapeHtml(t.label)}" data-confirm="${t.id}" aria-pressed="${row(t.id).vote===1}">${icon('check',17)}</button></article>`
 if(raw==='audit'){
  auditFront(tile,head)
  bind()
  return
 }
 const streets=qBook.streets
 const density=j=>{
  const fronts=qBook.fronts[j],rooms=fronts.reduce((n,k)=>n+qBook.floors[k].length,0)
  const crowd=qLocals[j].filter(t=>qBook.people[qCitizens.indexOf(t)][0]>=0).length
  return [fronts.length+' 处入口',rooms+' 间室内',crowd?crowd+' 位住户':'',fronts.filter(k=>qBook.counters[k]).length?fronts.filter(k=>qBook.counters[k]).length+' 家店':'' ].filter(Boolean).join(' · ')
 }
 if(i<0){
  const xy=qBook.coords.map(([x,y])=>[x*2.25+39,y*2.05+32])
  const pin=(id,[x,y])=>`<a href="#qixia/${id}" class="qPin" style="left:${100*x/690}%;top:${100*y/530}%;--progress:${100*done(qBlocks[id])/qBlocks[id].length}%" title="${density(id)}"><b>${streets[id][0]}</b><span>${done(qBlocks[id])} / ${qBlocks[id].length}</span></a>`
  const edges=qBook.roads.flatMap((row,id)=>row.filter(n=>n>id).map(n=>`M${xy[id]}L${xy[n]}`)).join(' ')
  const steps=(title,items)=>`<details class="qSteps"><summary>${title}　<small>${items.length} 图</small></summary><div class="qGrid">${items.map(t=>tile(t)).join('')}</div></details>`
  const tradeAt=qLegacy.indexOf(qAsset('play-market'))
  el.innerHTML=`<section class="qBook">${head}
  <div class="qTitle"><p>${qSummary}</p><a href="#realm">远行诸城 ↗</a></div>
  <div class="qSpread"><div class="qMap"><svg viewBox="0 0 690 530" preserveAspectRatio="none" aria-hidden="true">
  <defs><pattern id="qs" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M0 0H32V32" fill="none" stroke="#dac28d" opacity=".12"/></pattern></defs>
  <rect width="690" height="530" fill="url(#qs)"/>
  <path id="qWater" d="M-20 244 Q95 279 151 345 T305 378 Q332 349 337 297 T440 245 Q555 219 701 217 M318 375 C460 430 500 333 704 390" stroke="#225264" stroke-width="50" fill="none"/>
  <use href="#qWater" style="opacity:.64" transform="translate(0 7)"/>
  <path d="${edges}" stroke="#162227" stroke-width="11" fill="none"/><path d="${edges}" stroke="#ac9463" stroke-width="3" fill="none"/>
  </svg>${xy.map((point,index)=>pin(index,point)).join('')}</div>
  <div class="qFilmList"><h2>实机走访</h2>${[...qFishFilms,...qFilms].map(t=>tile(t)).join('')}</div></div>
  ${steps('东鱼市 · 合锅留给船工',qCatch)}${steps('东鱼市 · 买空再补鱼，现羹送饭馆',qRescue)}
  ${steps('东鱼市 · 跟着扁担走',qStreetWalk)}${steps('东鱼市 · 改造前',qOldFish)}
  ${steps('曲水坊早市 · 让出烤位',qDough)}${steps('曲水坊早市 · 两炉排满',qFull)}
  ${steps('烤蜜饼换果茶',qCake)}${steps('煮蜜茶换面包',qTea)}${steps('方荞与曾桥 · 连供两日',qNeighbors)}
  ${steps('登楼寻人',qLegacy.slice(0,tradeAt))}${steps('买茧与交绸',qLegacy.slice(tradeAt))}
  <div class="qTitle"><h2>沿街走访</h2><input type="search" id="qFind" placeholder="街名、店名、人名、工种、货物" aria-label="搜索栖霞城"></div>
  <div class="qTabs"></div><div class="qGrid" id="qGrid"></div></section>`
  const choices=[['街区',[]],['住宅',qBook.homes],['楼上',qBase.flatMap((base,j)=>base===j?[]:[j])],['商铺与工坊',qShops]]
  let mode=0
  $('.qTabs').innerHTML=choices.map(([title,items],k)=>`<button data-mode="${k}" aria-pressed="${k===mode}">${title} ${items.length||streets.length}</button>`).join('')
  const display=()=>{
   const key=$('#qFind').value.trim()
   const items=mode?choices[mode][1].map(n=>qDoors[n]):all
   const results=key?items.filter(t=>[t.label,t.rule,JSON.stringify(qBook.counters[qDoors.indexOf(t)]?.offers)].join(' ').includes(key)):items
   $('#qGrid').innerHTML=(key||mode)?(results.map(t=>tile(t,t.label,qBook.counters[qDoors.indexOf(t)]?.hours)).join('')||'<p>没有符合的门牌或人物</p>'):qBlocks.map(([street],j)=>`<a class="qCover" href="#qixia/${j}">${assetArt(street)}<b>${street.label}</b><small>${density(j)}</small></a>`).join('')
   bind()
  }
  for(const b of $$('.qTabs button'))b.onclick=()=>{
   mode=Number(b.dataset.mode)
   for(const btn of $$('.qTabs button'))btn.setAttribute('aria-pressed',btn===b)
   display()
  }
  $('#qFind').oninput=display
  display()
 }else{
  const street=bucket[0],entries=qBook.fronts[i],locals=qLocals[i]
  const border=qBook.roads[i].filter(n=>n>=0).map(n=>`<a href="#qixia/${n}">${streets[n][0]} →</a>`).join('')
  const population=locals.filter(t=>qBook.people[qCitizens.indexOf(t)][0]>=0)
  const commuting=qCitizens.filter((p,k)=>qLane[qBook.people[k][1]]===i&&!locals.includes(p))
  const group=(title,people)=>people.length?`<h2>${title}　<small>${people.length}</small></h2><div class="qGrid">${people.map(t=>tile(t)).join('')}</div>`:''
  const houses=entries.filter(j=>qBook.homes.includes(j))
  const workplaces=entries.filter(j=>!houses.includes(j))
  const shop=j=>{
   const data=qBook.counters[j]
   const info=data?data.hours+'　'+data.offers.map(v=>v[0]).join(' · '):qMembers(j).map(t=>t.label.split(' · ')[0]).join(' · ')
   return tile(qDoors[j],qBook.names[j],info)
  }
  const household=j=>{
   const rooms=qBook.floors[j]
   const family=qMembers(j).map(t=>qLink(t,t.label.split(' · ')[0])).join('')
   const floors=rooms.map((n,k)=>tile(qDoors[n],(k+1)+' 层 · '+qBook.names[n].split('·').pop(),qDoors[n].views.length>1?'含改造前对照':'')).join('')
   return `<section class="qHome"><h3>${qBook.names[j]}　<small>${rooms.length} 层</small></h3><div class="qLinks">${family}</div><div class="qBlocks">${floors}</div></section>`
  }
  el.innerHTML=`<section class="qBook">${head}<div class="qTitle"><p>${streets[i][1]}　/　${density(i)}</p>${border}</div>
   <div class="qBlocks">${tile(street,street.label,'日间 · 傍晚 · 改造前')}${workplaces.map(shop).join('')}</div>
   ${houses.length?'<h2>住宅与楼层</h2><div class="qHouses">'+houses.map(household).join('')+'</div>':''}
   ${group('常住',population)}${group('赶集与过路',locals.filter(t=>!population.includes(t)))}${group('从别街来当班 · 计入住处',commuting)}</section>`
  bind()
 }
 function bind(){
  for(const btn of $$('.qBook [data-confirm]'))btn.onclick=()=>{
   const t=byId.get(btn.dataset.confirm),r=row(t.id)
   reviews[t.id]={...r,rev:t.rev,stale:false,vote:r.vote===1?0:1}
   save()
   for(const b of $$('.qBook [data-confirm="'+t.id+'"]')){
    b.setAttribute('aria-pressed',row(t.id).vote===1)
    b.previousElementSibling.querySelector('.badge').outerHTML=badged(t)
   }
   $('.qBook .sectionHead small').textContent=counter()
   $$('.qPin span').forEach((el,j)=>{el.textContent=done(qBlocks[j])+' / '+qBlocks[j].length;el.parentElement.style.setProperty('--progress',100*done(qBlocks[j])/qBlocks[j].length+'%')})
  }
 }
}
