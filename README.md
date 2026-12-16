# Design engineering · Ishan Dwivedi

Working products, code and interaction experiments.

| Project | Explore | Implementation |
| --- | --- | --- |
| **Life OS** — personal operating system | [Live Vercel interface](https://life-os-design-preview-rho.vercel.app/) · [Original app](https://life-os-personal-workspace.ishan2407myself.chatgpt.site) | [Architecture](case-studies/life-os.md); private full source |
| **Palate** — 150 things to taste | [Live app](https://palate-tasting-journal.vercel.app/) | [Original HTML, CSS and JavaScript](projects/palate/) · [TypeScript domain experiment](palate-domain/) |
| **Fieldwork** — local marketing studio | [Browser preview](https://fieldwork-marketing-studio.vercel.app/) · [Local run instructions](projects/fieldwork/) | [Python, SQLite, browser UI and tests](projects/fieldwork/) |
| **Workflow Lab** — ComfyUI graph explorer | [Interactive source and local preview](projects/workflow-lab/) | [Recovered API prompt graphs](projects/workflow-lab/graphs/) · [Viewer implementation](projects/workflow-lab/app.js) · [Execution limitations](projects/workflow-lab/README.md) |
| **Interactive portfolio** | [Live site](https://ishandesigns.framer.website/) | [Visual engineering notes](case-studies/interactive-portfolio.md) |

Workflow Lab is a local, inspectable graph viewer, not a hosted GPU generator. Its recovered ComfyUI graphs require compatible models and custom nodes to execute; GPU execution has not been verified. Run `python -m http.server 8080` from `projects/workflow-lab/` and open `http://localhost:8080`.

Life OS's Vercel link is a frontend preview, not the original hosted account/database service. Palate is browser-local. Fieldwork's public browser preview uses fictional data and is read-only. The full studio runs locally; optional AI/media generation requires installed local models.

[GitHub profile](https://github.com/ISSHAN2)
