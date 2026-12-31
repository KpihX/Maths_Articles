# Changelog

## [2026-12-31] - 3-column craft and right TOC

- Unified π-ui craft: crisp 3-column desktop layout (left sidebar, centered readable prose, sticky "Sur cette page" TOC with active scroll-spy), inline collapsible TOC on narrower viewports, responsive mobile drawer, D1 Obsidienne / L1 Brume toggle.
- Fixed header/Sidebar rendering drift: T3 Net table/heading contrast, one adaptive 2-token SVG header logo, and the same right-side in-page TOC on the Docsify root.

## [2026-12-29] - Sidebar adaptive logo, clean home, discreet π motif

- Replaced the rectangular banner block at the top of the left sidebar with a single large 84px inline adaptive `sciencurious.svg` 2-token logo (`--logo-ink` / `--logo-accent`, L1 Brume / D1 Obsidienne).
- Removed every image banner from visible site content (sidebar and home): the home page stays homogeneous with crisp typography and a single discreet centralized π motif in the background.

## [2026-12-28] · OneNote mathematics transcriptions

- Added four Markdown articles with PDF restitutions: Riccati in power series, Exo Arithmétique TC, matrix notation for a quadratic cost, and Fresnel integrals.

## [2026-12-26] · Visual article collection

- Added build-time KaTeX rendering (HTML + MathML, self-hosted fonts), lazy-loaded Mermaid diagrams and D3, interactive HTML embeds, collapsible sidebar, dark/light theme toggle, heading anchors, full-text search (Ctrl+K), page TOC, prev/next pager, and image lightbox covering all 185 Markdown articles (`maths/`, `physics/`, `computer_science/`, `ai/`, `notepads/`).
- Fixed 5 stale links in source articles (`README.md`, `integration.md`, `carres-parfaits.md`, `parallelelotope-simplexe.md`, `4-notepad.md`).

## [2026-12-20] · Preserved trace of the retired manuscript manifest

> Synthetic record only. The exhaustive `MANIFEST.md` (233 lines, 232 rows) and the `raw/` tree it described are no longer present as sources. This section is the durable trace of their originating facts.

### Origin and scope
- Manifest generated 2026-09-06 by `file -b` + `pdfinfo` scan of 240 subfolders; final inventory 232 folders across 13 themes of handwritten maths / physics / CS notes.
- Status vocabulary: TRANSCRIT = twin `.md` present; LISIBLE À TRANSCRIRE = pending (0 left outside the 4th block); CHIFFRÉ = encrypted at source (MyScript / Nebo / Office keys, unreadable); RESTAURÉ = healthy copy restored from `KpihX-Datas1` on 2026-09-07; HORS-SCOPE = twin deliberately absent; EN PAUSE = 4th block, now closed.

### Timeline
- 2026-09-07 restoration: 139 PDFs from `Travaux/Documents/PDF/` + 1 from `Travaux/Images/2D/`, 90 images from `Travaux/Images/2D/`; `cp -p` then `pdfinfo` + `PIL.Image.verify/load`; PDF-BAD=0, IMG-BAD=0. The 228 CHIFFRÉ rows became RESTAURÉ, keeping the `ex-CHIFFRÉ` annotation.
- 2026-09-08 semantic reorganisation: `tableau-noir/` (59 mixed-form folders) dissolved and reclassified by subject · algèbre 13, analyse-fonctions 9, analyse-intégrales 6, analyse-suites 6, géométrie 8, physique 10, probas 2, ensembles 2, new `divers/` 3. Four maths items left `photos-dessins/` (pgcd → analyse-intégrales, cauchy + jacobien → analyse-fonctions, intégrale-trigo → analyse-intégrales); `photos-dessins/` became `dessins-photos/`; `bloc-notes/` kept intact as transverse notebooks.
- 2026-09-08 4th block FORME applied: 215/215 pages transcribed, 184 Ko, 217 sections, 22 PNG figures reproduced and embedded, `## Figures` and `## Vocabulaire` sections appended.
- 2026-09-19 4th block closed: EN PAUSE → TRANSCRIT, no residual anywhere in the 232 folders.
- Final tally: 191 TRANSCRIT + 0 RESTAURÉ + 38 IGNORED + 3 HORS-SCOPE + 0 EN PAUSE.

### Classification retained
- `maths/`: `algebre-arithmetique/`, `analyse/` (`analyse-fonctions/`, `analyse-integrales/`, `analyse-suites-series/`), `geometrie/`, `probas/`.
- `physics/`: 27 topic folders (adiabatique-laplace … torseurs-equiprojectifs).
- `computer_science/`: `algorithme-kmp/`, `parcours-graphes/`.
- `notepads/`: `3-notepad/`, `4-notepad/`, `feab/`; `ai/`: `regnet/`, `resnet/`.

### Notable source facts kept
- Largest transcriptions: `quatrieme-bloc-notes` (215 pages), `mega-synthese-series` (718 lines, 22 page sections), `coniques-rapport` (520 lines, 19 pages, 7 PNG), `polynomes-legendre` (400 lines, 16 pages).
- Multi-source fusions: `volume-ellipsoide` (2 approaches), `caracteristiques-plan`, `cone-cylindriques`, `differentielle-surface` (two takes of the same sheet), `unites-binaires` + `binary-system` (bilingual FR+EN).
- IGNORED = native digital slides / reports, typed code screenshots or software captures, not handwritten maths. HORS-SCOPE rows: `tablier-esf-2021`, `tricotage`, `dossier-parrainage-3gi`.

## [Unreleased]

### Added
- Four new manuscript-derived mathematics articles, each with its original PDF alongside a high-quality MD faithful to the handwritten source: `maths/probas/distribution-dirichlet/`, `maths/analyse/analyse-integrales/integrale-log-sinus/`, `maths/analyse/analyse-suites-series/somme-cosinus/`, `maths/geometrie/parallelelotope-simplexe/`.
- New AI articles: `ai/resnet/resnet.md` (ResNet, clean-path proof) + `ai/regnet/regnet.md` (RegNetY design spaces, recipes) with cross-links (prequel/sequel) and footer navigation on all 3 articles.
- Uniform article skeleton: header blockquote, TOC, numbered sections, footer nav.

### Changed
- `math/integration/`: reorg to `scripts/` + `assets/` (semantic names, `_odyssey` dropped); header blockquote + TOC + numbered sections added, content unchanged.
- Sidebar: AI section lists ResNet + RegNet.

### Added
- New AI article: `ai/multilingual-token-consumption/article.md`.
- New live simulation notebook: `ai/multilingual-token-consumption/multilingual_token_study.ipynb`.

## [0.1.0] - 2025-09-26

### Added
- Initial publication of "L'Odyssee de l'Integration" article.
