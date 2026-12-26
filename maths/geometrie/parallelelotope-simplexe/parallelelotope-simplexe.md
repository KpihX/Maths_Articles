# Volume d'un parallélotope · Volume intrinsèque d'un simplexe

> 🧠 Transcription intégrale d'un manuscrit de géométrie : le volume d'un parallélotope comme image d'un cube unité par une application linéaire, puis le volume intrinsèque d'un simplexe par récurrence sur la dimension.
> 📅 25 juillet 2025 — date portée par le nom du fichier source (`250727`, suivi de `131420`).
> 📚 Source : `parallelelotope-simplexe.pdf` — copie conforme du manuscrit `Parallélotope & Simplexe_250727_131420.pdf` (5 pages : 3 pages écrites, pages 4 et 5 blanches).
> ✍️ Manuscrit en français, transcrit mot-à-mot dans la voix de l'auteur (« On a », « Ainsi », « Donc », « Rq ») ; aucun schéma ni script ajouté.

## 📋 Table of Contents

1. [🧩 1. Volume d'un parallélotope](#1)
   1. [Définition et application linéaire](#11)
   2. [Métrique induite et calcul du volume](#12)
   3. [Rq : le cas $k = n$](#13)
2. [🧩 2. Volume intrinsèque d'un simplex](#2)
   1. [Cas du simplexe de base $\Delta^k$](#21)
   2. [Cas général du simplexe $S$](#22)
3. [🧩 3. Notes de lecture](#3)
4. [📚 References](#references)

## 🧩 1. <span id="1"></span>Volume d'un parallélotope

### <span id="11"></span>1.1 Définition et application linéaire

★ **Volume d'un parallélotope.** Soit un parallélotope $P$ engendré par la famille libre $(e_i)_{i=1}^{k}$ dans $\mathbb{R}^n$ ($k \le n$).

On a : $P = a_0 + \sum \lambda_i e_i\ ,\ \lambda_i \in [0;1]\ \forall i$ — avec « origine » annoté sous $a_0$.

Ainsi $P$ est l'image du cube unité par l'appl linéaire

$$
f : \mathbb{R}^n \longrightarrow \mathbb{R}^n
\qquad \lambda \longmapsto \sum \lambda_i e_i .
$$

### <span id="12"></span>1.2 Métrique induite et calcul du volume

La matrice induite est ainsi $M = M_f^T M_f$ car, pour $u, v \in \mathbb{R}^k$,

$$
\langle u, v\rangle_{\text{induit}} = \langle M_f u, M_f v\rangle = v^T (M_f^T M_f) v .
$$

La géométrie différentielle nous permet ainsi d'avoir

$$
V(P) = \int_{[0;1]^n} \sqrt{\det M}\; d\lambda = \sqrt{\det M}.
$$

Donc (résultat encadré dans le manuscrit) :

$$
V(P) = \sqrt{\det (M_f^T M_f)} = \sqrt{\det G},
\qquad \text{où}\quad G = M_f^T M_f = [\langle e_i, e_j\rangle]_{i,j}.
$$

### <span id="13"></span>1.3 Rq : le cas $k = n$

Rq : Dans le cas où $k = n$,

$$
V(P) = \sqrt{\det M_f^T \times \det M_f},
$$

$$
\left(V(P) = \det M_f = \det[e_1\ \dots\ (e_n)]\right)
$$

(dans $\mathbb{R}^n$ [illisible]) ($k \le n$).

## 🧩 2. <span id="2"></span>Volume intrinsèque d'un simplex

### <span id="21"></span>2.1 Cas du simplexe de base $\Delta^k$

★ **Volume intrinsèque d'un simplex.**

- Cas du simplexe de base $\Delta^k$ : défini par les points de base $A_0, A_1, \dots, A_k$, où $\overrightarrow{OA_i} = e_i\ \forall i$, les $e_i$ dans les vecteurs de base. Avec les $e_i := \overrightarrow{A_0 A_i}\ (i \ge 1)$ étant libres.

On a : $\Delta^k = a_0 + \sum_{i=1}^{k+1} \lambda_i e_i\ ,\ \lambda_i \ge 0\ \forall i$ et $\sum \lambda_i = 1\ \forall \lambda \in$ *(déf intrinsèque)*,

$$
= \left\{ A_0 + \sum_{i=1}^{k} \lambda_i v_i\ ,\ \lambda_i \ge 0\ \forall i\ \text{et}\ \sum \lambda_i \le 1\ \forall \lambda \in \right\}\quad (déf\ intrinsèque).
$$

**Hypothèse réc.** : $V(a\Delta^k) = \dfrac{a^k}{k!}\ \forall a \in \mathbb{R}_+^*$.

- pour $k = 1$ : $V(a\Delta^1) = \displaystyle\int_0^a d\lambda = a$ pour $a \in \mathbb{R}_+^*$.
- hérédité : soit $k \ge 2$ et $a \in \mathbb{R}_+^*$,

$$
V(a\Delta^k) = \int_{a\Delta^k} d\lambda
= \int_0^a \left( \int_{(a-\lambda_k)\Delta^{k-1}} d\lambda_1 \cdots d\lambda_{k-1} \right) d\lambda_k
$$

où $(a - \lambda_k)\Delta^{k-1} = \left\{ a_0 + \displaystyle\sum_{i=1}^{k-1} \lambda_i e_i\ ,\ \lambda_i \ge 0\ \forall i \le k-1\ \text{et}\ \sum_{i=1}^{k-1} \lambda_i \le a - \lambda_k \right\}$.

1. Par l'hypothèse de récurrence appliquée à $(a-\lambda_k)\Delta^{k-1}$ :

$$
V(a\Delta^k) = \int_0^a \frac{(a-\lambda_k)^{k-1}}{(k-1)!}\; d\lambda_k
$$

2. En intégrant :

$$
= \left[ \frac{-1}{k!} (a-\lambda_k)^k \right]_0^a
$$

3. D'où :

$$
V(a\Delta^k) = \frac{a^k}{k!}.
$$

Donc (résultat encadré dans le manuscrit) :

$$
V(a\Delta^k) = \frac{a^k}{k!}.
$$

En particulier (résultat encadré dans le manuscrit) :

$$
V(\Delta^k) = \frac{1}{k!}.
$$

### <span id="22"></span>2.2 Cas général du simplexe $S$

- Cas général du simplexe $S$ engendré par $M_0, \dots, M_k$, avec les $v_i := \overrightarrow{M_0 M_i}\ (i \ge 1)$ formant une famille libre.

$$
S = \left\{ M_0 + \sum \lambda_i v_i\ ,\ \lambda_i \ge 0\ \forall i\ \text{et}\ \sum \lambda_i \le 1 \right\}.
$$

$S$ est l'image du simplexe élémentaire (translaté par $\overrightarrow{A_0 M_0}$) $\Delta^{k'}$ par l'appl linéaire

$$
f : \mathbb{R}^k \longrightarrow \mathbb{R}^n
\qquad \lambda \longmapsto \sum \lambda_i v_i .
$$

Ainsi

$$
V(S) = \int_{\Delta^{k'}} \sqrt{\det (M_f^T M_f)}\; d\lambda
$$

$$
V(S) = \sqrt{\det (M_f^T M_f)}\ \underbrace{V(\Delta^{k'})}_{=\,V(\Delta^k)}
= \sqrt{\det (M_f^T M_f)}\; V(\Delta^k).
$$

Donc (résultat encadré dans le manuscrit) :

$$
V(S) = \frac{\sqrt{\det (M_f^T M_f)}}{k!} = \frac{\sqrt{\det G}}{k!},
\qquad \text{où}\quad G = [\langle v_i, v_j\rangle].
$$

Rq : Si $k = n$,

$$
V(S) = \frac{\sqrt{\det (M_f^T)\ \det (M_f)}}{k!} = \frac{\det M_f}{k!},
$$

d'où (résultat encadré dans le manuscrit) :

$$
V(S) = \frac{\det[v_1\ \dots\ v_n]}{k!}.
$$

## 🧩 3. <span id="3"></span>Notes de lecture

- **Page 1** — la note entre parenthèses « (dans $\mathbb{R}^n$ [illisible]) ($k \le n$) » : un mot abrégé, illisible, suit $\mathbb{R}^n$ ; seule cette occurrence est marquée `[illisible]`.
- **Page 1** — l'application est écrite $f : \mathbb{R}^n \to \mathbb{R}^n$ dans le manuscrit (alors que $\lambda \in \mathbb{R}^k$, cf. $f : \mathbb{R}^k \to \mathbb{R}^n$ en p. 3) : transcrit tel quel, sans correction.
- **Page 1** — le domaine d'intégration est écrit $[0;1]^n$ dans le manuscrit (alors que le cube considéré est celui de $\mathbb{R}^k$) : transcrit tel quel, sans correction.
- **Page 1** — le produit scalaire induit est écrit $v^T (M_f^T M_f) v$ dans le manuscrit : transcrit tel quel.
- **Page 2** — les deux définitions du simplexe s'achèvent par la notation inachevée « $\forall \lambda \in$ » suivie de la mention « déf intrinsèque » : transcrite telle quelle.
- **Pages 4 et 5** — fond gris uniforme, aucune écriture : pages blanches, sans contenu à transcrire.
- **Abréviations du manuscrit** conservées : $appl$ (application), $Rq$ (Remarque), $Hypothèse\ réc.$ (hypothèse de récurrence), $déf$ (définition), $∀$ (pour tout), $\in$ (dans).

## 📚 References

- Manuscrit source : `parallelelotope-simplexe.pdf`, copie conforme de `Parallélotope & Simplexe_250727_131420.pdf` (3 pages écrites + 2 pages blanches).
- Convention de transcription et de mise en page : [coniques-rapport](maths/geometrie/coniques-rapport/coniques-rapport.md) (article du même projet).
