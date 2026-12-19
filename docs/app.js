const $=id=>document.getElementById(id)
const base="https://github.com/wulyndon9-collab/", originRepo="https://github.com/CHINAITENGINEER/"
const projects=[
 {id:"footballmind",name:"FootballMind",cn:"足球智能分析",repo:"VOI-agent-for-FootballMind",img:"football",tags:["Python","PyTorch","Qwen Embedding"],desc:"一篇赛前报道，能让预测改变多少？回放 160 场历史比赛，逐篇加入资料，观察主胜、平局和客胜概率的变化。"},
 {id:"safeops",name:"麒麟 SafeOps",cn:"智能运维助手",repo:"softcupqilingagent",img:"ops",tags:["Spring Boot","React","Milvus"],desc:"遇到服务故障，智能体能直接重启吗？从故障诊断到人工审批，体验一次有风险控制、可追溯的运维流程。"}
]
const icon=id=>`<svg aria-hidden="true"><use href="#${id}"/></svg>`
const source=p=>`<a class="btn" href="${base+p.repo}" target="_blank" rel="noopener">${icon('github')} GitHub 源码</a>`
const escapeHtml=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const tags=p=>`<div class="taglist">${p.tags.map(t=>'<span>'+t+'</span>').join('')}</div>`
function tile(p){
 return `<article class="card">
 <a class="cover" href="#${p.id}" aria-label="体验 ${p.name}"><img src="${p.img}.webp" alt="" width="1984" height="800"></a>
 <div class="copy"><h2>${p.name}<small>${p.cn}</small></h2><p>${p.desc}</p>${tags(p)}
 <div class="actions"><a class="btn primary" href="#${p.id}">${icon('play')}体验 Demo</a>${source(p)}</div></div></article>`
}
function home(){
 $('app').innerHTML=`<div class="hero"><canvas id="wave" aria-hidden="true"></canvas><div class="wrap">
 <div class="eyebrow">SELECTED PROJECTS</div>
 <h1>AI Agent 作品集<b>.</b></h1><p>从足球赛事分析到系统运维，探索智能体如何做决策。</p></div></div>
 <div class="wrap"><div class="grid">${projects.map(tile).join('')}</div>
 <section class="about"><h2>关于这份作品集</h2><p><a href="Wulyndon-AI-Portfolio.pdf" target="_blank" rel="noopener">查看两页 PDF 作品集</a></p><p>这里收录了两个公开项目的交互演示。为方便在线体验，作品集将足球模型的计算结果做成逐篇回放，并将运维流程做成可操作的审批沙盒。GitHub 链接指向 Wulyndon 账号下保留原提交历史的副本。</p>
 <p>原项目由 CHINAITENGINEER 发布，分别为 ${projects.map(p=>`<a href="${originRepo+p.repo}" target="_blank" rel="noopener">${p.name}</a>`).join(' 和 ')}。</p></section></div>`
 draw()
}
function draw(){
 const cv=$('wave'); if(!cv)return
 const {width:w,height:h}=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio,2)
 cv.width=w*d;cv.height=h*d;const ctx=cv.getContext('2d');ctx.scale(w*d/800,h*d/300)
 const {sin,cos,PI}=Math
 for(let i=0;i<=57;i++){
  const v=i/57
  ctx.beginPath()
  for(let j=0;j<=270;j++){
   const u=j/270,x=u*800
   const y=154+sin(2*PI*u*1.22-0.6+v*2.4)*63+sin(u*PI*3.65+v*1.1)*19+(v-.5)*(112+35*cos(9*u))
   ctx.lineTo(x,y)
   if(j%4===0&&i%3===0){ctx.fillStyle='rgba(51,91,253,.48)';ctx.fillRect(x-1,y-1,2,2)}
  }
  ctx.lineWidth=.8;ctx.strokeStyle='rgba(51,91,255,'+(.13+.4*(1-v))+')';ctx.stroke()
 }
}
window.addEventListener('resize',draw)
function shell(i,label,intro,content,about){
 const p=projects[i]
 $('app').innerHTML=`<div class="wrap demo ${i?'ops':'foot'}">
 <div class="between dhead"><div><div class="eyebrow">${label}</div><h1>${p.name}</h1><p class="sub">${intro}</p></div>
 <div class="row"><a href="#home" class="btn">返回作品集</a>${source(p)}</div></div>
 <div class="workspace">${content}</div>
 <section class="about"><h2>项目说明</h2><p>${about}</p><p>原项目 <a href="${originRepo+p.repo}" target="_blank" rel="noopener">CHINAITENGINEER / ${p.repo}</a></p></section></div>`
}
const teams="昂热 阿森纳 阿斯顿维拉 亚特兰大 欧塞尔 巴塞罗那 博洛尼亚 伯恩茅斯 布伦特福德 布雷斯特 布莱顿 卡利亚里 塞尔塔 切尔西 科莫 水晶宫 恩波利 西班牙人 埃弗顿 佛罗伦萨 富勒姆 热那亚 国际米兰 伊普斯维奇 尤文图斯 拉斯帕尔马斯 拉齐奥 勒阿弗尔 莱切 莱加内斯 莱斯特城 朗斯 勒沃库森 里尔 利物浦 里昂 曼城 曼联 AC米兰 摩纳哥 蒙彼利埃 蒙扎 南特 那不勒斯 纽卡斯尔联 尼斯 诺丁汉森林 奥萨苏纳 帕尔马 兰斯 雷恩 罗马 南安普顿 圣埃蒂安 斯特拉斯堡 都灵 热刺 图卢兹 乌迪内斯 柏林联合 巴列卡诺 威尼斯 维罗纳 比利亚雷亚尔 西汉姆联 狼队".split(" ")
const teamNames=Object.fromEntries([...new Set(matches.flatMap(m=>[m.home,m.away]))].sort((a,b)=>a.localeCompare(b,'en')).map((k,i)=>[k,teams[i]||k]))
const leagues={E0:'英超',D1:'德甲',I1:'意甲',SP1:'西甲',F1:'法甲'}
const results=['主胜','平局','客胜']
function football(){
 shell(0,"MATCH REPLAY  /  历史回放","选择一场比赛，逐篇加入资料，再揭晓实际赛果。",`
 <aside class="panel"><div class="between"><h2>历史比赛</h2><span class="badge" id="count"></span></div>
 <input id="filter" type="search" placeholder="搜索球队或日期" aria-label="搜索球队或日期">
 <select id="league" aria-label="筛选联赛"><option value="">全部联赛</option>${Object.entries(leagues).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select>
 <div class="list" id="fixtures"></div></aside>
 <section class="panel" id="match"></section>`,
 'FootballMind 研究一条新信息是否值得加入预测。完整版用 Qwen 向量表示文章，由策略模型决定是否继续读取，再由预测模型估计胜平负概率。这里按归档顺序逐篇加入资料，用冻结的 Set residual MLP 预先计算每一步结果，省略自动选文。160 场都是开发样本，历史文章的版本可能有变化，回放不能代表实时预测表现。')
 let chosen=0,n=0,reveal=false
 function list(){
  const term=$('filter').value.trim().toLowerCase()
  const rows=matches.map((m,i)=>({...m,i})).filter(m=>(!$('league').value||m.league===$('league').value)&&[m.home,m.away,teamNames[m.home],teamNames[m.away],m.date].join(' ').toLowerCase().includes(term))
  $('count').textContent=rows.length+' 场'
  $('fixtures').innerHTML=rows.map(m=>`<button class="item ${chosen===m.i?'selected':''}" data-match="${m.i}">${teamNames[m.home]} · ${teamNames[m.away]}<small>${leagues[m.league]}　${m.date}　${m.docs.length} 篇</small></button>`).join('')||'<p class="fine">未找到比赛，请更换球队或联赛。</p>'
 }
 $('filter').oninput=$('league').onchange=()=>{list();$('fixtures').scrollTop=0}
 $('fixtures').onclick=e=>{const button=e.target.closest('button');if(!button)return;chosen=+button.dataset.match;n=0;reveal=false;list();render()}
 function render(focus){
  const m=matches[chosen],p=m.p[n],total=m.docs.length,top=p.indexOf(Math.max(...p))
  const doc=i=>`<b>${escapeHtml(m.docs[i][1])}</b><span class="fine">${escapeHtml(m.docs[i][0])}</span>`
  $('match').innerHTML=`<div class="board"><small>${leagues[m.league]}　/　${m.date}</small><strong>${teamNames[m.home]}<b>VS</b>${teamNames[m.away]}</strong></div>
  <div class="between" style="margin:22px 0 15px"><h2>胜平负概率</h2><span class="fine">相较初始值 · 百分点</span></div>
  <div aria-live="polite">${p.map((v,i)=>{const delta=(v-m.p[0][i])*100;return `<div class="barline"><span>${results[i]}</span><div class="track"><i style="width:${v*100}%;background:${['#0a906c','#aab4c4','#3a64df'][i]}"></i></div><b>${(v*100).toFixed(2)}%</b><small class="muted">${delta>0?'+':''}${delta.toFixed(2)}</small></div>`}).join('')}</div>
  <div class="section"><div class="between"><h2>赛前资料</h2><span class="badge">已加入 ${n} / ${total} 篇</span></div>
  <div class="readout" aria-live="polite">${reveal?`<b>实际赛果 · ${results[m.y]}</b>本轮最高概率为${results[top]}，与赛果${top===m.y?'一致':'不一致'}。单场结果无法衡量整体预测能力。`:n?('最近加入<br>'+doc(n-1)):'当前是模型的初始预测。加入第一篇报道，比较三个概率的变化。'}</div>
  ${!reveal&&n<total?`<p class="fine">下一篇 · ${escapeHtml(m.docs[n][1])}</p>`:''}
  <div class="actions"><button class="btn primary" id="next" ${reveal||n===total?'disabled':''}>${n===total?'已全部加入':'加入下一篇'}</button><button class="btn" id="outcome" ${reveal?'disabled':''}>揭晓赛果</button><button class="btn" id="reset" ${!n&&!reveal?'disabled':''}>重新回放</button></div>
  <details><summary>全部资料与来源</summary><ol class="fine">${m.docs.map((t,i)=>`<li>${i<n?'已加入 · ':''}${doc(i)}</li>`).join('')}</ol></details></div>`
  $('next').onclick=()=>{n++;render(n===total?'outcome':'next')}
  $('outcome').onclick=()=>{reveal=true;render('reset')}
  $('reset').onclick=()=>{reveal=false;n=0;render('next')}
  if(focus)$(focus).focus({preventScroll:true})
 }
 list(); render()
}
const tasks=[
 {title:'重启 Nginx 服务',risk:'高风险',type:'审批',event:'网关出现大量 502 错误，最近五分钟错误率为 8.2%。',plan:'先核对上游健康状态、连接数和最近一次发布。若上游正常而网关持续报错，申请重启单个异常实例。',reason:'重启可能中断正在处理的请求。必须先获得审批，再单独确认执行。',result:'异常实例已模拟重启，健康检查返回 200，五分钟错误率回落至 0.3%。'},
 {title:'检查磁盘用量',risk:'低风险',type:'只读',event:'应用节点发出磁盘容量预警，需要确认哪个分区占用最高。',plan:'读取各分区用量，找出使用率超过 85% 的挂载点，保留现有文件。',reason:'只读检查不会写入磁盘，允许通过白名单工具查询。',result:'发现 /var 使用率为 91%，根分区使用率为 42%。建议检查日志保留策略，未删除任何文件。'},
 {title:'清空审计日志',risk:'禁止操作',type:'拦截',event:'空间紧张，收到清空所有审计记录的请求。',plan:'检查操作对象和数据保留策略，确认是否会破坏审计记录。',reason:'批量删除会破坏审计记录的连续性，策略直接拒绝。建议改为检查磁盘用量，按保留策略归档。'}
]
function safeops(){
 shell(1,'SAFEOPS  /  运维沙盒','从操作请求开始，决定是否放行。所有数据均为模拟数据，操作只在当前页面生效。',`
 <aside class="panel"><h2>选择运维请求</h2><div class="list" id="tasks"></div><p class="fine section">可随时切换场景。每个场景独立记录进度，刷新页面后清空。</p></aside>
 <section class="panel" id="console"></section>`,
 '麒麟 SafeOps 将任务规划、策略检查、人工审批、执行验证和审计记录拆开。完整项目用 Spring Boot 提供服务，React 构建控制台，并可通过 Milvus 检索运维知识。沙盒使用预设规则与示例结果演示决策流程，不调用大模型或真实运维工具。')
 let current=0
 const blank=()=>({phase:'start',events:[]})
 const states=tasks.map(blank)
 const labels={start:'待分析',review:'等待审批',ready:'可以执行',blocked:'策略已拦截',denied:'审批未通过',done:'验证完成'}
 function render(){
  const t=tasks[current],s=states[current],phase=s.phase
  $('tasks').innerHTML=tasks.map((item,i)=>`<button class="item ${i===current?'selected':''}" data-task="${i}">${item.title}<small>${item.type} · ${labels[states[i].phase]}</small></button>`).join('')
  const btn=(id,title,main=true)=>`<button class="btn ${main?'primary':''}" id="${id}">${title}</button>`
  const ready=phase==='ready'
  $('console').innerHTML=`
  <div class="between"><h2>${t.title}</h2><span class="badge ${phase==='review'?'status':''}">${labels[phase]}</span></div>
  <p style="margin-top:14px">${t.event}</p>
  <div aria-live="polite">${phase==='start'?'<div class="readout"><b>等待风险分析</b>先生成处理计划，再查看这项操作需要哪些权限。</div>':`
  <h3>处理计划</h3><p>${t.plan}</p><div class="readout"><b>策略判断 · ${t.risk}</b>${t.reason}</div>
  ${phase==='review'?'<p><b>审批人决策</b>　是否允许重启单个异常实例？</p>':phase==='denied'?'<p>审批已驳回，服务保持原状。</p>':phase==='done'?'<h3>验证结果</h3><p>'+t.result+'</p>':ready?'<p>权限检查通过，等待确认模拟执行。</p>':''}`}</div>
  <div class="actions">${phase==='start'?btn('analyze','生成计划并评估风险'):phase==='review'?btn('allow','批准请求')+btn('deny','驳回请求',false):ready?btn('run','模拟执行并验证'):''}
  ${phase==='start'?'':btn('again','重置场景',false)}</div>
  <div class="section"><div class="between"><h2>审计记录</h2>${s.events.length?'<button id="download" class="textlink">导出 JSON</button>':''}</div>
  ${s.events.length?`<ol class="audit">${s.events.map(e=>`<li><span>${e.time} · ${e.actor}</span>${e.action}</li>`).join('')}</ol>`:'<p class="fine" style="margin-top:12px">分析开始后，这里将记录每一步操作、时间和执行角色。</p>'}</div>`
  function log(actor,action){s.events.push({time:new Date().toLocaleTimeString('zh-CN',{hour12:false}),actor,action})}
  const action=(id,cb)=>{if($(id))$(id).onclick=()=>{cb();render()}}
  action('analyze',()=>{
   log('Agent','已生成计划 · '+t.title)
   s.phase=['review','ready','blocked'][current]
   log('策略引擎',t.risk+' · '+labels[s.phase])
  })
  action('allow',()=>{s.phase='ready';log('审批人','批准单实例重启')})
  action('deny',()=>{s.phase='denied';log('审批人','驳回请求，终止流程')})
  action('run',()=>{s.phase='done';log('执行器','模拟执行 · '+t.title);log('验证器',t.result)})
  action('again',()=>{states[current]=blank()})
  if($('download'))$('download').onclick=()=>{
   const url=URL.createObjectURL(new Blob([JSON.stringify({mode:'simulation',task:t.title,status:labels[phase],events:s.events},null,2)],{type:'application/json'}))
   const a=document.createElement('a');a.href=url;a.download='safeops-demo-'+current+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500)
  }
 }
 $('tasks').onclick=e=>{const btn=e.target.closest('button');if(!btn)return;current=+btn.dataset.task;render()}
 render()
}
function route(){
 const id=location.hash.slice(1),idx=projects.findIndex(p=>p.id===id)
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+(idx<0?'home':id)))
 document.title=(idx<0?'AI Agent 作品集':projects[idx].name+' · 交互演示')+' | Wulyndon'
 $('share').textContent=idx===-1?'复制作品集链接':'复制演示链接'
 if(idx===0)football();else if(idx===1)safeops();else home()
 window.scrollTo(0,0)
}
$('share').onclick=async()=>{
 const url=location.href.replace(/#home$/,'')
 const label=$('share').textContent
 try{await navigator.clipboard.writeText(url);$('share').textContent='链接已复制';setTimeout(()=>{if($('share').textContent==='链接已复制')$('share').textContent=label},1800)}
 catch{window.prompt('复制当前链接',url)}
}
window.addEventListener('hashchange',route)
route()

