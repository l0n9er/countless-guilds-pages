'use strict'
// 角色以项目的稳定编号为键，每人独立审阅。草案与有图者不共用进度。
const castTabs=Object.entries(personnel.groups)
const peopleTopics=personnel.profiles.map((p,num)=>{
 const t={id:'person-'+p.key,label:p.name,title:p.title,section:personnel.groups[p.group],rule:p.anchors,
  source:p.name,views:p.views,person:p,num,name:'人物档案'}
 byId.set(t.id,t)
 return t
})
const painted=peopleTopics.filter(t=>t.person.group!=='draft')
const drafts=peopleTopics.filter(t=>t.person.group==='draft')
const allItems=[...readingOrder,...peopleTopics]
const castSets=[['有画稿',painted],['文字草案',drafts]]
const bookSets=volumes.map(v=>[v.title,v.items]).concat(castSets)
let castGroup='all',castQuery=''
function castItems(){
 const word=castQuery.trim().toLowerCase()
 return peopleTopics.filter(t=>(castGroup==='all'||t.person.group===castGroup)&&(!word||
 [t.label,t.title,t.rule,t.person.key,t.section,...t.person.facts.flat()].some(s=>s.toLowerCase().includes(word))))
}
function castGrid(){
 const matches=castItems()
 $('.castResults').innerHTML=castTabs.map(([key,label])=>{
  const list=matches.filter(t=>t.person.group===key)
  if(!list.length)return ''
  return `<section><div class="castTitle"><h2>${label}</h2><small>${list.length} 人</small></div><div class="facesGrid ${key==='draft'?'draftList':''}">${list.map(t=>{
   const p=t.person
   return `<a class="personTile ${key}" href="${linkTo(t)}">${key==='draft'?'':`<div><img src="${p.views[0].asset}" loading="lazy" alt="${p.name}"></div>`}<div class="captionRow"><strong>${p.name}</strong>${badged(t)}</div><small>${t.title}</small></a>`
  }).join('')}</div></section>`
 }).join('')||'<div class="empty">这组中没有匹配的角色</div>'
}
function castIndex(group){
 castGroup=castTabs.some(([k])=>k===group)?group:'all'
 el.innerHTML=`<div class="sectionHead castHead"><h1>人物档案</h1><a class="textLink" href="#archive/residents">各地居民 1,000 人 ↗</a><small>已审　${done(painted)} / ${painted.length} 人　·　草案 ${done(drafts)} / ${drafts.length}</small>
 <input type="search" id="castQuery" maxlength="50" placeholder="姓名、职业、特征" aria-label="查找人物"></div>
 <div class="castNav">${[['all','全部'],...castTabs].map(([k,name])=>`<a href="#cast${k==='all'?'':'/'+k}" aria-current="${castGroup===k?'page':'false'}">${name}</a>`).join('')}</div><div class="castResults"></div>`
 $('#castQuery').value=castQuery
 $('#castQuery').oninput=e=>{castQuery=e.target.value;castGrid()}
 castGrid()
}
function personInfo(t){
 const p=t.person
 return `<div class="byline">${t.section}　/　${p.key}</div><h2>${p.name}</h2><div class="jobline">${p.title}</div>
 <p class="features">${p.anchors}</p>
 <details class="check"><summary>${p.group==='draft'?'草案设定':p.views.some(v=>v.name==='发动动作')?'人物设定与战技':'人物设定'}</summary>
 <p>${p.story}</p><dl class="facts">${p.facts.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></details>`
}
function personSample(v,t){
 const p=t.person
 if(v.kind==='draft')return `<div class="lab seed"><small>文字草案　 /　 尚无画稿</small><h2>${p.name}</h2><p>${p.story}</p><blockquote>「${p.facts.find(a=>a[0]==='台词')[1]}」</blockquote></div>`
 if(v.kind==='sprite')return `<div class="walk profileWalk"><div>${pic(p.views[0].asset,t.label)}<div class="floor"><canvas width="128" height="128" aria-label="${t.label}的场景动作"></canvas></div></div></div><div class="transport moves">${moveLabels.map((x,i)=>`<button data-track="${i}">${x}</button>`).join('')}<button data-act="direction">转向</button><button data-act="freeze">暂停</button><button data-act="step">逐帧</button><output></output></div>`
 return `<button class="picture cutout" data-act="zoom" aria-label="放大${p.name}${v.name}">${pic(v.asset,p.name+' · '+v.name)}</button>`
}
function castSummary(){
 return castSets.map(([label,list])=>label+' '+done(list)+' / '+list.length).join('　·　')
}
function peoplePrint(){
 return castTabs.map(([k,label])=>`<section><h2>人物档案　/　${label}</h2>${peopleTopics.filter(t=>t.person.group===k).map(t=>{
  const r=row(t.id)
  return `<article><h3>${t.label}　·　${t.title}　/　${gradesUI[r.vote]}</h3><p>${t.rule}　·　${t.person.story}</p><p>${t.person.facts.map(([k,v])=>k+'　'+v).join('　 /　 ')}</p>${hasReview(r)?`<blockquote>${escapeHtml(referenceText(t,r))}<br>${escapeHtml(r.note)}</blockquote>`:''}</article>`
 }).join('')}</section>`).join('')
}
