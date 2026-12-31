# Changelog

## [2026-12-31] - Cloudflare Pages migration, 3-column craft and right TOC

- Created rollback branch `backup/pre-cf-pages-20261231` at `1d877b7` on GitLab and GitHub before any change.
- Deployed compiled `dist/` to Cloudflare Pages project `sciencurious` (`https://sciencurious.pages.dev/`) and attached custom domain `https://science.kpihx-labs.com` (Account `5d0ff5e40bbc37baed99d3c7aacd0741`). Added `scripts/deploy_cf.sh` and `make deploy-cf` (Vault token gate via `with-env`).
- Dropped the single asset above Cloudflare's 25 MiB cap (`notepads/4-notepad/4-notepad.pdf`) from the Pages upload bundle and added `dist/_redirects` to the HF Static host. HF Space and GitHub Pages remain untouched and live.
- Synced canonical π-ui foundation (tokens, primitives, π field engine) and refined pi-ui craft: crisp 3-column desktop layout (left sidebar, centered readable prose, sticky "Sur cette page" TOC with active scroll-spy), inline collapsible TOC on narrower viewports, responsive mobile drawer, D1 Obsidienne / L1 Brume toggle, fixed redundant home title and hidden desktop hamburger button.
- Fixed Docsify root (`index.html`) rendering drift on GitHub Pages: T3 Net table/heading contrast, one adaptive 2-token SVG header logo, and the same right-side in-page TOC via a Docsify plugin.

## [2026-12-29] - Sidebar adaptive logo, clean home, discreet π motif

- Replaced the rectangular `banner-sciencurious-sm.png` block (and redundant flask emoji group) at the top of the left sidebar with a single large 84px inline adaptive `sciencurious.svg` 2-token logo (`--logo-ink` / `--logo-accent`, L1 Brume / D1 Obsidienne), on both the static builder and the Docsify root.
- Removed every image banner from visible site content (sidebar and home): `banner-sciencurious.png` now serves only `og:image` and external media (YouTube / Facebook). The home page stays homogeneous with crisp typography and a single discreet centralized π motif in the background, with no full-screen π tapestry.

## [2026-12-28] · OneNote mathematics transcriptions

- Added four Markdown articles with PDF restitutions: Riccati in power series, Exo Arithmétique TC, matrix notation for a quadratic cost, and Fresnel integrals.

## [2026-12-26] · Hugging Face Static Space migration (GitHub Pages preserved)

### Added
- **Hugging Face Static Space**: https://huggingface.co/spaces/KpihX/sciencurious (`sdk: static`), created via browser-proxy, with `hf` git remote on the source repo and `scripts/deploy_hf.sh` (build + `hf upload`).
- **Static site builder** (`site/`): Vite + unified/remark/rehype pipeline compiling all 185 Markdown articles (`maths/`, `physics/`, `computer_science/`, `ai/`, `notepads/`) plus root docs and all assets into `dist/` (188 HTML pages, 308 copied assets, 49 large JPEG scans optimized, 188.5 MB saved).
- Build-time KaTeX rendering (HTML + MathML, self-hosted fonts), lazy-loaded Mermaid diagrams and D3 (`window.d3`, `window.ColorPalettes`), interactive HTML embeds (`<div class="interactive-embed" data-src="...">`), collapsible sidebar from `_sidebar.md`, dark/light theme toggle, heading anchors with legacy Docsify alias compatibility, full-text search (Ctrl+K), page TOC, prev/next pager, image lightbox.
- Makefile targets: `make build`, `make deploy-hf`, `make deploy`.

### Changed
- Canonical repository URLs updated across `README.md`, `AGENTS.md`, `CHANGELOG.md`, `IDEAS.md`, `index.html`, `_sidebar.md`: GitHub `https://github.com/kpihx-labs/sciencurious`, GitLab `https://gitlab.com/kpihx-labs/sciencurious`, GitHub Pages `https://kpihx-labs.github.io/sciencurious/`.
- GitHub Pages Docsify root (`index.html` + `_sidebar.md`) and `github`/`gitlab` remotes preserved intact.
- Fixed 5 stale links in source articles (`README.md`, `integration.md`, `carres-parfaits.md`, `parallelelotope-simplexe.md`, `4-notepad.md`).

### Changed (follow-up)
- Replaced the page background everywhere (Docsify `index.html` and static site CSS) with `assets/sciencurious-bg.png` (subtle scientific pattern) instead of the branding banner.

### Verified
- `npm --prefix site run build` → 188 pages, 0 render failures; static link audit over 39,003 internal links / 496 images → 0 missing targets, 0 missing anchors, 0 missing images.
- Live HF Space visually verified with browser-proxy (dark/light theme, KaTeX formulas, diagrams/schemas, sidebar, search, assets).

## [2026-12-20] · Preserved trace of the retired manuscript manifest

> Synthetic record only. The exhaustive `MANIFEST.md` (233 lines, 232 rows) and the `raw/` tree it described are no longer present as sources. This section is the durable trace of their originating facts; no new manifest was created.

### Origin and scope
- Manifest generated 2026-09-06 by `file -b` + `pdfinfo` scan of 240 subfolders; final inventory 232 folders across 13 themes of handwritten maths / physics / CS notes.
- Status vocabulary: TRANSCRIT = twin `.md` present; LISIBLE À TRANSCRIRE = pending (0 left outside the 4th block); CHIFFRÉ = encrypted at source (MyScript / Nebo / Office keys, unreadable); RESTAURÉ = healthy copy restored from `KpihX-Datas1` on 2026-09-07; HORS-SCOPE = twin deliberately absent; EN PAUSE = 4th block, now closed.
- Integrity proof: `FEAB.pdf` source md5 == raw md5 `cf66907d08cc256f0581483823c7796a` · encryption was at source, all copies intact.

### Timeline
- 2026-09-07 restoration: 139 PDFs from `Travaux/Documents/PDF/` + 1 from `Travaux/Images/2D/`, 90 images from `Travaux/Images/2D/`; `cp -p` then `pdfinfo` + `PIL.Image.verify/load`; PDF-BAD=0, IMG-BAD=0. The 228 CHIFFRÉ rows became RESTAURÉ, keeping the `ex-CHIFFRÉ` annotation.
- 2026-09-08 semantic reorganisation: `tableau-noir/` (59 mixed-form folders) dissolved and reclassified by subject · algèbre 13, analyse-fonctions 9, analyse-intégrales 6, analyse-suites 6, géométrie 8, physique 10, probas 2, ensembles 2, new `divers/` 3. Four maths items left `photos-dessins/` (pgcd → algèbre, cauchy + jacobien → analyse-fonctions, intégrale-trigo → analyse-intégrales); `photos-dessins/` became `dessins-photos/`; `bloc-notes/` kept intact as transverse notebooks.
- 2026-09-08 4th block FORME applied: 215/215 pages transcribed, 184 Ko, 217 sections, 22 PNG figures reproduced and embedded, `## Figures` and `## Vocabulaire` sections appended.
- 2026-09-19 4th block closed: EN PAUSE → TRANSCRIT, no residual anywhere in the 232 folders.
- Final tally: 191 TRANSCRIT + 0 RESTAURÉ + 38 IGNORED + 3 HORS-SCOPE + 0 EN PAUSE.

### Classification retained
- `maths/`: `algebre-arithmetique/`, `analyse/` (`analyse-fonctions/`, `analyse-integrales/`, `analyse-suites-series/`), `geometrie/`, `probas/`.
- `physics/`: 27 topic folders (adiabatique-laplace … torseurs-equiprojectifs).
- `computer_science/`: `algorithme-kmp/`, `parcours-graphes/`.
- `notepads/`: `3-notepad/`, `4-notepad/`, `feab/`; `ai/`: `regnet/`, `resnet/`.
- `dessins-photos/` (28 pieces) was IGNORED by this math-purpose inventory; its artistic follow-up lives in `~/Labs/Explore/ART.md`.

### Notable source facts kept
- Largest transcriptions: `quatrieme-bloc-notes` (215 pages), `mega-synthese-series` (718 lines, 22 page sections), `coniques-rapport` (520 lines, 19 pages, 7 PNG), `polynomes-legendre` (400 lines, 16 pages).
- Multi-source fusions: `volume-ellipsoide` (2 approaches), `caracteristiques-plan`, `cone-cylindriques`, `differentielle-surface` (two takes of the same sheet), `unites-binaires` + `binary-system` (bilingual FR+EN).
- IGNORED = native digital slides / reports, typed code screenshots or software captures, not handwritten maths. HORS-SCOPE rows: `tablier-esf-2021`, `tricotage`, `dossier-parrainage-3gi`.
- The operator subsequently emptied `raw/`: original PDFs, images and their md twins are no longer present. This section is the only local trace; git history remains the recovery path for the deleted files.

## [Unreleased]

### Added
- Four new manuscript-derived mathematics articles, each with its original PDF alongside a high-quality MD faithful to the handwritten source: `maths/probas/distribution-dirichlet/`, `maths/analyse/analyse-integrales/integrale-log-sinus/`, `maths/analyse/analyse-suites-series/somme-cosinus/`, `maths/geometrie/parallelelotope-simplexe/`.
- Sidebar and README entries for the four new articles.
- New AI articles: `ai/resnet/resnet.md` (ResNet, clean-path proof) + `ai/regnet/regnet.md` (RegNetY design spaces, recipes) with cross-links (prequel/sequel) and footer navigation on all 3 articles
- Per-article `assets/` folders (`ai/regnet/assets/cosine_warmup.png`); root `assets/` brand hub (logo-nobg as logo, banner as page background)
- Uniform article skeleton: header blockquote, TOC, numbered sections, footer nav

### Changed
- `math/integration/`: reorg to `scripts/` + `assets/` (semantic names, `_odyssey` dropped); header blockquote + TOC + numbered sections added, content unchanged
- Sidebar: AI section lists ResNet + RegNet (removed dead `multilingual-token-consumption` link · file absent)
- `index.html`: logo + banner background theming

### Changed
- Migrated from Jekyll (kramdown/mathjax) to Docsify (VS Code dark theme + KaTeX)
- Reorganized repo with KpihX project standard (.agents/, Makefile, CHANGELOG, TODO)
- Added dark/light theme toggle, full-text search, sidebar navigation
- Added GitLab remote mirror
- Initialized repository-wide `uv` Python package setup for notebook workflows (`numpy`, `matplotlib`, `scipy`, `jupyter`)

### Added
- New AI article: `ai/multilingual-token-consumption/article.md`
- New live simulation notebook: `ai/multilingual-token-consumption/multilingual_token_study.ipynb`
- Sidebar and README entries for AI tokenization study content

### Kept
- Integration article content unchanged (integration.md + image/)

## [0.1.0] - 2025-09-26

### Added
- Initial publication of "L'Odyssee de l'Integration" article
- Jekyll-based GitHub Pages with KaTeX math rendering
