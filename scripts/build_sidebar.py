#!/usr/bin/env python3
"""Generate the complete, elegant Docsify sidebar from the actual article tree.

Run: uv run python scripts/build_sidebar.py
The script is the single source of truth: never hand-edit _sidebar.md.
"""

from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

DOMAINS = [
    ("maths", "🧮 Mathematics", "Mathématiques"),
    ("physics", "⚛️ Physics", "Physique"),
    ("computer_science", "💻 Computer Science", "Informatique"),
    ("notepads", "📓 Notebooks", "Carnets"),
    ("ai", "🧠 AI", "Intelligence artificielle"),
]

GROUP_TITLES = {
    "maths": "Mathématiques",
    "algebre-arithmetique": "Algèbre arithmétique",
    "analyse": "Analyse",
    "analyse-fonctions": "Analyse · fonctions",
    "analyse-integrales": "Analyse · intégrales",
    "analyse-suites-series": "Analyse · suites et séries",
    "geometrie": "Géométrie",
    "probas": "Probabilités",
    "ensembles-cardinaux": "Ensembles et cardinaux",
    "physics": "Physique",
    "computer_science": "Informatique",
    "notepads": "Carnets",
    "ai": "Intelligence artificielle",
}

FRENCH_WORDS = {
    "algebre": "Algèbre",
    "bilineaire": "bilinéaire",
    "generale": "générale",
    "synthese": "synthèse",
    "pgcd": "PGCD",
    "euclide": "euclidien",
    "bezout": "Bézout",
    "jeukwa": "Jeukwa",
    "erdos": "Erdős",
    "selfridge": "Selfridge",
    "legendre": "Legendre",
    "vandermonde": "Vandermonde",
    "cauchy": "Cauchy",
    "guldin": "Guldin",
    "holomorphie": "holomorphie",
    "complet": "complet",
    "ferme": "fermé",
    "bornes": "bornes",
    "voisinage": "voisinage",
    "accroissements": "accroissements",
    "finis": "finis",
    "hopital": "Hôpital",
    "rigoureux": "rigoureux",
    "weierstrass": "Weierstrass",
    "heine": "Heine",
    "bolzano": "Bolzano",
    "dini": "Dini",
    "cesaro": "Cesàro",
    "dalembert": "d'Alembert",
    "poincare": "Poincaré",
    "stirling": "Stirling",
    "poisson": "Poisson",
    "zeta": "zeta",
    "arctg": "arctg",
    "arctan": "arctan",
    "erf": "erf",
    "feynman": "Feynman",
    "dirichlet": "Dirichlet",
    "pi": "π",
    "arithmetique": "arithmétique",
    "analyse": "Analyse",
    "fonctions": "fonctions",
    "integrales": "intégrales",
    "suites": "suites",
    "series": "séries",
    "geometrie": "Géométrie",
    "probas": "Probabilités",
    "carres": "Carrés",
    "polynomes": "Polynômes",
    "equation": "Équation",
    "equations": "Équations",
    "inequation": "Inéquation",
    "inegalites": "Inégalités",
    "continuite": "Continuité",
    "derivation": "Dérivation",
    "derivees": "Dérivées",
    "convergence": "Convergence",
    "convergentes": "convergentes",
    "divergente": "divergente",
    "recurrence": "Récurrence",
    "denombrabilite": "Dénombrabilité",
    "ordinaux": "Ordinaux",
    "ensembles": "Ensembles",
    "cardinaux": "cardinaux",
    "irrationalite": "Irrationalité",
    "factorielle": "Factorielle",
    "factorielles": "Factorielles",
    "fonctionnelle": "fonctionnelle",
    "fonctionnelles": "fonctionnelles",
    "limite": "Limite",
    "limites": "Limites",
    "produit": "Produit",
    "produits": "Produits",
    "somme": "Somme",
    "sommes": "Sommes",
    "valeur": "Valeur",
    "volume": "Volume",
    "theoreme": "Théorème",
    "matrices": "matrices",
    "lineaire": "linéaire",
    "lineaires": "linéaires",
    "continu": "continu",
    "uniforme": "uniforme",
    "guldin": "Guldin",
    "coniques": "Coniques",
    "parabole": "Parabole",
    "projection": "Projection",
    "stereographique": "stéréographique",
    "cycloide": "Cycloïde",
    "cone": "Cône",
    "cylindriques": "cylindriques",
    "trigonometriques": "trigonométriques",
    "trigo": "trigo",
    "exponentielle": "exponentielle",
    "integrale": "Intégrale",
    "antiderivee": "Antidérivée",
    "hodographe": "hodographe",
    "cinematique": "Cinématique",
    "magnetisme": "Magnétisme",
    "electromagnetisme": "Électromagnétisme",
    "electrique": "électrique",
    "energie": "Énergie",
    "cinetique": "cinétique",
    "pression": "Pression",
    "resistance": "Résistance",
    "resistances": "résistances",
    "equiprojectifs": "équiprojectifs",
    "torseurs": "Torseurs",
    "reseaux": "Réseaux",
    "reflexion": "réflexion",
    "symetries": "symétries",
    "corps": "corps",
    "etude": "Étude",
    "exercices": "Exercices",
    "remarques": "Remarques",
    "fiches": "Fiches",
    "sabliers": "sabliers",
    "enigme": "Énigme",
    "preambule": "Préambule",
    "manuscrit": "manuscrit",
    "noeud": "nœud",
    "coeur": "Cœur",
    "apprentissage": "apprentissage",
    "residuel": "résiduel",
    "profond": "profond",
    "conception": "conception",
    "espaces": "espaces",
    "algorithme": "Algorithme",
    "graphes": "graphes",
    "parcours": "Parcours",
}

ARTICLE_TITLES = {
    "cout-quadratique-matriciel": "Forme matricielle d’un coût quadratique",
    "exo-arithmetique-tc": "Exo Arithmétique TC",
    "riccati-series-entieres": "Équation de Riccati par séries entières",
    "integrales-fresnel": "Intégrales de Fresnel",
    "distribution-dirichlet": "Distribution de Dirichlet",
    "integrale-log-sinus": "Intégrale de log(sin)",
    "somme-cosinus": "Minorations de Σ|cos k|",
    "parallelelotope-simplexe": "Parallélotope & Simplexe",
    "algorithme-kmp": "Algorithme KMP",
    "parcours-graphes": "Parcours de graphes",
    "resnet": "ResNet · apprentissage résiduel profond",
    "regnet": "RegNet · espaces de conception de réseaux",
    "integration": "L'Odyssée de l'intégration",
    "feab": "FEAB · carnet de notes",
    "3-notepad": "Troisième carnet",
    "4-notepad": "Quatrième carnet",
}


def label(slug: str, table: dict[str, str]) -> str:
    if slug in table:
        return table[slug]
    words = []
    for i, token in enumerate(slug.replace("-", " ").split()):
        token = FRENCH_WORDS.get(token, token)
        words.append(token[:1].upper() + token[1:] if i == 0 else token)
    return " ".join(words)


def has_article(folder: Path) -> bool:
    return any(folder.rglob("*.md"))


def collect(folder: Path) -> tuple[list, dict]:
    """Return (files at this level, nested subdirectories containing articles)."""
    files = []
    dirs: dict[Path, dict] = {}
    for md in sorted(folder.glob("*.md")):
        files.append((label(md.stem, ARTICLE_TITLES), md.relative_to(ROOT).as_posix()))
    for sub in sorted(folder.iterdir()):
        if sub.is_dir() and has_article(sub):
            dirs[sub] = collect(sub)
    return files, dirs


def render(folder: Path, node: tuple, indent: int, counts: list[int]) -> list[str]:
    """Render a folder. A folder with one file and no subfolder is inlined as one link."""
    files, dirs = node
    pad = "  " * indent
    lines: list[str] = []
    if len(files) == 1 and not dirs:
        title, path = files[0]
        lines.append(f"{pad}- [{title}]({path})")
        counts[0] += 1
        return lines
    if files:
        lines.append(f"{pad}- **{label(folder.name, GROUP_TITLES)}**")
        for title, path in sorted(files):
            lines.append(f"{pad}  - [{title}]({path})")
            counts[0] += 1
    for sub, subnode in dirs.items():
        if not (subnode[0] or subnode[1]):
            continue
        if len(subnode[0]) == 1 and not subnode[1]:
            title, path = subnode[0][0]
            lines.append(f"{pad}- [{title}]({path})")
            counts[0] += 1
        else:
            lines.append(f"{pad}- **{label(sub.name, GROUP_TITLES)}**")
            lines.extend(render(sub, subnode, indent + 1, counts))
    return lines


def main() -> None:
    out = [
        "- **🔬 ScienCurious**",
        "",
        "- **Home**",
        "  - [🏠 Welcome](README.md)",
        "",
    ]
    counts = [0]
    for folder, heading, _ in DOMAINS:
        root = ROOT / folder
        if not root.is_dir():
            continue
        out.append(f"- **{heading}**")
        out.extend(render(root, collect(root), 1, counts))
        out.append("")
    out.extend(
        [
            f"> 📚 {counts[0]} articles · generated by `scripts/build_sidebar.py`, do not hand-edit.",
            "",
            "- **Links**",
            "  - [📘 Facebook Page](https://www.facebook.com/profile.php?id=61598208715765)",
            "  - [🤗 HF Space](https://huggingface.co/spaces/KpihX/sciencurious)",
            "  - [GitHub](https://github.com/kpihx-labs/sciencurious)",
            "  - [GitLab](https://gitlab.com/kpihx-labs/sciencurious)",
        ]
    )
    (ROOT / "_sidebar.md").write_text("\n".join(out) + "\n", encoding="utf-8")
    print(f"sidebar generated: {counts[0]} articles")


if __name__ == "__main__":
    main()
