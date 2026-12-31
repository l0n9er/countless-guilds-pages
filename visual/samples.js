'use strict'
const pic=(src,alt='',cls='')=>`<img src="${src}" alt="${alt}" class="${cls}" draggable="false">`
const face=id=>pic(id==='hurt'?'art/hurt.png':('j:jori j:ron j:dale j:lina j:mia j:leith j:noah j:sera j:eve'.split(' ').includes('j:'+id)?'../g2/schools/'+id+'.webp':'../g2/'+id+'.png'))
function relic(key) {
 const [name,x,y,w,h,W,H]=RELICS[key]
 return `<i class="relic" aria-hidden="true" style="background-image:url(../g2/${name});background-position:${x/(W-w)*100}% ${y/(H-h)*100}%;background-size:${W/w*100}% ${H/h*100}%"></i>`
}
const lab=(a,b='',c='')=>`<div class="lab ${c}">${a}${b?`<div class="legend">${b}</div>`:''}</div>`
const frame=(html,bg,cls='')=>`<div class="stagebox ${cls}" style="background-image:url(../${bg})">${html}</div>`
const chips=keys=>`<div class="chips">${keys.map(k=>'<span>'+k+'</span>').join('')}</div>`
const grades=['普通','精制','卓越','传世']
const classes=['盾剑士','猎弓手','医师','契印师','索刃手']
const jobData=[['鸢盾','猎弓','药箱','双页契书','绳钩短刃'],classes]
const slotData=[['远弦弓','cap','scale','mantle','breeches','shoe','band','amberpin'],['主武器','头饰','护甲','披风','下装','靴子','指环','饰品']]
function itemGrid(keys,names,cl=''){
 return `<div class="itemgrid ${cl}" style="--cols:${keys.length===8?4:keys.length}">${keys.map((k,i)=>`<div><div class="object">${relic(k)}${cl==='rarity'?`<span>${'◆'.repeat(i+1)}</span>`:''}</div><b>${names[i]}</b></div>`).join('')}</div>`
}
function rank(){
 return `<div class="ranks">${'EDCBAS'.split('').map((g,i)=>`<span style="background-position:${(i%3)*50}% ${i<3?0:100}%">${g}</span>`).join('')}</div>`
}
function swatches(sw=colors){
 return `<div class="swatches">${sw.map(([name,hex,job])=>`<div><i style="background:#${hex}"></i><strong>${name}</strong><code>#${hex}</code><small>${job}</small></div>`).join('')}</div>`
}
const gameControls=(style='',label='接取委托')=>`<div class="controlsample ${style}"><span class="csTitle">${icon('crest',24)}逆风护航</span><span class="csPick">${icon('check',18)} 一队</span><span class="csMain">${label}</span></div>`
const oldColors=[['炭灰','191D22','经营底板'],['暖橙','D89C65','经营强调'],['墨青','163033','整备底板'],['铜绿','9BD5BB','整备选中'],['战场蓝','11242F','战斗面板'],['薄荷','8BE4C4','甲组'],['晴蓝','8CD3FF','乙组'],['麦金','FFD18C','丙组']]
const sourceOf=({kind,asset,key})=>key?asset:kind==='sheet'?asset:kind==='img'?'../'+asset:kind==='local'?'art/'+asset:kind==='portrait'?'../g2/'+asset+'.png':kind==='clip'?'../g3/'+asset+'.mp4':kind==='movie'?'../'+asset+'.mp4':''
const houseData={suyi:['苏仪','苍桐','星盘台','astral','月牙簪 · 星图 · 黄铜环'],rou:['绮萝','千梭','染坊','dyer','黄头巾 · 右肩辫 · 靛蓝布'],bo:['柏川','白鹭','盐仓码头','salt','翻边帽 · 白鬓 · 绳钩']}
function contrast(a,b){
 function Y(h){return (h.match(/../g)||[]).map(k=>parseInt(k,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((s,c,i)=>s+c*[.2126,.7152,.0722][i],0)}
 const l=[Y(a),Y(b)].sort((x,y)=>y-x)
 return ((l[0]+.05)/(l[1]+.05)).toFixed(2)
}
const pairs=[['正文','F1EBDC','163033'],['次要文字','B5C6BD','163033'],['确认','273830','E7CA92'],['危险','FF977D','11242F'],['选中','9BD5BB','163033'],['暖纸','273830','F1EBDC']]
const simFilters=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<filter id="protan"><feColorMatrix type="matrix" values="0.152286 1.052583 -0.204868 0 0 0.114503 0.786281 0.099216 0 0 -0.003882 -0.048116 1.051998 0 0 0 0 0 1 0"/></filter>
<filter id="deutan"><feColorMatrix type="matrix" values="0.367322 0.860646 -0.227968 0 0 0.280085 0.672501 0.047413 0 0 -0.011820 0.042940 0.968881 0 0 0 0 0 1 0"/></filter></defs></svg>`
const statuses=[['warn','危险','FF977D'],['heal','治疗','98E6A6'],['crest','护盾','8CD3FF'],['focus','锁定','F3D2AD'],['time','冷却','B5C6BD'],['lock','未解锁','D8DFE0']]
function statusSheet(key){
 if(key==='ratio')return lab(`<div class="ratios">${pairs.map(([label,f,b])=>`<div><span style="color:#${f};background:#${b}">${label}</span><code>${contrast(f,b)} ∶ 1</code></div>`).join('')}</div>`,'按 sRGB 相对亮度计算 · 仅限不透明纯色组合')
 return lab(simFilters+`<div class="access ${key}">${statuses.map(([ic,n,c])=>`<div style="color:#${c}">${[24,32,48].map(w=>icon(ic,w)).join('')}<span>${n}</span></div>`).join('')}</div>`,'24 / 32 / 48 px　·　色觉模拟只作辅助检查')
}
function typeSample(a){
 return lab(`<div class="typography ${a}"><div class="typeHero">${face('rian')}<div><h2>芮安</h2><span>医师　·　救护</span></div><strong>Lv. 10</strong></div>
 <div class="stats">${['力量','敏捷','体质','智力','感知','魅力'].map((v,i)=>`<span>${v} <b>${[9,12,14,23,18,16][i]}</b></span>`).join('')}</div><div class="luck">幸运　7</div>
 <div class="skillRow">${relic('heal')}<strong>白芷</strong><button data-act="skill" aria-expanded="${a==='skill'}">技能详情</button></div>
 <div class="skillDetail" ${a==='skill'?'':'hidden'}>${chips(['治疗','护盾'])}</div></div>`,'排版样张 · 数值仅示意')
}
function drawView(v,t){
 const {kind:k,asset:a,name}=v,src=sourceOf(v)
 if(k==='img'||k==='local'||k==='portrait')return `<button class="picture ${k==='portrait'||['turn.png','g4/nico-cast.png','blue.png'].includes(a)?'cutout':''}" data-act="zoom" aria-label="查看${name}高清图">${pic(src,name)}</button>`
 if(k==='clip'||k==='movie'){
  const clip=k==='clip', count=a==='shield'?27:35,hit=a==='shield'?12:13
  return `<video class="film" src="${src}" controls muted playsinline preload="auto" ${clip?'poster="../g3/'+a+'.webp"':''} aria-label="${name}"></video>${clip?`<div class="transport"><button data-frame="-1">前一帧</button><button data-frame="${hit}">命中帧</button><button data-frame="+1">后一帧</button><button data-act="slow">慢放</button><output>— / ${count}</output></div>`:''}`
 }
 if(k==='sprite')return `<div class="walk" data-id="${a}"><div>${pic('../'+(houseData[a]?'':'g2/')+a+'.png')}<div class="floor"><canvas width="128" height="128" aria-label="角色动作"></canvas></div></div></div><div class="transport moves">${['待机','走','跑','出手','受击','交互'].map((x,i)=>`<button data-track="${i}">${x}</button>`).join('')}<button data-act="direction">转向</button><button data-act="freeze">暂停</button><button data-act="step">逐帧</button><output></output></div>`
 if(k==='palette')return lab(swatches(a==='old'?oldColors:colors)+(a==='old'?'':gameControls(a)),a==='old'?'经营、整备与战斗现有用色':'青绿标选择，浅金标主操作',a)
 if(k==='shape')return a==='forms'?lab(`<div class="forms">${[['猎弓','物件'],['heal','招式'],['talent','交汇'],['interrupt','打断']].map(([key,word])=>`<div><div>${relic(key)}</div>${word}</div>`).join('')}</div>`,'切角方框　·　圆框　·　菱形　·　锐角动势'):lab(`<div class="lines">${['分隔','焦点','行进','危险','发力'].map(n=>`<div><i></i>${n}</div>`).join('')}</div>`,'轮廓线随物体转折，功能线不进入材质纹理')
 if(k==='guide')return frame(`<svg class="overlay" viewBox="0 0 800 450" fill="none" stroke="#ffe6a1" stroke-width="2"><path d="M0 150H800M0 300H800M267 0V450M533 0V450" stroke-dasharray="6 7" opacity=".7"/><path d="M36 310Q300 230 460 242T760 271" stroke-width="18" opacity=".33"/><circle cx="526" cy="195" r="52"/><path d="M565 155 627 90h92"/></svg><strong class="maptag" style="left:75%;top:12%">入口</strong>`,'finalpic-staff.webp')
 if(k==='expression'){
  const cast=a==='cast'?[['beren','贝伦'],['freya','芙蕾'],['rian','芮安'],['erin','艾琳'],['dale','戴尔'],['jori','乔里']]:[['nico','常态'],['hurt','逆境']]
  return lab(`<div class="faces ${a}">${cast.map(([id,label])=>`<div>${face(id)}<span>${label}</span></div>`).join('')}</div>`)
 }
 if(k==='house'){
  const [who,guild,room,id,detail]=houseData[a]
  return `<div class="house">${pic('../new-'+id+'.webp',room+'外景')}${pic('../new-'+id+'-work.webp',room+'内景')}${pic('../'+a+'.png',who)}<div><b>${guild}公会 · ${who}</b><span>${detail}</span></div></div>`
 }
 if(k==='items')return lab(a==='rank'?rank():a==='jobs'?itemGrid(...jobData):a==='slots'?itemGrid(...slotData):itemGrid(Array(4).fill('远弦弓'),grades,'rarity'),{jobs:'武器与工具优先于职业色',slots:'固定八部位 · 图标按实物取形',tier:'同一把远弦弓 · 刻痕与边框为候选样式',rank:'成员评级只显示字母'}[a])
 if(k==='map'){
  const focus=a==='focus'
  return frame(`<svg viewBox="0 0 800 450" class="overlay"><path stroke="#10242b" stroke-width="10" fill="none" d="M86 345 Q130 233 260 280T520 278L655 200"/><path fill="none" stroke="#bffff0" stroke-width="5" stroke-dasharray="11 6" d="M86 345 Q130 233 260 280T520 278L655 200"/></svg><strong class="maptag" style="left:9%;top:72%">${focus?'妮可 · 一队':'西岸 · 3 队'}</strong><strong class="maptag" style="left:64%;top:33%">${icon('crest',18)} 栖霞城</strong><strong class="maptag danger" style="left:48%;top:63%">${icon('warn',18)} 遭遇</strong>${focus?'':'<strong class="maptag" style="left:27%;top:14%">北门 · 4 队</strong>'}`,'new-qixia.webp','map '+a)
 }
 if(k==='buttons')return lab(`<div class="buttons">${['常态','悬停','当前选择','键盘焦点','已锁定','主操作'].map((s,i)=>`<span>${i===2?icon('check',17):i===4?icon('lock',17):''}${s}</span>`).join('')}</div>`,'状态样张 · 选中与焦点可以并存')
 if(k==='type')return typeSample(a)
 if(k==='access')return statusSheet(a)
 if(k==='transition')return frame(`<div class="win ${a}">${face('nico')}<div><h3>妮可</h3>猎弓手 · 狙击</div></div><button data-act="window">重播开合</button>`,'new-astral-work.webp','trans')
 if(k==='bench')return frame(a==='far'?'':`<div class="benchRing"></div><strong class="maptag" style="left:30%;top:28%">${icon(a==='near'?'focus':'check',19)} ${a==='near'?'校准星盘':'已交付'}</strong>`,'new-astral-work.webp','bench '+a)
 if(k==='states')return lab(`<div class="stateDemo ${a}"><div>${face('jori')}<b>乔里</b><span>${icon('focus',18)} 震撞锁定</span></div><div>${face('leith')}<b>莱特</b><span>${icon('crest',18)} 护盾</span></div><div>${relic('heal')}<b>白芷</b><span>${icon('time',18)} 冷却 2.4 s</span></div></div>`,'准星标目标，盾形标防护，扇形标剩余时间')
 if(k==='reward')return frame(`<div class="drop ${a}"><div class="shaft"></div>${relic('远弦弓')}<strong>远弦弓　◆◆◆◆</strong></div><button data-act="reward">重播拾取</button>`,'g4/reel/bridge-0-18.webp','trans loot')
 if(k==='brand')return lab(`<div class="brandset ${a}">${a==='all'?pic('art/guild_signature.svg','手书标题'):''}<div>${[80,48,32,24].map(x=>`<img src="../tower.svg" alt="灯塔" width="${x}">`).join('')}${pic('art/lantern_pennant.svg','旗帜')}</div></div>`,a==='all'?'原手书字标　／　灯塔与钥匙':'80 · 48 · 32 · 24 px　／　入口旗记')
 if(k==='identity')return lab(`<div class="sizeTest">${face('nico')}<div>${face('nico')}<i class="tiny"></i></div></div>`,'角色原画　／　战斗头像　／　场景动作首帧')
 if(k==='tokens')return frame(gameControls(a==='gear'?'paper':'ink',a==='battle'?'继续战斗':'接取委托'),({hall:'new-salt-work.webp',gear:'new-dyer-work.webp',battle:'g4/reel/escort-1-1.webp'})[a],'tokens')
 if(k==='gate')return lab(`<div class="gate">${['身份与侧别','轮廓与材质','入口与遮挡','小窗与大字','去色与锁定','落脚与命中','镜头与减弱','来源与版本'].map((s,i)=>`<span>${icon(chapters[i][1],24)}${s}</span>`).join('')}</div>`,'交付检查范围 · 每批保留相同机位的可比样本')
 throw Error(k)
}
