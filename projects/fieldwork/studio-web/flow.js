// One company record owns its sources, editorial defaults and daily queue.
function localDay(d=new Date()){
 return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
}
function sourceCards(o){
 const r=o?.research;
 if(!r)return [];
 const pages=(r.pages||[]).map(p=>({id:'link:'+p.url,brand:o.name,url:p.url,title:p.title||p.headline,text:p.description||p.headline||p.title,platform:'Website'}));
 return [...pages,...o.posts.filter(p=>p.collectedFromLink)]
}
function preparedDraft(o,p,day,channel){
 const text=p.text||p.title;
 const about=/\/about(?:[-/]|$)/i.test(p.url);
 const body=text.replace(/([a-z])([A-Z][a-z])/g,'$1 $2').replace(/\s+([.,!?])/g,'$1').trim();
 const call=about?'Our story':o.cta?.replace(/\s*(?:->|→|↗)$/,'').trim();
 const lines=[body,o.message!==text?o.message:'',call?call+' → '+p.url:p.url].filter(Boolean);
 return {id:crypto.randomUUID(),brand:o.name,created_at:new Date().toISOString(),caption:[...new Set(lines)].join('\n\n'),status:'draft_needs_review',mode:'caption',media:[],channel,planned_date:day,research_basis:{post_id:p.id,sources:[p.url],rationale:'Prepared from '+p.brand+' · '+p.platform+'. Verify wording and attribution before posting.'},generation:'Source excerpt · editable',flags:[],daily:true,slot:day};
}
function prepareDay(o,data,day=localDay(),index=0){
 const cards=sourceCards(o);if(!cards.length)return;
 const existing=data.drafts.find(d=>d.slot===day||d.planned_date===day&&d.status!=='archived');
 if(existing)return existing;
 const used=new Set(data.drafts.map(d=>d.research_basis?.post_id));
 const p=cards.find(c=>!used.has(c.id));
 if(!p)return;
 const d=preparedDraft(o,p,day,o.channel||'LinkedIn');
 data.drafts.unshift(d);return d
}
function recordResearch(r){
 const home=r.pages?.[0],author=r.posts?.[0];
 const identity=home?new URL(home.url).hostname.replace(/^www\./,''):author.platform+':'+author.brand;
 let target=orgs.find(o=>!o.archived&&(o.identity===identity||r.input&&(o.research?.feedUrl===r.input||o.research?.profiles?.includes(r.input))));
 const titleName=home?.title?.split(/[:|–—]/)[0].trim();
 const name=(titleName&&titleName.length<45&&identity.split('.')[0]===titleName.toLowerCase().replace(/[^a-z0-9]/g,'')?titleName:r.name||author?.brand||identity).slice(0,70);
 if(!target)target=orgs.find(o=>!o.archived&&!o.identity&&o.name.toLowerCase()===name.toLowerCase());
 if(!target){
 target={id:crypto.randomUUID(),name,posts:[],channel:'LinkedIn',auto:true};
 orgs.push(target)
 }
 target.identity||=identity;
 if(home||!target.research?.pages)target.research=r;
 else target.research.feed=r.posts;
 const fresh=r.feed||r.posts||[];
 for(const p of fresh){
 const old=target.posts.find(x=>x.url===p.url);
 if(old&&!old.collectedFromLink)continue;
 const row={...p,id:'link:'+p.url,collectedFromLink:true,collected_at:r.at};
 if(old)Object.assign(old,row);else target.posts.push(row)
 }
 target.cta??=home?.actions?.find(a=>/^(try|book|start|get started|sign up|download|shop|buy)/i.test(a))||'';
 target.message??='';target.audience??='';
 if(!persistOrgs())return false;
 if(org?.id===target.id)org=target;else{
 org=target;draftKey='fw-drafts-'+org.id;sessionStorage.setItem('fw-active',org.id);
 localStorage.setItem('fw-last-workspace',org.id);
 demoData=null;composeOpen=false;sourceSelection=null;draftFilter='all';draftQuery=brand=platform='';days=90;weekFocus=-1;calendarOffset=0;showArchived=false;
 for(const k of Object.keys(formMemory))delete formMemory[k];
 }
 return true
}
function flowNav(){
 return '<div class="desk-tabs flow-tabs">'+[['lookup','Research'],['overview','Dashboard']].map(([k,l])=>`<button data-flow="${k}" aria-pressed="${view===k||(view==='research'&&sub===k)}">${l}</button>`).join('')+'</div>'
}
function companyBoard(){
 const r=org.research,cards=sourceCards(org),pending=S.drafts.filter(d=>d.status==='draft_needs_review');
 const social=org.posts.filter(p=>p.collectedFromLink),top=social.filter(p=>Number.isFinite(p.replies)).sort((a,b)=>b.replies-a.replies)[0];
 return `<div class="company-board">${heading('',esc(org.name), 'Updated '+date(r.at),'<button class="button" data-update-company>Refresh research</button><button class="button primary" data-flow="daily">Plan content ↗</button>')}
 <div class="studio-summary">${[['lookup',r.pages?.length||0,'Website pages'],['sources',r.profiles?.length||0,'Social links'],['posts',social.length,'Public posts'],['studio',pending.length,'To review']].map(([k,n,l])=>`<button data-flow="${k}"><strong>${n}</strong><span>${l}</span></button>`).join('')}</div>
 <div class="company-grid"><section><h2>Content sources</h2>${cards.slice(0,5).map(sourceLine).join('')}</section>
 <aside><h2>Up next</h2>${pending.length?pending.slice(0,3).map(queueLine).join(''):'<p>No drafts awaiting review.</p>'}
 ${top?`<h3>Most replies</h3><p>${articleLink(top.url,top.title)} · ${num(top.replies)} replies</p>`:''}
 <h3>Company message</h3><p>${esc(org.message||r.pages?.[0]?.description||r.posts?.[0]?.title)}</p><button class="button small" data-edit-org="${org.id}">Edit brief</button></aside></div>
 <section id="company-profiles"><h2>Connected evidence</h2>${(r.profiles||[]).map(u=>articleLink(u,new URL(u).hostname.replace(/^www\\./,''))).join(' · ')||'No additional public profiles found.'}</section>
 <section id="company-posts"><h2>Social performance</h2>${social.length?'':'<p>No public post metrics returned. Add a supported profile or import a post export.</p>'}
 ${social.slice(0,10).map(p=>`<div class="task-row"><div>${articleLink(p.url,p.title)}<small>${esc(p.platform)} · ${num(p.likes)} likes · ${num(p.replies)} replies · ${num(p.reposts)} reposts</small></div><button class="button small" data-write="${esc(p.id)}">Draft</button></div>`).join('')}
 <div class="actions"><button class="button" data-sub="compare">Compare posts</button><button class="button" data-bulk>Import posts</button><button class="button" data-observe>+ Add post</button></div></section></div>`
}
function sourceLine(p){
 const d=S.drafts.find(d=>d.status!=='archived'&&d.research_basis?.post_id===p.id);
 return `<div class="task-row"><div><small>${esc(p.platform)}</small>${articleLink(p.url,p.title)}</div><button class="button small" ${d?'data-draft="'+d.id+'"':'data-write="'+esc(p.id)+'"'}>${d?'Open draft':'Write draft'}</button></div>`
}
function handoff(d){
 return d.status==='approved'?`<div class="actions"><button class="button small" data-copy-ready="${d.id}">Copy caption</button>${navigator.share?'<button class="button small" data-share-ready="'+d.id+'">Share…</button>':''}</div>`:''
}
function queueLine(d){
 return `<button class="queue-line" data-draft="${d.id}"><small>${esc(d.channel)} · ${esc(d.planned_date||'Unplanned')} · ${d.status==='approved'?'Approved':'Needs review'}</small><strong>${esc(d.caption.split('\n')[0].slice(0,100))}</strong></button>${handoff(d)}`
}
function dailyBoard(){
 const today=localDay(),list=S.drafts.filter(d=>d.status!=='archived').sort((a,b)=>String(a.planned_date||'z').localeCompare(b.planned_date||'z'));
 const remaining=sourceCards(org).filter(p=>!S.drafts.some(d=>d.research_basis?.post_id===p.id)).length;
 return heading('','Daily workflow',esc(org.name)+' · '+today,'<button class="button" data-flow="studio">Content studio ↗</button>')+`<div class="company-grid"><section><h2>Editorial queue</h2>${list.map(queueLine).join('')||'<p>No active drafts. Add research or write a draft.</p>'}
 <button class="button primary" data-plan-next ${remaining?'':'disabled'}>Plan next available day</button><p class="hint">${remaining} unused source${remaining===1?'':'s'}. Each source is prepared once.</p></section>
 <aside><h2>Draft automation</h2><label class="checkbox"><input type="checkbox" id="flow-auto" ${org.auto?'checked':''}>Prepare one draft per day on open</label><label>Default channel<select id="flow-channel">${channelOptions(org.channel||'LinkedIn')}</select></label><p>Drafts use saved source text. Review and publish manually. Nothing runs while the app is closed.</p><button class="button" data-update-company>Refresh research</button></aside></div>`
}
document.addEventListener('change',e=>{
 if(!org)return;
 if(e.target.id==='flow-auto'){org.auto=e.target.checked;persistOrgs();if(org.auto)load()}
 if(e.target.id==='flow-channel'){org.channel=e.target.value;persistOrgs()}
});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(d.copyReady||d.shareReady){
 const item=S.drafts.find(x=>x.id===(d.copyReady||d.shareReady)&&x.status==='approved');if(!item)return;
 if(d.shareReady)navigator.share({text:item.caption}).catch(()=>{});
 else navigator.clipboard.writeText(item.caption).then(()=>toast('Caption copied')).catch(()=>openDraft(item.id));
 return
 }
 if('planNext' in d){
 const day=new Date();while(S.drafts.some(x=>x.slot===localDay(day)||x.planned_date===localDay(day)))day.setDate(day.getDate()+1);
 const draft=prepareDay(org,demoData,localDay(day));if(draft){saveDemo();load().then(()=>openDraft(draft.id))}return
 }
 if('updateCompany' in d){view='research';sub='lookup';report=org.research;draw();lookup(report.input);return}
 if(!d.flow)return;
 if(['posts','sources'].includes(d.flow)){$(d.flow==='posts'?'#company-posts':'#company-profiles')?.scrollIntoView({block:'start'});return}
 view=['lookup','overview'].includes(d.flow)?'research':d.flow;
 if(view==='research')sub=d.flow;
 history.replaceState(null,'','#'+view);draw();window.scrollTo(0,0)
});
