# Fieldwork — local marketing studio

A working design-and-engineering exploration of evidence-led competitor research and creative production. The browser UI is served by a Python standard-library backend, with SQLite for research records, job state, and editorial drafts.

## Run locally

Requires Python 3.10+; no packages or API keys required for the basic studio.

```sh
python studio.py
```

Open http://127.0.0.1:8210. Create a caption draft without installing a model, import test research data, and review the underlying evidence. The initial brand profile is a fictional illustration, not a client account. Daily scheduling and initial feed fetching are disabled by default; collection is an explicit user action.

```sh
python -m unittest discover -s tests -v
python research.py --help
```

## Architecture

- Studio UI: vanilla JavaScript, HTML and CSS (studio-web/).
- HTTP server and local session protection: studio.py.
- Persistent research records, data validation and analytics: studio_data.py.
- Asynchronous jobs and reviewable drafts: studio_jobs.py.
- CLI researcher, discovery, evidence selection and decision workflows: research.py, discovery.py, intelligence.py, decision.py.

Optional local inference and image/video rendering require existing model software and compatible workflow dependencies. The repository includes the sanitized [image](../workflow-lab/graphs/image.json) and [video](../workflow-lab/graphs/video.json) API graphs, and the local adapters now use them by default. See [ComfyUI setup and requirements](WORKFLOWS.md). GPU execution has not been verified in this public export. No private runs, generated media or personal databases are included.

The studio is a single-user localhost prototype, not a secure public web service or automated publishing tool. Do not bind it to a public network. Public data retrieval is subject to source availability and terms. Research inferences require human review.

The archive’s example data, historical reports, personal paths and media were excluded from this public export.

## Interactive browser example

The public demo builds fictional research fixtures with `python build_demo.py`. Visitors can filter those observations, create deterministic sample captions, edit, approve and archive drafts in browser-local storage. No live data collection, model inference, automated publishing or real client information is involved. The full local Python application retains the actual research and generation capabilities. The separate Workflow lab contains two sanitized archival API graphs showing the image and video pipelines.

## Editorial workflow

Research briefing → evidence library → linked draft → review → editorial calendar. The planned date and channel are stored with each draft; nothing publishes or schedules externally. Evidence prioritization uses distinct observed brands and repeated question titles, not inferred customer demand. Coverage follows your configured business keywords. See the [product benchmark, design rationale and limitations](RESEARCH-AND-DESIGN.md).

