# Minorations de $\sum_{k=1}^{n}|\cos k|$ — transcription fidèle

> 🧾 **Manuscrit original :** `somme-cosinus.pdf` (scan, 4 pages — 3 pages écrites, page 4 blanche) · ✍️ KpihX
> 📅 **Date :** 23 août 2025, 13 h 03 (d'après le nom de fichier `Notes_250823_130309.pdf`)
> 📄 **Source scannée :** [somme-cosinus.pdf](somme-cosinus.pdf) (copie conforme de `Notes_250823_130309.pdf`)
> 🔍 **Statut :** transcrit mot à mot des 3 pages écrites (rendus `/var/tmp/flow/06/page-{1,2,3,4}.png` ; page 4 vide), écriture rapide à l'encre blanche sur fond noir, calculs compacts par endroits. Astérisques de l'auteur, soulignements, flèches de monotonie et ratures conservés ; seules les corrections évidentes de plume sont apportées. Aucun schéma, aucun script. Les passages peu lisibles sont notés `[lecture incertaine — …]` et récapitulés dans les **Notes de lecture**.

---

## 📋 Table of Contents

- [🧩 1. Énoncé et idée de départ (page 1)](#1)
- [🧩 2. Cas $n=2m$ (page 1)](#2)
- [🧩 3. Cas $n=2m+1$ (page 1)](#3)
- [🧩 4. Réduction à une fonction $\pi$-périodique (page 2)](#4)
- [🧩 5. Expression par morceaux de $f$ sur $[0,\pi]$ (page 2)](#5)
- [🧩 6. Minorations sur les trois intervalles (page 2)](#6)
- [🧩 7. Extrapolation : minoration optimisée (page 3)](#7)
- [📖 Notes de lecture](#notes)
- [📚 References](#references)

---

## 🧩 1. Énoncé et idée de départ (page 1) <span id="1"></span>

Encadré, titre souligné :

$$\sum_{k=1}^{n} |\cos k| \geq \frac{n}{4}\ ?\qquad (n \in \mathbb{N}^*)$$

✱ On peut `[lecture incertaine — « considérer », lu « con…dérer »]` que $|\cos k| + |\cos k+1| > 0,15$ pour autant de valeurs de $k$ qu'on peut `[lecture incertaine — mot de fin de ligne peu lisible]` et ainsi conjecturer ce résultat.

✱ Si ce résultat s'avérait, on aurait :

## 🧩 2. Cas $n=2m$ (page 1) <span id="2"></span>

✱✱ pour $n = 2m \in \mathbb{N}^*$,

$$\sum_{k=1}^{n} |\cos k| = \sum_{k=1}^{m} |\cos(2k-1)| + |\cos(2k)|$$

$$\geq \sum_{k=1}^{m} \frac{1}{2}$$

$$\geq \frac{m}{2} = \frac{n}{4}$$

## 🧩 3. Cas $n=2m+1$ (page 1) <span id="3"></span>

✱✱ pour $n = 2m+1 \in \mathbb{N}^*$,

$$\sum_{k=1}^{n} |\cos k| = |\cos(1)| + \sum_{k=1}^{m} |\cos(2k)| + |\cos(2k+1)|$$

$$\geq 0,15 + \sum_{k=1}^{m} 0,15$$

$$\geq \frac{1}{2}(1+m)$$

$$\geq \frac{1}{2}\left(1 + \frac{n-1}{2}\right)$$

$$\geq \frac{n}{4} + \frac{1}{4}$$

$$> \frac{n}{4}$$

✱ Ainsi il suffit de montrer que $\forall k \in \mathbb{N}^*$, $|\cos k| + |\cos(k+1)| > 0,15$ pour avoir le résultat [fin de ligne coupée par le bas de la page].

## 🧩 4. Réduction à une fonction $\pi$-périodique (page 2) <span id="4"></span>

[En haut, queue de la phrase de la page 1 : « $|\cos k|+|\cos(k+1)| > 0,15$ … ce résultat ».]

✱✱ Posons pour cela $f(x) = |\cos x| + |\cos(x+1)|$, $x \in \mathbb{R}_+$.

$f$ est $\pi$-périodique ; l'étude de son signe peut ainsi se restreindre à $[0, \pi]$.

Dans $[0, \pi]$,

✱✱✱ $\cos x \geq 0 \iff x \in [0, \pi/2]$

✱✱✱ $\cos(x+1) \geq 0 \iff x \in [0, \pi/2 - 1]$

## 🧩 5. Expression par morceaux de $f$ sur $[0,\pi]$ (page 2) <span id="5"></span>

Ainsi

$$f(x) = \begin{cases} \cos x + \cos(x+1), & x \in [0, \pi/2 - 1] \\ \cos x - \cos(x+1), & x \in [\pi/2 - 1, \pi/2] \\ -\cos x - \cos(x+1), & x \in [\pi/2, \pi] \end{cases}$$

$$= \begin{cases} 2\cos(x+0,5)\cos(0,5), & x \in [0, \pi/2 - 1] \\ 2\sin(x+0,5)\sin(0,5), & x \in [\pi/2 - 1, \pi/2] \\ -2\cos(x+0,5)\cos(0,5), & x \in [\pi/2, \pi] \end{cases}$$

## 🧩 6. Minorations sur les trois intervalles (page 2) <span id="6"></span>

✱✱✱ Pour $x \in [0, \pi/2 - 1]$, $f$ est $\searrow$, d'où

$$f(x) \geq f(\pi/2 - 1) = 2\cos(\pi/2 - 0,5)\cos(0,5) > 0,84$$

Donc $f(x) > 0,15$.

✱✱✱ Pour $x \in [\pi/2 - 1, \pi/2]$, $f$ est $\nearrow$, d'où

$$f(x) \geq f(\pi/2 - 1) > 0,84 \Rightarrow f(x) > 0,15$$

✱✱✱ Pour $x \in [\pi/2, \pi]$, $f$ est $\nearrow$, d'où

$$f(x) \geq f(\pi/2) > 0,84 \Rightarrow f(x) > 0,15$$

## 🧩 7. Extrapolation : minoration optimisée (page 3) <span id="7"></span>

Par conséquent $\forall k \in$ `[illisible — début de ligne coupé en haut de page]`, $f(k) > 0,15$.

✱ En particulier pour $n \in \mathbb{N}^*$, $f(n) > 0,15$.

[En marge, à droite, un griffonnage isolé : « $\dfrac{\cos k}{1}$ ».]

**Extrapolation** (souligné) : On peut améliorer la minoration de départ, vu que de ce qui précède

$$f(x) \geq 2\cos(\pi/2 - 0,5)\cos(0,5)$$

" $=$ $2\sin(0,5)\cos(0,5)$

" $=$ $\sin 1$

Donc pour $n \in \mathbb{N}^*$,

$$\sum_{k=1}^{n} |\cos k| \geq \frac{n\sin(1)}{2} > 0,42\,n$$

$n \in 2\mathbb{N}+1$ :

$$\sum_{k=1}^{n} |\cos k| \geq \cos(1) + \sin(1)\frac{(n-1)}{2}$$

$$> \frac{n\sin 1}{2}$$

$$> \left(\cos 1 - \frac{\sin 1}{2}\right) + \frac{n\sin 1}{2}$$

$$= 0,11 + 0,42\,n$$

---

## 📖 Notes de lecture <span id="notes"></span>

- Page 4 : vide (aucun manuscrit).
- `[lecture incertaine]` p. 1, première ligne : le verbe après « On peut » est lu « considérer » d'après les traits « con…dérer » ; non garanti.
- `[lecture incertaine]` p. 1, même ligne : le mot de fin (« …qu'on peut … ») est peu lisible ; le sens probable est « trouver », non retenu comme certain.
- `[lecture incertaine]` p. 1, haut de la page suivante : la queue de phrase « $|\cos k|+|\cos(k+1)|>0,15$ … ce résultat » est coupée ; seule la fin est lisible.
- `[illisible]` p. 3, première ligne : le début « Par conséquent $\forall k \in$ … » est tronqué par le bord supérieur de l'image ; seul « $f(k) > 0,15$ » est lisible, le domaine annoncé n'est pas restitué.
- Griffonnage isolé p. 3, à droite (« $\cos k / 1$ ») : conservé tel quel, sans interprétation.
- Le passage p. 1 (« $\geq 0,15 + \sum 0,15 \geq \frac{1}{2}(1+m)$ ») est transcrit tel quel, sans correction du raisonnement.

---

## 📚 References <span id="references"></span>

- Manuscrit original : `Notes_250823_130309.pdf` (23 août 2025, 13 h 03), transcrit ici sous le nom [somme-cosinus.pdf](somme-cosinus.pdf).
- Pages scannées : `/var/tmp/flow/06/page-1.png`, `page-2.png`, `page-3.png`, `page-4.png` (blanche).
- Résultats : $\sum_{k=1}^n |\cos k| \geq n\sin(1)/2 > 0,42\,n$ (cas pair) ; $\cos(1)+\sin(1)(n-1)/2 > 0,11+0,42\,n$ (cas impair).
