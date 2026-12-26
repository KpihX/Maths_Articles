# Intégrale de $\ln(\sin x)$ — transcription fidèle

> 🧾 **Manuscrit original :** `integrale-log-sinus.pdf` (scan, 3 pages — 2 pages écrites, page 3 blanche) · ✍️ KpihX
> 📅 **Date :** 22 août 2025, 19 h 18 (d'après le nom de fichier `Notes_250822_191838.pdf`)
> 📄 **Source scannée :** [integrale-log-sinus.pdf](integrale-log-sinus.pdf) (copie conforme de `Notes_250822_191838.pdf`)
> 🔍 **Statut :** transcrit mot à mot des 2 pages écrites (rendus `/var/tmp/flow/05/page-1.png`, `page-2.png` ; page 3 vide), écriture rapide à l'encre blanche sur fond noir. Les astérisques de l'auteur, les parenthèses et l'encadré final sont conservés ; seules les corrections évidentes de plume sont apportées. Aucun schéma, aucun script. Les lectures incertaines sont signalées `[lecture incertaine — …]` et récapitulées dans les **Notes de lecture**.

---

## 📋 Table of Contents

- [🧩 1. Énoncé (page 1)](#1)
- [🧩 2. Signe de $I$ (page 1)](#2)
- [🧩 3. Convergence de l'intégrale (page 1)](#3)
- [🧩 4. Substitution $t=\frac{\pi}{2}-x$ (page 1)](#4)
- [🧩 5. Calcul de $2I$ (page 2)](#5)
- [🧩 6. Résultat final encadré (page 2)](#6)
- [📖 Notes de lecture](#notes)
- [📚 References](#references)

---

## 🧩 1. Énoncé (page 1) <span id="1"></span>

Encadré, titre souligné en haut à droite :

$$I = \int_0^{\pi/2} \ln(\sin x)\,dx$$

## 🧩 2. Signe de $I$ (page 1) <span id="2"></span>

✱ $I < 0$ car $\forall x \in [0, \pi/2]$, $\sin x \in [0, 1]$, d'où $\ln(\sin x) \leq 0$.

## 🧩 3. Convergence de l'intégrale (page 1) <span id="3"></span>

✱ Comme $-\ln(\sin x) \geq 0$

et

$$\lim_{x \to 0} \frac{-\ln(\sin x)}{x^{0,5}}$$

[lecture incertaine — un trait minuscule avant $x^{0,5}$ sous la barre de fraction peut se lire comme $1/x^{0,5}$]

" $=$ $\displaystyle\lim_{x\to 0} -\sin^{0,5} \ln(\sin x) \times \frac{x^{0,5}}{\sin^{0,5}} \quad$ [lecture incertaine — groupement des exposants $0,5$]

" $=$ $0 \times 1$

" $=$ $0$

Ainsi $-\ln(\sin x) = O\!\left(\frac{1}{x^{0,5}}\right)$.

Donc $I \in \mathbb{R}$.

## 🧩 4. Substitution $t=\frac{\pi}{2}-x$ (page 1) <span id="4"></span>

✱ $I = \displaystyle\int_0^{\pi/2} \ln(\sin x)\,dx = ?$

✱✱ $I = \displaystyle\int_0^{\pi/2} \ln(\cos t)\,dt$ — avec, noté sous l'intégrale : $t = \frac{\pi}{2} - x$.

## 🧩 5. Calcul de $2I$ (page 2) <span id="5"></span>

✱✱ $2I = \displaystyle\int_0^{\pi} \ln(\sin t \cos t)\,dt$

$=$ $\displaystyle\int_0^{\pi} \ln\!\left(\frac{1}{2}\sin 2t\right)dt$

$=$ $-\dfrac{\pi}{2}\ln 2 + \displaystyle\int_0^{\pi} \ln(\sin 2t)\,dt$

$=$ $-\dfrac{\pi}{2}\ln 2 + \dfrac{1}{2}\displaystyle\int_0^{\pi} \ln(\sin x)\,dx$ — annotation en marge, à gauche : $x = 2t$.

$=$ $-\dfrac{\pi}{2}\ln 2 + \dfrac{1}{2}\left(I + \displaystyle\int_0^{\pi/2} \ln(\sin x)\,dx\right)$

$=$ $-\dfrac{\pi}{2}\ln 2 + \dfrac{1}{2}\left(I + \displaystyle\int_0^{\pi/2} \ln(\cos t)\,dt\right)$ — annotation en marge, à gauche : $t = \frac{\pi}{2} - x$ ; un accolade souligne $\int_0^{\pi/2} \ln(\cos t)\,dt$ avec, dessous, « $= I$ ».

Donc $I = -\dfrac{\pi}{2}\ln 2$.

## 🧩 6. Résultat final encadré (page 2) <span id="6"></span>

Donc

$$\boxed{\,I = \int_0^{\pi/2} \ln(\sin x)\,dx = -\frac{\pi}{2}\ln 2\,}$$

---

## 📖 Notes de lecture <span id="notes"></span>

- Page 3 : vide (aucun manuscrit).
- `[lecture incertaine]` p. 1, ligne de la limite : le trait minuscule précédant $x^{0,5}$ sous la barre de fraction est ambigu (lu $x^{0,5}$, avec l'hypothèse $1/x^{0,5}$ en réserve).
- `[lecture incertaine]` p. 1, ligne de décomposition : le groupement exact des exposants $0,5$ dans $-\sin^{0,5}\ln(\sin x)\times \dfrac{x^{0,5}}{\sin^{0,5}}$ est peu lisible ; transcription au plus près des traits visibles, sans correction du raisonnement.
- `[lecture incertaine]` p. 2, dernière ligne de calcul : l'annotation $t = \frac{\pi}{2} - x$ est partiellement coupée en marge gauche ; l'accolade « $= I$ » est, elle, parfaitement lisible.
- Aucun passage totalement illisible (`[illisible]`) : seule la page 3 est vide.

---

## 📚 References <span id="references"></span>

- Manuscrit original : `Notes_250822_191838.pdf` (22 août 2025, 19 h 18), transcrit ici sous le nom [integrale-log-sinus.pdf](integrale-log-sinus.pdf).
- Pages scannées : `/var/tmp/flow/05/page-1.png`, `page-2.png`, `page-3.png` (blanche).
- Résultat : $I = -\dfrac{\pi}{2}\ln 2$.
