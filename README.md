# ScienCurious

Intuitive visual articles on mathematics, physics, and computer science.

**Philosophy:** complex ideas deserve visual clarity. Every article aims to make you *see* the concept, not just read about it. Rigorous but accessible · formulas meet intuition.

## Live Sites & Repositories

| Surface | URL |
|---------|-----|
| ☁️ **Cloudflare Pages** (primary) | **[science.kpihx-labs.com](https://science.kpihx-labs.com)** · [sciencurious.pages.dev](https://sciencurious.pages.dev/) |
| 🤗 Hugging Face Static Space | [huggingface.co/spaces/KpihX/sciencurious](https://huggingface.co/spaces/KpihX/sciencurious) |
| ⚡ HF Static host (direct) | [kpihx-sciencurious.static.hf.space](https://kpihx-sciencurious.static.hf.space/) |
| 🌐 GitHub Pages (preserved) | [kpihx-labs.github.io/sciencurious](https://kpihx-labs.github.io/sciencurious/) |
| 🐙 GitHub source | [github.com/kpihx-labs/sciencurious](https://github.com/kpihx-labs/sciencurious) |
| 🦊 GitLab mirror | [gitlab.com/kpihx-labs/sciencurious](https://gitlab.com/kpihx-labs/sciencurious) |

> All static hosts are live: Cloudflare Pages serves the compiled `dist/` site on `science.kpihx-labs.com`, the Hugging Face Static Space keeps the same compiled site (including the 141 MB notebook PDF), and GitHub Pages keeps serving the Docsify root (`index.html`, `_sidebar.md`). Cloudflare Pages caps single assets at 25 MiB, so `_redirects` sends the one oversized PDF to the HF Static host.

## Articles

### Mathematics

| Article | Topic | Status |
|---------|-------|--------|
| [The Integration Odyssey](maths/analyse/analyse-integrales/integration/integration.md) | Riemann → Lebesgue → K-H → Ito → Feynman | Published |
| [Distribution de Dirichlet](maths/probas/distribution-dirichlet/distribution-dirichlet.md) | Normalisation, jacobien, marginales Beta, espérance | New |
| [Intégrale de log(sin)](maths/analyse/analyse-integrales/integrale-log-sinus/integrale-log-sinus.md) | Convergence, substitution, résultat $-\frac{\pi}{2}\ln 2$ | New |
| [Somme des cosinus](maths/analyse/analyse-suites-series/somme-cosinus/somme-cosinus.md) | Borne inférieure $\sum \lvert\cos k\rvert \ge n/4$, étude de $f(x)$ | New |
| [Parallélotope & Simplexe](maths/geometrie/parallelelotope-simplexe/parallelelotope-simplexe.md) | Matrice de Gram, volumes, récurrence $a^k/k!$ | New |
| [Forme matricielle d’un coût quadratique](maths/algebre-arithmetique/cout-quadratique-matriciel/cout-quadratique-matriciel.md) | Notation matricielle et gradient | Manuscript |
| [Exo Arithmétique TC](maths/algebre-arithmetique/exo-arithmetique-tc/exo-arithmetique-tc.md) | PGCD, PPCM et congruences | Manuscript |
| [Riccati par séries entières](maths/analyse/analyse-fonctions/riccati-series-entieres/riccati-series-entieres.md) | Linéarisation et récurrence des coefficients | Manuscript |
| [Intégrales de Fresnel](maths/analyse/analyse-integrales/integrales-fresnel/integrales-fresnel.md) | Convergence oscillante et amortissement gaussien | Manuscript |

### Computer Science

| Article | Topic | Status |
|---------|-------|--------|
| [Algorithme KMP](computer_science/algorithme-kmp/algorithme-kmp.md) | Knuth–Morris–Pratt string search | Manuscript |
| [Parcours de graphes](computer_science/parcours-graphes/parcours-graphes.md) | Graph traversal | Manuscript |

The complete navigation across all domains lives in the generated sidebar (`_sidebar.md`).

### AI

| Article | Topic | Status |
|---------|-------|--------|
| [ResNet: Deep Residual Learning](ai/resnet/resnet.md) | Degradation → residual → clean-path proof | Published |
| [RegNet: Designing Network Design Spaces](ai/regnet/regnet.md) | Design spaces, quantized widths, group conv, SE, recipes | Published |

### Physics

23 manuscript articles: electromagnetism (Ampère, Stokes, nabla, dipoles), mechanics (cinematics, kinetic energy, springs, coupled mass-spring, pressure, torseurs), waves and optics (chain of waves, reflection grating, loupe), thermodynamics (adiabatic Laplace), and more. Full list in the sidebar.

## Vision

The long-term goal is to evolve static articles into **visual explanations** · animated diagrams (Manim), interactive schemas (D3.js), and eventually full video episodes. Text stays rigorous; visuals make it stick.

```
Article (Markdown + KaTeX)
    → Animated scenes (Manim / Motion Canvas)
    → Interactive exploration (D3.js / HTML)
    → Video episode (ffmpeg assembly + TTS narration)
    → Social media distribution (YouTube, LinkedIn, X)
```

## Stack

- **Static builder** (`site/`, Vite + remark/rehype) · compiles all `.md` articles + `assets/` into `dist/` with sidebar navigation, dark/light theme, heading anchors, full-text search, prev/next pager, image lightbox
- [KaTeX](https://katex.org/) · build-time LaTeX rendering (HTML + MathML, self-hosted fonts)
- [Mermaid](https://mermaid.js.org/) & [D3.js](https://d3js.org/) · lazy-loaded diagram / interactive HTML embed support
- **Hugging Face Static Space** (`sdk: static`) · primary static hosting, deployed via `make deploy-hf`
- **Docsify** (`index.html` + `_sidebar.md`) + GitHub Pages · preserved source view

## Build & Deploy

```bash
npm --prefix site install     # once
make build                    # compile all articles + assets → dist/
make deploy-hf                # build + push dist/ to the HF Static Space
make push                     # push source to github & gitlab (kpihx-labs)
```

## Author

**KpihX** · Applied Math & CS, Ecole Polytechnique X24.

- GitHub: [kpihx-labs](https://github.com/kpihx-labs)
- Email: kapoivha@gmail.com
- Facebook Page: [ScienCurious](https://www.facebook.com/profile.php?id=61598208715765)
