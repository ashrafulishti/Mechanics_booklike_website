/* Unit I — Chapter 1: Mechanics & Gravitation */
window.BOOK_CHAPTERS = window.BOOK_CHAPTERS || {};
window.BOOK_CHAPTERS.ch1 = { html: String.raw`
<header class="chapter-open">
  <p class="chapter-number">Unit I · Chapter 1</p>
  <h1>Mechanics &amp; Gravitation</h1>
  <p><em>Primary reference: Resnick, Halliday &amp; Krane, 5th ed.</em></p>
</header>

<h3>How this chapter follows your textbook</h3>
<p>Source: the supplied <em>Resnick, Halliday &amp; Krane</em>, 5th ed., selected topics.</p>
<table><thead><tr><th>Book sections</th><th>Topic</th><th>Here</th></tr></thead><tbody>
<tr><td>3-2 to 3-8</td><td>Force, mass, Newton’s laws</td><td>§1.3</td></tr>
<tr><td>4-1 to 4-3</td><td>Motion in a plane, projectiles</td><td>§1.1, §1.2</td></tr>
<tr><td>4-5, 4-6</td><td>Circular and relative motion</td><td>§1.1, §1.2</td></tr>
<tr><td>5-1 to 5-4</td><td>Friction and other applications</td><td>§1.3</td></tr>
<tr><td>14-1 to 14-8</td><td>Gravitation and planetary motion</td><td>§1.5, §1.6</td></tr>
</tbody></table>
<div class="objectives"><p class="box-title">Learning objectives</p>
<p>By the end of this chapter, you should be able to:</p>
<ul>
<li>describe motion with $\vec r(t)$, $\vec v(t)$, $\vec a(t)$, and resolve acceleration into tangential and normal parts;</li>
<li>derive and apply the equations of projectile motion, on level ground and on an incline;</li>
<li>set up Newton's laws for connected bodies, friction;</li>
<li>prove the shell theorem and derive all three of Kepler's laws from the inverse-square law.</li>
</ul></div>

<div class="blueprint"><p class="box-title">Core Blueprint (Must-Know)</p>
<ul>
<li>$\vec v=d\vec r/dt$, $\vec a=d\vec v/dt = \dfrac{dv}{dt}\hat T+\dfrac{v^2}{\rho}\hat N$.</li>
<li>Projectile: $T=\dfrac{2v_0\sin\theta_0}{g}$, $H=\dfrac{v_0^2\sin^2\theta_0}{2g}$, $R=\dfrac{v_0^2\sin2\theta_0}{g}$.</li>
<li>$\vec F_{\text{net}}=m\vec a$ (constant mass).</li>
<li>Central force $\Rightarrow$ $\vec L$ constant $\Rightarrow$ plane orbit and equal areas.</li>
<li>Inverse square: ellipse, $T^2=\dfrac{4\pi^2}{GM}a^3$, $E=-\dfrac{GMm}{2a}$.</li>
</ul></div>

<section class="book-section" id="sec-1-1">
<h2>1.1 Motion in One &amp; Two Dimensions</h2>
<p><em>Book: §4-1, §4-6.</em></p>
<p>Kinematics describes motion without asking what causes it. The description rests on one vector function of time, the position, and two derivatives of it.</p>

<div class="env definition"><p class="env-head">Definition 1.1 (Position, velocity, acceleration)</p>
<p>For a particle at $\vec r(t)=x(t)\hat{\imath}+y(t)\hat{\jmath}$, the velocity is $\vec v=d\vec r/dt$, the acceleration is $\vec a=d\vec v/dt=d^2\vec r/dt^2$, and the speed is $v=|\vec v|$. The <em>displacement</em> over an interval is $\Delta\vec r$; the <em>distance travelled</em> is $\int v\,dt$.</p></div>

<div class="env derivation"><p class="env-head">Derivation 1.2 (Constant acceleration)</p>
<p>In one dimension let $a$ be constant, with $x(0)=x_0$ and $v(0)=v_0$. Integrating $dv/dt=a$ gives</p>
$$v=v_0+at. \tag{1.1}$$
<p>Integrating $dx/dt=v_0+at$ gives</p>
$$x=x_0+v_0t+\tfrac12at^2. \tag{1.2}$$
<p>To remove $t$, write $a=dv/dt=(dv/dx)(dx/dt)=v\,dv/dx$ and integrate from $x_0$ to $x$:</p>
$$v^2=v_0^2+2a(x-x_0). \tag{1.3}$$
<p>For constant vector acceleration the same three steps apply to each Cartesian component separately; the two motions share only the clock $t$.</p>
</div>

<h3>Tangential and normal acceleration</h3>
<div class="env theorem"><p class="env-head">Theorem 1.3 (Resolution of acceleration)</p>
<p>Along any smooth plane path, the acceleration has a component $dv/dt$ along the unit tangent $\hat T$ and a component $v^2/\rho$ along the unit normal $\hat N$ directed towards the centre of curvature, where $\rho$ is the radius of curvature.</p></div>
<div class="env proof"><p class="env-head">Proof</p>
<p>Write $\vec v=v\,\hat T$. Let $\phi$ be the angle $\hat T$ makes with the $x$-axis. As in Derivation 0.6, a turning unit vector changes at the rate $d\hat T/dt=\dot\phi\,\hat N$, where $\dot\phi$ is taken positive towards the concave side. By definition of curvature, $ds=\rho\,d\phi$, so $\dot\phi = v/\rho$. Then</p>
$$\vec a=\frac{d(v\hat T)}{dt}=\frac{dv}{dt}\hat T+v\frac{d\hat T}{dt}=\underbrace{\frac{dv}{dt}}_{a_t}\hat T+\underbrace{\frac{v^2}{\rho}}_{a_c}\hat N. \tag{1.4}$$
</div>
<p>Because $\hat T\perp\hat N$, $a=\sqrt{a_t^2+a_c^2}$. On a circle $\rho=R$, $v=\omega R$ and $a_t=R\alpha$, with $a_c=v^2/R=\omega^2R$.</p>

<figure>
<svg viewBox="0 0 360 180" width="360" role="img" aria-label="Curved path with velocity along the tangent, tangential acceleration forward, normal acceleration toward the centre of curvature, and their resultant">
  <path d="M20 150Q180 10 340 110" fill="none" stroke="currentColor" stroke-dasharray="5 4"/>
  <circle cx="180" cy="70" r="5" fill="currentColor"/>
  <g stroke="currentColor" stroke-width="2" fill="none"><path d="M180 70L250 62"/><path d="M180 70L188 140"/></g>
  <g fill="currentColor"><polygon points="250,62 239,58 240,68"/><polygon points="188,140 182,129 192,128"/></g>
  <path d="M180 70L258 132" stroke-width="2.5" style="stroke:var(--accent)"/>
  <polygon points="258,132 247,130 253,122" style="fill:var(--accent)"/>
  <g fill="currentColor" font-size="15" font-style="italic"><text x="254" y="60">aₜ (along v)</text><text x="138" y="140">a<tspan font-size="11" dy="4">c</tspan></text><text x="264" y="142">a</text></g>
</svg>
<figcaption>Fig. 1.1 — $a_t$ changes the speed; $a_c$ changes the direction.</figcaption>
</figure>

<h3>Galilean relative velocity</h3>
<div class="env theorem"><p class="env-head">Theorem 1.4 (Velocity addition)</p>
<p>If frame $B$ translates relative to frame $A$, then $\vec v_{PA}=\vec v_{PB}+\vec v_{BA}$. If $\vec v_{BA}$ is constant, both frames measure the same acceleration.</p></div>
<div class="env proof"><p class="env-head">Proof</p>
<p>Positions add as vectors, $\vec r_{PA}=\vec r_{PB}+\vec r_{BA}$, and Newtonian mechanics takes time to be the same in both frames. Differentiating once gives the velocity rule; differentiating again gives $\vec a_{PA}=\vec a_{PB}+\vec a_{BA}$, where $\vec a_{BA}=\vec 0$ for constant $\vec v_{BA}$.</p>
</div>

<div class="trap">Zero velocity does not mean zero acceleration (the top of a vertical throw), and constant speed does not mean zero acceleration (uniform circular motion). Distance and displacement differ whenever the motion reverses.</div>

<details class="env example"><summary>Example 1.2 — Speeding up on a circular track</summary>
<p><span class="step-label">Given.</span> A car starts from rest on a circle of $R=50\ \mathrm m$ with $a_t=1.5\ \mathrm{m\,s^{-2}}$.<br>Find $\vec a$ at $t=8.0\ \mathrm s$.</p>
<p><span class="step-label">Solution.</span> $v=a_tt=12\ \mathrm{m\,s^{-1}}$<br> $a_c=v^2/R=2.88\ \mathrm{m\,s^{-2}}$<br> $a=\sqrt{1.5^2+2.88^2}=3.25\ \mathrm{m\,s^{-2}}$ at $\arctan(2.88/1.5)=62.5^\circ$ from the velocity, towards the inside.</p>
<p><span class="step-label">Sanity check.</span> $a$ exceeds each component and is less than their sum.</p>
</details>

<details class="env example"><summary>Example 1.3 — Crossing a river</summary>
<p><span class="step-label">Given.</span> Width $200\ \mathrm m$, current $3.0\ \mathrm{m\,s^{-1}}$, boat speed in still water $5.0\ \mathrm{m\,s^{-1}}$.</p>
<p><span class="step-label">Strategy.</span> $\vec v_{\text{boat,ground}}=\vec v_{\text{boat,water}}+\vec v_{\text{water,ground}}$.</p>
<p><span class="step-label">Solution.</span> (a) To land directly opposite, the upstream component must cancel the current: $5\sin\beta=3$, $\beta=36.9^\circ$ upstream of straight across; the crossing speed is $4.0\ \mathrm{m\,s^{-1}}$ and $t=50\ \mathrm s$.<br>(b) To cross fastest, point straight across: $t=200/5=40\ \mathrm s$, landing $3\times40=120\ \mathrm m$ downstream.</p>
<p><span class="step-label">Sanity check.</span> The shortest path and the shortest time are different requirements.</p>
</details>

<div class="quiz" data-title="Quick Quiz 1.1">
  <div class="q" data-answer="2"><p>A particle moves on a circle with constant speed. Its acceleration is</p><ol class="choices"><li>zero</li><li>constant in magnitude and direction</li><li>constant in magnitude, changing in direction</li></ol><div class="why">It always points to the centre.</div></div>
  <div class="q" data-answer="0"><p>A passenger drops a coin in a train moving at constant velocity. In the ground frame the coin follows</p><ol class="choices"><li>a parabola</li><li>a vertical line</li><li>a circle</li></ol><div class="why">It keeps the train's horizontal velocity while accelerating downward.</div></div>
</div>

<div class="takeaways"><p class="box-title">Key takeaways</p><ul>
<li>Equations (1.1)–(1.3) hold <em>only</em> for constant acceleration.</li>
<li>$a_t=dv/dt$, $a_c=v^2/\rho$.</li>
<li>Subscripts chain: $\vec v_{PA}=\vec v_{PB}+\vec v_{BA}$.</li>
</ul></div>
</section>

<section class="book-section" id="sec-1-2">
<h2>1.2 Projectile Motion</h2>
<p><em>Book: §4-3 to §4-5.</em></p>
<p>A projectile moves under gravity alone. Neglecting air resistance and the curvature of the Earth, $a_x=0$ and $a_y=-g$.</p>

<figure>
<svg viewBox="0 0 440 180" width="440" role="img" aria-label="Parabolic trajectory showing launch velocity at angle theta, maximum height H where velocity is horizontal, and range R">
  <path d="M35 145H420M35 145V15" stroke="currentColor" fill="none"/>
  <path d="M35 145Q215 -55 395 145" fill="none" stroke-width="2.5" style="stroke:var(--accent)"/>
  <path d="M35 145L75 101M215 45H265" stroke="currentColor" stroke-width="2"/>
  <g fill="currentColor"><polygon points="75,101 64,105 71,112"/><polygon points="265,45 254,40 254,50"/><circle cx="215" cy="45" r="4"/></g>
  <path d="M215 45V145" stroke="currentColor" stroke-dasharray="4 4"/>
  <g fill="currentColor" font-size="15" font-style="italic"><text x="46" y="92">v₀</text><text x="60" y="139">θ₀</text><text x="222" y="100">H</text><text x="228" y="35">v₀ cos θ₀</text><text x="205" y="166">R</text><text x="425" y="149">x</text><text x="20" y="20">y</text></g>
</svg>
<figcaption>Fig. 1.2 — The horizontal velocity is the same at every point, including the apex.</figcaption>
</figure>

<div class="env derivation"><p class="env-head">Derivation 1.5 (Trajectory, time of flight, height, range)</p>
<p>Launch from the origin at speed $v_0$, angle $\theta_0$ above the horizontal. From (1.2),</p>
$$x=(v_0\cos\theta_0)\,t,\qquad y=(v_0\sin\theta_0)\,t-\tfrac12gt^2. \tag{1.5}$$
<p><b>Trajectory.</b> Substitute $t=x/(v_0\cos\theta_0)$:</p>
$$y=x\tan\theta_0-\frac{g}{2v_0^2\cos^2\theta_0}\,x^2, \tag{1.6}$$
<p>a parabola opening downward. <b>Time of flight.</b> $y=0$ gives $t(v_0\sin\theta_0-\tfrac12gt)=0$; the non-zero root is</p>
$$T=\frac{2v_0\sin\theta_0}{g}. \tag{1.7}$$
<p><b>Maximum height.</b> $v_y=v_0\sin\theta_0-gt=0$ at $t=v_0\sin\theta_0/g=T/2$. Substituting,</p>
$$H=\frac{v_0^2\sin^2\theta_0}{2g}. \tag{1.8}$$
<p><b>Range.</b> $R=(v_0\cos\theta_0)T=2v_0^2\sin\theta_0\cos\theta_0/g$, so</p>
$$R=\frac{v_0^2\sin2\theta_0}{g}, \tag{1.9}$$
<p>largest at $\theta_0=45^\circ$, where $R_{\max}=v_0^2/g$.</p>
</div>

<div class="env theorem"><p class="env-head">Theorem 1.6 (Complementary angles)</p>
<p>Launch angles $\theta_0$ and $90^\circ-\theta_0$ give the same range on level ground.</p></div>
<div class="env proof"><p class="env-head">Proof</p>
<p>$\sin[2(90^\circ-\theta_0)]=\sin(180^\circ-2\theta_0)=\sin2\theta_0$.</p>
</div>
<p>The steeper shot stays aloft longer and rises higher: $T_1/T_2=\tan\theta_0$ and $H_1/H_2=\tan^2\theta_0$, where $1$ denotes angle $\theta_0$. Also $H/R=\tfrac14\tan\theta_0$.</p>

<div data-sim="projectile"></div>

<div class="extension">
<h3>Projectile on an inclined plane <span class="ext-badge"></span></h3>
<p>Launch up a slope of angle $\beta$ at angle $\alpha$ measured <em>from the slope</em>. Take axes along and normal to the slope; then $a_x=-g\sin\beta$, $a_y=-g\cos\beta$. Landing requires $y=0$:</p>
$$T=\frac{2v_0\sin\alpha}{g\cos\beta}.$$
<p>The distance along the slope is $R=v_0\cos\alpha\,T-\tfrac12g\sin\beta\,T^2$, which with $\cos\alpha\cos\beta-\sin\alpha\sin\beta=\cos(\alpha+\beta)$ becomes</p>
$$R=\frac{2v_0^2\sin\alpha\cos(\alpha+\beta)}{g\cos^2\beta}. \tag{1.10}$$
<p>Since $2\sin\alpha\cos(\alpha+\beta)=\sin(2\alpha+\beta)-\sin\beta$, the maximum is at $\alpha=45^\circ-\beta/2$, with $R_{\max}=v_0^2/[g(1+\sin\beta)]$.</p>
</div>

<div class="trap">The speed at the apex is $v_0\cos\theta_0$, not zero, and the acceleration there is still $g$ downward. Formulae (1.7)–(1.9) require launch and landing at the same height.</div>

<details class="env example" open><summary>Example 1.4 — Level ground</summary>
<p><span class="step-label">Given.</span> $v_0=40\ \mathrm{m\,s^{-1}}$, $\theta_0=30^\circ$.</p>
<p><span class="step-label">Solution.</span> $T=2(40)(0.5)/9.81=4.08\ \mathrm s$<br> $H=(20)^2/19.62=20.4\ \mathrm m$<br> $R=1600\sin60^\circ/9.81=141\ \mathrm m$.</p>
<p><span class="step-label">Sanity check.</span> $H/R=0.144=\tfrac14\tan30^\circ$.</p>
</details>

<details class="env example"><summary>Example 1.5 — Horizontal launch from a cliff</summary>
<p><span class="step-label">Given.</span> Height $45\ \mathrm m$, horizontal launch at $20\ \mathrm{m\,s^{-1}}$.</p>
<p><span class="step-label">Strategy.</span> Vertical motion fixes the time; horizontal motion then fixes the distance.</p>
<p><span class="step-label">Solution.</span> $t=\sqrt{2(45)/9.81}=3.03\ \mathrm s$<br> $x=20t=60.6\ \mathrm m$<br> $v_y=gt=29.7\ \mathrm{m\,s^{-1}}$<br> impact speed $\sqrt{20^2+29.7^2}=35.8\ \mathrm{m\,s^{-1}}$ at $56.1^\circ$ below the horizontal.</p>
<p><span class="step-label">Sanity check.</span> Energy gives $v^2=20^2+2(9.81)(45)=1283$, so $v=35.8$.</p>
</details>

<details class="env example"><summary>Example 1.6 — Up an incline <span class="ext-badge"></span></summary>
<p><span class="step-label">Given.</span> $v_0=20\ \mathrm{m\,s^{-1}}$, $\beta=30^\circ$, $\alpha=30^\circ$.</p>
<p><span class="step-label">Solution.</span> $T=2(20)(0.5)/(9.81\cos30^\circ)=2.35\ \mathrm s$, and (1.10) gives $R=2(400)(0.5)(0.5)/(9.81\times0.75)=27.2\ \mathrm m$.</p>
<p><span class="step-label">Sanity check.</span> Here $\alpha=45^\circ-\beta/2$, and indeed $v_0^2/[g(1+\sin\beta)]=27.2\ \mathrm m$.</p>
</details>

<div class="quiz" data-title="Quick Quiz 1.2">
  <div class="q" data-answer="1"><p>At the highest point of a projectile's path, its acceleration is</p><ol class="choices"><li>zero</li><li>$g$ downward</li><li>$g$ horizontal</li></ol><div class="why">Gravity never switches off.</div></div>
  <div class="q" data-answer="2"><p>Which angle gives the same range as $20^\circ$?</p><ol class="choices"><li>$40^\circ$</li><li>$45^\circ$</li><li>$70^\circ$</li></ol><div class="why">$20^\circ+70^\circ=90^\circ$.</div></div>
  <div class="q" data-answer="0"><p>Two balls leave a table at once, one dropped and one thrown horizontally. They land</p><ol class="choices"><li>together</li><li>dropped ball first</li><li>thrown ball first</li></ol><div class="why">Their vertical motions are identical.</div></div>
</div>

<div class="takeaways"><p class="box-title">Key takeaways</p><ul>
<li>Treat $x$ and $y$ separately and join them through $t$.</li>
<li>Equation (1.6) answers "does it clear the wall?" without finding $t$.</li>
</ul></div>
<h3>Uniform circular motion (§4-5)</h3>
<p>The position on a circle of radius $r$ with constant angular speed $\omega$ is</p>
$$\vec r=r(\cos\omega t\,\hat\imath+\sin\omega t\,\hat\jmath)$$
<p>Differentiating twice gives</p>
$$\vec a=-\omega^2\vec r,\qquad a=\frac{v^2}{r},\qquad T=\frac{2\pi r}{v}$$
<p>The acceleration points to the centre.</p>
</section>

<section class="book-section" id="sec-1-3">
<h2>1.3 Newton's Laws of Motion</h2>
<p><em>Book: §3-2 to §3-8 and Chapter 5.</em></p>
<div class="env law"><p class="env-head">Law 1.7 (First law)</p><p>There exist frames of reference, called inertial, in which a body free of net external force remains at rest or moves with constant velocity.</p></div>
<div class="env law"><p class="env-head">Law 1.8 (Second law)</p><p>In an inertial frame the net external force on a particle equals the rate of change of its momentum $\vec p=m\vec v$; for constant mass,</p>
$$\vec F_{\text{net}}=\frac{d\vec p}{dt}=m\vec a. \tag{1.11}$$</div>
<div class="env law"><p class="env-head">Law 1.9 (Third law)</p><p>If body $A$ exerts a force on $B$, then $B$ exerts on $A$ a force of equal magnitude and opposite direction: $\vec F_{AB}=-\vec F_{BA}$.</p></div>
<p>A frame accelerating relative to an inertial frame is not inertial: objects in it appear to accelerate with no agent pushing them. The third-law pair acts on <em>two different bodies</em>, so it never cancels in the free-body diagram of either one.</p>

<h3>Friction</h3>
<div class="env law"><p class="env-head">Law 1.10 (Empirical laws of dry friction)</p><p>Static friction adjusts itself to prevent slipping, up to a limit: $f_s\le\mu_sN$. During sliding, $f_k=\mu_kN$, opposing the relative motion, nearly independent of speed and apparent contact area; usually $\mu_k\lt\mu_s$.</p></div>

<figure>
<svg viewBox="0 0 320 200" width="320" role="img" aria-label="Free-body diagram of a block on an incline: normal force perpendicular to the surface, friction up the slope, weight vertically down">
  <path d="M30 170H290L30 40Z" fill="none" stroke="currentColor"/>
  <g transform="translate(150,100) rotate(26.57)"><rect x="-25" y="-30" width="50" height="30" fill="none" stroke="currentColor" stroke-width="2"/></g>
  <g stroke-width="2.5" style="stroke:var(--accent)"><path d="M157 87L185 31"/><path d="M157 87L107 62"/><path d="M157 87V160"/></g>
  <g style="fill:var(--accent)"><polygon points="185,31 176,39 185,43"/><polygon points="107,62 115,71 119,62"/><polygon points="157,160 152,149 162,149"/></g>
  <g fill="currentColor" font-size="15" font-style="italic"><text x="190" y="32">N</text><text x="95" y="56">f</text><text x="163" y="156">mg</text><text x="244" y="164">θ</text></g>
</svg>
<figcaption>Fig. 1.3 — Free-body diagram on an incline: $N=mg\cos\theta$, and gravity pulls down the slope with $mg\sin\theta$.</figcaption>
</figure>

<p>For a block at rest, $f_s=mg\sin\theta\le\mu_smg\cos\theta$, so it begins to slide when $\tan\theta=\mu_s$, the <em>angle of repose</em>. Once sliding down, $a=g(\sin\theta-\mu_k\cos\theta)$.</p>

<h3>Connected bodies</h3>
<div class="env derivation"><p class="env-head">Derivation 1.11 (Atwood machine)</p>
<p>Masses $m_1\gt m_2$ hang over a light, frictionless pulley on a light, inextensible string. Inextensibility gives both the same acceleration magnitude $a$; lightness gives one tension $F_T$. Taking the direction of motion as positive for each,</p>
$$m_1g-F_T=m_1a,\qquad F_T-m_2g=m_2a.$$
<p>Adding eliminates $F_T$; back-substitution then gives it:</p>
$$a=\frac{m_1-m_2}{m_1+m_2}\,g,\qquad F_T=\frac{2m_1m_2}{m_1+m_2}\,g. \tag{1.12}$$
</div>
<div class="env derivation"><p class="env-head">Derivation 1.12 (Incline and hanging mass)</p>
<p>Block $m_1$ on a slope $\theta$ with kinetic coefficient $\mu_k$ is pulled up the slope by hanging mass $m_2$. Normal equilibrium gives $N=m_1g\cos\theta$. Along the string,</p>
$$F_T-m_1g\sin\theta-\mu_km_1g\cos\theta=m_1a,\qquad m_2g-F_T=m_2a,$$
$$a=\frac{m_2-m_1(\sin\theta+\mu_k\cos\theta)}{m_1+m_2}\,g. \tag{1.13}$$
<p>This assumes $m_2$ actually descends. Check against static friction first.</p>
</div>

<div class="quiz" data-title="Quick Quiz 1.3">
  <div class="q" data-answer="2"><p>A book rests on a table. The third-law partner of the book's weight is</p><ol class="choices"><li>the normal force from the table</li><li>the force of the book on the table</li><li>the gravitational pull of the book on the Earth</li></ol><div class="why">Partners are the same kind of force on swapped bodies.</div></div>
  <div class="q" data-answer="1"><p>A block is at rest on a $20^\circ$ slope with $\mu_s=0.6$. The friction force equals</p><ol class="choices"><li>$\mu_smg\cos20^\circ$</li><li>$mg\sin20^\circ$</li><li>zero</li></ol><div class="why">Static friction supplies only what equilibrium requires.</div></div>
</div>

<div class="takeaways"><p class="box-title">Key takeaways</p><ul>
<li>Draw one free-body diagram per body; write one equation per direction.</li>
<li>$f_s\le\mu_sN$ is an inequality, not an equation.</li>
</ul></div>
<h3>Mass and weight (§3-4, §3-7)</h3>
<table><thead><tr><th></th><th>Mass</th><th>Weight</th></tr></thead><tbody>
<tr><td>Meaning</td><td>Resistance to acceleration</td><td>Gravitational force $m\vec g$</td></tr>
<tr><td>Type</td><td>Scalar</td><td>Vector</td></tr>
<tr><td>SI unit</td><td>kg</td><td>N</td></tr>
<tr><td>Changes with place?</td><td>No</td><td>Yes</td></tr></tbody></table>
<h3>Dynamics of circular motion (§5-4)</h3>
<p>The net inward force must equal $mv^2/R$. It is not an extra force.</p>
<p><strong>Conical pendulum</strong> (string at angle $\theta$ to the vertical):</p>
$$T\cos\theta=mg$$
$$T\sin\theta=\frac{mv^2}{R}$$
$$\tan\theta=\frac{v^2}{Rg}$$
<p><strong>Frictionless banked road:</strong> the normal force replaces the tension, so the same result $\tan\theta=v^2/Rg$ gives the design angle.</p>
<p><strong>Flat road:</strong> static friction supplies the force, so</p>
$$v_{\max}=\sqrt{\mu_s gR}$$
<h3>Forces and free-body diagrams (§5-1)</h3>
<p>The four fundamental interactions are gravitational, electromagnetic, weak and strong. The electromagnetic and weak ones are unified as the electroweak interaction.</p>
<p>Everyday contact forces (normal force, friction, tension) are electromagnetic in origin.</p>
<p>For a free-body diagram:</p>
<ol><li>Isolate one body.</li><li>Draw only the forces acting on it.</li><li>Choose axes.</li><li>Apply Newton’s second law to each axis.</li></ol>
<p>Friction arises microscopically from bonding between the high points of the two surfaces.</p>
<h3>The rotor (§5-4)</h3>
<p>A rider is pressed against the wall of a spinning cylinder. The normal force supplies the centripetal force, and friction holds the rider up.</p>
$$N=\frac{mv^2}{R}$$
$$\mu_sN\ge mg$$
$$v_{\min}=\sqrt{\frac{gR}{\mu_s}}$$
</section>



<section class="book-section" id="sec-1-5">
<h2>1.5 Central Forces &amp; Gravitation</h2>
<p><em>Book: §14-1 to §14-6, §14-8.</em></p>
<div class="env definition"><p class="env-head">Definition 1.24 (Central force; angular momentum)</p>
<p>A central force has the form $\vec F=f(r)\,\hat r$ about a fixed centre $O$. The angular momentum of a particle about $O$ is $\vec L=\vec r\times\vec p$, and the torque is $\vec\tau=\vec r\times\vec F$.</p></div>
<div class="env theorem"><p class="env-head">Theorem 1.25 (Conservation and planar orbit)</p><p>Under a central force $\vec L$ is constant, and the motion lies in a fixed plane through $O$.</p></div>
<div class="env proof"><p class="env-head">Proof</p>
$$\frac{d\vec L}{dt}=\dot{\vec r}\times m\vec v+\vec r\times\frac{d\vec p}{dt}=\vec v\times m\vec v+\vec r\times f(r)\hat r=\vec 0.$$
<p>Both products vanish because the vectors are parallel. So $\vec L$ is a constant vector. Since $\vec r\cdot\vec L=\vec r\cdot(\vec r\times\vec p)=0$, the position is always perpendicular to this fixed direction, and therefore stays in one plane. If $\vec L=\vec 0$ the motion is along a line through $O$, which also lies in a plane.</p>
</div>
<p>A central force of this form is conservative: $\vec F\cdot d\vec r=f(r)\,dr$, whose integral depends only on the end radii.</p>

<h3>Newton's law of gravitation</h3>
<div class="env law"><p class="env-head">Law 1.26 (Universal gravitation)</p><p>Two point masses attract each other along the line joining them:</p>
$$\vec F=-\frac{GMm}{r^2}\,\hat r. \tag{1.19}$$</div>
<div class="env definition"><p class="env-head">Definition 1.27 (Field and potential)</p>
<p>The gravitational field is the force per unit test mass, $\vec g=\vec F/m=-GM\hat r/r^2$. The potential is the potential energy per unit mass, with zero at infinity:</p>
$$V(r)=-\int_\infty^r\vec g\cdot d\vec r=\int_\infty^r\frac{GM}{r'^2}dr'=-\frac{GM}{r},\qquad \vec g=-\nabla V. \tag{1.20}$$</div>
<p>Fields and potentials of several sources add (superposition).</p>

<h3>The shell theorem</h3>
<figure>
<svg viewBox="0 0 380 210" width="380" role="img" aria-label="Spherical shell of radius R divided into rings; a ring at polar angle theta is at distance s from the external point P at distance r from the centre">
  <circle cx="110" cy="105" r="85" fill="none" stroke="currentColor"/>
  <path d="M152 31C136 50 136 160 152 179" fill="none" stroke-width="5" style="stroke:var(--accent);opacity:.55"/>
  <path d="M110 105H340M110 105L152 31L340 105" fill="none" stroke="currentColor"/>
  <circle cx="110" cy="105" r="3" fill="currentColor"/><circle cx="340" cy="105" r="5" fill="currentColor"/>
  <g fill="currentColor" font-size="15" font-style="italic"><text x="96" y="120">O</text><text x="348" y="110">P</text><text x="118" y="68">R</text><text x="248" y="60">s</text><text x="216" y="124">r</text><text x="124" y="98">θ</text></g>
</svg>
<figcaption>Fig. 1.5 — Every point of the shaded ring is at the same distance $s$ from $P$.</figcaption>
</figure>
<div class="env theorem"><p class="env-head">Theorem 1.28 (Shell theorem)</p><p>A thin uniform spherical shell of mass $M$ acts on an external particle as if $M$ were concentrated at its centre, and exerts no net force on a particle inside it.</p></div>
<div class="env proof"><p class="env-head">Proof</p>
<p>Work with the potential, a scalar. The ring between $\theta$ and $\theta+d\theta$ has area $2\pi R^2\sin\theta\,d\theta$, hence mass $dM=\tfrac12M\sin\theta\,d\theta$. By the cosine rule,</p>
$$s^2=R^2+r^2-2Rr\cos\theta\quad\Rightarrow\quad s\,ds=Rr\sin\theta\,d\theta.$$
<p>Therefore</p>
$$dV=-\frac{G\,dM}{s}=-\frac{GM}{2Rr}\,ds.$$
<p><b>Outside</b> ($r\gt R$), $s$ runs from $r-R$ to $r+R$, so $V=-\dfrac{GM}{2Rr}(2R)=-\dfrac{GM}{r}$, the potential of a point mass. <b>Inside</b> ($r\lt R$), $s$ runs from $R-r$ to $R+r$, so $V=-\dfrac{GM}{2Rr}(2r)=-\dfrac{GM}{R}$, a constant. Since $\vec g=-\nabla V$, the inside field is zero and the outside field is $-GM\hat r/r^2$.</p>
</div>
<p><b>Uniform solid sphere.</b> Outside, adding shells gives $g=GM/r^2$. At $r\lt R$ only the mass $M(r/R)^3$ inside radius $r$ contributes, so $g=GMr/R^3$: the field grows linearly from zero at the centre.</p>

<h3>Orbital and escape speeds</h3>
<div class="env derivation"><p class="env-head">Derivation 1.29 (Circular orbit and escape)</p>
<p>For a circular orbit of radius $r$, gravity supplies the centripetal force: $GMm/r^2=mv^2/r$, so</p>
$$v_o=\sqrt{\frac{GM}{r}},\qquad E=\tfrac12mv_o^2-\frac{GMm}{r}=-\frac{GMm}{2r}. \tag{1.21}$$
<p>To escape from radius $R$ a body must reach infinity with speed at least zero, so $E\ge0$. The threshold $\tfrac12mv_e^2-GMm/R=0$ gives</p>
$$v_e=\sqrt{\frac{2GM}{R}}=\sqrt{2gR}. \tag{1.22}$$
<p>For Earth, $v_e\approx11.2\ \mathrm{km\,s^{-1}}$. It does not depend on the mass or, neglecting air, on the direction of launch.</p>
</div>

<div class="trap">Potential energy $-GMm/r$ is negative and <em>increases</em> towards zero as $r$ grows. The formula $mgh$ is only its approximation for $h\ll R$. An orbiting astronaut is not beyond gravity; astronaut and craft are in free fall together.</div>

<details class="env example" open><summary>Example 1.13 — A low Earth orbit</summary>
<p><span class="step-label">Given.</span> Altitude $400\ \mathrm{km}$, $R_E=6371\ \mathrm{km}$, $GM_E=3.986\times10^{14}\ \mathrm{m^3\,s^{-2}}$.</p>
<p><span class="step-label">Solution.</span> $r=6.771\times10^6\ \mathrm m$<br> $v=\sqrt{GM/r}=7.67\ \mathrm{km\,s^{-1}}$<br> $T=2\pi r/v=5.55\times10^3\ \mathrm s=92.4$ min.</p>
<p><span class="step-label">Sanity check.</span> The International Space Station, at about this height, circles in roughly an hour and a half.</p>
</details>

<details class="env example"><summary>Example 1.14 — Escape from the Moon</summary>
<p><span class="step-label">Given.</span> $M=7.342\times10^{22}\ \mathrm{kg}$, $R=1.737\times10^6\ \mathrm m$.</p>
<p><span class="step-label">Solution.</span> $v_e=\sqrt{2GM/R}=2.38\ \mathrm{km\,s^{-1}}$.</p>
<p><span class="step-label">Sanity check.</span> Far below Earth's $11.2\ \mathrm{km\,s^{-1}}$, one reason the Moon holds no appreciable atmosphere.</p>
</details>

<details class="env example"><summary>Example 1.15 — A tunnel through the Earth</summary>
<p><span class="step-label">Given.</span> A frictionless straight tunnel along a diameter of a uniform, non-rotating Earth.</p>
<p><span class="step-label">Strategy.</span> Use the interior field $g(r)=g_0r/R$.</p>
<p><span class="step-label">Solution.</span> $\ddot x=-(g_0/R)x$ is simple harmonic with period $T=2\pi\sqrt{R/g_0}=5.06\times10^3\ \mathrm s$.<br>A one-way trip takes half of this, $42.2$ min.</p>
<p><span class="step-label">Sanity check.</span> The period equals that of a satellite skimming the surface.</p>
</details>

<div class="quiz" data-title="Quick Quiz 1.5">
  <div class="q" data-answer="1"><p>Inside a hollow uniform shell, the gravitational field and potential are</p><ol class="choices"><li>both zero</li><li>zero and a non-zero constant</li><li>both varying with position</li></ol><div class="why">$V=-GM/R$ everywhere inside.</div></div>
  <div class="q" data-answer="2"><p>Escape speed exceeds circular orbital speed at the same radius by a factor of</p><ol class="choices"><li>2</li><li>4</li><li>$\sqrt2$</li></ol><div class="why">Compare (1.21) and (1.22).</div></div>
</div>

<div class="takeaways"><p class="box-title">Key takeaways</p><ul>
<li>Central force: $\vec\tau=0$, so $\vec L$ is constant and the orbit is planar.</li>
<li>Outside any spherically symmetric body, treat it as a point mass.</li>
</ul></div>
<h3>The constant G (§14-3)</h3>
<p>Cavendish’s torsion balance measures the tiny attraction between lead spheres. The twist of the fibre balances the gravitational torque.</p>
$$G=6.67\times10^{-11}\ \mathrm{N\,m^2\,kg^{-2}}$$
<h3>Gravity near the Earth (§14-4)</h3>
<p>For a spherical Earth of mass $M$ and radius $R$:</p>
$$g_0=\frac{GM}{R^2}$$
<p>At height $h$:</p>
$$g=\frac{GM}{(R+h)^2}\approx g_0\left(1-\frac{2h}{R}\right)\quad(h\ll R)$$
<p>At depth $d$, for uniform density (by the shell theorem):</p>
$$g=g_0\left(1-\frac{d}{R}\right)$$
<p>Rotation also lowers the measured value. At latitude $\lambda$, approximately:</p>
$$g\approx g_0-\omega^2R\cos^2\lambda$$
<h3>Gravitational potential energy (§14-6)</h3>
<p>Take $U=0$ at infinite separation. Then</p>
$$U(r)=-\int_\infty^r\left(-\frac{GMm}{r'^2}\right)dr'=-\frac{GMm}{r}$$
<p>For several particles, add one such term for every pair.</p>
<h3>Inertial and gravitational mass (§14-4)</h3>
<p>Inertial mass appears in $F=m_Ia$. Gravitational mass appears in the law of gravitation. Experiments find them proportional to very high precision, so all bodies fall with the same acceleration.</p>
<p>The <strong>principle of equivalence</strong> states that, locally, a uniform gravitational field cannot be distinguished from an accelerating frame.</p>
<h3>Apparent weight and weightlessness</h3>
<p>A scale reads the normal force. In free fall or in orbit that force is zero, although gravity still acts.</p>
</section>

<section class="book-section" id="sec-1-6">
<h2>1.6 Kepler's Laws of Planetary Motion</h2>
<p><em>Book: §14-7.</em></p>
<p>Kepler found three regularities in Tycho Brahe's observations. All three follow from Newton's law (1.19). We treat the Sun, of mass $M$, as fixed, which is a good approximation when $M\gg m$.</p>
<div class="env law"><p class="env-head">Law 1.30 (Kepler's laws)</p>
<ol>
<li>Each planet moves in an ellipse with the Sun at one focus.</li>
<li>The line from the Sun to a planet sweeps out equal areas in equal times.</li>
<li>The square of the period is proportional to the cube of the semi-major axis.</li>
</ol></div>

<figure>
<svg viewBox="0 0 440 260" width="440" role="img" aria-label="Elliptical orbit with the Sun at one focus, showing perihelion, aphelion, semi-major axis a and two sectors of equal area">
  <ellipse cx="220" cy="130" rx="170" ry="110" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <path d="M350 130L333 212A170 110 0 0 0 333 48Z" style="fill:var(--accent);opacity:.3"/>
  <path d="M350 130L52 113A170 110 0 0 0 52 147Z" style="fill:var(--accent);opacity:.3"/>
  <path d="M50 130H390" stroke="currentColor" stroke-dasharray="4 4"/>
  <circle cx="350" cy="130" r="8" style="fill:var(--amber)"/>
  <g fill="currentColor" font-size="15"><text x="330" y="154">Sun</text><text x="396" y="134">P</text><text x="34" y="134">A</text><text x="125" y="122" font-style="italic">a</text><text x="96" y="152">slow</text><text x="394" y="86">fast</text></g>
</svg>
<figcaption>Fig. 1.6 — Perihelion $P$, aphelion $A$. The two shaded regions have equal area: a long thin one far from the Sun, a short wide one near it.</figcaption>
</figure>

<div class="env derivation"><p class="env-head">Derivation 1.31 (Second law)</p>
<p>In polar coordinates, (0.5) gives $\vec v=\dot r\,\hat r+r\dot\theta\,\hat\theta$, so $L=mr^2\dot\theta$, constant by Theorem 1.25. In time $dt$ the radius sweeps a thin triangle of area $dA=\tfrac12r(r\,d\theta)$. Hence</p>
$$\frac{dA}{dt}=\tfrac12r^2\dot\theta=\frac{L}{2m}=\frac h2=\text{constant},\qquad h\equiv r^2\dot\theta. \tag{1.23}$$
<p>This holds for any central force. At perihelion and aphelion the velocity is perpendicular to the radius, so $r_pv_p=r_av_a$.</p>
</div>

<div class="env derivation"><p class="env-head">Derivation 1.32 (First law: the orbit equation)</p>
<p>Differentiating $\vec v$ once more with (0.5) gives $\vec a=(\ddot r-r\dot\theta^2)\hat r+(r\ddot\theta+2\dot r\dot\theta)\hat\theta$. The radial equation of motion is therefore</p>
$$\ddot r-r\dot\theta^2=-\frac{GM}{r^2}.$$
<p>Put $u=1/r$ and use $\dot\theta=hu^2$. Then</p>
$$\dot r=\frac{d}{dt}\Big(\frac1u\Big)=-\frac{1}{u^2}\frac{du}{d\theta}\dot\theta=-h\frac{du}{d\theta},\qquad \ddot r=-h\frac{d^2u}{d\theta^2}\dot\theta=-h^2u^2\frac{d^2u}{d\theta^2}.$$
<p>Substituting, with $r\dot\theta^2=h^2u^3$, and dividing by $-h^2u^2$,</p>
$$\frac{d^2u}{d\theta^2}+u=\frac{GM}{h^2}.$$
<p>This is a shifted harmonic oscillator. Its solution, measuring $\theta$ from the point of closest approach, is $u=GM/h^2+C\cos\theta$. Writing $C=eGM/h^2$ and $p=h^2/GM$,</p>
$$r(\theta)=\frac{p}{1+e\cos\theta}. \tag{1.24}$$
<p>This is a conic section with a focus at the Sun: a circle for $e=0$, an ellipse for $0\lt e\lt1$, a parabola for $e=1$, a hyperbola for $e\gt1$. A planet returns periodically, so its orbit is an ellipse.</p>
</div>
<p>For an ellipse, $r_p=p/(1+e)$ and $r_a=p/(1-e)$, so the semi-major axis is $a=\tfrac12(r_p+r_a)=p/(1-e^2)$. Consequently $r_p=a(1-e)$, $r_a=a(1+e)$, $h^2=GMa(1-e^2)$, and the semi-minor axis is $b=a\sqrt{1-e^2}$.</p>

<div class="env derivation"><p class="env-head">Derivation 1.33 (Third law)</p>
<p>The area of the ellipse, $\pi ab$, is swept at the constant rate $h/2$, so $T=2\pi ab/h$. Then</p>
$$T^2=\frac{4\pi^2a^2b^2}{h^2}=\frac{4\pi^2a^4(1-e^2)}{GMa(1-e^2)}$$
$$T^2=\frac{4\pi^2}{GM}\,a^3. \tag{1.25}$$
<p>The eccentricity cancels: orbits with equal $a$ have equal periods.</p>
</div>

<div class="env theorem"><p class="env-head">Theorem 1.34 (Orbital energy)</p><p>A bound orbit of semi-major axis $a$ has total energy $E=-\dfrac{GMm}{2a}$.</p></div>
<div class="env proof"><p class="env-head">Proof</p>
<p>Evaluate at perihelion, where $v=h/r_p$:</p>
$$E=\frac{mh^2}{2r_p^2}-\frac{GMm}{r_p}=\frac{GMm}{r_p}\left[\frac{a(1-e^2)}{2a(1-e)}-1\right]=\frac{GMm}{a(1-e)}\cdot\frac{e-1}{2}=-\frac{GMm}{2a}.$$
</div>
<p>Equating this with $\tfrac12mv^2-GMm/r$ at a general point gives the <em>vis-viva equation</em></p>
$$v^2=GM\left(\frac2r-\frac1a\right). \tag{1.26}$$
<p>Bound orbits have $E\lt0$; a parabolic path has $E=0$ and a hyperbolic one $E\gt0$.</p>

<div class="trap">The Sun sits at a focus, not at the centre of the ellipse. In (1.25), $M$ is the mass of the body being orbited, not of the orbiting one.</div>

<details class="env example" open><summary>Example 1.16 — The year of Mars</summary>
<p><span class="step-label">Given.</span> $a=1.524$ AU.</p>
<p><span class="step-label">Strategy.</span> In years and astronomical units, (1.25) for the Sun reads $T^2=a^3$.</p>
<p><span class="step-label">Solution.</span> $T=1.524^{3/2}=1.881$ yr.</p>
<p><span class="step-label">Sanity check.</span> A larger orbit has a longer year.</p>
</details>

<details class="env example"><summary>Example 1.17 — Halley's comet</summary>
<p><span class="step-label">Given.</span> $T\approx76$ yr, $e=0.967$.</p>
<p><span class="step-label">Solution.</span> $a=76^{2/3}=17.9$ AU;<br>$r_p=a(1-e)=0.59$ AU;<br>$r_a=a(1+e)=35.3$ AU;<br>$v_p/v_a=r_a/r_p=60$.</p>
<p><span class="step-label">Sanity check.</span> The comet is seen only briefly, because it moves fastest when near the Sun.</p>
</details>

<details class="env example"><summary>Example 1.18 — An elliptical satellite orbit</summary>
<p><span class="step-label">Given.</span> Perigee altitude $300\ \mathrm{km}$, apogee altitude $3000\ \mathrm{km}$.</p>
<p><span class="step-label">Solution.</span> $r_p=6671$, $r_a=9371\ \mathrm{km}$, so $a=8021\ \mathrm{km}$ and $e=(r_a-r_p)/(r_a+r_p)=0.168$.<br>From (1.26), $v_p=8.36\ \mathrm{km\,s^{-1}}$<br> then $v_a=v_pr_p/r_a=5.95\ \mathrm{km\,s^{-1}}$<br> from (1.25), $T=7.15\times10^3\ \mathrm s=119$ min.</p>
<p><span class="step-label">Sanity check.</span> The period is longer than the 92 min of the lower circular orbit in Example 1.13.</p>
</details>

<div class="quiz" data-title="Quick Quiz 1.6">
  <div class="q" data-answer="2"><p>A satellite at orbital radius $4R$ has a period how many times that of one at radius $R$?</p><ol class="choices"><li>2</li><li>4</li><li>8</li></ol><div class="why">$4^{3/2}=8$.</div></div>
  <div class="q" data-answer="0"><p>Two orbits about the same star have equal $a$ but different $e$. They have</p><ol class="choices"><li>equal period and equal energy</li><li>equal period, different energy</li><li>different period, equal energy</li></ol><div class="why">Both depend only on $a$.</div></div>
  <div class="q" data-answer="1"><p>Which of Kepler's laws would still hold for an inverse-cube central force?</p><ol class="choices"><li>the first</li><li>the second</li><li>the third</li></ol><div class="why">The area law needs only a central force.</div></div>
</div>

<div class="takeaways"><p class="box-title">Key takeaways</p><ul>
<li>Area law: angular momentum. Ellipse: inverse square. Period law: both.</li>
<li>$E=-GMm/2a$ and $v^2=GM(2/r-1/a)$ solve most orbit problems.</li>
</ul></div>
<h3>Two-body motion and satellites (§14-7)</h3>
<p>Both bodies actually orbit their common centre of mass. For circular orbits with separation $d$:</p>
$$T^2=\frac{4\pi^2d^3}{G(M+m)}$$
<p>A <strong>geosynchronous satellite</strong> has a period of one day. Over the equator it stays above one point, at an orbital radius of about $4.22\times10^4\ \mathrm{km}$.</p>
</section>

<div class="formula-sheet"><p class="box-title">Chapter 1 formula sheet</p>
<table>
<thead><tr><th scope="col">Topic</th><th scope="col">Result</th></tr></thead>
<tbody>
<tr><td>Constant acceleration</td><td>$v=v_0+at$, $x=x_0+v_0t+\tfrac12at^2$, $v^2=v_0^2+2a\,\Delta x$</td></tr>
<tr><td>Curvilinear motion</td><td>$a_t=dv/dt$, $a_c=v^2/\rho$</td></tr>
<tr><td>Projectile</td><td>$y=x\tan\theta_0-gx^2/(2v_0^2\cos^2\theta_0)$</td></tr>
<tr><td>Atwood</td><td>$a=(m_1-m_2)g/(m_1+m_2)$</td></tr>
<tr><td>Elastic 1D</td><td>$v_2-v_1=u_1-u_2$</td></tr>
<tr><td>Inelastic loss</td><td>$\tfrac12\mu_r(u_1-u_2)^2$, $\mu_r=m_1m_2/(m_1+m_2)$</td></tr>
<tr><td>Gravitation</td><td>$F=GMm/r^2$, $V=-GM/r$</td></tr>
<tr><td>Speeds</td><td>$v_o=\sqrt{GM/r}$, $v_e=\sqrt{2GM/R}$</td></tr>
<tr><td>Kepler</td><td>$r=p/(1+e\cos\theta)$, $T^2=4\pi^2a^3/GM$, $E=-GMm/2a$</td></tr>
</tbody>
</table></div>

<div>
<h2>Chapter 1 review questions</h2>
<ol><li>State Newton’s three laws. Why do the forces of an action–reaction pair never cancel each other?</li><li>Distinguish mass from weight.</li><li>Derive the trajectory of a projectile and show that it is a parabola.</li><li>Why is uniform circular motion accelerated? Derive a = v²/r.</li><li>Derive the banking angle of a frictionless curve.</li><li>State the two shell theorems.</li><li>How does g change with height, depth and latitude?</li><li>State Kepler’s three laws and derive T² ∝ a³ for a circular orbit.</li><li>A 1200 kg car rounds a flat curve of radius 50 m with μs = 0.60. Find its maximum speed. (Answer: 17 m/s)</li><li>At what height is g half its surface value? Take R = 6370 km. (Answer: about 2640 km)</li></ol>
<h2>Chapter 1 numerical practice problems</h2>
<p>Attempt each before opening its solution.</p>

<details class="problem"><summary>P1.2 (§1.1) $\vec r=3t^2\hat{\imath}+2t^3\hat{\jmath}$ (SI). At $t=1\ \mathrm s$ find $a_t$, $a_c$ and the radius of curvature.</summary>
<div class="solution"><ol><li>$\vec v=(6,6)$, $\vec a=(6,12)$.</li><li>$a_t=\vec a\cdot\vec v/v=108/(6\sqrt2)=12.7\ \mathrm{m\,s^{-2}}$.</li><li>$a_c=|\vec v\times\vec a|/v=36/(6\sqrt2)=4.24\ \mathrm{m\,s^{-2}}$.</li><li>$\rho=v^2/a_c=72/4.243=17.0\ \mathrm m$.</li></ol></div></details>

<details class="problem"><summary>P1.3 (§1.2) At what angles must a ball leave at $35\ \mathrm{m\,s^{-1}}$ to land $90\ \mathrm m$ away on level ground, and how long is each flight?</summary>
<div class="solution"><ol><li>$\sin2\theta_0=gR/v_0^2=9.81(90)/1225=0.7207$.</li><li>$\theta_0=23.1^\circ$ or $66.9^\circ$.</li><li>$T=2v_0\sin\theta_0/g=2.80\ \mathrm s$ or $6.57\ \mathrm s$.</li></ol></div></details>

<details class="problem"><summary>P1.4 (§1.2) A ball is kicked at $25\ \mathrm{m\,s^{-1}}$ and $40^\circ$ towards a wall $40\ \mathrm m$ away. How high does it strike, and is it rising or falling?</summary>
<div class="solution"><ol><li>From (1.6), $y=40\tan40^\circ-\dfrac{9.81(40)^2}{2(25)^2\cos^240^\circ}=33.56-21.40=12.2\ \mathrm m$.</li><li>$t=40/(25\cos40^\circ)=2.089\ \mathrm s$.</li><li>$v_y=25\sin40^\circ-9.81t=-4.42\ \mathrm{m\,s^{-1}}$: falling.</li></ol></div></details>

<details class="problem"><summary>P1.5 (§1.3) A block slides $4.0\ \mathrm m$ from rest down a $35^\circ$ slope with $\mu_k=0.30$. Find its final speed.</summary>
<div class="solution"><ol><li>$a=g(\sin35^\circ-0.30\cos35^\circ)=3.22\ \mathrm{m\,s^{-2}}$.</li><li>$v=\sqrt{2(3.216)(4.0)}=5.07\ \mathrm{m\,s^{-1}}$.</li></ol></div></details>

<details class="problem"><summary>P1.6 (§1.3) Find the least force, and its angle above the horizontal, that will start a $10\ \mathrm{kg}$ crate moving on a floor with $\mu_s=0.50$.</summary>
<div class="solution"><ol><li>$N=mg-F\sin\phi$<br> on the point of slipping $F\cos\phi=\mu_sN$.</li><li>$F=\mu_smg/(\cos\phi+\mu_s\sin\phi)$.</li><li>The denominator is largest when $\tan\phi=\mu_s$, where it equals $\sqrt{1+\mu_s^2}$.</li><li>$\phi=26.6^\circ$, $F=0.50(98.1)/1.118=43.9\ \mathrm N$.</li></ol></div></details>

<details class="problem"><summary>P1.9 (§1.5) At what altitude is the Earth's field half its surface value?</summary>
<div class="solution"><ol><li>$R^2/(R+h)^2=\tfrac12$.</li><li>$h=(\sqrt2-1)R=2.64\times10^3\ \mathrm{km}$.</li></ol></div></details>

<details class="problem"><summary>P1.10 (§1.5) How much energy takes $1000\ \mathrm{kg}$ from rest on the Earth's surface into a circular orbit of radius $2R_E$? Ignore rotation and drag.</summary>
<div class="solution"><ol><li>Initial: $E_i=-GMm/R$.</li><li>Final, from (1.21): $E_f=-GMm/4R$.</li><li>$\Delta E=3GMm/4R=4.69\times10^{10}\ \mathrm J$.</li></ol></div></details>

<details class="problem"><summary>P1.11 (§1.5) Find the altitude of a geostationary orbit, using the sidereal day $86164\ \mathrm s$.</summary>
<div class="solution"><ol><li>$r^3=GMT^2/4\pi^2=7.50\times10^{22}\ \mathrm{m^3}$.</li><li>$r=4.216\times10^7\ \mathrm m$.</li><li>Altitude $=r-R_E=3.58\times10^4\ \mathrm{km}$, above the equator.</li></ol></div></details>

<details class="problem"><summary>P1.12 (§1.5) An asteroid has perihelion 1 AU and aphelion 3 AU. Find $a$, $e$, $T$ and the ratio of its greatest to least speed.</summary>
<div class="solution"><ol><li>$a=2$ AU;<br>$e=(3-1)/(3+1)=0.50$.</li><li>$T=2^{3/2}=2.83$ yr.</li><li>$v_p/v_a=r_a/r_p=3$.</li></ol></div></details>
</div>
` };