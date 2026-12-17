const orgKey='fieldwork-organizations-v1';
let orgs=JSON.parse(localStorage.getItem(orgKey)||'[]');
const activeId=location.hash.startsWith('#org-')?location.hash.slice(5):sessionStorage.getItem('fw-active');
let org=orgs.find(o=>o.id===activeId&&!o.archived);
let draftKey=org?'fw-drafts-'+org.id:'fieldwork-demo-v3';
function switchOrg(id){
 sessionStorage.setItem('fw-active',id);
 history.replaceState(null,'',location.pathname);
 org=orgs.find(x=>x.id===id&&!x.archived);
 draftKey=org?'fw-drafts-'+org.id:'fieldwork-demo-v3';
 demoData=null;sourceSelection=null;composeOpen=false;showArchived=false;
 view='research';sub='overview';days=90;brand=platform=draftQuery=postQuery='';
 draftFilter='all';calendarOffset=0;S=null;
 $('#modal').close();$('#page').replaceChildren();
 for(const key of Object.keys(formMemory))delete formMemory[key];
 window.scrollTo(0,0);load();
}
function persistOrgs(){
 try{localStorage.setItem(orgKey,JSON.stringify(orgs));return true}
 catch{toast('Storage full. Changes could not be saved.',true);return false}
}
function manage(){
 orgs=JSON.parse(localStorage.getItem(orgKey)||'[]');
 openModal(modalHead('Organizations','Saved in this browser on this device.')+
 '<div class="org-list"><button class="button" data-switch="">ExampleInvoice · Sample</button>'+
 orgs.map(o=>`<div class="org-row"><button class="button" data-switch="${o.id}" ${o.archived?'disabled':''}>${esc(o.name)}${o.id===org?.id?' ✓':''}</button><button class="button" data-edit-org="${o.id}">Edit</button><button class="button" data-archive-org="${o.id}">${o.archived?'Restore':'Archive'}</button></div>`).join('')+
 '<button class="button primary" data-edit-org="">+ Add organization</button></div>');
}
function orgEditor(id){
 const o=orgs.find(x=>x.id===id);
 openModal(modalHead(o?'Edit organization':'Add organization')+`<form class="org-list" id="org-edit">
 <label>Organization name<input required maxlength="70" name="name" value="${esc(o?.name)}"></label>
 <label>Audience<input name="audience" maxlength="160" value="${esc(o?.audience)}" placeholder="Who are you writing for?"></label>
 <label>Approved message<textarea name="message" maxlength="500" placeholder="A product benefit you can substantiate">${esc(o?.message)}</textarea></label>
 <label>Call to action<input name="cta" maxlength="200" value="${esc(o?.cta)}"></label>
 <button class="button primary" type="submit">${o?'Save changes':'Create organization'}</button></form>`);
 $('#org-edit').onsubmit=e=>{
  e.preventDefault();e.stopPropagation();
  const fields=Object.fromEntries(new FormData(e.target));fields.name=fields.name.trim();
  if(!fields.name||[...orgs,{name:'ExampleInvoice',id:'sample'}].some(x=>x.id!==id&&x.name.toLowerCase()===fields.name.toLowerCase()))return toast('Enter a unique organization name.',true);
  const next=o||{id:crypto.randomUUID(),posts:[]};
  Object.assign(next,fields);if(!o)orgs.push(next);
  if(persistOrgs())switchOrg(next.archived?org?.id||'':next.id);
 };
}
function addPost(old){
 openModal(modalHead(old?'Edit competitor post':'Add competitor post','Enter an observation from a public post.')+`<form id="observation" class="org-list">
 <label>Brand<input name="brand" required maxlength="80"></label>
 <label>Post URL<input name="url" required type="url" pattern="https?://.+" placeholder="https://"></label>
 <label>Topic or headline<input name="title" required maxlength="250"></label>
 <div class="planning-fields"><label>Channel<select name="platform">${channelOptions('LinkedIn')}</select></label>
 <label>Published<input name="published_at" required type="date" value="${new Date().toISOString().slice(0,10)}"></label></div>
 <label>Views, if available<input type="number" min="0" name="views"></label>
 <button type="submit" class="button primary">Save post</button></form>`);
 if(old)for(const input of $('#observation').elements)if(input.name)input.value=old[input.name]??'';
 $('#observation').onsubmit=e=>{
  e.preventDefault();e.stopPropagation();
  const p=Object.fromEntries(new FormData(e.target));
  if(!p.brand.trim()||!p.title.trim()||org.posts.some(x=>x.url===p.url&&x.id!==old?.id))return toast('Check the brand, headline and duplicate URLs.',true);
  p.id=crypto.randomUUID();p.views=p.views===''?null:Number(p.views);p.text=p.title;p.collected_at=new Date().toISOString();
  if(old)Object.assign(old,p,{id:old.id});else org.posts.unshift(p);if(!persistOrgs())return;
  brand=platform='';days=365;$('#modal').close();load();
 };
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if('orgMenu' in d)manage();
 if('switch' in d)switchOrg(d.switch);
 if('editOrg' in d)orgEditor(d.editOrg);
 if('archiveOrg' in d){const o=orgs.find(x=>x.id===d.archiveOrg);o.archived=!o.archived;if(persistOrgs()){if(org?.id===o.id)switchOrg('');else manage()}}
 if('observe' in d)addPost();
 if(d.editPost)addPost(org.posts.find(p=>p.id===d.editPost));
 if('removePost' in d&&confirm('Remove this observation? Existing drafts keep their source links.')){org.posts=org.posts.filter(p=>p.id!==d.removePost);brand=platform='';if(persistOrgs())load()}
});
function ownState(){
 const posts=org.posts.filter(p=>(!brand||p.brand===brand)&&(!platform||p.platform===platform)&&Date.parse(p.published_at)>=Date.now()-days*86400000);
 return {profile:{brand:org.name,audience:org.audience,approved_claims:[org.message],cta:org.cta},filters:{brands:[...new Set(org.posts.map(p=>p.brand))],platforms:[...new Set(org.posts.map(p=>p.platform))]},analytics:{posts,count:posts.length,opportunities:posts.map(p=>({...p,topic:p.title,source_url:p.url})),questions:[],pillars:[]},drafts:[],jobs:[],token:'demo'};
}
function orgResearch(){
 return heading('','Competitor research',esc(org.audience||org.name),button('Export','export')+'<button class="button primary" data-observe>+ Add post</button>')+filters()+comparison()+
 card('Source posts',S.analytics.posts.length+' in this period',S.analytics.posts.map(p=>`<div class="org-row"><div><small>${esc(p.brand)} · ${esc(p.platform)} · ${esc(p.published_at)}</small><br><a href="${esc(p.url)}" target="_blank" rel="noreferrer">${esc(p.title)} ↗</a></div>${evidenceAction(p,'Draft')}<button class="button small" data-edit-post="${p.id}">Edit</button><button class="button small" data-remove-post="${p.id}">Remove</button></div>`).join('')||'<p>Save a competitor post to compare brands and start a draft from its source.</p>');
}
