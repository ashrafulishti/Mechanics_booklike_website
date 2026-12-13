/* Unit II — Chapter 2: Waves & Vibrations */
window.BOOK_CHAPTERS = window.BOOK_CHAPTERS || {};
window.BOOK_CHAPTERS.ch2 = { html: String.raw`

<header class="chapter-open">
  <p class="chapter-number">Unit II · Chapter 2</p>
  <h1>Waves &amp; Vibrations</h1>
  <p><em>Primary reference: S. P. Puri, <em>Fundamentals of Vibrations and Waves</em>; Resnick &amp; Halliday. Section content follows your teacher's reference notes.</em></p>
</header>

<h3>How this chapter follows your syllabus</h3>
<table><thead><tr><th>Syllabus topic</th><th>Here</th></tr></thead><tbody>
<tr><td>Simple harmonic motion</td><td>§2.1, §2.2</td></tr>
<tr><td>Damped and forced harmonic vibrations</td><td>§2.3, §2.4</td></tr>
<tr><td>Waves in elastic media</td><td>§2.5, §2.6, §2.7</td></tr>
<tr><td>Fourier's theorem and application</td><td>§2.8</td></tr>
</tbody></table>
<div class="objectives"><p class="box-title">Learning objectives</p>
<p>By the end of this chapter, you should be able to:</p>
<ul>
<li>derive and solve the equation of simple harmonic motion and compute its energy, for springs, pendulums, torsion systems and LC circuits;</li>
<li>compound two S.H.M.s along a line or at right angles and read Lissajous figures;</li>
<li>solve the damped and the driven oscillator and interpret $Q$, resonance, phase lag and power absorption;</li>
<li>write and manipulate the plane wave, derive its energy, and treat interference, beats, group velocity and standing waves;</li>
<li>derive the speed of sound in gases, solids and the speed of waves on strings, and use the sonometer and Melde's experiment;</li>
<li>expand a periodic function in a Fourier series and apply it.</li>
</ul></div>

<div class="blueprint"><p class="box-title">Core Blueprint (Must-Know)</p>
<ul>
<li>S.H.M.: $\ddot y+\omega^2y=0$, $y=a\sin(\omega t+\phi)$, $T=2\pi\sqrt{m/k}$, $E=\tfrac12ka^2$.</li>
<li>Damped: $\ddot y+2\lambda\dot y+\omega^2y=0$; $\lambda\lt\omega$: $y=a_0e^{-\lambda t}\sin(gt+\phi)$, $g=\sqrt{\omega^2-\lambda^2}$; $Q=\omega/2\lambda$.</li>
<li>Forced: $A=\dfrac{f_0}{\sqrt{(\omega^2-p^2)^2+4\lambda^2p^2}}$, $\tan\theta=\dfrac{2\lambda p}{\omega^2-p^2}$.</li>
<li>Wave: $y=a\sin\frac{2\pi}{\lambda}(vt-x)$, $\partial_t^2y=v^2\partial_x^2y$, $E=2\pi^2n^2a^2\rho$.</li>
<li>Speeds: $v=\sqrt{\gamma P/\rho}$ (gas), $\sqrt{Y/\rho}$ (rod), $\sqrt{T/m}$ (string).</li>
<li>Fourier: $f(x)=\tfrac12a_0+\sum(a_n\cos nx+b_n\sin nx)$.</li>
</ul></div>

<!-- ===================== 2.1 ===================== -->
<section class="book-section" id="sec-2-1">
<h2>2.1 Simple Harmonic Motion</h2>
<p><em>Reference: Chapter 1 of the notes.</em></p>

<h3>Periodic and oscillatory motion</h3>
<p>A motion that repeats after a regular interval is <em>periodic</em>; the interval is the <em>time period</em>. If the particle retraces the same path to and fro about a mean position, within fixed limits, the motion is <em>oscillatory</em> (or vibratory). One complete to-and-fro motion is an <em>oscillation</em>, <em>vibration</em> or <em>cycle</em>, and the number of cycles per unit time is the <em>frequency</em>. Of the trigonometric functions only sines and cosines are both periodic and bounded, so oscillations are written with them, and oscillatory motion is also called <em>harmonic motion</em>.</p>
<p>A particle oscillating between two limits $y_1,y_2$ about the mean position O has minimum potential energy and maximum kinetic energy at O, and the reverse at the extremes. A restoring force $F=-dU/dy$ always points back to O. For $U=\tfrac12ky^2$,</p>
$$F=-ky,\tag{2.1}$$
<p>where $k$ is the <em>force constant</em>.</p>
<div class="env definition"><p class="env-head">Definition 2.1 (Simple harmonic motion)</p>
<p>A particle executes S.H.M. when its acceleration, and hence the force on it, is proportional to its displacement from the equilibrium position and directed opposite to it, the maximum displacement being the same on both sides. If the two sides are unequal the motion is harmonic but not simple harmonic; for small displacements it may still be treated as S.H.M.</p></div>

<h3>Differential equation and its solution</h3>
<div class="env derivation"><p class="env-head">Derivation 2.2 (Equation and solution of S.H.M.)</p>
<p>From $F=-ky$ and $F=m\,d^2y/dt^2$,</p>
$$\frac{d^2y}{dt^2}+\frac kmy=0,\qquad\text{i.e.}\qquad\frac{d^2y}{dt^2}=-\omega^2y,\quad\omega^2=\frac km. \tag{2.2}$$
<p>The constant $\omega^2$ is the <em>acceleration per unit displacement</em>. Multiply (2.2) by $2\,dy/dt$:</p>
$$\frac{d}{dt}\Big(\frac{dy}{dt}\Big)^2=-\omega^2\frac{d}{dt}(y^2)\;\Rightarrow\;\Big(\frac{dy}{dt}\Big)^2=C-\omega^2y^2.$$
<p>The velocity vanishes at the amplitude $y=\pm a$, so $C=\omega^2a^2$ and</p>
$$\Big(\frac{dy}{dt}\Big)^2=\omega^2(a^2-y^2)\;\Rightarrow\;\frac{dy}{\sqrt{a^2-y^2}}=\omega\,dt\;\Rightarrow\;\sin^{-1}\frac ya=\omega t+\phi.$$
$$y=a\sin(\omega t+\phi). \tag{2.3}$$
<p>Expanding, $y=A\sin\omega t+B\cos\omega t$ with $A=a\cos\phi$, $B=a\sin\phi$: the most general solution contains both sine and cosine.</p></div>

<h3>Velocity and acceleration</h3>
<p>With $y=a\sin(\omega t+\phi)$:</p>
$$v=\frac{dy}{dt}=\omega a\cos(\omega t+\phi)=\pm\omega\sqrt{a^2-y^2},\qquad \frac{d^2y}{dt^2}=-\omega^2y.\tag{2.4}$$
<p>The speed is maximum, $\omega a$, at $y=0$; the acceleration is maximum, $\omega^2a$, at the extremes.</p>

<h3>Phase and epoch</h3>
<p>The total phase is $(\omega t+\phi)$; $\phi$ is the <em>initial phase</em>, <em>phase constant</em> or <em>epoch</em>. It exists because time is rarely counted from a standard position.</p>
<table><thead><tr><th>Time counted from</th><th>Condition</th><th>Result</th></tr></thead><tbody>
<tr><td>mean position</td><td>$y=0$ at $t=0$</td><td>$\phi=0$, $y=a\sin\omega t$</td></tr>
<tr><td>an extreme position</td><td>$y=a$ at $t=0$</td><td>$\phi=\pi/2$, $y=a\cos\omega t$</td></tr>
<tr><td>before reaching the mean position</td><td>$y=0$ at $t=t'\gt0$</td><td>$y=a\sin(\omega t-\varepsilon)$</td></tr>
<tr><td>after passing the mean position</td><td></td><td>$y=a\sin(\omega t+\varepsilon)$</td></tr>
</tbody></table>
<p>Sine and cosine forms differ only in initial phase.</p>

<h3>Period, frequency, angular frequency</h3>
<p>Increasing $t$ by $2\pi/\omega$ leaves $y$ unchanged, so</p>
$$T=\frac{2\pi}\omega=2\pi\sqrt{\frac{\text{displacement}}{\text{acceleration}}}=2\pi\sqrt{\frac mk},\qquad n=\frac1T,\quad\omega=2\pi n.\tag{2.5}$$
<p>$T$ depends only on $k$ and $m$, not on the amplitude $a$ or the phase $\phi$: S.H.M. is <em>isochronous</em>.</p>

<h3>Energy of a harmonic oscillator</h3>
<div class="env derivation"><p class="env-head">Derivation 2.3 (Energy)</p>
<p>The potential energy is the work against the restoring force, $U=\int_0^ym\omega^2y\,dy=\tfrac12m\omega^2y^2$, and the kinetic energy is $\tfrac12mv^2$. With $k=m\omega^2$:</p>
$$U=\tfrac12ka^2\sin^2(\omega t+\phi),\qquad K=\tfrac12ka^2\cos^2(\omega t+\phi),$$
$$E=K+U=\tfrac12ka^2=\tfrac12m\omega^2a^2=2\pi^2mn^2a^2.\tag{2.6}$$
<p>$E$ is constant, proportional to $a^2$, and equals the maximum of either form. At $y=\pm a$, $K=0$ and $U=E$; at $y=0$, $U=0$ and $K=E$. Against time, $K$ and $U$ are complementary curves of period $T/2$; against displacement, $U=\tfrac12ky^2$ and $K=\tfrac12k(a^2-y^2)$ are parabolas meeting the horizontal line $E$ at $y=\pm a$.</p></div>
<div class="env derivation"><p class="env-head">Derivation 2.4 (Average energies)</p>
<p>Over one period, $\overline{\sin^2}=\overline{\cos^2}=\tfrac12$ because the $\cos2(\omega t+\phi)$ term averages to zero. Hence</p>
$$\bar U=\bar K=\tfrac14ka^2=\tfrac12E.\tag{2.7}$$
<p>On average the energy is half kinetic and half potential. This is exact in time; in <em>displacement</em> the two are equal at $y=\pm a/\sqrt2$. At $y=a/2$, $U=\tfrac14E$ and $K=\tfrac34E$.</p></div>

<h3>Examples of S.H.M.</h3>
<div class="env derivation"><p class="env-head">Derivation 2.5 (Mass on a coil spring)</p>
<p>At equilibrium the extension $\Delta l$ satisfies $k\Delta l=mg$, so $k=mg/\Delta l$. When the mass is a distance $y$ above equilibrium the net force is $k(\Delta l-y)-mg=-ky$. Therefore</p>
$$\frac{d^2y}{dt^2}+\frac kmy=0,\quad T=2\pi\sqrt{\frac mk}=2\pi\sqrt{\frac{\Delta l}g}.$$
<p>So a measured extension alone predicts the period (the period equals that of a simple pendulum of length $\Delta l$). For a helical spring $k=\eta r^4/4NR^3$ with $\eta$ the shear modulus, $r$ the wire radius, $R$ the coil radius and $N$ the number of turns.</p></div>
<div class="env derivation"><p class="env-head">Derivation 2.6 (Simple pendulum)</p>
<p>A point mass $m$ on an inextensible weightless string of length $l$. Along the arc, $s=l\theta$, the restoring force is the tangential component of the weight, $F=-mg\sin\theta$. For small $\theta$, $\sin\theta\approx\theta=s/l$, so $F=-(mg/l)s$ and</p>
$$\frac{d^2s}{dt^2}+\frac gl\,s=0,\qquad T=2\pi\sqrt{\frac lg}.\tag{2.8}$$
<p>The mass cancels because the restoring force is proportional to $m$. The motion is only approximately simple harmonic. For maximum angle $\theta_0$,</p>
$$T=2\pi\sqrt{\frac lg}\Big[1+\big(\tfrac12\big)^2\sin^2\tfrac{\theta_0}2+\big(\tfrac{1\cdot3}{2\cdot4}\big)^2\sin^4\tfrac{\theta_0}2+\cdots\Big],$$
<p>which differs from (2.8) by less than 0.5% at $\theta_0=15^\circ$. Since $g=4\pi^2l/T^2$ the pendulum measures $g$. A clock keeps good time because $T$ is nearly independent of amplitude; an <em>escapement</em> (Huygens) feeds back the energy lost to friction.</p></div>
<div class="env derivation"><p class="env-head">Derivation 2.7 (Torsion pendulum)</p>
<p>A disc hung by a wire. For small twists the restoring torque is $\tau=-\kappa\theta$, with $\kappa$ the torsional constant. With $\tau=I\,d^2\theta/dt^2$,</p>
$$\frac{d^2\theta}{dt^2}+\frac\kappa I\theta=0,\qquad\theta=\theta_m\sin(\omega t+\phi),\quad T=2\pi\sqrt{\frac I\kappa}.$$
<p>Known $\kappa$ and measured $T$ give $I$; known $I$ gives $\kappa$ of the wire. Replace $y\to\theta$, $m\to I$, $k\to\kappa$.</p></div>
<div class="env derivation"><p class="env-head">Derivation 2.8 (LC circuit)</p>
<p>A charged capacitor $C$ discharges through an inductor $L$. With no battery, $Q/C+L\,di/dt=0$ and $i=dQ/dt$:</p>
$$\frac{d^2Q}{dt^2}+\frac1{LC}Q=0,\quad Q=Q_0\sin(\omega t+\phi),\quad T=2\pi\sqrt{LC}.\tag{2.9}$$
<p>The analogy is $y\to Q$, $m\to L$, $k\to1/C$. The current $i=Q_0\omega\cos(\omega t+\phi)$ has the same frequency, a quarter-cycle out of phase with the charge.</p></div>
<div class="env derivation"><p class="env-head">Derivation 2.9 (Two-body oscillation)</p>
<p>Masses $m_1,m_2$ joined by a spring $k$; let $x$ be the stretch. Then $m_1\ddot x_1=-kx$ and $m_2\ddot x_2=+kx$. Multiply the first by $m_2$, the second by $m_1$ and subtract:</p>
$$\mu\,\frac{d^2x}{dt^2}+kx=0,\quad\mu=\frac{m_1m_2}{m_1+m_2},\quad n=\frac1{2\pi}\sqrt{\frac k\mu}.$$
<p>The system behaves like one particle of the <em>reduced mass</em> $\mu$ (smaller than either mass; $\mu=m/2$ if the masses are equal). The centre of mass drifts uniformly and is irrelevant. This models a diatomic molecule.</p></div>

<h3>S.H.M. and uniform circular motion</h3>
<figure>
<svg viewBox="0 0 330 190" width="330" role="img" aria-label="Reference circle of radius a with point P at angle omega t; its projections on the vertical and horizontal diameters execute simple harmonic motion">
  <circle cx="110" cy="95" r="70" fill="none" stroke="currentColor"/>
  <path d="M25 95H200M110 15V175" stroke="currentColor" stroke-dasharray="4 4" fill="none"/>
  <path d="M110 95L160 45" stroke-width="2.5" style="stroke:var(--accent)"/>
  <circle cx="160" cy="45" r="5" style="fill:var(--accent)"/>
  <path d="M160 45V95M160 45H110" stroke="currentColor" stroke-dasharray="2 3" fill="none"/>
  <path d="M135 95A25 25 0 0 0 128 78" fill="none" stroke="currentColor"/>
  <g fill="currentColor" font-size="15" font-style="italic"><text x="164" y="42">P</text><text x="166" y="112">Q</text><text x="92" y="47">R</text><text x="138" y="88">ωt</text><text x="140" y="68">a</text><text x="206" y="99">X</text><text x="114" y="12">Y</text></g>
  <path d="M230 95H320" stroke="currentColor" fill="none"/>
  <path d="M230 95Q250 25 270 95T310 95" fill="none" stroke-width="2" style="stroke:var(--blue)"/>
</svg>
<figcaption>Fig. 2.1 — Reference circle. The projections Q and R of P move simple harmonically; the sine curve is $y=a\sin\omega t$.</figcaption></figure>
<div class="env theorem"><p class="env-head">Theorem 2.10 (Projection of circular motion)</p>
<p>The projection of uniform circular motion on a diameter is simple harmonic.</p></div>
<div class="env proof"><p class="env-head">Proof</p>
<p>P moves on a circle of radius $a$ with constant angular speed $\omega$, its radius making angle $\omega t+\delta$ with OX. Then $y=a\sin(\omega t+\delta)$ and $x=a\cos(\omega t+\delta)$, and $\ddot y=-\omega^2y$, $\ddot x=-\omega^2x$: acceleration proportional to displacement and opposite to it.</p></div>
<p>Conversely, uniform circular motion is the combination of two perpendicular S.H.M.s of equal amplitude and frequency differing in phase by $90^\circ$, since $\sqrt{x^2+y^2}=a$. P is the <em>reference point</em>, the circle the <em>reference circle</em>; its radius is the amplitude, its angular speed is $\omega$, its revolutions per second are $n$, and its angle $(\omega t+\delta)$ is the phase.</p>
<div class="trap">Resting at the extreme does not mean $E=0$ or $a=0$. The period of a pendulum is independent of mass and (for small swings) of amplitude, but $\sin\theta\approx\theta$ is an approximation, so the pendulum is only approximately S.H.M.</div>
<div class="takeaways"><p class="box-title">Key takeaways</p><ul>
<li>$\omega^2=$ restoring force per unit displacement per unit mass; $T$ never depends on amplitude.</li>
<li>$E=\tfrac12ka^2$ is conserved; averages: $\bar K=\bar U=E/2$.</li>
<li>Same equation, new symbols: $m\to I$ or $L$, $k\to\kappa$ or $1/C$.</li>
</ul></div>
</section>

<!-- ===================== 2.2 ===================== -->
<section class="book-section" id="sec-2-2">
<h2>2.2 Composition of Simple Harmonic Motions</h2>
<p><em>Reference: Chapter 2 of the notes. Composition is the idea behind superposition and Fourier synthesis later in this chapter.</em></p>
<p>When a particle is acted on by several S.H.M.s, the resultant displacement is the (vector) sum of the individual displacements. The treatment can be graphical or analytical; the analytical one, by trigonometric functions or complex numbers, is used here.</p>

<h3>Two S.H.M.s along the same line, same frequency</h3>
<div class="env derivation"><p class="env-head">Derivation 2.11 (Resultant, same line)</p>
<p>Let $y_1=a_1\sin(\omega t+\alpha_1)$ and $y_2=a_2\sin(\omega t+\alpha_2)$. Then</p>
$$y=(a_1\cos\alpha_1+a_2\cos\alpha_2)\sin\omega t+(a_1\sin\alpha_1+a_2\sin\alpha_2)\cos\omega t=A\sin(\omega t+\phi),$$
<p>where $A\cos\phi=a_1\cos\alpha_1+a_2\cos\alpha_2$ and $A\sin\phi=a_1\sin\alpha_1+a_2\sin\alpha_2$. Squaring and adding, and dividing:</p>
$$A^2=a_1^2+a_2^2+2a_1a_2\cos(\alpha_1-\alpha_2),\qquad\tan\phi=\frac{a_1\sin\alpha_1+a_2\sin\alpha_2}{a_1\cos\alpha_1+a_2\cos\alpha_2}.\tag{2.10}$$
<p>The resultant is S.H.M. of the same period.</p></div>
<ul>
<li><b>Same phase</b> ($\alpha_1-\alpha_2=2n\pi$): $A=a_1+a_2$, $\phi=\alpha$.</li>
<li><b>Opposite phase</b> ($(2n+1)\pi$): $A=|a_1-a_2|$.</li>
<li><b>Opposite phase, equal amplitudes</b>: $A=0$, the two cancel; in phase with equal amplitudes, $A=2a$.</li>
</ul>

<h3>Two perpendicular S.H.M.s of equal frequency</h3>
<div class="env derivation"><p class="env-head">Derivation 2.12 (Perpendicular, equal frequency)</p>
<p>Let $x=a\sin(\omega t+\phi)$ and $y=b\sin\omega t$. From the second, $\sin\omega t=y/b$. Expanding the first,</p>
$$\frac xa=\frac yb\cos\phi+\sqrt{1-\frac{y^2}{b^2}}\,\sin\phi\;\Rightarrow\;\frac{x^2}{a^2}+\frac{y^2}{b^2}-\frac{2xy}{ab}\cos\phi=\sin^2\phi.\tag{2.11}$$
<p>This is the equation of an ellipse inscribed in the rectangle $2a\times2b$; its shape depends on the phase difference $\phi$.</p></div>
<table><thead><tr><th>$\phi$</th><th>Equation reduces to</th><th>Path</th></tr></thead><tbody>
<tr><td>$0,2\pi,\dots$</td><td>$y=\dfrac bax$</td><td>straight line, positive slope; amplitude $\sqrt{a^2+b^2}$</td></tr>
<tr><td>$\pi/4$</td><td>$\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}-\dfrac{\sqrt2xy}{ab}=\dfrac12$</td><td>oblique ellipse</td></tr>
<tr><td>$\pi/2$</td><td>$\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$</td><td>ellipse with axes along $x,y$; a circle $x^2+y^2=a^2$ if $a=b$</td></tr>
<tr><td>$3\pi/4$</td><td>$\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}+\dfrac{\sqrt2xy}{ab}=\dfrac12$</td><td>oblique ellipse, tilted the other way</td></tr>
<tr><td>$\pi$</td><td>$y=-\dfrac bax$</td><td>straight line, negative slope</td></tr>
<tr><td>$5\pi/4,3\pi/2,7\pi/4,2\pi$</td><td></td><td>earlier shapes again, traversed the opposite way</td></tr>
</tbody></table>

<h3>Perpendicular S.H.M.s with periods in the ratio 1 : 2</h3>
<div class="env derivation"><p class="env-head">Derivation 2.13 (Ratio 1 : 2)</p>
<p>Let $x=a\sin(2\omega t+\phi)$, $y=b\sin\omega t$. Using $\sin2\omega t=2\sin\omega t\cos\omega t$ and $\cos2\omega t=1-2\sin^2\omega t$, with $X=x/a$, $Y=y/b$,</p>
$$X=2Y\sqrt{1-Y^2}\cos\phi+(1-2Y^2)\sin\phi.$$
<p>Rearranging and squaring gives the two-loop curve</p>
$$\frac{x^2}{a^2}-\frac{2x}a\sin\phi+\sin^2\phi+\frac{4y^2}{b^2}\Big(\frac{y^2}{b^2}+\frac xa\sin\phi-1\Big)=0.\tag{2.12}$$
<ul>
<li>$\phi=0,\pi,\dots$: $\dfrac{x^2}{a^2}=\dfrac{4y^2}{b^2}\Big(1-\dfrac{y^2}{b^2}\Big)$, a <b>figure of eight</b>.</li>
<li>$\phi=\pi/2$: $\Big(\dfrac xa-1+\dfrac{2y^2}{b^2}\Big)^2=0$, i.e. $y^2=\dfrac{b^2}{2a}(a-x)$, a <b>parabola</b> with vertex $(a,0)$.</li>
</ul>
<p>Intermediate $\phi$ (e.g. $\pi/4$, $3\pi/4$) open the figure of eight into a looped curve.</p></div>

<h3>Lissajous' figures</h3>
<p>The closed curves traced by two perpendicular S.H.M.s depend on the phase difference and on the frequency ratio; they are called <em>Lissajous' figures</em> (first made optically by Lissajous with mirrors on two tuning forks). If the two frequencies are nearly but not exactly equal, the phase difference drifts steadily and the pattern cycles through the sequences above; the number of complete cycles per second equals the <em>difference of the frequencies</em>.</p>
<p><b>Experimental production.</b> Two forks A and B with frequencies in a simple ratio (e.g. 1 : 2) vibrate in horizontal and vertical planes. Light from an arc, converged by a lens, reflects from a small mirror $M_1$ on a prong of A, then from $M_2$ on a prong of B, and falls on a screen. Fork A alone moves the spot along $XX'$, B alone along $YY'$; together the spot traces the Lissajous figure. A cathode-ray oscilloscope with audio voltages on the X- and Y-plates does the same electrically; stable figures need a whole-number frequency ratio.</p>
<p><b>Uses.</b></p>
<ol>
<li><em>Ratio of periods.</em> Enclose the figure in a rectangle with sides parallel to the axes and count the points where the curve touches the horizontal side ($m$) and the vertical side ($n$). Then $T_x:T_y=m:n$. (The figure of eight touches one side once and the other twice: ratio 1 : 2.)</li>
<li><em>Frequency of a fork.</em> Compare an unknown fork A with a known fork B of nearly equal frequency $n$. If one full cycle of changes takes $t$ seconds, $|n_A-n|=1/t$. To fix the sign, load A with wax (lowering its frequency) and find the new cycle time $t_1$: if $t_1\gt t$ the difference decreased, so $n_A=n+1/t$; if $t_1\lt t$, $n_A=n-1/t$.</li>
</ol>
<div class="takeaways"><p class="box-title">Key takeaways</p><ul>
<li>Same line, same $\omega$: another S.H.M., with $A^2=a_1^2+a_2^2+2a_1a_2\cos\delta$.</li>
<li>Perpendicular, equal $\omega$: line ($\delta=0,\pi$), ellipse, circle ($\delta=\pi/2$, $a=b$).</li>
<li>Lissajous: count tangent points; cycle time $=1/\Delta n$.</li>
</ul></div>
</section>

<!-- ===================== 2.3 ===================== -->
<section class="book-section" id="sec-2-3">
<h2>2.3 Damped Vibrations</h2>
<p><em>Reference: Chapter 3, Arts. 3.1 to 3.5.</em></p>
<p>Real oscillators vibrate in a resisting medium; non-conservative forces (damping, resistive or dissipative forces) remove energy, so the amplitude falls with time. Even in vacuum, internal friction in the material eventually stops the vibration. At ordinary speeds the resistive force is proportional to velocity (Mayevski): $F=-b\,dy/dt$, with $b$ the <em>damping coefficient</em>.</p>

<div class="env derivation"><p class="env-head">Derivation 2.14 (Damped oscillator)</p>
<p>The equation of motion $m\ddot y=-ky-b\dot y$ becomes</p>
$$\frac{d^2y}{dt^2}+2\lambda\frac{dy}{dt}+\omega^2y=0,\qquad2\lambda=\frac bm,\ \omega^2=\frac km.\tag{2.13}$$
<p>Here $\omega/2\pi$ is the natural (undamped) frequency and $\lambda$ the damping constant. Try $y=Ae^{\kappa t}$: $\kappa^2+2\lambda\kappa+\omega^2=0$, so $\kappa=-\lambda\pm q$, $q=\sqrt{\lambda^2-\omega^2}$. The general solution is</p>
$$y=A_1e^{(-\lambda+q)t}+A_2e^{(-\lambda-q)t}.$$
<p>Take $y=a_0$ and $\dot y=0$ at $t=0$: $A_1+A_2=a_0$ and $q(A_1-A_2)=\lambda a_0$, so</p>
$$y=\frac{a_0}2e^{-\lambda t}\Big[\Big(1+\frac\lambda q\Big)e^{qt}+\Big(1-\frac\lambda q\Big)e^{-qt}\Big].\tag{2.14}$$
</div>

<table><thead><tr><th>Case</th><th>Condition</th><th>Motion</th></tr></thead><tbody>
<tr><td>(i) Heavy damping</td><td>$\lambda^2\gt\omega^2$</td><td>$q$ real, $q\lt\lambda$; both terms decay. No oscillation: <em>overdamped</em> (aperiodic, dead-beat).</td></tr>
<tr><td>(ii) Critical damping</td><td>$\lambda^2=\omega^2$</td><td>$q\to0$ in (2.14) gives $y=a_0e^{-\lambda t}(1+\lambda t)$; the oscillator just fails to oscillate and returns fastest. Used in galvanometers.</td></tr>
<tr><td>(iii) Small damping</td><td>$\lambda^2\lt\omega^2$</td><td>$q=ig$, $g=\sqrt{\omega^2-\lambda^2}$: $y=a_0e^{-\lambda t}\sin(gt+\phi)$, <em>underdamped</em>.</td></tr>
</tbody></table>
<p>Beyond critical damping the return time <em>increases</em> with more damping. For case (iii) the factor $e^{-\lambda t}$ is the <em>damping factor</em>; the curve is bounded by the envelopes $\pm a_0e^{-\lambda t}$. Damping (1) <b>lowers the frequency</b> to $g/2\pi\lt\omega/2\pi$ (period $T=2\pi/g$ is the interval between successive passages through equilibrium in the same direction), negligibly when damping is small, and (2) makes the amplitude decay exponentially.</p>

<div data-sim="resonance"></div>
<p>Switch "Driving force" off in the visualiser to see free damped motion; vary $\gamma/\omega_0$ (here $\gamma=\lambda$) through $1$ to cross from underdamped to overdamped.</p>

<h3>Logarithmic decrement</h3>
<p>Successive amplitudes on opposite sides are separated by $T/2$, so</p>
$$\frac{a_n}{a_{n+1}}=e^{\lambda T/2}=d,\qquad\mu=\ln d=\frac{\lambda T}{2}.\tag{2.15}$$
<p>$d$ is the <em>decrement</em> (damping ratio) and $\mu$ the <em>logarithmic decrement</em>. <b>First-throw correction:</b> the first observed throw $\theta_1$ comes a quarter-period after release, so the true deflection is $\theta_0=\theta_1e^{\mu/2}\approx\theta_1(1+\mu/2)$ (used for galvanometers).</p>

<h3>Power dissipation</h3>
<div class="env derivation"><p class="env-head">Derivation 2.15 (Energy decay)</p>
<p>For small damping $e^{-2\lambda t}$ is nearly constant over a cycle and $g\approx\omega$. Averaging over a cycle, $\bar K=\tfrac14ma_0^2g^2e^{-2\lambda t}$ and $\bar U=\tfrac14m\omega^2a_0^2e^{-2\lambda t}$, so</p>
$$E=E_0e^{-2\lambda t},\qquad P=-\frac{dE}{dt}=2\lambda E.\tag{2.16}$$
<p>The energy lost appears as heat.</p></div>

<h3>Quality factor</h3>
<div class="env definition"><p class="env-head">Definition 2.16 (Quality factor)</p>
<p>The quality factor is $2\pi$ times the energy stored divided by the energy lost per period:</p>
$$Q=\frac{2\pi E}{PT}=\frac g{2\lambda}\approx\frac\omega{2\lambda}=\frac{\sqrt{km}}b.\tag{2.17}$$</div>
<p>$Q$ is dimensionless; less damping means a larger $Q$ (a better oscillator), and $Q\to\infty$ as $b\to0$.</p>

<h3>Relaxation time</h3>
<p>For a particle acted on only by $-bv$, $m\,dv/dt=-bv$, so $v=v_0e^{-t/\tau}$ with $\tau=1/2\lambda=m/b$. At $t=\tau$, $v=v_0/e=0.368v_0$: $\tau$ is the <em>time constant</em> or <em>relaxation time</em>. The kinetic energy $T_k=T_0e^{-2t/\tau}$ decays with relaxation time $\tau/2$. The amplitude falls to $e^{-1}\approx0.37$ of its undamped value in $1/\lambda=2\tau$, and the energy in $\tau$.</p>

<h3>The LCR circuit</h3>
<div class="env derivation"><p class="env-head">Derivation 2.17 (Discharge through L and R)</p>
<p>Kirchhoff's law for the discharging capacitor gives $L\,di/dt+Ri+Q/C=0$, i.e.</p>
$$\frac{d^2Q}{dt^2}+\frac RL\frac{dQ}{dt}+\frac Q{LC}=0,\tag{2.18}$$
<p>the damped equation with $y\to Q$, $2\lambda\to R/L$, $\omega^2\to1/LC$. So $\lambda=R/2L$ and:</p>
<ul>
<li>$R^2\gt4L/C$: non-oscillatory (overdamped) discharge;</li>
<li>$R^2=4L/C$: critical damping, the shortest aperiodic decay;</li>
<li>$R^2\lt4L/C$: $Q=Q_0e^{-\lambda t}\sin(gt+\phi)$, $g=\sqrt{\dfrac1{LC}-\dfrac{R^2}{4L^2}}$, frequency $n=g/2\pi$.</li>
</ul>
<p>The current is also a damped oscillation, $i=i_0e^{-\lambda t}\cos(gt+\phi+\delta)$ with $\tan\delta=\lambda/g$. The resistance alone causes the damping (energy goes to heat); for $R=0$, $n=1/(2\pi\sqrt{LC})$. The quality factor is $Q=Lg/R\approx L\omega/R$.</p></div>
<div class="takeaways"><p class="box-title">Key takeaways</p><ul>
<li>Underdamped: $y=a_0e^{-\lambda t}\sin(gt+\phi)$, $g^2=\omega^2-\lambda^2$.</li>
<li>$\mu=\lambda T/2$; $E=E_0e^{-2\lambda t}$; $Q=\omega/2\lambda$; $\tau=1/2\lambda$.</li>
<li>LCR: oscillatory if $R^2\lt4L/C$.</li>
</ul></div>
</section>

<!-- ===================== 2.4 ===================== -->
<section class="book-section" id="sec-2-4">
<h2>2.4 Forced Vibrations &amp; Resonance</h2>
<p><em>Reference: Chapter 3, Arts. 3.6 to 3.11.</em></p>
<p>If an external periodic force acts continuously, a tussle between damping and drive ensues; after the initial transient the oscillator reaches a <em>steady state</em> at the frequency of the drive.</p>
<div class="env derivation"><p class="env-head">Derivation 2.18 (Driven damped oscillator)</p>
<p>With drive $F=F_0\sin pt$ and $f_0=F_0/m$,</p>
$$\frac{d^2y}{dt^2}+2\lambda\frac{dy}{dt}+\omega^2y=f_0\sin pt.\tag{2.19}$$
<p>Try the steady state $y=A\sin(pt-\theta)$. Writing $f_0\sin pt=f_0\sin[(pt-\theta)+\theta]$ and equating coefficients of $\sin(pt-\theta)$ and $\cos(pt-\theta)$:</p>
$$A(\omega^2-p^2)=f_0\cos\theta,\qquad2\lambda Ap=f_0\sin\theta.$$
<p>Squaring and adding, and dividing:</p>
$$A=\frac{f_0}{\sqrt{(\omega^2-p^2)^2+4\lambda^2p^2}},\qquad\theta=\tan^{-1}\frac{2\lambda p}{\omega^2-p^2}\ (0\lt\theta\lt\pi).\tag{2.20}$$
<p>The <em>complete</em> solution adds the complementary function (the free damped solution of (2.13)): $y=a_0e^{-\lambda t}\sin(gt+\phi)+A\sin(pt-\theta)$. The first term dies out; the second remains. The oscillator lags the force by $\theta$.</p></div>

<h3>Amplitude resonance</h3>
<div class="env derivation"><p class="env-head">Derivation 2.19 (Resonance)</p>
<p>$A$ is greatest when the denominator is least: $d/dp[(\omega^2-p^2)^2+4\lambda^2p^2]=0$ gives $\omega^2-p^2=2\lambda^2$,</p>
$$p_r=\sqrt{\omega^2-2\lambda^2},\qquad A_{\max}=\frac{f_0}{2\lambda\sqrt{\omega^2-\lambda^2}}\approx\frac{f_0}{2\lambda\omega}.\tag{2.21}$$
<p>With damping, $p_r$ is lower than both the undamped frequency $\omega$ and the damped frequency $g$. If $\lambda=0$ the amplitude would be infinite (never in practice). For light damping $p_r\approx\omega$.</p></div>
<p>The ratio of the amplitude at resonance to that at $p\to0$ ($f_0/\omega^2$) is the quality factor of the driven oscillator, $Q=\dfrac{f_0/2\lambda\omega}{f_0/\omega^2}=\dfrac\omega{2\lambda}$ (same as eqn. 2.17).</p>
<h3>Sharpness of resonance</h3>
<p>The smaller the damping, the more steeply $A$ falls on either side of its peak: the oscillator responds only to frequencies very near its natural one and the resonance is <em>sharp</em>. With heavy damping the amplitude stays near its peak over a wide band. Sharpness is measured by the rate of fall of amplitude from the maximum; it increases as $\lambda$ decreases (equivalently as $Q$ increases).</p>

<div data-sim="resonance"></div>

<h3>Phase of the driven oscillator</h3>
<p>The displacement <em>lags</em> the force by $\theta=\tan^{-1}[2\lambda p/(\omega^2-p^2)]$.</p>
<table><thead><tr><th>Drive</th><th>$\theta$</th></tr></thead><tbody>
<tr><td>$p\lt\omega$</td><td>$0\lt\theta\lt\pi/2$ for any $\lambda$ (with negligible damping, $\theta\to0$: in phase)</td></tr>
<tr><td>$p=\omega$</td><td>$\theta=\pi/2$ for all $\lambda$</td></tr>
<tr><td>$p\gt\omega$</td><td>$\pi/2\lt\theta\lt\pi$ (with negligible damping, $\theta\to\pi$: opposite phase)</td></tr>
</tbody></table>
<p>So $\theta$ is always positive: the oscillator is always behind the drive, and at resonance its displacement is maximum when the force is zero and vice versa. For zero damping the lag jumps abruptly from $0$ to $\pi$ at $p=\omega$; for light damping it rises quickly through $\pi/2$; for heavy damping it changes slowly. All curves pass through $\pi/2$ at $p=\omega$ (except for very heavy damping).</p>

<h3>Power absorption</h3>
<div class="env derivation"><p class="env-head">Derivation 2.20 (Average power)</p>
<p>The velocity is $v=v_0\cos(pt-\theta)$ with velocity amplitude $v_0=Ap$; it <em>leads</em> the displacement by $\pi/2$. The instantaneous power is $P=F\,dy/dt=mf_0v_0\sin pt\cos(pt-\theta)$. Using $\sin pt\cos(pt-\theta)=\tfrac12[\sin(2pt-\theta)+\sin\theta]$ and averaging over a period,</p>
$$P_{av}=\tfrac12mf_0v_0\sin\theta=m\lambda v_0^2,\tag{2.22}$$
<p>using $f_0\sin\theta=2\lambda Ap$. It is maximum when $p=\omega$, where $v_0=f_0/2\lambda$:</p>
$$P_{\max}=\frac{mf_0^2}{4\lambda}.$$
<p>So <b>power (velocity) resonance occurs at $p=\omega$</b>, whereas <b>amplitude resonance occurs at $p=\sqrt{\omega^2-2\lambda^2}$</b>.</p></div>

<h3>The driven LCR circuit</h3>
<div class="env derivation"><p class="env-head">Derivation 2.21 (Series LCR with a.c. source)</p>
<p>With emf $E_0\sin pt$: $L\,di/dt+Ri+Q/C=E_0\sin pt$, the analogue of (2.19) with $y\to Q$, $2\lambda\to R/L$, $\omega^2\to1/LC$, $f_0\to E_0/L$. For the current try $i=i_0\sin(pt-\theta)$:</p>
$$i_0=\frac{E_0}{\sqrt{R^2+\big(Lp-\frac1{Cp}\big)^2}}=\frac{E_0}Z,\qquad\tan\theta=\frac{Lp-1/Cp}R=\frac{X_L-X_C}R.\tag{2.23}$$
<p>$Z=\sqrt{R^2+X^2}$ is the <em>impedance</em>, $X=X_L-X_C$ the <em>reactance</em>, $X_L=Lp$ the inductive and $X_C=1/Cp$ the capacitive reactance.</p></div>
<ul>
<li><b>$X_L=X_C$</b> ($p=1/\sqrt{LC}=\omega$): $Z=R$ is least, $i_0=E_0/R$ is maximum, $\theta=0$ (current in phase with emf). This is <em>series resonance</em>, $n=1/(2\pi\sqrt{LC})$.</li>
<li><b>$X_L\gt X_C$</b> ($p\gt\omega$): $0\lt\theta\lt\pi/2$, the emf leads the current.</li>
<li><b>$X_L\lt X_C$</b> ($p\lt\omega$): the current leads the emf.</li>
</ul>
<p>The smaller $R$, the sharper the resonance.</p>
<div class="takeaways"><p class="box-title">Key takeaways</p><ul>
<li>Steady state oscillates at the <em>drive</em> frequency, with $A$ and $\theta$ from (2.20).</li>
<li>Amplitude resonance $p_r^2=\omega^2-2\lambda^2$; power resonance $p=\omega$; both coincide for light damping.</li>
<li>LCR: $i_0=E_0/Z$, resonance at $X_L=X_C$.</li>
</ul></div>
</section>

<!-- ===================== 2.5 ===================== -->
<section class="book-section" id="sec-2-5">
<h2>2.5 Waves in Elastic Media</h2>
<p><em>Reference: Chapter 4 of the notes.</em></p>

<h3>Wave motion and its types</h3>
<p>Wave motion transports <em>energy and momentum</em> from point to point without transport of matter. <b>Mechanical waves</b> need a medium with inertia and elasticity (sound, water waves); <b>electromagnetic (non-mechanical) waves</b> need no medium. A displaced particle stores potential energy, then passes the disturbance to its neighbour; only a state of motion travels. One oscillation of a particle produces a pulse, repeated oscillation a wavetrain.</p>
<div class="env definition"><p class="env-head">Definition 2.22 (Wave motion)</p>
<p>A wave motion is a disturbance that travels through a medium due to the repeated periodic motion of its particles about their mean positions, each particle repeating the movement of its predecessor a little later. The simplest case, with S.H.M. of the particles, is the <em>simple harmonic (sinusoidal) wave</em>. A <em>progressive (travelling)</em> wave carries energy across every section; a <em>standing</em> wave does not advance.</p></div>
<ul>
<li><b>Transverse</b>: particles move at right angles to the direction of travel; crests and troughs. Needs rigidity (shape elasticity), so it occurs in solids (e.g. a stretched string), and on liquid surfaces.</li>
<li><b>Longitudinal</b>: particles move along the direction of travel; compressions and rarefactions. Possible in solids, liquids and gases.</li>
</ul>
<p><b>Characteristics.</b> (1) Only the disturbance travels; particles vibrate about fixed positions. (2) The wave velocity is constant, but the particle velocity varies (maximum at the mean position, zero at the extremes). (3) There is a phase difference between particles: each starts a little later than the previous one.</p>

<h3>Definitions</h3>
<table><thead><tr><th>Quantity</th><th>Meaning</th><th>Relation</th></tr></thead><tbody>
<tr><td>Wavelength $\lambda$</td><td>distance travelled in one period; distance between nearest particles in the same phase</td><td>$\lambda=vT$</td></tr>
<tr><td>Amplitude $a$</td><td>maximum displacement</td><td></td></tr>
<tr><td>Period $T$, frequency $n$</td><td>time for one vibration; vibrations per second</td><td>$nT=1$</td></tr>
<tr><td>Angular frequency $\omega$</td><td>rate of change of phase with time</td><td>$\omega=2\pi/T=2\pi n$</td></tr>
<tr><td>Propagation constant $k$</td><td>rate of change of phase with distance</td><td>$k=2\pi/\lambda$</td></tr>
<tr><td>Wave number $\bar k$</td><td>waves per unit length</td><td>$1/\lambda$</td></tr>
<tr><td>Wave velocity $v$</td><td>distance travelled by the wave in one period</td><td>$v=n\lambda=\lambda/T=\omega/k$</td></tr>
<tr><td>Phase</td><td>$y/a$, or fraction of period since the particle last crossed the mean position in the positive sense</td><td></td></tr>
<tr><td>Wavefront</td><td>locus of particles in the same phase; spherical in a homogeneous medium, plane far from the source</td><td></td></tr>
</tbody></table>

<h3>The plane progressive wave</h3>
<div class="env derivation"><p class="env-head">Derivation 2.23 (Plane progressive wave)</p>
<p>Let the source O vibrate as $y=a\sin\omega t$. A particle at distance $x$ lags by $\varphi=kx=2\pi x/\lambda$ (a path difference $\lambda$ gives phase $2\pi$), so</p>
$$y=a\sin(\omega t-kx)=a\sin\frac{2\pi}\lambda(vt-x).\tag{2.24}$$
<p>Equivalent forms: $a\sin2\pi(t/T-x/\lambda)$, $a\sin2\pi n(t-x/v)$, $a\sin\omega(t-x/v)$, $a\sin k(vt-x)$. For a wave to the left, $x\to-x$. With initial phase $\theta$: $y=a\sin(\omega t-kx+\theta)$.</p>
<ol>
<li>At fixed $x$, $y$ is S.H.M. in time, period $\lambda/v$.</li>
<li>At fixed $t$, $y$ is sinusoidal in $x$; it repeats after $\lambda$.</li>
<li>Particles $\lambda$ (or multiples) apart are in the same phase; phase lag over $x$ is $2\pi x/\lambda$.</li>
<li>Increasing $t$ by $\delta t$ and $x$ by $v\,\delta t$ leaves $y$ unchanged: the wave travels with speed $v$ undiminished.</li>
</ol></div>
<h3>Phase (wave) velocity</h3>
<p>A point of constant phase obeys $d(\omega t-kx)=0$, so $dx/dt=\omega/k=n\lambda=v$. For a single wave, wave velocity and phase velocity coincide.</p>

<h3>Differential equation of wave motion</h3>
<div class="env derivation"><p class="env-head">Derivation 2.24 (Wave equation)</p>
<p>Differentiating (2.24) twice in $t$ and in $x$:</p>
$$\frac{\partial^2y}{\partial t^2}=-\frac{4\pi^2v^2}{\lambda^2}y,\qquad\frac{\partial^2y}{\partial x^2}=-\frac{4\pi^2}{\lambda^2}y\;\Rightarrow\;\frac{\partial^2y}{\partial t^2}=v^2\frac{\partial^2y}{\partial x^2}.\tag{2.25}$$
<p>Any equation $\partial_t^2y=K\partial_x^2y$ represents a plane wave with $v=\sqrt K$. Particle acceleration $=v^2\times$ curvature of the displacement curve.</p></div>

<h3>Particle velocity versus wave velocity</h3>
<p>The particle velocity is $u=\partial y/\partial t=(2\pi av/\lambda)\cos\frac{2\pi}\lambda(vt-x)$, with maximum $2\pi na$; the maximum acceleration is $4\pi^2v^2a/\lambda^2=\omega^2a$. The slope (strain) is $\partial y/\partial x=-(2\pi a/\lambda)\cos\frac{2\pi}\lambda(vt-x)$, so</p>
$$u=-v\frac{\partial y}{\partial x}.\tag{2.26}$$
<p>Particle velocity $=-$ (wave velocity) $\times$ slope. For longitudinal waves this means particle velocity $=$ wave velocity $\times$ compression.</p>
<h3>Distribution of velocity and pressure</h3>
<p>Where $\partial y/\partial x$ is negative the medium is compressed, where positive it is rarefied. With bulk modulus $K=-dp/(\partial y/\partial x)$, the excess pressure is</p>
$$dp=-K\frac{\partial y}{\partial x}=\frac{2\pi Ka}\lambda\cos\frac{2\pi}\lambda(vt-x).$$
<p>So pressure change and particle velocity are in phase, a quarter cycle from the displacement.</p>

<h3>Energy density, intensity</h3>
<div class="env derivation"><p class="env-head">Derivation 2.25 (Energy density and intensity)</p>
<p>Take a thin layer of unit volume (mass $\rho$). Its kinetic energy is $\tfrac12\rho u^2=\dfrac{2\pi^2\rho a^2v^2}{\lambda^2}\cos^2\frac{2\pi}\lambda(vt-x)$. The work to displace it by $y$ against $\rho(4\pi^2v^2/\lambda^2)y$ gives potential energy $\dfrac{2\pi^2\rho a^2v^2}{\lambda^2}\sin^2\frac{2\pi}\lambda(vt-x)$. Adding,</p>
$$E=\frac{2\pi^2\rho a^2v^2}{\lambda^2}=2\pi^2n^2a^2\rho,\tag{2.27}$$
<p>independent of $x$ and $t$. The <em>energy current</em> across unit area per second is the <em>intensity</em></p>
$$I=Ev=2\pi^2n^2a^2\rho v\ \propto a^2.\tag{2.28}$$
<p>Averaged over a wavelength, $\overline{\cos^2}=\tfrac12$, so $\overline{K}=\overline{U}=\tfrac12E$: on average half the energy is kinetic and half potential.</p></div>
<div class="takeaways"><p class="box-title">Key takeaways</p><ul>
<li>$y=a\sin(\omega t-kx)$; $v=\omega/k=n\lambda$.</li>
<li>$\partial_t^2y=v^2\partial_x^2y$; $u=-v\,\partial_xy$.</li>
<li>$E=2\pi^2n^2a^2\rho$, $I=Ev\propto a^2$.</li>
</ul></div>
</section>

<!-- ===================== 2.6 ===================== -->
<section class="book-section" id="sec-2-6">
<h2>2.6 Superposition: Interference, Beats &amp; Standing Waves</h2>
<p><em>Reference: Chapter 5 of the notes.</em></p>

<h3>Interference</h3>
<div class="env derivation"><p class="env-head">Derivation 2.26 (Interference of two waves)</p>
<p>By the principle of superposition the resultant displacement is the sum. Let $y_1=a\sin\Theta$ and $y_2=b\sin(\Theta+\phi)$ with $\Theta=\frac{2\pi}\lambda(vt-x)$. Then $y=A\sin(\Theta+\theta)$ with</p>
$$A=\sqrt{a^2+b^2+2ab\cos\phi},\qquad\tan\theta=\frac{b\sin\phi}{a+b\cos\phi}.\tag{2.29}$$
<p>Same frequency and wavelength, but the amplitude now depends on the phase difference $\phi$ (path difference $\Delta=\phi\lambda/2\pi$).</p></div>
<ul>
<li><b>Constructive</b>: $\phi=2n\pi$ (path difference $0,\lambda,2\lambda,\dots$): $A=a+b$, equal to $2a$ if $a=b$.</li>
<li><b>Destructive</b>: $\phi=(2n+1)\pi$ (path difference $\lambda/2,3\lambda/2,\dots$): $A=|a-b|$, zero if $a=b$.</li>
</ul>
<h3>Energy distribution</h3>
<p>Intensity $I\propto A^2=a^2+b^2+2ab\cos\phi$; for $a=b$, $I\propto4a^2\cos^2(\phi/2)$, which ranges from $4a^2$ to zero with average $2a^2$. Energy is not destroyed: it is redistributed from the minima to the maxima.</p>

<h3>Beats</h3>
<div class="env derivation"><p class="env-head">Derivation 2.27 (Beats)</p>
<p>Two waves of frequencies $n_1,n_2$ and amplitudes $a,b$ reaching a point: $y_1=a\sin\omega_1t$, $y_2=b\sin\omega_2t$. Then $y=A\sin(\omega_1t-\theta)$ with</p>
$$A=\sqrt{a^2+b^2+2ab\cos(\omega_1-\omega_2)t}.\tag{2.30}$$
<p>The amplitude is maximum ($a+b$) when $2\pi(n_1-n_2)t=2k\pi$, and minimum ($|a-b|$) when it equals $(2k+1)\pi$. Successive maxima (or minima) are $1/(n_1-n_2)$ apart, so</p>
$$\text{beats per second}=n_1-n_2.$$
<p>Beats are used to tune instruments and compare frequencies; the ear detects them up to about 10 per second. Beats also appear in radar speed measurement (Doppler-shifted reflection superposed on the original beam).</p></div>
<p><em>Fork rule.</em> Loading a fork (adding wax) lowers its frequency; filing raises it. Compare the beat rate before and after to decide which way the unknown lies.</p>

<h3>Group velocity</h3>
<div class="env derivation"><p class="env-head">Derivation 2.28 (Group velocity)</p>
<p>Superpose $y_1=a\sin(\omega_1t-k_1x)$ and $y_2=a\sin(\omega_2t-k_2x)$ with nearly equal $\omega,k$. With $\Delta\omega=\omega_1-\omega_2$, $\Delta k=k_1-k_2$, $\bar\omega,\bar k$ the means,</p>
$$y=2a\cos\Big(\frac{\Delta\omega\,t}2-\frac{\Delta k\,x}2\Big)\sin(\bar\omega t-\bar kx).\tag{2.31}$$
<p>A carrier of nearly the original frequency has an envelope that travels with</p>
$$u=\frac{\Delta\omega}{\Delta k}\to\frac{d\omega}{dk}=v+k\frac{dv}{dk}=v-\lambda\frac{dv}{d\lambda}.\tag{2.32}$$
<p>If $dv/d\lambda=0$ the medium is <em>non-dispersive</em> and $u=v$ (flexible string, sound in air, light in vacuum). Otherwise it is <em>dispersive</em>: if $v$ falls with increasing $\lambda$, $u\gt v$; if $v$ rises with $\lambda$, $u\lt v$.</p></div>

<h3>Reflection and standing waves</h3>
<p>In a linear bounded medium, reflection occurs at a <em>fixed (rigid)</em> or <em>free</em> boundary. At a fixed end the pulse returns inverted (phase change $\pi$) and the end is a node (zero displacement); at a free end it returns upright and the end is an antinode (maximum displacement).</p>
<div class="env derivation"><p class="env-head">Derivation 2.29 (Stationary waves)</p>
<p><b>Fixed boundary.</b> Incident $y_1=y_m\sin\frac{2\pi}\lambda(vt-x)$, reflected $y_2=-y_m\sin\frac{2\pi}\lambda(vt+x)$:</p>
$$y=2a\sin\frac{2\pi x}\lambda\cos\omega t,\qquad A=2a\sin\frac{2\pi x}\lambda.\tag{2.33}$$
<p><b>Free boundary.</b> $y_2=a\sin\frac{2\pi}\lambda(vt+x)$:</p>
$$y=2a\cos\frac{2\pi x}\lambda\sin\omega t,\qquad A=2a\cos\frac{2\pi x}\lambda.\tag{2.34}$$
<p>Each particle moves simple harmonically with the common period, but the amplitude varies with position.</p></div>
<ul>
<li><b>Nodes</b>: permanent zero displacement, velocity and acceleration, maximum strain; at $x=m\lambda/2$ for (2.33).</li>
<li><b>Antinodes</b>: amplitude $2a$, maximum velocity and acceleration, zero strain; at $x=(2m+1)\lambda/4$ for (2.33).</li>
<li>Adjacent nodes (or antinodes) are $\lambda/2$ apart; node to adjacent antinode is $\lambda/4$. In a gas a displacement node is a pressure antinode and vice versa.</li>
<li><b>With time</b>: at $t=0,T/2,T,\dots$ for (2.33) all particles are at rest at their extremes; at $T/4,3T/4,\dots$ all pass through equilibrium with maximum (position-dependent) speeds.</li>
</ul>
<h3>Energy of a stationary wave</h3>
<p>For a gas, the excess pressure $p=P_x\sin\frac{2\pi vt}\lambda$ and particle velocity $u=U_x\cos\frac{2\pi vt}\lambda$ are a quarter-cycle apart, so the mean power $\overline{pu}=\tfrac12P_xU_x\overline{\sin\,2(\cdot)}=0$: <b>no energy crosses any section</b>. Energy stands in the medium, alternating between kinetic and elastic potential.</p>
<h3>Progressive versus stationary waves</h3>
<table><thead><tr><th></th><th>Progressive</th><th>Stationary</th></tr></thead><tbody>
<tr><td>Propagation</td><td>vibration handed on; wave advances</td><td>each particle's vibration is its own; wave confined</td></tr>
<tr><td>Maximum displacement</td><td>same for all particles, reached one after another</td><td>varies from antinode to node, reached simultaneously</td></tr>
<tr><td>Through mean position</td><td>all with the same maximum speed, in turn</td><td>all together, with different maximum speeds</td></tr>
<tr><td>Particles at rest</td><td>none permanently</td><td>nodes permanently at rest</td></tr>
<tr><td>Pressure change</td><td>every region in turn is compressed, normal, rarefied</td><td>compressions and rarefactions appear and disappear in place</td></tr>
<tr><td>Energy</td><td>transferred across every section</td><td>none transferred</td></tr>
</tbody></table>
<div class="takeaways"><p class="box-title">Key takeaways</p><ul>
<li>$A^2=a^2+b^2+2ab\cos\phi$; energy is redistributed, not destroyed.</li>
<li>Beat frequency $=n_1-n_2$; group velocity $u=v-\lambda\,dv/d\lambda$.</li>
<li>Fixed end $\to$ node; free end $\to$ antinode; nodes $\lambda/2$ apart.</li>
</ul></div>
</section>

<!-- ===================== 2.7 ===================== -->
<section class="book-section" id="sec-2-7">
<h2>2.7 Velocity of Sound &amp; Vibration of Strings</h2>
<p><em>Reference: Chapter 6 of the notes.</em></p>

<h3>Longitudinal waves in a gas</h3>
<div class="env derivation"><p class="env-head">Derivation 2.30 (Speed of longitudinal waves in a fluid)</p>
<p>Take a slice of a tube of cross-section $a$ and thickness $\delta x$. A layer displaced by $y$ has neighbour displaced by $y+(\partial y/\partial x)\delta x$, so the volume strain is $\partial y/\partial x$ and the excess pressure is $p=-K\partial y/\partial x$. The resultant force on the slice is $Ka\,\delta x\,\partial^2y/\partial x^2$ and the mass is $\rho a\,\delta x$:</p>
$$\frac{\partial^2y}{\partial t^2}=\frac K\rho\frac{\partial^2y}{\partial x^2}\;\Rightarrow\;v=\sqrt{\frac K\rho}=\sqrt{\frac{\text{volume elasticity}}{\text{density}}}.\tag{2.35}$$
<p>Valid for plane waves of very small amplitude.</p></div>
<p><b>Newton's formula.</b> Newton assumed the temperature stays constant (isothermal; heat flows between compressions and rarefactions), so $K=P$ and $v=\sqrt{P/\rho}\approx280$ m/s at N.T.P. The measured value is about 332 m/s.</p>
<p><b>Laplace's correction.</b> Compressions and rarefactions follow each other too rapidly, and air conducts heat poorly, so the changes are <em>adiabatic</em>: $K=\gamma P$ and</p>
$$v=\sqrt{\frac{\gamma P}\rho},\tag{2.36}$$
<p>with $\gamma\approx1.41$ for air; $\sqrt{1.41}\times280\approx332$ m/s, in agreement with experiment.</p>
<p><b>Effect of pressure, temperature, moisture.</b> Using $P/\rho=RT/M$ and $v_t/v_0=\sqrt{T/T_0}=(1+t/273)^{1/2}$: the speed is <em>independent of pressure</em> (at constant temperature $\rho\propto P$), <em>increases with temperature</em> as $\sqrt T$ (about 0.61 m/s per $^\circ$C near 0 $^\circ$C), and is <em>greater in moist air</em> because moist air is less dense than dry air. In a gas $v=\sqrt{\gamma/3}\,c$, with $c$ the r.m.s. molecular speed.</p>
<h3>Liquids and solids</h3>
<p>For liquids $v=\sqrt{K/\rho}$, where $K$ is the adiabatic bulk modulus (nearly equal to the isothermal one, $\gamma\approx1$). For a thin isotropic solid rod the force on a section is $Ya\,\partial y/\partial x$, giving $\rho\,\partial_t^2y=Y\,\partial_x^2y$:</p>
$$v=\sqrt{\frac Y\rho}.\tag{2.37}$$

<h3>Transverse waves on a stretched string</h3>
<div class="env derivation"><p class="env-head">Derivation 2.31 (Speed on a string)</p>
<p>A perfectly flexible string of mass $m$ per unit length under tension $T$. For a small element of length $\delta x$ the horizontal components cancel; the vertical components, $T\,\partial y/\partial x$ at one end and $T[\partial y/\partial x+(\partial^2y/\partial x^2)\delta x]$ at the other, leave a net force $T\,\delta x\,\partial^2y/\partial x^2$. Then $m\,\delta x\,\partial_t^2y=T\delta x\,\partial_x^2y$:</p>
$$c=\sqrt{\frac Tm}.\tag{2.38}$$
</div>
<h3>Frequency, modes and laws</h3>
<p>The waves reflect at the fixed ends to form stationary waves, with both ends nodes. For $p$ segments, $\lambda=2l/p$ and</p>
$$n=\frac p{2l}\sqrt{\frac Tm}=pn_0,\qquad n_0=\frac1{2l}\sqrt{\frac Tm}=\frac1{2lr}\sqrt{\frac T{\pi\rho}}.\tag{2.39}$$
<p>The lowest frequency is the <em>fundamental tone</em>; the others are <em>overtones</em> (harmonics if integral multiples). A single frequency is a <em>pure tone</em>; several together make a <em>note</em>. The five laws of a stretched string:</p>
<ol>
<li>Length: $n\propto1/l$ ($T,m$ constant).</li>
<li>Tension: $n\propto\sqrt T$ ($l,m$ constant).</li>
<li>Mass per unit length: $n\propto1/\sqrt m$.</li>
<li>Density: $n\propto1/\sqrt\rho$ ($l,T,r$ constant).</li>
<li>Radius: $n\propto1/r$ ($l,T,\rho$ constant).</li>
</ol>

<h3>The sonometer</h3>
<p>A hollow wooden box carries a uniform steel wire fixed at one end and passing over a pulley at the other with a weight hanger; movable bridges set the vibrating length. A second, <em>comparison wire</em> can be used for verification by beats.</p>
<ul>
<li><b>Law of length.</b> Keep the load fixed. A paper rider sits at the middle of the wire; a sounding fork is held against the box and the bridge distance is altered until the rider is thrown off (resonance). Then $nl$ is the same for forks of different frequencies.</li>
<li><b>Law of tension.</b> For a fixed fork find the resonant length for several loads; $l/\sqrt T$ is constant.</li>
<li><b>Law of mass.</b> For wires of different mass per unit length under the same tension, $l\sqrt m$ is constant (equal frequency).</li>
</ul>
<p>The diameters of two wires of the same material can be compared by finding equal-frequency lengths or tensions.</p>

<h3>Melde's experiment</h3>
<p>One end of a thread is attached to a prong of an electrically maintained fork; the other end passes over a pulley and carries a pan. The string vibrates in loops (segments).</p>
<ul>
<li><b>Transverse arrangement</b> (prong vibrates perpendicular to the string): the string and fork have the same frequency, $n=n'=\dfrac1{2l}\sqrt{T/m}$ for loops of length $l$.</li>
<li><b>Longitudinal arrangement</b> (prong vibrates along the string): the string is pulled taut and relaxed once per fork cycle and so vibrates at <em>half</em> the fork frequency: $n=2n'=\dfrac1l\sqrt{T/m}$.</li>
</ul>
<p><b>Laws by Melde.</b> With the fork frequency fixed: $l$ is proportional to $\sqrt T$ (so $l/\sqrt T$ constant) for the law of tension; $l\sqrt m$ is constant for the law of mass. <b>Fork frequency.</b> Measure $l$ in the longitudinal mode, $n=\dfrac1l\sqrt{T/m}$; turning the fork through $90^\circ$ and measuring $l'$ at tension $T'$ gives $n=\dfrac1{2l'}\sqrt{T'/m}$.</p>
<div class="trap">A nodal point on a vibrating string is permanently at rest: it is not a point where the string is "tight". In Melde's longitudinal arrangement the string frequency is <em>half</em> the fork's. Sound speed in air does not depend on the pressure, only on temperature (and composition, humidity).</div>
<div class="takeaways"><p class="box-title">Key takeaways</p><ul>
<li>$v=\sqrt{K/\rho}$ in fluids with $K=\gamma P$ (Laplace); $\sqrt{Y/\rho}$ in rods; $\sqrt{T/m}$ on strings.</li>
<li>String modes $n=p\,(1/2l)\sqrt{T/m}$.</li>
<li>Melde: transverse $n=n'$, longitudinal $n=2n'$.</li>
</ul></div>
</section>

<!-- ===================== 2.8 ===================== -->
<section class="book-section" id="sec-2-8">
<h2>2.8 Fourier's Theorem &amp; Applications</h2>
<p><em>Syllabus topic. Your reference notes do not contain this topic, so the section below follows Puri's treatment in outline. It is written here from the standard theory.</em></p>
<p>Sections 2.1 to 2.6 treated sinusoids. Real vibrations and sounds are not sinusoids, but Fourier's theorem says that any periodic motion can be built from sinusoids, and linearity of the wave and oscillator equations means each component can then be treated separately.</p>
<div class="env theorem"><p class="env-head">Theorem 2.32 (Fourier's theorem)</p>
<p>A periodic function $f(x)$ of period $2\pi$ that is single-valued, bounded, and has a finite number of maxima, minima and finite discontinuities in a period (the Dirichlet conditions) can be written</p>
$$f(x)=\tfrac12a_0+\sum_{n=1}^\infty\big(a_n\cos nx+b_n\sin nx\big),\tag{2.40}$$
<p>with coefficients</p>
$$a_n=\frac1\pi\int_{-\pi}^{\pi}f(x)\cos nx\,dx,\qquad b_n=\frac1\pi\int_{-\pi}^{\pi}f(x)\sin nx\,dx.\tag{2.41}$$
<p>At a jump the series converges to the mean of the two one-sided limits. For period $\tau$ replace $x$ by $2\pi x/\tau$ (for a wave, $nx\to n\omega t$).</p></div>
<div class="env proof"><p class="env-head">Proof of the coefficients</p>
<p>Use orthogonality over a period: $\int\cos mx\cos nx\,dx=\pi\delta_{mn}$, $\int\sin mx\sin nx\,dx=\pi\delta_{mn}$, $\int\sin mx\cos nx\,dx=0$, and $\int\cos nx\,dx=\int\sin nx\,dx=0$ for $n\ne0$. Multiply (2.40) by $\cos mx$ (or $\sin mx$) and integrate term by term over $-\pi$ to $\pi$; only one term survives, giving (2.41). The factor $\tfrac12$ in $\tfrac12a_0$ makes $a_0=\frac1\pi\int f\,dx$ fit the same formula.</p></div>
<h3>Symmetry shortcuts</h3>
<ul>
<li><b>Even function</b> $f(-x)=f(x)$: all $b_n=0$ (cosine series).</li>
<li><b>Odd function</b> $f(-x)=-f(x)$: $a_0=a_n=0$ (sine series).</li>
<li><b>Half-wave symmetry</b> $f(x+\pi)=-f(x)$: only odd $n$ survive.</li>
</ul>
<div class="env derivation"><p class="env-head">Derivation 2.33 (Square wave)</p>
<p>$f(x)=+1$ for $0\lt x\lt\pi$ and $-1$ for $-\pi\lt x\lt0$: odd, so $a_n=0$ and</p>
$$b_n=\frac2\pi\int_0^\pi\sin nx\,dx=\frac{2}{n\pi}(1-\cos n\pi)=\begin{cases}4/n\pi,&n\text{ odd}\\0,&n\text{ even}\end{cases}$$
$$f(x)=\frac4\pi\Big(\sin x+\tfrac13\sin3x+\tfrac15\sin5x+\cdots\Big).\tag{2.42}$$</div>
<p><b>Other standard results.</b> Sawtooth $f(x)=x/\pi$ on $(-\pi,\pi)$: $f=\dfrac2\pi\sum(-1)^{n+1}\dfrac{\sin nx}n$. Triangle wave: $f=\dfrac8{\pi^2}\sum_{n\text{ odd}}(-1)^{(n-1)/2}\dfrac{\sin nx}{n^2}$ (coefficients fall as $1/n^2$, so it converges faster than the square wave, whose coefficients fall as $1/n$).</p>
<div data-sim="fourier"></div>
<p><b>Gibbs phenomenon.</b> Near a jump, the partial sums overshoot by about 9% of the jump however many terms are added; the overshoot narrows but does not vanish.</p>
<div class="env theorem"><p class="env-head">Theorem 2.34 (Parseval)</p>
<p>The mean square of $f$ over a period equals the sum of mean squares of its harmonics: $\dfrac1{2\pi}\displaystyle\int_{-\pi}^{\pi}f^2dx=\tfrac14a_0^2+\tfrac12\sum(a_n^2+b_n^2)$.</p></div>
<h3>Applications</h3>
<ol>
<li><b>Harmonic analysis of sound and musical quality.</b> A note is a fundamental plus overtones; the amplitudes $\sqrt{a_n^2+b_n^2}$ (the <em>spectrum</em>) determine <em>timbre</em>, so a violin and a flute playing the same pitch sound different. Analysing a waveform into its harmonics is harmonic (Fourier) analysis; adding harmonics to reproduce it is synthesis (see the visualiser).</li>
<li><b>Vibrating strings.</b> A plucked string fixed at both ends has the modes of eqn. (2.39); its initial shape is expanded in those modes, each evolving as $\sin\frac{n\pi x}l\cos\omega_nt$ (standing-wave modes of §2.6, §2.7).</li>
<li><b>Driven oscillators.</b> For a periodic, non-sinusoidal drive each harmonic of the force is treated with (2.20) and the responses are added (linearity); resonance occurs when any harmonic of the drive is near $\omega$.</li>
<li><b>Electrical waveforms.</b> A square or rectified wave is the sum of an average (d.c.) term and sinusoids; a filter that passes only the fundamental turns a square wave into a sine wave.</li>
</ol>
<div class="takeaways"><p class="box-title">Key takeaways</p><ul>
<li>$a_n,b_n$ come from orthogonality; symmetry kills half of them.</li>
<li>Square wave: odd harmonics with amplitudes $4/n\pi$.</li>
<li>Non-sinusoidal periodic motion = sum of harmonics; linear systems respond harmonic by harmonic.</li>
</ul></div>
</section>

<div class="formula-sheet"><p class="box-title">Chapter 2 formula sheet</p>
<table>
<thead><tr><th scope="col">Topic</th><th scope="col">Result</th></tr></thead>
<tbody>
<tr><td>S.H.M.</td><td>$y=a\sin(\omega t+\phi)$, $v=\pm\omega\sqrt{a^2-y^2}$, $T=2\pi\sqrt{m/k}$, $E=\tfrac12ka^2$</td></tr>
<tr><td>Pendulum, torsion, LC</td><td>$2\pi\sqrt{l/g}$, $2\pi\sqrt{I/\kappa}$, $2\pi\sqrt{LC}$</td></tr>
<tr><td>Composition</td><td>$A^2=a_1^2+a_2^2+2a_1a_2\cos\delta$; perpendicular: $\tfrac{x^2}{a^2}+\tfrac{y^2}{b^2}-\tfrac{2xy}{ab}\cos\phi=\sin^2\phi$</td></tr>
<tr><td>Damped</td><td>$g=\sqrt{\omega^2-\lambda^2}$, $\mu=\lambda T/2$, $E=E_0e^{-2\lambda t}$, $Q=\omega/2\lambda$, $\tau=1/2\lambda$</td></tr>
<tr><td>Forced</td><td>$A=f_0/\sqrt{(\omega^2-p^2)^2+4\lambda^2p^2}$, $p_r^2=\omega^2-2\lambda^2$, $P_{av}=m\lambda v_0^2$</td></tr>
<tr><td>LCR</td><td>$Z=\sqrt{R^2+(Lp-1/Cp)^2}$, $R^2\lt4L/C$ oscillatory</td></tr>
<tr><td>Wave</td><td>$y=a\sin\tfrac{2\pi}\lambda(vt-x)$, $I=2\pi^2n^2a^2\rho v$, $u=-v\,\partial_xy$</td></tr>
<tr><td>Superposition</td><td>beats $=n_1-n_2$, $u=v-\lambda\,dv/d\lambda$, nodes $\lambda/2$ apart</td></tr>
<tr><td>Speeds</td><td>$\sqrt{\gamma P/\rho}$, $\sqrt{Y/\rho}$, $\sqrt{T/m}$; $n=\tfrac p{2l}\sqrt{T/m}$</td></tr>
<tr><td>Fourier</td><td>$a_n=\tfrac1\pi\!\int f\cos nx$, $b_n=\tfrac1\pi\!\int f\sin nx$; square: $\tfrac4\pi\sum\tfrac{\sin nx}n$ (odd $n$)</td></tr>
</tbody>
</table></div>
<div>
<h2>Chapter 2 problems from the reference</h2>
<p>Questions only; try each on paper. Answers printed in the reference are kept in square brackets after the question.</p>
<h3>A. Simple harmonic motion (§2.1)</h3><p><em>Problems solved in the reference (statements only):</em></p><ul class="ref-problems"><li><b>Ex. 1.1.</b> A spring hung vertically is stretched by 0.02 m from its equilibrium position when a force of 4 N acts on it. A 2 kg body is then attached to the end of the spring and pulled 0.04 m from its equilibrium position along the vertical. It is released and executes S.H.M. (i) What is the force constant of the spring? (ii) What force does the spring exert on the body just before release? (iii) What are the period and frequency of oscillation after release? (iv) What is the amplitude? (v) What is the maximum velocity? (vi) What is the mechanical (total) energy of the system? (vii) How long does the body take to move half-way to the centre from its initial position? (viii) What is the displacement as a function of time?</li><li><b>Ex. 1.2.</b> A body vibrates in S.H.M. with amplitude 15 cm and frequency 4 Hz. Compute (a) the maximum acceleration and velocity, and (b) the acceleration and velocity when the displacement is 9 cm.</li><li><b>Ex. 1.3.</b> A particle executes linear harmonic motion about the point $y=0$. At $t=0$ it has displacement $y=0.37$ cm and zero velocity. If the frequency is 0.25 s⁻¹, determine (a) the period, (b) the amplitude, (c) the maximum speed and (d) the maximum acceleration.</li><li><b>Ex. 1.4.</b> The displacement of an oscillating particle at time $t$ is $y=a\cos\omega t+b\sin\omega t$. Show that the motion is S.H.M. If $a=5$ cm, $b=12$ cm and $\omega=4$ rad s⁻¹, calculate (i) the amplitude, (ii) the time period, (iii) the maximum velocity and (iv) the maximum acceleration.</li><li><b>Ex. 1.5.</b> A particle in S.H.M. along the $x$-axis is at $x=A$ at time $t$ and at $x=B$ at time $2t$. Show that its period is</li><li><b>Ex. 1.6.</b> For a particle in S.H.M. the displacement is 8 cm when the velocity is 6 cm s⁻¹, and 6 cm when the velocity is 8 cm s⁻¹. Calculate (i) the amplitude, (ii) the frequency and (iii) the time period.</li><li><b>Ex. 1.7.</b> A simple harmonic motion is represented by $y=10\sin\!\left(10t-\dfrac\pi6\right)$, with $y$ in metres and $t$ in seconds. Calculate (i) the frequency, (ii) the time period, (iii) the maximum displacement, (iv) the maximum velocity, (v) the maximum acceleration, and (vi) the displacement, velocity and acceleration at $t=0$ and at $t=1$ s.</li><li><b>Ex. 1.8.</b> A particle performs S.H.M. given by $y=20\sin(\omega t+\alpha)$ (cm). If the time period is 30 s and the displacement is 10 cm at $t=0$, find (i) the epoch, (ii) the phase angle at $t=5$ s, and (iii) the phase difference between two positions of the particle 15 s apart.</li><li><b>Ex. 1.9.</b> A body in S.H.M. has a maximum acceleration of $8\pi$ m s⁻² and a maximum speed of 1.6 m s⁻¹. Find the period $T$ and the amplitude $a$.</li><li><b>Ex. 1.10.</b> A ball moves in a circular path of diameter 0.15 m with a constant angular speed of 20 rev min⁻¹. Its shadow performs S.H.M. on a wall behind it. Find the acceleration and speed of the shadow (i) at a turning point, (ii) at the equilibrium position, and (iii) at a point 6 cm from the equilibrium position.</li><li><b>Ex. 1.11.</b> (i) What is the mechanical (total) energy of the oscillating system of Example 1.1? (ii) Compute the velocity, acceleration, and kinetic and potential energies of the body when it has moved half-way from its initial position toward the centre.</li><li><b>Ex. 1.12.</b> A block of mass 680 g rests on a table and is fastened to an anchored horizontal spring of spring constant 65 N m⁻¹. Friction is negligible. The block is pulled a distance $x=11$ cm from its equilibrium position ($x=0$) and released from rest at $t=0$. (i) What force does the spring exert on the block just before release? (ii) What are the angular frequency, frequency and period? (iii) What is the amplitude? (iv) What are the maximum velocity and acceleration? (v) What is the phase constant $\phi$? (vi) What is the mechanical energy? (vii) What are the potential and kinetic energies when $y=a/2$?</li><li><b>Ex. 1.13.</b> A 0.2 kg mass suspended from a spring describes S.H.M. with period $T=3$ s and amplitude 10 cm. At $t=0$ the mass passes upward through the equilibrium position. (i) Find the force constant $k$. (ii) Find the displacement, velocity and acceleration at $t=1$ s. (iii) Show that at $t=1$ s the sum of the potential and kinetic energies equals $\tfrac12ka^2$.</li><li><b>Ex. 1.15.</b> A vertically suspended spring of negligible mass and force constant $k$ is stretched by an amount $l$ when a body of mass $m$ is hung on it. The body is pulled down by hand a further distance $y$ (downward positive) and released. (a) Show that the motion is governed by $\dfrac{d^2y}{dt^2}=-\dfrac gl\,y$, i.e. harmonic about the equilibrium position. (b) Show that the period equals that of a simple pendulum of length $l$.</li><li><b>Ex. 1.16.</b> A thin rod of length $L=12.4$ cm and mass $m=135$ g is suspended at its midpoint from a long wire. Its period of angular S.H.M. is measured as $T_1=2.53$ s. An irregular object X is then hung from the same wire and its period is $T_2=4.76$ s. (i) What is the rotational inertia of X about its suspension axis? (ii) If both are fastened together and hung from the wire, what is the period?</li><li><b>Ex. 1.16b.</b> A body of mass 5 kg is suspended from a spring which stretches 0.1 m when the body is attached. It is pulled down a further 0.05 m and released. Find the amplitude, period and frequency of the resulting S.H.M.</li><li><b>Ex. 1.17.</b> The scale of a spring balance reading 0 to 10 kg is 0.25 m long. A body suspended from the balance oscillates vertically with frequency $10/\pi$ Hz. Find the mass of the body.</li><li><b>Ex. 1.18.</b> A body of mass 0.5 kg hangs from a spring of negligible mass and stretches it by 0.07 m. When displaced 0.03 m it has a downward velocity of 0.4 m s⁻¹. Calculate (i) the period, (ii) the frequency and (iii) the amplitude.</li><li><b>Ex. 1.19.</b> A simple pendulum of length 100 cm has energy $E_0$ (given in the book as "$2\times10^{?}$ ergs"; the exponent is illegible in the scan) when its amplitude is 4 cm. Find its energy when (i) its length is doubled and (ii) its amplitude is doubled.</li><li><b>Ex. 1.20.</b> A small body of mass 0.10 kg executes S.H.M. of amplitude 1.0 m and period 0.20 s. (i) What is the maximum force on it? (ii) If the oscillations are produced by a spring, what is its force constant?</li><li><b>Ex. 1.21.</b> An oscillating mass–spring system has a mechanical energy of 1.0 J, an amplitude of 0.10 m and a maximum speed of 1.0 m s⁻¹. Find (i) the force constant, (ii) the mass and (iii) the frequency.</li></ul><p><em>Exercises:</em></p><ol><li>Define simple harmonic motion and discuss its characteristics.</li><li>Establish the differential equation of S.H.M. and solve it to obtain an expression for the displacement of a particle executing S.H.M.</li><li>Show that for a body vibrating simple harmonically the time period is $T=2\pi\sqrt{\text{displacement}/\text{acceleration}}$.</li><li>Establish the differential equation of S.H.M. and show that the time period equals $2\pi$ times the square root of the displacement per unit acceleration.</li><li>Define S.H.M. Prove that the motion of a simple pendulum is simple harmonic. Hence obtain an expression for its time period.</li><li>Solve the differential equation $\dfrac{d^2y}{dt^2}+\omega^2y=0$ to obtain $y=a\sin(\omega t+\phi)$ for the displacement of a particle in S.H.M.</li><li>Explain S.H.M. Obtain expressions for the frequency, amplitude, velocity and acceleration of a body in S.H.M.</li><li>Show that the motion of a body suspended from a coil spring is simple harmonic.</li><li>Show that S.H.M. may be expressed as either a sine or a cosine function, the two differing only in initial phase.</li><li>Show that for a body in S.H.M. the mechanical energy is conserved and that, on average, the energy is half kinetic and half potential. At what displacement is this exactly so? What is the ratio of kinetic to potential energy at a displacement equal to half the amplitude?</li><li>Calculate the average kinetic energy and the total energy of a body in S.H.M. Show that the principle of conservation of energy is obeyed by a harmonic oscillator.</li><li>Show that the motion of a simple pendulum is simple harmonic. Obtain an expression for its frequency. Is the motion really simple harmonic?</li><li>Given a block of unknown mass and a spring of unknown force constant, show how to predict the period of oscillation of the block–spring system simply by measuring the extension produced when the block is hung from the spring.</li><li>What is a torsion pendulum? Show that for small angular displacement its oscillation is simple harmonic, and obtain an expression for its period.</li><li>Show that the projection of uniform circular motion on a diameter of the circle is simple harmonic.</li><li>Show that uniform motion of a particle on a circle can be described as a combination of two S.H.M.s along perpendicular lines, with equal amplitude and frequency but differing in phase by $90^\circ$.</li><li>Show that the charge on the capacitor in an LC circuit oscillates simple harmonically, and obtain an expression for the frequency of oscillation.</li><li>A mass suspended on a vertical spring oscillates with a period of 0.5 s. By how much is the spring stretched when the mass hangs at rest? <b>[6.205 cm]</b></li><li>A body vibrates in S.H.M. with amplitude 15 cm and frequency 4.0 Hz. Calculate (i) the maximum velocity and acceleration, (ii) the acceleration and speed when the body is 9.0 cm from equilibrium, (iii) the time for the body to move from equilibrium to a point 12 cm away. **[(i) 3.8 m s⁻¹, 94 m s⁻²; (ii) 57 m s⁻², 3.0 m s⁻¹; (iii) $3.7\times10^{-2}$ s]**</li><li>The general equation of S.H.M., $y=A\sin(\omega t+\phi_0)$, can be written in the equivalent form $y=B\sin\omega t+C\cos\omega t$. Find $B$ and $C$ in terms of $A$ and $\phi_0$. **[$B=A\cos\phi_0$, $C=A\sin\phi_0$]**</li><li>A particle executes S.H.M. given by $y=12\sin\!\left(\dfrac{\pi t}5+\dfrac\pi4\right)$ (reconstructed from the printed answers; the scan of the equation is illegible). Calculate (i) the amplitude, (ii) the frequency, (iii) the epoch, (iv) the displacement at $t=1.25$ s, (v) the velocity at $t=2.5$ s, (vi) the acceleration at $t=5$ s. **[(i) 12 units; (ii) 0.1 Hz; (iii) $\pi/4$; (iv) 12 units; (v) printed as $-5.552$ units (the reconstructed equation gives $-5.33$); (vi) 3.35 units]**</li><li>(a) What is the frequency of a simple pendulum 2.0 m long? (b) Assuming small amplitudes, what would its frequency be in an elevator accelerating upward at 2.0 m s⁻²? (c) What would it be in free fall? <b>[(a) 0.35 Hz; (b) 0.39 Hz; (c) zero]</b></li><li>(a) When the displacement is one-half the amplitude $A$, what fraction of the total energy is kinetic and what fraction is potential? (b) At what displacement is the energy half kinetic and half potential? **[(a) $\tfrac34$ kinetic, $\tfrac14$ potential; (b) $\pm A/\sqrt2=\pm0.707A$]**</li></ol><h3>B. Composition of S.H.M.s and Lissajous' figures (§2.2)</h3><p><em>Problems solved in the reference (statements only):</em></p><ul class="ref-problems"><li><b>Ex. 2.1.</b> Two S.H.M.s acting on a particle are $y_1=2\sin(\omega t+\pi/6)$ and $y_2=3\sin(\omega t+\pi/3)$. Calculate (i) the amplitude, (ii) the phase constant and (iii) the time period of the resultant vibration. What is the equation of the resultant?</li><li><b>Ex. 2.2.</b> In an experiment to obtain Lissajous' figures, one tuning fork has frequency 256 Hz and a circular figure appears every ten seconds. What can be deduced about the frequency of the other fork?</li><li><b>Ex. 2.3.</b> Two tuning forks A and B produce Lissajous' figures. The frequency of A, slightly greater than that of B, is 200 Hz. The figure completes its cycle in 5 s. Find the frequency of B.</li><li><b>Ex. 2.4.</b> Two tuning forks A and B have nearly equal frequencies; A is 256 Hz. When used to obtain Lissajous' figures the complete cycle of changes takes 20 s. When B is loaded with a little wax, the time for one complete cycle becomes 10 s. Find the original frequency of B.</li></ul><p><em>Exercises:</em></p><ol><li>Obtain an expression for the resultant displacement of a particle acted on simultaneously by two S.H.M.s of the same frequency but different phase and amplitude. What happens if the two vibrations are (i) in the same phase, (ii) in opposite phase, and (iii) in opposite phase with equal amplitudes?</li><li>Derive a general expression for the resultant vibration of a particle acted on simultaneously by two perpendicular S.H.M.s of the same time period but different amplitudes and phase angles. What happens if the phase difference is (i) 0, (ii) $\pi/2$, (iii) $\pi$ and (iv) $2\pi$ radians? <em>(The values in the scan are partly illegible; these are the standard cases.)</em></li><li>What are Lissajous' figures? Describe an optical method of obtaining them. Explain how these figures are useful in the laboratory.</li><li>Explain how two S.H.M.s acting simultaneously on a particle in mutually perpendicular directions can be compounded. Deduce an expression for the resultant vibration.</li><li>Two mutually perpendicular S.H.M.s of amplitudes $a$ and $b$ act on a particle. Their time periods are in the ratio 1 : 2 and their phase difference is $\phi$ <em>(value illegible in the scan)</em>. Derive an expression for the resultant vibration.</li><li>Find the resultant of two S.H.M.s of equal periods acting at right angles to one another. Discuss analytically the different important cases. How can these be demonstrated?</li><li>Find the resultant of two S.H.M.s of periods in the ratio 1 : 2 with (i) zero phase difference and (ii) a phase difference of $45^\circ$.</li><li>Two S.H.M.s acting simultaneously on a particle are $y_1=\sin(\omega t+\alpha)$ <em>(phase illegible in the scan)</em> and $y_2=2\sin\omega t$. Find the equation of the resultant vibration.</li><li>The lower of two tuning forks has frequency 380 Hz. If the time for a complete cycle of changes in the Lissajous' figure is 10 s, calculate the frequency of the other fork. <b>[380.1 Hz — answer added by the editor]</b></li><li>In an experiment to obtain Lissajous' figures one tuning fork has frequency 250 Hz and a circular figure appears every five seconds. What deductions may be made about the frequency of the other fork? <b>[250.2 Hz or 249.8 Hz — added by the editor]</b></li><li>Two tuning forks A and B have nearly equal frequencies; A is 256 Hz. In Lissajous' figures the complete cycle takes 10 s. When B is loaded with a little wax the time becomes 20 s. Calculate the original frequency of B. <b>[256.1 Hz — added by the editor]</b></li><li>Two tuning forks A and B have nearly equal frequencies; A is 288 Hz. In Lissajous' figures the complete cycle takes 20 s. When B is loaded with a little wax the time becomes 10 s. Calculate the original frequency of B. <b>[287.95 Hz — added by the editor]</b></li></ol><h3>C. Damped and forced oscillations (§2.3, §2.4)</h3><p><em>Problems solved in the reference (statements only):</em></p><ul class="ref-problems"><li><b>Ex. 3.1.</b> An underdamped harmonic oscillator has its amplitude reduced to $1/10$ of its initial value after 100 oscillations. Its time period is 1.15 s. (i) Calculate the damping constant and the relaxation time. (ii) If the observed value of the first amplitude is 2 cm, what would it be in the absence of damping? (iii) Calculate the time in which its amplitude, and its energy, fall to $1/e$ of their undamped values. If the mass of the oscillator is 1.127 g, calculate its average rate of loss of energy.</li><li><b>Ex. 3.2.</b> A massless spring suspended from a rigid support carries a mass of 500 g at its lower end, and the system oscillates with a frequency of 5 s⁻¹. If the amplitude is reduced to half its undamped value in 20 s, calculate (i) the force constant of the spring, (ii) the relaxation time and (iii) the quality factor. (iv) What would be the quality factor if the suspended mass were reduced to 150 g?</li><li><b>Ex. 3.3.</b> Deduce the frequency and quality factor of a circuit with $L=2$ mH, $C=5\ \mu$F and $R=0.2\ \Omega$.</li><li><b>Ex. 3.4.</b> A particle of mass 3 g is subjected to an elastic force of 48 dyne cm⁻¹ and a damping force of 12 dyne per cm s⁻¹. If the motion is oscillatory, find its period.</li><li><b>Ex. 3.5.</b> A tuning fork in air has frequency $g/2\pi=200$ Hz, and its oscillations die away to $1/e$ of their former amplitude in one second. Show that the reduction in frequency caused by air damping is exceedingly small.</li><li><b>Ex. 3.6.</b> A particle of mass 2 g vibrates under an elastic force of 128 dyne cm⁻¹ and a damping force of 8 dyne per cm s⁻¹. A periodically varying external force of maximum value 256 dyne is applied. Find the frequencies for displacement resonance and velocity resonance.</li><li><b>Ex. 3.7.</b> In an experiment on forced oscillations the frequency of a sinusoidal driving force is varied while its amplitude is kept constant. The amplitude of the vibrations is 0.01 mm at very low driving frequency and rises to a maximum of 5.0 mm at 200 Hz. Calculate the quality factor and the relaxation time of the system.</li><li><b>Ex. 3.8.</b> A harmonic oscillator of quality factor 10 is subjected to a sinusoidal force of frequency one and a half times its natural frequency. If the damping is small, find (i) the amplitude of the forced oscillation in terms of its maximum amplitude, and (ii) the angle $\theta$ by which it is out of phase with the driving force.</li><li><b>Ex. 3.9.</b> A harmonic oscillator consisting of a 50 g mass on a massless spring has quality factor 200. It oscillates with amplitude 2 cm in resonance with a periodic force of frequency 20 Hz. Calculate (i) the average energy stored in it and (ii) the rate of dissipation of energy.</li><li><b>Ex. 3.10.</b> A resistance of 10 Ω is joined in series with an inductance of 0.5 H. What capacitance should be added in series to obtain the maximum current? What will be the potential differences across the resistance, inductance and capacitance? The supply is 200 V, 50 Hz a.c. mains.</li></ul><p><em>Exercises:</em></p><ol><li>What is meant by a damping (dissipative) force? Establish the differential equation of a damped harmonic oscillator and solve it to obtain an expression for the displacement. Discuss in detail the conditions under which the oscillations are aperiodic, critically damped and oscillatory.</li><li>What is meant by (i) the logarithmic decrement and (ii) the quality factor of a damped harmonic oscillator? Obtain expressions for these.</li><li>Derive an expression for the velocity of a damped harmonic oscillator and hence obtain a definition of the relaxation time of the oscillator.</li><li>Show that both the velocity and the kinetic energy of a damped harmonic oscillator fall exponentially with time, the relaxation time in the latter case being half that in the former.</li><li>Discuss an LCR circuit as an example of a damped harmonic oscillator and show that it is the resistance alone that is responsible for the damping. Discuss the conditions under which the discharge of the capacitor is periodic, critically damped and oscillatory. What is the quality factor of such a circuit?</li><li>What are damped vibrations? Obtain an expression for the displacement in damped oscillatory motion. Discuss the effect of damping on the natural frequency.</li><li>What are free, damped and forced vibrations? A particle executing damped S.H.M. is subjected to an external periodic force. Establish the differential equation of motion, explaining the physical meaning of each term and constant. Solve it and obtain expressions for the maximum amplitude and the quality factor.</li><li>Discuss analytically the theory of forced vibrations in the presence of a damping force proportional to the velocity of the vibrating particle, and obtain the condition of resonance. Explain what is meant by sharpness of resonance.</li><li>Discuss resonance and sharpness of resonance, and explain clearly the factors on which the sharpness depends.</li><li>Show that a driven oscillator is always behind the driving force in phase, and that its displacement is a maximum when the driving force is zero, and vice versa. Illustrate, for zero, low and medium damping, the general nature of the phase lag of a driven oscillator as the driving frequency gradually increases and passes through the natural frequency.</li><li>Obtain an expression for the current in a driven LCR circuit and discuss how the current lags or leads the applied emf in phase (a) when the net reactance is capacitive and when it is inductive, and (b) when the net reactance equals the resistance. Illustrate with suitable graphs.</li><li>Give the theory of oscillations in an LCR circuit with small resistance, deducing expressions for (i) the frequency of oscillations, (ii) the power dissipation and (iii) the quality factor. Explain the terms impedance and reactance.</li><li>An underdamped harmonic oscillator has its amplitude reduced to $1/10$ of its initial value after 100 oscillations. If its time period is 1.15 s, calculate the time in which (i) its amplitude and (ii) its energy falls to $1/e$ of its undamped value. If the mass of the oscillator is 1.127 g, calculate its average rate of loss of energy. <b>[(i) 50 s; (ii) 25 s; 1 erg s⁻¹]</b></li><li>If the damping of a damped harmonic oscillator is very small, obtain expressions for (i) the average total energy and (ii) the average rate of energy dissipation. Show that the average rate of energy dissipation equals the work done per second by the damping force. **[(i) $E=\tfrac12m\omega^2a_0^2e^{-2\lambda t}$; (ii) $2\lambda E$; (iii) work per second by the damping force $=-b\,\overline{(dy/dt)^2}=dE/dt$]**</li><li>Show that the relaxation time $\tau$ of a damped harmonic oscillator has the dimensions of time. Also show that (i) the amplitude falls to about 0.61 of its undamped value in time $\tau$, and (ii) it is reduced to half its undamped value in about $1.39\tau$. _(With $a=a_0e^{-t/2\tau}$: (i) $e^{-1/2}=0.6065$; (ii) $t=2\tau\ln2=1.386\tau$. The printed values 0.6084 and 1.3846 differ slightly from these.)_</li><li>If the quality factor of an underdamped oscillator of frequency 512 Hz is $8\times10^4$, calculate the time in which its energy is reduced to $1/e$ of its energy in the absence of damping. How many oscillations does it make in this time? Calculate the percentage reduction in frequency due to damping. What do you infer? **[24.87 s; 12 740 oscillations; $1.954\times10^{-9}$ %; damping has little effect on the frequency of a harmonic oscillator if its quality factor is large]**</li><li>If the quality factor of a sonometer wire of frequency 300 Hz is $2\times10^3$ <em>(exponent inferred from the printed answer)</em>, in what time will its energy be reduced to $1/e$ of its energy in the absence of damping? <b>[1.061 s]</b></li><li>The amplitude of a simple pendulum, with a bob of mass 400 g oscillating in air, falls to half its undamped value on completion of 50 complete oscillations. (i) If its period is 2 s, calculate its quality factor. (ii) What should be the mass of the bob, its size and shape remaining unchanged, so that the damping becomes critical? <b>[printed: (i) 453.7; (ii) 0.44 g]</b> _(Editor's note: the printed answers correspond to the amplitude halving in 200 s, i.e. 100 oscillations. With 50 oscillations, as printed in the question, $Q=\pi\cdot100/(2\ln2)\approx227$ and the critical mass is about 0.88 g.)_</li><li>A capacitor of 1 μF is discharged through a resistance of 2 Ω and an inductance of 1 H. Is the discharge oscillatory? If so, find its frequency and the time in which the amplitude of the oscillations falls to 10 % of its undamped value. **[Oscillatory; $n=159$ Hz; 2.3 s]**</li><li>Determine whether the discharge of a capacitor in the following circuit is oscillatory: $C=0.1\ \mu$F, $L=10$ mH, $R=200\ \Omega$. If so, calculate its frequency. **[Oscillatory; $n=4772$ Hz]**</li><li>A damped harmonic oscillator is subjected to a sinusoidal driving force whose frequency is varied while the amplitude is kept constant. The amplitude of the oscillator increases from 0.02 mm at very low driving frequency to 8.0 mm at a frequency of 100 Hz. Obtain (i) the quality factor, (ii) the relaxation time and (iii) the damping constant. <b>[printed: (i) 400; (ii) 0.4245 s; (iii) 1.178 s⁻¹]</b> _(Editor's note: (ii) and (iii) correspond to a resonance at 150 Hz. With 100 Hz as printed: $\tau=Q/\omega=0.637$ s, $\lambda=0.785$ s⁻¹.)_</li><li>A damped harmonic oscillator of quality factor 20 is subjected to a sinusoidal driving force of frequency twice its natural frequency. If the damping is small, what fraction of its maximum amplitude will the amplitude be, and by what angle will it differ in phase from the driving force? **[$A=0.017\,A_{max}$; about $178^\circ$ out of phase (printed 178.5°; exact calculation gives 178.1°)]**</li><li>An alternating potential of 110 V and 50 Hz is applied to a circuit containing a resistance of 200 Ω, an inductance of 5 H and a capacitance of 2 μF. Calculate the maximum current. <b>[0.78 A, taking 110 V as the r.m.s. value]</b></li><li>An alternating voltage of 4 V is applied at the resonant frequency to a coil of inductance 0.004 H and resistance 20 Ω in series with a 0.001 μF capacitor. Find (i) the resonant frequency, (ii) the current, (iii) the voltage across the capacitor. **[Editor's answers: (i) $1/(2\pi\sqrt{LC})\approx7.96\times10^4$ Hz; (ii) $4/20=0.2$ A; (iii) $i/(\omega C)\approx400$ V]**</li><li>Find the capacitance that must be placed in series with a resistance of 5 Ω and an inductance of 200 mH to bring the current in phase with the voltage at 60 Hz. What current flows if 100 V is applied? <b>[35.20 μF; 20 A]</b></li></ol><h3>D. Wave motion (§2.5)</h3><p><em>Problems solved in the reference (statements only):</em></p><ul class="ref-problems"><li><b>Ex. 4.1.</b> The displacement (in metres) of a particle in a simple harmonic wave is y = 0.1 sin 2π(340t − x). Calculate (i) the amplitude, (ii) the wave velocity, (iii) the wavelength, (iv) the frequency and (v) the time period.</li><li><b>Ex. 4.2.</b> A simple harmonic wave of amplitude 8 units traverses a line of particles in the positive x-direction. At a given instant the displacement of a particle 10 cm from the origin is +6 units, and that of a particle 25 cm from the origin is +4 units. Calculate the wavelength.</li><li><b>Ex. 4.3.</b> The velocity of a simple harmonic wave is 30 cm/s. At t = 0 the displacement of a particle is y = 4 sin(2πx/100). Find the equation for the displacement at t = 2 s.</li><li><b>Ex. 4.4.</b> A plane progressive wave travelling in the +x direction has a = 0.2 cm, v = 360 cm/s and λ = 60 cm. (a) Write its equation (i) when the displacement is zero at x = 0, t = 0, and (ii) when the displacement is maximum at x = 0, t = 0. (b) Find the displacement in either case at x = 120 cm, t = 2 s.</li><li><b>Ex. 4.5.</b> A plane progressive wavetrain of frequency 400 cycles per second has a phase velocity of 480 m/s. (i) How far apart are two points 30° out of phase? (ii) What is the phase difference between two displacements at a given point at times 10⁻³ s apart?</li><li><b>Ex. 4.6.</b> A sinusoidal wave on a string is described by y(x, t) = 0.00327 sin(72.1x − 2.72t), in SI units (0.00327 m, 72.1 rad/m, 2.72 rad/s). Find (i) the amplitude, (ii) the wavelength, (iii) the period, (iv) the wave number, (v) the frequency and (vi) the speed of the wave.</li><li><b>Ex. 4.7.</b> A train of simple harmonic waves travels in a gas along the +x direction with amplitude 2 cm, velocity 300 m/s and frequency 400 Hz. Calculate the displacement, particle velocity and particle acceleration at a distance of 4 cm from the origin after 5 seconds.</li><li><b>Ex. 4.8.</b> Which of the following are solutions of the one-dimensional wave equation ∂²y/∂t² = v² ∂²y/∂x²? (i) y = x² + v²t² (ii) y = x² − v²t² (iii) y = (x − vt)² (iv) y = 7x − 10t (v) y = 2 sin x cos vt (vi) y = sin 2x cos vt</li><li><b>Ex. 4.9.</b> A source of sound has an amplitude of 0.25 cm and a frequency of 512 Hz. If the velocity of sound in air is 340 m/s and the density of air is 0.00129 g/cm³, what is the rate of flow of energy per square centimetre?</li><li><b>Ex. 4.10.</b> The excess pressure in a travelling sound wave is p = 1.5 sin π(x − 330t), where x is in metres, t in seconds and p in pascals. (i) What is the velocity of the wave? (ii) What is its frequency? (iii) What is the pressure amplitude? (iv) What is the pressure at x = 1/6 m and t = 0?</li></ul><p><em>Exercises:</em></p><ol><li>What are mechanical and non-mechanical waves? Explain clearly the term <em>wave motion</em>, and hence distinguish between longitudinal and transverse wave motions.</li><li>Obtain an expression for a plane progressive wave travelling in the positive x-direction in the form y = a sin (2π/λ)(vt − x), and write it in as many different forms as you can.</li><li>Distinguish between particle velocity and wave velocity, and obtain a relation between the two.</li><li>Show that u = −v ∂y/∂x, where u is the particle velocity at a point, ∂y/∂x is the slope of the displacement curve at that point, and v is the wave velocity.</li><li>Show that for progressive longitudinal waves, particle velocity = wave velocity × compression.</li><li>Derive the relation ∂²y/∂t² = v² ∂²y/∂x².</li><li>Derive the differential equation of one-dimensional wave motion.</li><li>Define energy density and energy current of a plane progressive wave. Obtain expressions for both.</li><li>Show that the energy density of a plane progressive wave is E = 2π²n²a²ρ, where the symbols have their usual meanings.</li><li>Show that for a plane progressive wave, on the average half the energy is kinetic and half potential.</li><li>What is meant by the intensity of a plane progressive wave? Obtain an expression for it.</li><li>Show that for a plane progressive wave, particle acceleration at a point = (wave velocity)² × curvature of the displacement curve at that point.</li><li>For the wave y = 5 sin 30π[t − x/240], where x and y are in centimetres and t is in seconds, find (i) the displacement at t = 0 and x = 2 cm, (ii) the wavelength, (iii) the velocity of the wave, (iv) the frequency of the wave. <em>[−3.535 cm; 16 cm; 240 cm/s; 15 Hz]</em></li><li>A wave along a string is given by y = 0.02 sin(30t − 4.0x), where y and x are in metres and t is in seconds. Find its amplitude, frequency, speed and wavelength. <em>[0.02 m; 4.78 Hz; 7.5 m/s; 1.57 m]</em></li><li>When a simple harmonic wave is propagated through a medium, the displacement of a particle (in cm) at any instant is y = 10 sin (2π/100)(36 000t − x). Calculate (i) the amplitude, (ii) the wave velocity, (iii) the wavelength, (iv) the frequency and (v) the time period. <em>[10 cm; 36 000 cm/s; 100 cm; 360 Hz; 1/360 s]</em></li><li>A longitudinal harmonic wavetrain travels along a string in the positive x-direction. If the frequency is 50 cps and the distance between a condensation and an adjacent rarefaction is 10 cm, obtain the velocity of the wave. Assuming an amplitude of 2.0 cm, write down the wave equation, taking y = 0 at x = 0 and t = 0. <em>[1000 cm/s; y = 2 sin 0.1π(1000t − x)]</em></li><li>A wave of frequency 500 cycles per second has a phase velocity of 360 m/s. (a) How far apart are two points 60° out of phase? (b) What is the phase difference between two displacements at a certain point at times 10⁻³ s apart? <em>[(a) 12.0 cm; (b) π radian, or 180°]</em></li><li>A simple harmonic wave is represented by y = 10 sin(2πt/T + θ). The time period is 30 s, and at t = 0 the displacement is 5 cm. Calculate (i) the phase angle at t = 7.5 s and (ii) the phase difference between two positions at a time interval of 6 s. <em>[θ = π/6 rad; phase angle at t = 7.5 s is 2π/3 rad; phase difference = 2π/5 rad]</em></li><li>A simple harmonic wave of amplitude 0.08 m traverses a line of particles in the positive x-direction. At a given instant, a particle 0.1 m from the origin has displacement 0.08 m, and a particle 0.25 m from the origin has displacement 0.04 m. Calculate the wavelength.</li><li>A source of sound has a frequency of 250 Hz and an amplitude of 5 × 10⁻ⁿ m <em>[exponent unreadable in the scan]</em>. What is the flow of energy across a square metre per second if the velocity of sound in air is 350 m/s and the density of air is 1.29 kg/m³?</li><li>A musical instrument of frequency 250 Hz sends out waves of amplitude 10⁻⁴ m. Find (i) the energy of the waves per m³ and (ii) the intensity of the sound, in joules per second per m². Take the velocity of sound as 332 m/s and the density of air as 1.29 kg/m³. <em>[(i) 159.1 × 10⁻⁴ J/m³; (ii) 5.28 J s⁻¹ m⁻²]</em></li><li>The particle displacement due to a sound wave is s = 2.15 × 10⁻⁴ sin (2π/600)(30 000t − x), where s and x are in cm and t is in seconds. Write down the amplitude, frequency, wavelength and velocity of the wave. <em>[2.15 × 10⁻⁴ cm; 50 vib/s; 600 cm; 30 000 cm/s]</em></li><li>A simple harmonic wavetrain of amplitude 2 cm and time period 0.01 s travels with velocity 10 m/s in the positive x-direction. Calculate the displacement of the particle from its mean position, the particle velocity and the particle acceleration at x = 150 cm from the origin and at t = 3 s. <em>[0; 400π cm/s; 0]</em></li></ol><h3>E. Interference, beats, stationary waves (§2.6)</h3><p><em>Problems solved in the reference (statements only):</em></p><ul class="ref-problems"><li><b>Ex. 5.1.</b> Sound waves from a vibrating body reach a point by two paths. When the paths differ by 12 cm or by 36 cm there is silence at the point. Calculate the frequency of the body if the velocity of sound in air is 330 m/s.</li><li><b>Ex. 5.2.</b> Find the resultant of two plane simple harmonic waves of the same period travelling in the same direction but differing in phase and amplitude. What is the amplitude of the resultant if the components have amplitudes 3.0 and 4.0 and a phase difference of π/2 radian?</li><li><b>Ex. 5.3.</b> A tuning fork A of frequency 384 Hz gives 6 beats per second when sounded with another fork B. On loading B with a little wax, the beats per second become 4. What is the frequency of B?</li><li><b>Ex. 5.4.</b> Two tuning forks A and B sounded together give 5 beats per second. The frequency of B is 256 Hz. When A is filed, 5 beats per second are again heard. Find the frequency of A before and after filing.</li><li><b>Ex. 5.5.</b> A note produces 6 beats per second with a fork of frequency 312 Hz and 8 beats per second with a fork of frequency 314 Hz. Find the frequency of the note.</li><li><b>Ex. 5.6.</b> Determine (i) the velocity of sound in a gas in which two waves of wavelengths 50 cm and 50.5 cm produce 6 beats per second, and (ii) the velocity of sound in water in which waves of wavelengths 500 cm and 512 cm produce 6 beats per second.</li><li><b>Ex. 5.7.</b> A plane progressive harmonic wave travels with a velocity of 340 m/s in a fluid of density 0.0015 g/cm³. If the amplitude is 10⁻⁴ cm and the frequency 300 Hz, find (i) the pressure amplitude, (ii) the energy density, (iii) the energy current.</li><li><b>Ex. 5.8.</b> (a) A sound wave in air of amplitude 0.005 cm and frequency 700 Hz, travelling along +x with velocity 350 m/s, is reflected at a free boundary. Find (i) the displacement amplitude and (ii) the pressure amplitude in the resulting stationary wave at x = 50 cm. (Density of air = 1.293 g/litre.) (b) Also find the distance between (i) two successive displacement nodes or antinodes, (ii) two successive pressure nodes or antinodes, (iii) a displacement node and an adjacent pressure node.</li></ul><p><em>Exercises:</em></p><ol><li>What is interference of sound waves? Distinguish between constructive and destructive interference.</li><li>Discuss analytically the interference of sound and obtain the conditions for maximum and minimum intensity.</li><li>Show that in the interference of sound waves energy is not destroyed; it is redistributed from the points of minimum intensity to those of maximum intensity.</li><li>What are beats? How are they produced? Discuss analytically their formation and show that the number of beats per second equals the difference in frequency of the two notes.</li><li>Distinguish between phase velocity and group velocity of a train of waves and establish a relationship between the two. Show that in a non-dispersive medium they are the same.</li><li>Show that the group velocity is given by u = v − λ dv/dλ.</li><li>Discuss analytically the formation of stationary waves in a linear bounded medium. Why are they called stationary or standing waves? How do they differ from ordinary progressive waves?</li><li>Discuss analytically the formation of stationary waves due to reflection (i) at a rigid boundary and (ii) at a free boundary. Explain how the characteristics change (i) with position and (ii) with time.</li><li>What are nodes and antinodes? Discuss analytically their formation and show that two nodes or two antinodes are separated by a distance λ/2. Discuss the property of the medium at the positions of a node and an antinode.</li><li>What is meant by the principle of superposition of waves? Use it to explain the formation of stationary waves in a gaseous medium. Show that in a stationary wave no energy is transferred across any section of the medium.</li><li>Two tuning forks A and B give 5 beats per second. The frequency of A is 512 Hz. When B is filed, 5 beats per second are again produced. Find the frequency of B before and after filing. <em>[507 Hz before; 517 Hz after]</em></li><li>When two tuning forks are sounded together, 20 beats are produced in 8 seconds. After loading one fork with a little wax, they produce 32 beats in 8 seconds. If the unloaded fork has a frequency of 512 Hz, calculate the frequency of the other. <em>[509.5 Hz]</em></li><li>A note produces 4 beats per second with a tuning fork of frequency 512 Hz and 6 beats per second with a fork of frequency 514 Hz. Find the frequency of the note. <em>[508 Hz]</em></li><li>A sound wave is represented by y = 5 sin 0.3142(500t − x), with t in seconds and x in cm. Write the equation of the wave which, on superposition with it, would produce a standing wave. <em>[(i) −5 sin 0.3142(500t + x); (ii) 5 sin 0.3142(500t + x)]</em></li><li>A progressive wavetrain in air, of amplitude 0.005 cm, frequency 1000 Hz and wavelength 80 cm, travelling along +x, is reflected normally at a rigid boundary. Obtain (i) the displacement amplitude, (ii) the particle velocity amplitude and (iii) the amplitude of pressure variation at x = 20 cm. <em>[(i) 0.01 cm; (ii) 62.84 cm/s; (iii) 0]</em></li></ol><h3>F. Velocity of sound and vibration of strings (§2.7)</h3><p><em>Problems solved in the reference (statements only):</em></p><ul class="ref-problems"><li><b>Ex. 6.1.</b> A sound wave of frequency 1000 Hz and amplitude 2.5 × 10⁻⁵ cm travels through air at N.T.P. (a) Find its velocity and wavelength. (b) Write the equation of the wave. (c) Find the particle-velocity amplitude and the pressure-variation amplitude. (Density of air at N.T.P. = 1.293 g/litre; γ = 1.4.)</li><li><b>Ex. 6.2.</b> Prove that the velocity of sound in air increases by about 61 cm/s for each degree Celsius rise in temperature. The velocity at 0°C is 332 m/s.</li><li><b>Ex. 6.3.</b> The velocity of sound in air at N.T.P. is 33 200 cm/s. Find the velocity at 50°C and a pressure of 70 cm of mercury.</li><li><b>Ex. 6.4.</b> Find the temperature at which sound travels in hydrogen with the same velocity as in oxygen at 1000°C. Assume γ is the same for both gases; the density of oxygen is 16 times that of hydrogen.</li><li><b>Ex. 6.5.</b> The velocity of sound in hydrogen at 0°C is 1280 m/s. What is it, at the same temperature, in a mixture of two parts by volume of hydrogen to one of oxygen? (Density of oxygen = 16 × that of hydrogen.)</li><li><b>Ex. 6.6.</b> Jupiter’s atmosphere is a mixture of ammonia and methane at −130°C. If γ = 1.3 and the molecular weight of the mixture is 16.5, calculate the velocity of sound there. (R = 8.3 J mol⁻¹ K⁻¹.)</li><li><b>Ex. 6.7.</b> Show that v = √(γ/3)·c, where v is the velocity of sound in a gas, c the r.m.s. velocity of its molecules and γ the ratio of specific heats.</li><li><b>Ex. 6.8.</b> Show that at any point in a plane progressive wave the ratio of the excess pressure to the particle velocity is constant, provided temperature and pressure do not change.</li><li><b>Ex. 6.9.</b> Young’s modulus for steel is 210 × 10¹⁰ dyne/cm² and its density is 7.8 g/cm³. Find the velocity of sound in a steel bar.</li><li><b>Ex. 6.10.</b> The lowest tone emitted by a cylindrical metal rod has frequency 1000 Hz and wavelength 300 cm. If the density of the metal is 7.5 g/cm³, find Young’s modulus.</li><li><b>Ex. 6.11.</b> (a) The speed of sound in a metal is V cm/s. One end of a metal pipe of length l cm is struck, and a listener at the other end hears two sounds: one through the pipe, one through the air (speed v). What time interval t separates them? (b) If t = 1.4 s, Y = 7.2 × 10¹¹ dyne/cm², the density of the metal is 8 g/cm³, atmospheric pressure is 10⁶ dyne/cm², the density of air is 0.00129 g/cm³ and γ = 1.4, find l.</li><li><b>Ex. 6.12.</b> Calculate the fundamental frequency of a string 1 m long, of mass 2 g, stretched by a weight of 400 kg.</li><li><b>Ex. 6.13.</b> A fork vibrates along the length of a string attached to one prong and stretched by a load of 41.8 g. The string is 20 cm long, has mass 0.025 g per cm, and vibrates in 4 segments. Find the frequency of the fork.</li><li><b>Ex. 6.14.</b> Brass and steel wires of equal length on a sonometer emit the same fundamental, under tensions of 5 and 3 kg-wt respectively. If the steel wire has diameter 0.8 mm, find that of the brass wire. (Densities: brass 8.4, steel 7.8.)</li><li><b>Ex. 6.15.</b> A wire gives a fundamental of 256 Hz under tension 10 kg-wt. (i) At what tension will it emit 512 Hz? (ii) How could it be made to emit 768 Hz at the same tension?</li><li><b>Ex. 6.16.</b> In Melde’s experiment a string vibrates in 5 loops when 10 g are in the pan. What mass is needed for 7 loops?</li><li><b>Ex. 6.17.</b> In the transverse arrangement of Melde’s experiment the string vibrates in 3 loops under a tension of 200 g-wt. What tension is required to make it vibrate in 4 loops in the longitudinal arrangement?</li><li><b>Ex. 6.18.</b> A fork of frequency 160 Hz is sounded with a sonometer wire 25 cm long under tension 1.25 kg-wt (mass per unit length 0.025 g/cm). How many beats per second are produced?</li><li><b>Ex. 6.19.</b> Two tuning forks give 5 beats per second. One is in unison with 128 cm of a sonometer wire and the other with 130 cm of the same wire at the same tension. Find their frequencies.</li><li><b>Ex. 6.20.</b> A fine wire 500 cm long, fixed at both ends under tension, has a fundamental frequency of 50 Hz. How far from the centre must a bridge be placed so that the two segments, vibrating transversely, give 4 beats per second?</li><li><b>Ex. 6.21.</b> A load of 20 kg hangs from a steel wire. Its frequency when rubbed with a resined cloth (longitudinal vibration) is 20 times its frequency when plucked (transverse). Find the cross-sectional area. (Y = 19.6 × 10¹¹ dyne/cm²; g = 980 cm/s².)</li><li><b>Ex. 6.22.</b> Two similar sonometer wires of the same material under the same tension give 2 beats per second. One is 50 cm long and the other 50.1 cm. Find their frequencies.</li><li><b>Ex. 6.23.</b> In Melde’s experiment a string stretched by a piece of glass vibrates in 7 loops. With the glass completely immersed in water it vibrates in 9 loops. Find the specific gravity of glass.</li><li><b>Ex. 6.24.</b> A stretched wire vibrates at 30 Hz in its fundamental mode when the supports are 0.6 m apart; its mass per unit length is 0.05 kg/m. Find (i) the velocity of the transverse wave and (ii) the tension.</li><li><b>Ex. 6.25.</b> A wire 50 cm long, of mass 6.5 × 10⁻³ kg, is stretched so that it makes 80 vibrations per second. Find the stretching force in kg-wt.</li><li><b>Ex. 6.26.</b> Two wires of the same material and length, with diameters in the ratio 1 : 1.44, are stretched by weights of 8 kg and 11.52 kg. If the first has fundamental 240 Hz, find the second’s.</li><li><b>Ex. 6.27.</b> Find the ratio of the fundamental frequencies of transverse and longitudinal vibration of a steel wire 1 mm in diameter stretched by a force of 10 kg-wt. (Y = 20 million N/cm².)</li><li><b>Ex. 6.28.</b> A tuning fork gives 6 beats when sounded with 95 cm and also with 100 cm of a sonometer wire. Find the frequency of the fork.</li></ul><p><em>Exercises:</em></p><ol><li>Obtain an expression for the velocity of sound in a gas. Show how it is affected by temperature, pressure and humidity.</li><li>Derive from elementary principles an expression for the velocity of sound in air (Newton’s formula). Explain Laplace’s correction.</li><li>Obtain an expression for the velocity of sound in a gas, discussing in detail Newton’s formula and Laplace’s correction. What is the effect of temperature variation on the velocity of sound in a gas?</li><li>Derive the formula for the velocity of a plane progressive wave in a fluid.</li><li>Obtain an expression for the velocity of longitudinal waves in a gas. Discuss Laplace’s correction.</li><li>Find a general expression for the velocity of sound in a gas and discuss the formulae due to Newton and Laplace.</li><li>If the velocity of sound in air is given by v = √(E/ρ), show that E equals the atmospheric pressure P if the process is regarded as isothermal. What other view can be taken of this process? Which of the two is correct, and why?</li><li>Show how the velocity of sound in a gas is affected by (a) temperature, (b) pressure and (c) humidity.</li><li>Show that the velocity of sound in isotropic solids is given by v = √(Y/ρ).</li><li>Derive an expression for the velocity of longitudinal waves in a metallic rod.</li><li>Deduce an expression for the velocity of transverse waves in a string. Explain how the pitch of a string vibrating transversely depends on the tension, length and density.</li><li>Obtain the expression for the velocity of transverse waves in a string.</li><li>Prove that the frequency of vibration of a stretched string is (1/2l)√(T/m). Explain the symbols used.</li><li>Deduce an expression for the velocity of a transverse wave in a sonometer wire.</li><li>State and explain the laws of transverse vibrations of a stretched string.</li><li>State the laws of transverse vibration of stretched strings and describe experiments to verify the laws concerning (i) length, (ii) tension and (iii) linear density.</li><li>Describe Melde’s experiment and explain how the laws of vibration of strings can be verified with it.</li><li>Describe a sonometer. Explain how the laws of transverse vibration of a stretched string can be verified with it. Explain how the diameters of two wires can be compared using a sonometer.</li><li>Derive an expression for the velocity of transverse waves in a string under tension, and hence the expression for the fundamental frequency.</li><li>Describe Melde’s experiment for determining the frequency of a tuning fork. Show that the frequency of vibration of a string in the longitudinal mode is half that in the transverse mode.</li><li>Calculate the velocity of sound in air at N.T.P. and deduce the change in velocity per degree centigrade rise in temperature, if α = 0.00367 and the ratio of specific heats of air is 1.41. <em>[332 m/s; 0.61 m/s]</em></li><li>Determine the temperature at which the velocity of sound in air becomes 1.414 times its value at 0°C. <em>[273°C]</em></li><li>The velocity of sound in air at 14°C is 340 m/s. What will it be when the pressure is doubled and the temperature raised to 157.5°C? <em>[≈ 416 m/s]</em></li><li>Prove that the velocity of sound in hydrogen is four times that in oxygen.</li><li>A sound emitted at one end of an iron tube 1 km long is heard twice at the other end, 2.8 s apart. If the velocity of sound in air is 330 m/s, find that in iron. <em>[≈ 4342 m/s]</em></li><li>In the faintest sound audible at 1000 Hz the pressure amplitude is 2.0 × 10⁻⁵ N/m² [exponent uncertain in the scan]. Find the corresponding displacement amplitude. (Atmospheric pressure = 10⁵ N/m²; velocity of sound = 331 m/s; density of air = 1.22 kg/m³.) <em>[printed answer: 17.883 × 10⁻¹² m]</em></li><li>Show that the velocity of sound in a gas for which γ = 1.41 is 0.68c, where c is the r.m.s. velocity of its molecules.</li><li>If the frequency of longitudinal waves in a solid rod is 1000 Hz, the density of the material 9 g/cm³ and Young’s modulus 9 × 10¹² dyne/cm², calculate the wavelength. <em>[1000 cm]</em></li><li>The velocity of a longitudinal wave in a wire of cross-section 0.004 cm² is twice that of a transverse wave along it. Find the ratio of Young’s modulus to the tension. <em>[Y : T = 1000 : 1]</em></li><li>In Exercise 29, if the two velocities are equal, show that the stress in the wire equals Young’s modulus for its material.</li><li>Find the fundamental frequency of transverse vibration of a steel wire 1 m long and 1 mm in diameter, hanging vertically from a rigid support with a load of 20 kg at its lower end. (Density of steel = 7.9 g/cm³.) <em>[printed answer: 85.5 Hz]</em></li><li>A steel piano wire 50 cm long, of mass 5 g, is stretched with a tension of 400 × 10⁵ dyne. Find the frequency of its fundamental mode. <em>[200 Hz]</em></li><li>A wire 100 cm long, fixed at both ends, vibrates transversely with a fundamental of 50 Hz. A bridge placed under it divides it into two segments which together give 5 beats per second. Find the distance of the bridge from the centre. <em>[1.25 cm]</em></li><li>A string stretched by a weight of 4 kg gives a note of frequency 256 Hz. What weight will produce the octave of this note? <em>[16 kg-wt]</em></li><li>A flexible string 0.99 m long, of mass 1 g, is stretched by a tension T newtons and vibrates in three segments at 500 Hz. Calculate T. <em>[110 N]</em></li><li>A flexible string 0.88 m long, of mass 1 g, is stretched by a force of 55 N. If it vibrates in 5 segments, find its frequency. <em>[625 Hz]</em></li><li>A sonometer wire is stretched by a piece of metal hanging from its end. With an effective length of 100 cm it sounds its fundamental in unison with a given fork. When the metal is immersed in water, the length must be shortened by 7 cm to restore unison. Find the density of the metal. <em>[7.4 g/cm³]</em></li><li>One end of a string 100 cm long, of mass 5 g, is attached to a prong of an electrically driven tuning fork, with weights hung from the other end so that the string is horizontal and taut. The fork vibrates perpendicular to the string, which vibrates in 4 loops and emits a note of frequency 60 Hz. Calculate the tension.</li><li>What would happen if the fork were turned to vibrate parallel to the length of the string? <em>[38: 4.5 × 10⁵ dyne; 39: the note emitted has frequency 30 Hz]</em></li><li>Calculate the velocity of sound in dry hydrogen at 363 K, taking the density of hydrogen at N.T.P. as 0.089 kg/m³ and γ = 1.41. <em>[1461 m/s]</em></li><li>A metal rod 1.5 m long is fixed at its centre. When it vibrates longitudinally its frequency is 1200 Hz. Find Young’s modulus of the material, whose density is 8 × 10³ kg/m³. <em>[10.4 × 10¹⁰ N/m²]</em></li><li>The adiabatic bulk modulus of a gas at 76 cm of mercury is 1.317 × 10⁶ dyne/cm². Find γ. If the density of the gas is 1.98 × 10⁻³ g/cm³, find the wavelength of sound of frequency 1000 Hz. <em>[1.3; 25.8 cm]</em></li><li>A string weighing 10 g and measuring 100 cm is stretched tightly. Find the tension in kg-wt needed to produce a note of 140 Hz when the string vibrates so as to emit (i) the fundamental, (ii) the first overtone. <em>[(i) 80 kg-wt; (ii) 20 kg-wt]</em></li><li>Two wires A and B of the same material and equal length are in unison when stretched by forces of 3.5 and 10.5 kg-wt. What is the ratio of their diameters? If the force on A is increased to 5 kg-wt, what is the new ratio of the frequencies? <em>[d_B : d_A = √3 : 1; n_A : n_B = 10 : √70]</em></li><li>Calculate the fundamental frequency of a string 1 m long, of mass 2 × 10⁻⁴ kg, stretched by a weight of 0.4 kg. <em>[70 Hz]</em></li><li>Two identical wires stretched with the same tension have a fundamental of 400 Hz. By what fractional amount must the tension in one be increased for 4 beats per second to occur? <em>[2%]</em></li></ol><h3>G. Fourier's theorem (§2.8)</h3><p><em>Not in the reference; added to cover the syllabus topic.</em></p><ol><li>State Fourier's theorem and the conditions under which it holds. Derive the formulae for $a_n$ and $b_n$.</li><li>Show that for an even function all $b_n$ vanish and for an odd function all $a_n$ vanish.</li><li>Find the Fourier series of a square wave and explain why only odd harmonics appear.</li><li>Explain how Fourier analysis is applied to the quality (timbre) of a musical note and to a plucked string.</li></ol>
</div>

` };