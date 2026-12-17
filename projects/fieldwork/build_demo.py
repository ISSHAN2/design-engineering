"""Generate an interactive browser-local demo using wholly fictional fixture data."""
import json
import shutil
import tempfile
from datetime import datetime, timedelta, timezone
from pathlib import Path
from studio import state
from studio_data import Store
from studio_jobs import Worker, enqueue

ROOT = Path(__file__).resolve().parent
DEMO = ROOT / 'demo'

def build():
    DEMO.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        store = Store(Path(tmp) / 'fixture.sqlite3')
        posts = []
        topics = ['Invoice checklist for freelancers', 'Inventory workflow tutorial', 'How to reconcile invoices', 'Billing and stock questions']
        for i in range(12):
            brand = 'ExampleInvoice' if i % 2 == 0 else 'ExampleLedger'
            title = topics[i % len(topics)]
            date = datetime.now(timezone.utc) - timedelta(days=i * 6 + 1)
            posts.append(dict(brand=brand, platform='demo', url=f'https://example.com/fixture/{i}',
                              published_at=date.isoformat(), title=title, text=f'{title}. Fictional editorial example. #Invoicing #SmallBusiness',
                              views=140 + i * 67, likes=12 + i * 3, comments=2 + i % 4, source_kind='synthetic_fixture'))
        store.import_posts(posts)
        job = enqueue(store, 'draft', {'mode': 'caption'}, 'fixture')
        folder = Path(tmp) / 'draft'; folder.mkdir()
        Worker(store).create(store.job(job), folder)
        with store.connect() as db:
            db.execute("UPDATE jobs SET status='succeeded',stage='Fictional sample draft prepared' WHERE id=?", (job,))
        store.save_draft({**store.drafts()[0], 'campaign_path': None, 'flags': ['Fictional sample draft, not a published post.']})
        snapshots = {}
        for days in (30,90,180,365):
            for brand in ('','ExampleInvoice','ExampleLedger'):
                for platform in ('','demo'):
                    row = state(store, {'days':[str(days)], 'brand':[brand], 'platform':[platform]})
                    row['token']='demo'
                    row['system']['sources']='Synthetic sample records only. Not live marketing data.'
                    snapshots[f'{days}|{brand}|{platform}'] = row
        for key, row in snapshots.items():
            name = key.replace('|', '--') or 'default'
            (DEMO / f'state-{name}.json').write_text(json.dumps(row, ensure_ascii=False, separators=(',',':')), encoding='utf-8')
    html = (ROOT / 'studio-web/index.html').read_text()
    html = html.replace('Fieldwork — Local Marketing Studio', 'Fieldwork — Interactive sample')
    html = html.replace('>LOCAL<','>DEMO<').replace('>LIVE<','>SAMPLE<').replace('Local workspace','Sample workspace').replace('Runs on your laptop','Browser-local sample')
    (DEMO / 'index.html').write_text(html, encoding='utf-8')
    app = (ROOT / 'studio-web/app.js').read_text()
    start = app.index('async function request(path,body)')
    end = app.index('\nasync function load',start)
    app = app[:start] + """window.FIELDWORK_DEMO=true;
let demoData;const demoCache=new Map();
function sampleState(key){if(!/^(30|90|180|365)\\|(ExampleInvoice|ExampleLedger)?\\|(demo)?$/.test(key))key='90||';if(!demoCache.has(key))demoCache.set(key,fetch('/state-'+key.replaceAll('|','--')+'.json').then(r=>{if(!r.ok)throw Error('Sample data unavailable');return r.json()}).catch(e=>{demoCache.delete(key);throw e}));return demoCache.get(key);}
function saveDemo(){try{localStorage.setItem('fieldwork-demo-v2',JSON.stringify(demoData));}catch(e){toast('Local storage unavailable. Changes last only for this session.',true);}}
async function request(path,body){
 const base=await sampleState('90||');
 if(!demoData){
  try{demoData=JSON.parse(localStorage.getItem('fieldwork-demo-v2'));}catch(e){}
  if(!demoData||!Array.isArray(demoData.drafts)||!Array.isArray(demoData.jobs)){demoData={drafts:structuredClone(base.drafts),jobs:structuredClone(base.jobs)};saveDemo();}
 }
 if(path.startsWith('/api/state?')){
  const q=new URLSearchParams(path.split('?')[1]);const key=[q.get('days')||'90',q.get('brand')||'',q.get('platform')||''].join('|');
  return {...structuredClone(await sampleState(key)),drafts:structuredClone(demoData.drafts),jobs:structuredClone(demoData.jobs)};
 }
 if(path==='/api/jobs'&&body?.kind==='draft'&&body.request?.mode==='caption'){
  const topic=(body.request.topic||base.analytics.questions?.[0]?.question||'Invoice checklist').trim().slice(0,500);
  const created=new Date().toISOString(),id=crypto.randomUUID();
  const claim=base.profile.approved_claims?.[0]||'Keep records organized and review before sending.';
  const caption=topic+'\\n\\n'+claim+'\\n\\n'+(base.profile.cta||'Review the checklist before your next invoice.');
  demoData.drafts.unshift({id,brand:base.profile.brand,created_at:created,caption,status:'draft_needs_review',mode:'caption',media:[],research_basis:{rationale:'Fictional workspace example based on the selected topic and sample business brief.',sources:[]},generation:'Deterministic browser-local sample; no model called.',flags:['Fictional example. Review before using any copy.'],daily:false});
  demoData.jobs.unshift({id:crypto.randomUUID(),kind:'draft',status:'succeeded',stage:'Sample caption prepared',created_at:created,updated_at:created});saveDemo();return {id};
 }
 if(path==='/api/drafts'&&body){const d=demoData.drafts.find(x=>x.id===body.id);if(!d)throw Error('Draft not found');if(!['draft_needs_review','approved','archived'].includes(body.status))throw Error('Unsupported draft state');d.caption=String(body.caption||'').slice(0,10000);d.status=body.status;saveDemo();return {ok:true};}
 if(path==='/api/export')return {...structuredClone(base),drafts:structuredClone(demoData.drafts),jobs:structuredClone(demoData.jobs)};
 if(path.startsWith('/api/log/'))return {text:'Fictional sample execution. Caption generated deterministically in this browser; no real collection or AI model ran.'};
 throw Error('This action requires the local Fieldwork application.');
}
""" + app[end:]
    (DEMO / 'app.js').write_text(app, encoding='utf-8')
    shutil.copyfile(ROOT / 'studio-web/style.css',DEMO / 'style.css')

if __name__ == '__main__':
    build()
