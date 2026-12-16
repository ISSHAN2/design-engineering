"""Generate a read-only browser demo using wholly fictional fixture data."""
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
        (DEMO / 'snapshots.json').write_text(json.dumps(snapshots, ensure_ascii=False, separators=(',',':')), encoding='utf-8')
    html = (ROOT / 'studio-web/index.html').read_text()
    html = html.replace('Fieldwork — Local Marketing Studio', 'Fieldwork — Interactive sample')
    html = html.replace('>LOCAL<','>DEMO<').replace('>LIVE<','>SAMPLE<').replace('Local workspace','Read-only demo').replace('Runs on your laptop','Read-only browser sample')
    html = html.replace('<body>','<body><div style="position:fixed;bottom:12px;right:12px;z-index:10000;background:#263945;color:white;padding:10px 14px;border-radius:8px;font:12px system-ui">Demo · fictional records · read-only</div>')
    (DEMO / 'index.html').write_text(html, encoding='utf-8')
    app = (ROOT / 'studio-web/app.js').read_text()
    start = app.index('async function request(path,body)')
    end = app.index('\nasync function load',start)
    app = app[:start] + """let demoSnapshots;
async function request(path,body){
 if(body || !path.startsWith('/api/state?')) throw Error('This is a read-only sample. Run Fieldwork locally to create, import or generate.');
 demoSnapshots ||= await fetch('/snapshots.json').then(r=>{if(!r.ok)throw Error('Sample data unavailable');return r.json()});
 const q=new URLSearchParams(path.split('?')[1]);const key=[q.get('days')||'90',q.get('brand')||'',q.get('platform')||''].join('|');
 return structuredClone(demoSnapshots[key]||demoSnapshots['90||']);
}
""" + app[end:]
    (DEMO / 'app.js').write_text(app, encoding='utf-8')
    shutil.copyfile(ROOT / 'studio-web/style.css',DEMO / 'style.css')

if __name__ == '__main__':
    build()
