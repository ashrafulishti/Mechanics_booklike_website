/* Front matter and Appendices 0.1, 0.2 */
window.BOOK_CHAPTERS = window.BOOK_CHAPTERS || {};
window.BOOK_CHAPTERS.ch0 = { html: String.raw`
<header class="chapter-open">
  <p class="chapter-number">Front Matter</p>
  <h1>Preface &amp; Mathematical Appendices</h1>
</header>

<section class="book-section" id="sec-0-0">
<h2>Preface &amp; Textbook Reference Matrix</h2>
<p>This book follows the four units of PHY 0533 1203D. It assumes school algebra and trigonometry and a first course in differentiation and integration; everything else that is needed is collected in the two appendices that follow this preface. Results are derived rather than announced, because an examination question that changes one assumption can only be answered by someone who knows where the assumption entered.</p>
<p>Each section contains numbered definitions, laws, theorems and derivations, worked examples that you can fold away and attempt first, and a short quiz. Each chapter ends with numerical problems whose solutions stay hidden until you open them. Dashed boxes marked <em>Exam trap</em> record the errors that cost marks most often. Material carrying the label <span class="ext-badge"></span> may be skipped without loss of continuity. Unless stated otherwise, numerical work uses $g = 9.81\ \mathrm{m\,s^{-2}}$ and $G = 6.674\times10^{-11}\ \mathrm{N\,m^2\,kg^{-2}}$.</p>

<h3>Textbook reference matrix</h3>
<p>Chapter numbers below refer to Resnick, Halliday &amp; Krane (RHK), <i>Physics</i>, 5th edition, Volume 1. S. P. Puri and Saha &amp; Srivastava are cited by topic, since their chapter numbering differs between printings.</p>
<table>
<thead><tr><th scope="col">Section</th><th scope="col">Main reference</th><th scope="col">Where to read</th></tr></thead>
<tbody>
<tr><td>0.1</td><td>RHK</td><td>Ch. 1, Measurement</td></tr>
<tr><td>1.1, 1.2</td><td>RHK</td><td>Ch. 2 and 4, motion in one, two and three dimensions</td></tr>
<tr><td>1.3</td><td>RHK</td><td>Ch. 3 and 5, Newton's laws and their applications; Ch. 6–7, momentum and systems of particles</td></tr>
<tr><td>1.4</td><td>RHK</td><td>Ch. 6–7 and 11–13, momentum, work and energy</td></tr>
<tr><td>1.5, 1.6</td><td>RHK</td><td>Ch. 10, angular momentum; Ch. 14, gravitation</td></tr>
<tr><td>2.1–2.3</td><td>S. P. Puri; RHK Ch. 17</td><td>Simple, damped and forced oscillations</td></tr>
<tr><td>2.4, 2.5</td><td>S. P. Puri; RHK Ch. 18–19</td><td>Waves in elastic media, superposition and sound</td></tr>
<tr><td>2.6</td><td>S. P. Puri</td><td>Fourier's theorem and its applications</td></tr>
<tr><td>3.1</td><td>Saha &amp; Srivastava; RHK Ch. 21</td><td>Thermometry, expansion, calorimetry and heat transfer</td></tr>
<tr><td>3.2</td><td>Saha &amp; Srivastava; RHK Ch. 22</td><td>Kinetic theory of gases</td></tr>
<tr><td>3.3–3.5</td><td>Saha &amp; Srivastava; RHK Ch. 23–24</td><td>Laws of thermodynamics and entropy</td></tr>
<tr><td>4.1–4.4</td><td>Saha &amp; Srivastava</td><td>Radiation of heat and Planck's law</td></tr>
</tbody>
</table>

<h3>Course syllabus map</h3>
<table>
<thead><tr><th scope="col">Unit</th><th scope="col">Chapter</th><th scope="col">Central question</th></tr></thead>
<tbody>
<tr><td>I</td><td>1. Mechanics &amp; Gravitation</td><td>How do forces determine motion, from a thrown ball to a planet?</td></tr>
<tr><td>II</td><td>2. Waves &amp; Vibrations</td><td>How does a disturbance oscillate, decay, resonate and travel?</td></tr>
<tr><td>III</td><td>3. Heat &amp; Thermodynamics</td><td>How are heat, work and disorder related, and what limits an engine?</td></tr>
<tr><td>IV</td><td>4. Thermal Radiation</td><td>Why did the spectrum of a hot cavity force the quantum hypothesis?</td></tr>
</tbody>
</table>
</section>

<section class="book-section" id="sec-0-1">
<h2>0.1 Units, Dimensions &amp; Significant Figures</h2>
<p>A physical quantity is a number together with a unit. The number changes when the unit changes; the quantity does not. The International System (SI) builds every unit from seven base units.</p>
<table>
<thead><tr><th scope="col">Base quantity</th><th scope="col">Unit</th><th scope="col">Symbol</th><th scope="col">Dimension</th></tr></thead>
<tbody>
<tr><td>Length</td><td>metre</td><td>m</td><td>$\mathsf L$</td></tr>
<tr><td>Mass</td><td>kilogram</td><td>kg</td><td>$\mathsf M$</td></tr>
<tr><td>Time</td><td>second</td><td>s</td><td>$\mathsf T$</td></tr>
<tr><td>Thermodynamic temperature</td><td>kelvin</td><td>K</td><td>$\mathsf\Theta$</td></tr>
<tr><td>Amount of substance</td><td>mole</td><td>mol</td><td>$\mathsf N$</td></tr>
<tr><td>Electric current</td><td>ampere</td><td>A</td><td>$\mathsf I$</td></tr>
<tr><td>Luminous intensity</td><td>candela</td><td>cd</td><td>$\mathsf J$</td></tr>
</tbody>
</table>

<div class="env definition"><p class="env-head">Definition 0.1 (Dimension)</p>
<p>The dimension of a quantity $Q$, written $[Q]$, records how $Q$ depends on the base quantities: $[Q]=\mathsf M^{a}\mathsf L^{b}\mathsf T^{c}\mathsf\Theta^{d}\cdots$. A quantity with every exponent zero, such as an angle or a strain, is dimensionless.</p></div>

<p>Some dimensions used throughout the book:</p>
<table><thead><tr><th>Quantity</th><th>Dimension</th></tr></thead><tbody><tr><td>Force</td><td>$\mathsf{MLT^{-2}}$</td></tr><tr><td>Energy</td><td>$\mathsf{ML^2T^{-2}}$</td></tr><tr><td>Power</td><td>$\mathsf{ML^2T^{-3}}$</td></tr><tr><td>Pressure</td><td>$\mathsf{ML^{-1}T^{-2}}$</td></tr><tr><td>Momentum</td><td>$\mathsf{MLT^{-1}}$</td></tr><tr><td>Angular momentum</td><td>$\mathsf{ML^2T^{-1}}$</td></tr><tr><td>Planck’s constant</td><td>$\mathsf{ML^2T^{-1}}$</td></tr><tr><td>Gravitational constant</td><td>$\mathsf{M^{-1}L^{3}T^{-2}}$</td></tr></tbody></table>

<div class="env law"><p class="env-head">Law 0.2 (Homogeneity of dimensions)</p>
<p>Every term added, subtracted or equated in a valid physical equation has the same dimension, and the argument of an exponential, logarithm or trigonometric function is dimensionless.</p></div>

<p>Homogeneity can show that an equation is wrong; it cannot show that it is right, since it is blind to numerical factors such as $\tfrac12$ or $2\pi$.</p>

<details class="env example" open><summary>Example 0.1 — Testing two formulae</summary>
<p><span class="step-label">Problem.</span> Check $v^2 = u^2 + 2as$ and the proposal $T = 2\pi\sqrt{g/\ell}$ for the period of a pendulum.</p>
<p><span class="step-label">Strategy.</span> Compare the dimensions of all terms.</p>
<p><span class="step-label">Solution.</span> $[v^2]=[u^2]=\mathsf{L^2T^{-2}}$ and $[as]=\mathsf{LT^{-2}}\cdot\mathsf L=\mathsf{L^2T^{-2}}$, so the first is homogeneous.<br>For the second, $[\sqrt{g/\ell}] = \sqrt{\mathsf{LT^{-2}}/\mathsf L}=\mathsf T^{-1}$, but a period has dimension $\mathsf T$.<br>The formula is wrong; the fraction must be $\ell/g$.</p>
<p><span class="step-label">Sanity check.</span> A longer pendulum swings more slowly, so $\ell$ belongs in the numerator.</p>
</details>

<details class="env example"><summary>Example 0.2 — Deriving the speed of a wave on a string</summary>
<p><span class="step-label">Given.</span> The speed $v$ depends only on the tension $F$ and the mass per unit length $\mu$.</p>
<p><span class="step-label">Strategy.</span> Write $v = C F^{a}\mu^{b}$ with $C$ dimensionless and match exponents.</p>
<p><span class="step-label">Solution.</span></p>
$$\mathsf{LT^{-1}} = (\mathsf{MLT^{-2}})^a(\mathsf{ML^{-1}})^b = \mathsf M^{a+b}\,\mathsf L^{a-b}\,\mathsf T^{-2a}$$
<p>Hence $-2a=-1$, $a+b=0$, $a-b=1$.<br>These give $a=\tfrac12$, $b=-\tfrac12$, so $v = C\sqrt{F/\mu}$.</p>
<p><span class="step-label">Sanity check.</span> Section 2.4 derives the same result from Newton's law and finds $C=1$.</p>
</details>

<h3>Significant figures</h3>
<p>The significant figures of a measurement are the digits known reliably plus the first uncertain one. Leading zeros are not significant ($0.00520$ has three); trailing zeros after a decimal point are. In multiplication and division the result keeps as many significant figures as the least precise factor. In addition and subtraction it keeps as many <em>decimal places</em> as the least precise term. Round only at the end of a calculation.</p>

<h3>Propagation of errors</h3>
<div class="env derivation"><p class="env-head">Derivation 0.3 (Error of a product of powers)</p>
<p>Let $Z = k\,A^{p}B^{q}$, where $k$ is exact and $A$, $B$ carry small independent uncertainties $\Delta A$, $\Delta B$. Taking logarithms, $\ln Z = \ln k + p\ln A + q\ln B$. Differentiating,</p>
$$\frac{dZ}{Z} = p\,\frac{dA}{A} + q\,\frac{dB}{B}. \tag{0.1}$$
<p>If the two errors may conspire in the worst way, their magnitudes add:</p>
$$\frac{\Delta Z}{Z} \le |p|\frac{\Delta A}{A} + |q|\frac{\Delta B}{B}.$$
<p>If instead the errors are random and independent, the cross term in the mean of $(dZ/Z)^2$ averages to zero, leaving</p>
$$\left(\frac{\Delta Z}{Z}\right)^2 = p^2\left(\frac{\Delta A}{A}\right)^2 + q^2\left(\frac{\Delta B}{B}\right)^2. \tag{0.2}$$
</div>
<p>For a sum or difference, $Z = A \pm B$, the same argument gives $(\Delta Z)^2 = (\Delta A)^2 + (\Delta B)^2$: absolute, not relative, errors combine.</p>

<details class="env example"><summary>Example 0.3 — Uncertainty in $g$ from a pendulum</summary>
<p><span class="step-label">Given.</span> $\ell = 1.000 \pm 0.002\ \mathrm m$, $T = 2.007 \pm 0.004\ \mathrm s$.</p>
<p><span class="step-label">Strategy.</span> $g = 4\pi^2\ell/T^2$, so apply (0.2) with $p=1$, $q=-2$.</p>
<p><span class="step-label">Solution.</span> $g = 4\pi^2(1.000)/(2.007)^2 = 9.801\ \mathrm{m\,s^{-2}}$.</p>
$$\frac{\Delta g}{g} = \sqrt{(0.002)^2 + \left(2\times\frac{0.004}{2.007}\right)^2} = 4.5\times10^{-3}$$
<p>So $\Delta g = 0.044\ \mathrm{m\,s^{-2}}$ and $g = 9.80 \pm 0.04\ \mathrm{m\,s^{-2}}$.</p>
<p><span class="step-label">Sanity check.</span> The timing term dominates because $T$ enters squared; timing many swings is the cheapest improvement.</p>
</details>

<div class="quiz" data-title="Quick Quiz 0.1">
  <div class="q" data-answer="2"><p>Which pair has the same dimensions?</p><ol class="choices"><li>Force and momentum</li><li>Power and energy</li><li>Planck's constant and angular momentum</li></ol><div class="why">Both are $\mathsf{ML^2T^{-1}}$.</div></div>
  <div class="q" data-answer="0"><p>A radius is known to 1%. The volume of the sphere is then known to about</p><ol class="choices"><li>3%</li><li>1%</li><li>0.33%</li></ol><div class="why">$V\propto r^3$, so the relative error is multiplied by 3.</div></div>
</div>

<div class="takeaways"><p class="box-title">Key takeaways</p><ul>
<li>Check homogeneity before substituting numbers.</li>
<li>Relative errors combine for products; absolute errors combine for sums.</li>
</ul></div>
</section>

<section class="book-section" id="sec-0-2">
<h2>0.2 Vector Algebra &amp; Calculus Primer</h2>
<h3>Vectors and unit vectors</h3>
<div class="env definition"><p class="env-head">Definition 0.4 (Components and unit vectors)</p>
<p>With mutually perpendicular unit vectors $\hat{\imath},\hat{\jmath},\hat k$ forming a right-handed set, $\vec A = A_x\hat{\imath}+A_y\hat{\jmath}+A_z\hat k$, its magnitude is $A=\sqrt{A_x^2+A_y^2+A_z^2}$, and $\hat A=\vec A/A$ is the unit vector along it.</p></div>

<h3>Dot and cross products</h3>
<div class="env definition"><p class="env-head">Definition 0.5 (Products)</p>
<p>The scalar product is $\vec A\cdot\vec B = AB\cos\theta$. The vector product $\vec A\times\vec B = AB\sin\theta\,\hat n$, where $\theta\in[0,\pi]$ and $\hat n$ is perpendicular to both, chosen by the right-hand rule.</p></div>
<p>Since $\hat{\imath}\cdot\hat{\imath}=1$, $\hat{\imath}\cdot\hat{\jmath}=0$, $\hat{\imath}\times\hat{\jmath}=\hat k$, $\hat{\jmath}\times\hat k=\hat{\imath}$, $\hat k\times\hat{\imath}=\hat{\jmath}$ and $\hat{\imath}\times\hat{\imath}=\vec 0$, expanding by distributivity gives</p>
$$\vec A\cdot\vec B = A_xB_x+A_yB_y+A_zB_z \tag{0.3}$$
$$\vec A\times\vec B = \begin{vmatrix}\hat{\imath}&\hat{\jmath}&\hat k\\ A_x&A_y&A_z\\ B_x&B_y&B_z\end{vmatrix} \tag{0.4}$$
<p>The order matters: $\vec B\times\vec A=-\vec A\times\vec B$. Two identities recur: $\vec A\cdot(\vec B\times\vec C)=\vec B\cdot(\vec C\times\vec A)$, and $\vec A\times(\vec B\times\vec C)=\vec B(\vec A\cdot\vec C)-\vec C(\vec A\cdot\vec B)$.</p>

<figure>
<svg viewBox="0 0 360 170" width="360" role="img" aria-label="Two vectors A and B from a common origin at angle theta, showing the projection of B on A and the parallelogram whose area is the magnitude of the cross product">
  <polygon points="40,140 230,140 320,40 130,40" style="fill:var(--accent);opacity:.1"/>
  <g stroke="currentColor" stroke-width="2" fill="none"><path d="M40 140H230"/><path d="M40 140L130 40"/></g>
  <g fill="currentColor"><polygon points="230,140 219,135 219,145"/><polygon points="130,40 119,45 126,52"/></g>
  <path d="M130 40V140" stroke="currentColor" stroke-dasharray="4 4"/>
  <path d="M70 140A30 30 0 0 0 60 118" stroke="currentColor" fill="none"/>
  <g fill="currentColor" font-size="15" font-style="italic"><text x="234" y="145">A</text><text x="116" y="34">B</text><text x="74" y="128">θ</text><text x="62" y="160">B cos θ</text><text x="138" y="95">B sin θ</text></g>
</svg>
<figcaption>Fig. 0.1 — $\vec A\cdot\vec B$ uses the projection $B\cos\theta$; $|\vec A\times\vec B|$ is the shaded area $A\,(B\sin\theta)$.</figcaption>
</figure>

<details class="env example" open><summary>Example 0.4 — Angle between two vectors</summary>
<p><span class="step-label">Given.</span> $\vec A = 2\hat{\imath}+3\hat{\jmath}-\hat k$, $\vec B=\hat{\imath}-2\hat{\jmath}+2\hat k$.</p>
<p><span class="step-label">Solution.</span> $\vec A\cdot\vec B = 2-6-2=-6$, $A=\sqrt{14}$, $B=3$, so $\cos\theta = -6/(3\sqrt{14})=-0.5345$ and $\theta = 122.3^\circ$.<br>From (0.4), $\vec A\times\vec B = 4\hat{\imath}-5\hat{\jmath}-7\hat k$.</p>
<p><span class="step-label">Sanity check.</span> $\vec A\cdot(4,-5,-7)=8-15+7=0$, so the product is perpendicular to $\vec A$.</p>
</details>

<h3>Differentiating vectors; polar unit vectors</h3>
<p>Cartesian unit vectors are constant, so $d\vec A/dt = \dot A_x\hat{\imath}+\dot A_y\hat{\jmath}+\dot A_z\hat k$. The product rules hold, with order preserved in the cross product: $\frac{d}{dt}(\vec A\times\vec B)=\dot{\vec A}\times\vec B+\vec A\times\dot{\vec B}$. Plane polar unit vectors, by contrast, turn with the particle.</p>
<div class="env derivation"><p class="env-head">Derivation 0.6 (Rates of the polar unit vectors)</p>
<p>By definition $\hat r = \cos\theta\,\hat{\imath}+\sin\theta\,\hat{\jmath}$ and $\hat\theta = -\sin\theta\,\hat{\imath}+\cos\theta\,\hat{\jmath}$. The chain rule gives</p>
$$\frac{d\hat r}{dt} = \dot\theta\,\hat\theta, \qquad \frac{d\hat\theta}{dt} = -\dot\theta\,\hat r. \tag{0.5}$$
</div>

<h3>Calculus toolkit</h3>
<table>
<thead><tr><th scope="col">$f(x)$</th><th scope="col">$df/dx$</th><th scope="col">$\int f\,dx$ (plus a constant)</th></tr></thead>
<tbody>
<tr><td>$x^n,\ n\ne-1$</td><td>$nx^{n-1}$</td><td>$x^{n+1}/(n+1)$</td></tr>
<tr><td>$1/x$</td><td>$-1/x^2$</td><td>$\ln|x|$</td></tr>
<tr><td>$e^{ax}$</td><td>$ae^{ax}$</td><td>$e^{ax}/a$</td></tr>
<tr><td>$\sin ax$</td><td>$a\cos ax$</td><td>$-\cos ax/a$</td></tr>
<tr><td>$\cos ax$</td><td>$-a\sin ax$</td><td>$\sin ax/a$</td></tr>
<tr><td>$\ln x$</td><td>$1/x$</td><td>$x\ln x - x$</td></tr>
</tbody>
</table>
<p>Definite integrals needed in Chapters 3 and 4 ($\alpha\gt0$):</p>
$$\int_0^\infty e^{-\alpha x^2}dx=\frac12\sqrt{\frac{\pi}{\alpha}},\quad \int_0^\infty x^2e^{-\alpha x^2}dx=\frac14\sqrt{\frac{\pi}{\alpha^3}},\quad \int_0^\infty x^3e^{-\alpha x^2}dx=\frac{1}{2\alpha^2},$$
$$\int_0^\infty x^4e^{-\alpha x^2}dx=\frac38\sqrt{\frac{\pi}{\alpha^5}},\qquad \int_0^\infty\frac{x^3}{e^x-1}\,dx=\frac{\pi^4}{15}.$$
<p>Small-quantity expansions, valid for $|x|\ll1$: $(1+x)^n\approx1+nx$, $e^x\approx1+x+\tfrac{x^2}{2}$, $\sin x\approx x$, $\cos x\approx1-\tfrac{x^2}{2}$. Euler's formula $e^{i\phi}=\cos\phi+i\sin\phi$ turns oscillations into exponentials. A partial derivative $\partial f/\partial x$ differentiates with respect to $x$ while holding the other variables fixed.</p>

<h3>Differential equations used in the course</h3>
<div class="env derivation"><p class="env-head">Derivation 0.7 (First order, separable)</p>
<p>For $\dfrac{dy}{dt}=-\dfrac{y-y_\infty}{\tau}$ with $y(0)=y_0$, separate and integrate: $\int_{y_0}^{y}\dfrac{dy'}{y'-y_\infty}=-\int_0^t\dfrac{dt'}{\tau}$, so</p>
$$y(t)=y_\infty+(y_0-y_\infty)\,e^{-t/\tau}. \tag{0.6}$$
</div>
<div class="env derivation"><p class="env-head">Derivation 0.8 (Second order, linear, constant coefficients)</p>
<p>For $\ddot x+2\gamma\dot x+\omega_0^2x=0$, try $x=e^{\lambda t}$. Then $\lambda^2+2\gamma\lambda+\omega_0^2=0$, so $\lambda=-\gamma\pm\sqrt{\gamma^2-\omega_0^2}$. Linearity allows solutions to be added, giving three cases:</p>
<ul>
<li>$\gamma\lt\omega_0$: with $\omega_d=\sqrt{\omega_0^2-\gamma^2}$, $x=e^{-\gamma t}(C_1\cos\omega_dt+C_2\sin\omega_dt)$.</li>
<li>$\gamma=\omega_0$: the roots coincide and $x=(C_1+C_2t)e^{-\gamma t}$.</li>
<li>$\gamma\gt\omega_0$: $x=C_1e^{\lambda_1t}+C_2e^{\lambda_2t}$, both exponents negative.</li>
</ul>
<p>For a driven equation, add any one particular solution to this homogeneous solution. With drive $f\cos\omega t$, solve with $fe^{i\omega t}$ and keep the real part.</p>
</div>

<details class="env example"><summary>Example 0.5 — Fall with linear drag</summary>
<p><span class="step-label">Given.</span> $m\,dv/dt = mg - bv$, $v(0)=0$, with $m=0.50\ \mathrm{kg}$, $b=0.25\ \mathrm{kg\,s^{-1}}$.</p>
<p><span class="step-label">Strategy.</span> Rewrite as $dv/dt=-(v-mg/b)/(m/b)$ and use (0.6).</p>
<p><span class="step-label">Solution.</span> $\tau=m/b=2.0\ \mathrm s$, $v_\infty=mg/b=19.6\ \mathrm{m\,s^{-1}}$, so $v(t)=v_\infty(1-e^{-t/\tau})$.<br>At $t=2.0\ \mathrm s$, $v=19.62(1-e^{-1})=12.4\ \mathrm{m\,s^{-1}}$.</p>
<p><span class="step-label">Sanity check.</span> For small $t$, $v\approx v_\infty t/\tau = gt$, which is free fall.</p>
</details>

<details class="env example"><summary>Example 0.6 — An underdamped initial-value problem</summary>
<p><span class="step-label">Given.</span> $\ddot x+4\dot x+13x=0$, $x(0)=2$, $\dot x(0)=0$.</p>
<p><span class="step-label">Solution.</span> $\lambda^2+4\lambda+13=0$ gives $\lambda=-2\pm3i$, so $x=e^{-2t}(C_1\cos3t+C_2\sin3t)$.<br>Then $x(0)=C_1=2$ and $\dot x(0)=-2C_1+3C_2=0$, so $C_2=4/3$:</p>
$$x(t)=e^{-2t}\left(2\cos3t+\tfrac43\sin3t\right)$$
<p><span class="step-label">Sanity check.</span> Here $\gamma=2\lt\omega_0=\sqrt{13}$, so oscillation is expected.</p>
</details>

<div class="quiz" data-title="Quick Quiz 0.2">
  <div class="q" data-answer="1"><p>If $\vec A\cdot\vec B=0$ and neither vector is zero, then</p><ol class="choices"><li>they are parallel</li><li>they are perpendicular</li><li>$\vec A\times\vec B=\vec 0$</li></ol><div class="why">$\cos\theta=0$.</div></div>
  <div class="q" data-answer="0"><p>The derivative $d\hat r/dt$ for a particle moving in a plane is</p><ol class="choices"><li>$\dot\theta\,\hat\theta$</li><li>zero, since $\hat r$ has unit length</li><li>$-\dot\theta\,\hat r$</li></ol><div class="why">A unit vector keeps its length but can change direction.</div></div>
</div>

<div class="takeaways"><p class="box-title">Key takeaways</p><ul>
<li>Dot product: a scalar, measures alignment. Cross product: a vector, measures perpendicularity.</li>
<li>Polar unit vectors vary with time; Cartesian ones do not.</li>
<li>The roots of $\lambda^2+2\gamma\lambda+\omega_0^2=0$ decide how a system returns to equilibrium.</li>
</ul></div>
</section>
` };