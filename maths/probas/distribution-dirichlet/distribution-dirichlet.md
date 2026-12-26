# Distribution de Dirichlet — transcription fidèle

> 🧾 **Manuscrit original :** `distribution-dirichlet.pdf` (scan, 6 pages — 3 pages écrites, pages 4 à 6 blanches) · ✍️ KpihX
> 📅 **Date :** 26 juillet 2025, 05 h 01 (d'après le nom de fichier `Distribution de Dirichlet_250726_050151.pdf`)
> 📄 **Source scannée :** [distribution-dirichlet.pdf](distribution-dirichlet.pdf) (copie conforme du PDF original)
> 🔍 **Statut :** transcrit au plus près des 3 pages écrites (rendus `/var/tmp/flow/02/page-1.png` à `page-3.png`), encre noire sur fond clair. Astérisques de l'auteur, encadrés, flèches et annotations marginales conservés ; seules les corrections évidentes de plume sont apportées. Aucun schéma, aucun script. Les lectures douteuses sont marquées `[lecture incertaine — …]` et récapitulées en fin de fichier.

---

## 📋 Table of Contents

- [🧩 1. Énoncé : constante de normalisation (page 1)](#1)
- [🧩 2. Changement de variables vers le simplexe (page 1)](#2)
- [🧩 3. Jacobien et difféomorphisme (page 1)](#3)
- [🧩 4. Calcul de $B(\alpha)$ (page 2)](#4)
- [🧩 5. Densité marginale $f_{X_n}$ (page 2)](#5)
- [🧩 6. Identité bêta et espérance (page 3)](#6)
- [📖 Notes de lecture](#notes)
- [📚 References](#references)

---

## 🧩 1. Énoncé : constante de normalisation (page 1) <span id="1"></span>

✱ Encadré, en haut de la page :

$$I = \int_{\Delta^{k-1}} \prod_{i=1}^{k} x_i^{\alpha_i-1}\, dx_i = ? \qquad \text{where } \Delta^{k-1} = \{x \in \mathbb{R}^k \ /\ \forall i,\ x_i > 0,\ \textstyle\sum_i x_i = 1\}$$

$(k > 2)$

On part des intégrales gamma :

$$\prod_i \Gamma(\alpha_i) = \prod_i \int_0^{\infty} x_i^{\alpha_i-1} e^{-x_i}\, dx_i$$

$$= \int_{(\mathbb{R}_+^\ast)^k} \Big(\prod_i x_i^{\alpha_i-1}\Big)\, e^{-\sum_i x_i}\, \prod_i dx_i \qquad \text{par Fubini}\ \ [\text{lecture incertaine — « par hObini »}]$$

## 🧩 2. Changement de variables vers le simplexe (page 1) <span id="2"></span>

Soit $\varphi : \mathbb{R}_+^k \longrightarrow J = \{y \in \mathbb{R}^k \ /\ \sum_{i=1}^{k-1} y_i \leq 1\} = \Delta_{\leq 1}^{k-1} \times \mathbb{R}_+$, avec $y_n = \sum_i x_i$ :

$$x \longmapsto y = \begin{pmatrix} x_1/y_n \\ \vdots \\ x_{n-1}/y_n \\ \sum_i x_i \end{pmatrix}$$

$\varphi$ est bijective, car pour $y \in J$, tout $x \in \Delta$ est donné de façon unique par

$$x = \begin{pmatrix} y_1 y_n \\ \vdots \\ y_{n-1} y_n \\ y_n - \sum_{i=1}^{k-1} y_i y_n \end{pmatrix}$$

Il vient par suite que $\varphi$ est un Difféomorphisme (évident !).

## 🧩 3. Jacobien et difféomorphisme (page 1) <span id="3"></span>

Et on a :

$$J_{\varphi^{-1}}(y) = \begin{pmatrix} y_n & 0 & \cdots & 0 & y_1 \\ 0 & y_n & & 0 & y_2 \\ \vdots & & \ddots & & \vdots \\ 0 & \cdots & 0 & y_n & y_{k-1} \\ -y_n & -y_n & \cdots & -y_n & y_n - \sum_i y_i \end{pmatrix}$$

$$\big|J_{\varphi^{-1}}(y)\big| = \begin{vmatrix} y_n & 0 & \cdots & 0 & y_1 \\ 0 & y_n & & & y_2 \\ \vdots & & \ddots & & \vdots \\ 0 & \cdots & 0 & y_n & y_{k-1} \\ 0 & \cdots & 0 & 0 & 1 \end{vmatrix}$$

$$= y_n^{k-1}\ \ [\text{lecture incertaine — facteur terminal illisible en bas de page}]$$

## 🧩 4. Calcul de $B(\alpha)$ (page 2) <span id="4"></span>

Ainsi

$$\prod_i \Gamma(\alpha_i) = \int_J \Big(\prod_{i=1}^{k-1} y_i^{\alpha_i-1}\Big)\, y_n^{\sum \alpha_i - 1} \times \Big(y_n - \sum_{i=1}^{k-1} y_i y_n\Big) \times e^{-y_n}\, \prod_i dy_i$$

$$= \int_{\Delta_{\leq 1}^{k-1}} \Big(\prod_{i=1}^{k-1} y_i^{\alpha_i-1}\Big)\, \Big(1 - \sum_{i=1}^{k-1} y_i\Big)^{\sum \alpha_i - 1}\, \prod_i dy_i \int_{\mathbb{R}_+} y_n^{\sum \alpha_i - 1} e^{-y_n}\, dy_n$$

$$= I \times \Gamma\Big(\sum \alpha_i\Big)$$

Donc

$$\int_{\Delta^{k-1}} \prod_i y_i^{\alpha_i-1}\, dy_i = \frac{\prod_i \Gamma(\alpha_i)}{\Gamma(\sum_i \alpha_i)} = B(\alpha)$$

## 🧩 5. Densité marginale $f_{X_n}$ (page 2) <span id="5"></span>

✱ $f_{X_n}(x_n) = ?$ , $x_n \in [0,1]$ :

$$f_{X_n}(x_n) = x_n^{\alpha_n-1} \int_{(n-1)\Delta^{k-1}} \prod_{i=2}^{k} x_i^{\alpha_i-1}\, dx_i \times \frac{1}{B(\alpha)}$$

$$= x_n^{\alpha_n-1} \times \int_{\Delta^{k-2}} \prod_{i=2}^{k} y_i^{\alpha_i-1} \times (1-x_n)^{\sum_{i=2}^{k}\alpha_i-(k-1)} \times (1-x_n)^{k-2}\, \prod dy_i \times \frac{1}{B(\alpha)}$$

$$= x_n^{\alpha_n-1} (1-x_n)^{\sum_{i=2}^{k}\alpha_i - 1}\, \frac{1}{B(\alpha_1,\ \sum_{i=2}^{k}\alpha_i)}\ \ [\text{lecture incertaine — encadré final}]$$

Annotation à droite, reliée par une flèche :

> où $\forall i \leq i < K$, $y_i' = \dfrac{x_i}{1-x_n}$ et $y_n' = 1 - \displaystyle\sum_{i=2}^{k} y_i'$
>
> (En fait il faut passer par le Jacobien mais sur un espace de dim $k-2$)

## 🧩 6. Identité bêta et espérance (page 3) <span id="6"></span>

D'où $\forall i$, $X_i \sim \beta(\alpha_i,\ \sum_{j \neq i} \alpha_j)$ `[lecture incertaine — la notation manuscrite est abrégée]`

[Rd]

$$\frac{B(\alpha)}{B(\alpha,\beta)} = \frac{\prod_i \Gamma(\alpha_i)\, \Gamma(\sum \alpha_i + \sum \beta_i)}{\Gamma(\sum \alpha_i)\, \prod \Gamma(\alpha_i)\, \prod \Gamma(\beta_i)}$$

$$= \frac{\Gamma(\sum \alpha_i + \sum \beta_i)}{\Gamma(\sum \alpha_i)\, \prod \Gamma(\beta_i)}$$

$$= \frac{1}{B(\alpha+\beta)} \times \frac{1}{B(\beta)}\ \ [\text{lecture incertaine — facteurs}]$$

Encadré :

$$\big|\ B(\alpha,\beta) = B(\alpha)\, B(\beta)\, B(\alpha+\beta)\ \big|\ \ [\text{lecture incertaine — la barre de division est peu visible}]$$

Pour $\alpha \in \mathbb{R}$, $B(\alpha) = 1$ :

$$\Longrightarrow\ B(\alpha,\beta) = B(\beta)\, B(\alpha+\beta)$$

$$\Longrightarrow\ \boxed{\ \frac{B(\beta)}{B(\alpha,\beta)} = \frac{1}{B(\alpha+\beta)}\ }$$

✱ $E[X_i] = \dfrac{\alpha_i}{\sum_{i=2}^{k}\alpha_i} = \dfrac{\alpha_i}{\sum \alpha_i}$

---

## 📖 Notes de lecture <span id="notes"></span>

- Pages 4, 5 et 6 : vides (aucun manuscrit).
- `[lecture incertaine]` p. 1 : « par Fubini » lu d'après « par hObini » ; le nom est peu lisible mais le sens (intégrale produit) est certain.
- `[lecture incertaine]` p. 1, bas de la matrice : le facteur final après $y_n^{k-1}$ est coupé par le bord de la page ; non reconstruit.
- `[lecture incertaine]` p. 2 : la dernière ligne de la densité marginale et son dénominateur $B(\cdot,\cdot)$ sont très compacts ; transcription au plus près des traits visibles, sans correction du raisonnement.
- `[lecture incertaine]` p. 3 : notation abrégée de la loi bêta ; facteurs de la ligne $\frac{B(\beta)}{B(\alpha,\beta)}$ ; et barre de division dans l'encadré $B(\alpha,\beta)$ — tous conservés tels quels, sans garantie.
- Aucun passage totalement illisible (`[illisible]`).

---

## 📚 References <span id="references"></span>

- Manuscrit original : `Distribution de Dirichlet_250726_050151.pdf` (26 juillet 2025, 05 h 01), transcrit ici sous le nom [distribution-dirichlet.pdf](distribution-dirichlet.pdf).
- Pages scannées : `/var/tmp/flow/02/page-1.png` à `page-6.png` (pages 4 à 6 blanches).
- Résultats conservés : $B(\alpha) = \prod\Gamma(\alpha_i)/\Gamma(\sum\alpha_i)$ ; $f_{X_n}(x_n) \propto x_n^{\alpha_n-1}(1-x_n)^{\sum_{i\neq n}\alpha_i-1}$ ; $E[X_i] = \alpha_i/\sum\alpha_i$.
