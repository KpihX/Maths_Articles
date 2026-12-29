# Équation de Riccati par séries entières

> [Rendu du manuscrit OneNote et du brouillon](riccati-series-entieres-one-note.pdf). Les crochets signalent les passages dont la lecture est incertaine.

## Page 1 · Résolution

[Marque raturée en haut de page.]

$$(E):\quad y'(x)+2x=y^2(x)$$

$$(E)\Leftrightarrow y'(x)=-2x+y^2(x)$$

* Linéarisons $(E)$ avec le changement de fonction $y=-z'/z$

On a :

$$y'=-\left(\frac{z''}{z}-\frac{z'^2}{z^2}\right)$$

Ainsi

$$(E)\Leftrightarrow-\left(\frac{z''}{z}-\frac{z'^2}{z^2}\right)=-2x+\frac{z'^2}{z^2}$$

$$\Leftrightarrow z''-2xz=0\quad(E_1)$$

$(E_1)$ est une équation diff lin d’ordre 2 ;

Son ~~ensemble de solution~~ [fin raturée illisible]

* Cherchons une racine particulière développable en série entière $z_1$

$$\exists (a_n)_{\mathbb N}\in\mathbb R^{\mathbb N}\ /\ z_1=\sum_{n\ge0}a_nx^n$$

On a

$$z_1'=\sum_{n\ge1}a_nnx^{n-1}\qquad\text{et}\qquad z_1''=\sum_{n\ge2}a_nn(n-1)x^{n-2}$$

$$
\begin{aligned}
&=2a_2+\text{[suite effacée, avec un }3\text{ visible]}\\
&=2a_2+\text{[suite effacée, avec }n+3,\ 3,\ 2,\ n+1\text{ visibles]}
\end{aligned}
$$

Ainsi $z_1$ vérifie $(E_1)$

$$\Rightarrow\text{[début effacé]}\ -2x\sum_{n\ge0}a_nx^n=0$$

$$\Rightarrow 2a_2+\sum_{n\ge0}[a_{n+3}(n+3)(n+2)-2a_n]x^{n+1}=0$$

$$\Rightarrow\begin{cases}
a_2=0\\
\forall n\ge0,\quad a_{n+3}=\dfrac{2a_n}{(n+2)(n+3)}
\end{cases}$$

* Vu que $a_2=0$, $\forall k\in\mathbb N$, $a_{2+3k}=0$
* En fixant $a_1=0$ et $a_0=1$, $\forall k\in\mathbb N$, $a_{1+3k}=0$

Soit $k\in\mathbb N^*$.

$$
\begin{aligned}
a_{3k}
&=\frac{2a_{3(k-1)}}{3(3k+2)(k+1)}\\
&=\frac{2}{3(3k+2)(k+1)}\times\frac{2}{3(3k-1)k}\times a_{3(k-2)}\qquad\text{pour }k\ge2
\end{aligned}
$$

## Page 2 · Résolution (suite)

$$
\begin{aligned}
&\vdots\\
&=\left(\frac23\right)^k\times\frac1{(3k+2)(3k-1)\cdots8\times5}\times\frac1{(k+1)k\cdots3\times2}\times a_0\\
&=\left(\frac23\right)^k\times\frac{[(3k)(3(k-1))\cdots(3\times2)][(3k+1)(3k-2)\cdots7]\times4!}{(3k+2)!}\times\frac1{(k+1)!}\\
&=\frac{2^{k+3}}{3^{k-1}}\times\frac{3^{k-1}k!}{(3k+2)!(k+1)!}\prod_{i=2}^{k}(3i+1)
\end{aligned}
$$

Ainsi

$$a_{3k}=\frac{2^{k+3}}{(k+1)(3k+2)!}\prod_{i=2}^k(3i+1)$$

Ainsi $z_1=\displaystyle\sum_{k\ge0}\frac{2^{k+3}}{(k+1)(3k+2)!}\prod_{i=2}^k(3i+2)x^{3k}$ est une solution particulière de $(E_1)$

En fixant plutôt $a_0=0$ et $a_1=1$, on obtient une autre solution particulière de $(E_1)$ cette fois-ci de la forme $z_2=\displaystyle\sum_{k\ge0}a_{3k+1}x^{3k+1}$

On voit ainsi que $z_1$ et $z_2$ sont non liées.

Par conséquent, vu que l’ensemble solution de $(E_1)$ est de dim 2,

Il vient que $\exists a,b\in\mathbb R\ /\ z=az_1+bz_2$

En revenant à $(E)$, $\exists a,b\in\mathbb R\ /\ y=-z'/z$

$$y=-\frac{az_1'+bz_2'}{az_1+bz_2}$$

Donc

$$S_c=\left\{-\frac{az_1'+bz_2'}{az_1+bz_2},\ a,b\in\mathbb R\right\}$$

## Page 3 · Brouillon (1/3)

$$(E):\quad y'(x)+2x=y^2(x)$$

$$(E)\Leftrightarrow y'-y^2=2x$$

Posons $z=\dfrac1y\Rightarrow y=\dfrac1z\Rightarrow y'=-\dfrac{z'}{z^2}$

$$
\begin{aligned}
(E)&\Leftrightarrow -\frac{z'}{z^2}-\frac1{z^2}=2x\\
&\Leftrightarrow -(z'+1)=2xz^2\\
&\Leftrightarrow z'+2xz^2=-1
\end{aligned}
$$

Posons $y=\dfrac1{z^\alpha}\Rightarrow y'=-\dfrac{\alpha z'}{z^{\alpha+1}}$

$$
\begin{aligned}
(E)&\Leftrightarrow -\frac{\alpha z'}{z^{\alpha+1}}-\frac1{z^{2\alpha}}=2x\\
&\Leftrightarrow -\alpha z'z^{\alpha-1}-1=2xz^{2\alpha}
\end{aligned}
$$

## Page 4 · Brouillon (2/3)

$$(E)\Leftrightarrow y'-y^2=2x$$

Posons $z=e^y\Rightarrow y=\ln z$

$$\Rightarrow y'=\frac{z'}z$$

$$(E)\Leftrightarrow \frac{z'}z-\ln^2 z=2x$$

Posons $z=\ln y\Rightarrow y=e^z$

$$(E)\Leftrightarrow z'e^z-e^{2z}=2x$$

$$
\begin{aligned}
(E)&\Leftrightarrow y'-y^2=2x\\
&\Leftrightarrow y'=y^2+2x
\end{aligned}
$$

Posons $z=y^2\Rightarrow y=\sqrt z$

$$(E)\Leftrightarrow\frac{z'}{2\sqrt z}=z+2x$$

## Page 5 · Brouillon (3/3)

Posons $z=y^2+2x\Rightarrow y=\sqrt{z-2x}$

$$\Rightarrow y'=\frac{z'-2}{2\sqrt{z-2x}}$$

$$(E)\Leftrightarrow\frac{z'-2}{\sqrt{z-2x}}=z$$

$$(E)\Leftrightarrow y'=y^2+2x$$

$$y'+f'=y^2+g\qquad\text{avec}\quad\left\{g-f'=2x\right.$$

$$(E)\Leftrightarrow\frac{y'}{2x}=\frac{y^2}{2x}+1$$

$$\frac{y^2}{2x}=z^2\qquad z=\frac{y}{\sqrt{2x}}\qquad y'=z'\sqrt{2x}+\frac{z}{2\sqrt{2x}}=z^2+1$$
