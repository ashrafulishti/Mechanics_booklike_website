/* Unit IV — Chapter 4: Thermal Radiation */
window.BOOK_CHAPTERS = window.BOOK_CHAPTERS || {};
window.BOOK_CHAPTERS.ch4 = { html: String.raw`

<header class="chapter-open">
  <p class="chapter-number">Unit IV · Chapter 4</p>
  <h1>Thermal Radiation</h1>
  <p><em>Primary reference: Saha &amp; Srivastava, <em>A Treatise on Heat</em>. Content follows your teacher's reference notes.</em></p>
</header>

<h3>How this chapter follows your syllabus</h3>
<table><thead><tr><th>Syllabus topic</th><th>Here</th></tr></thead><tbody>
<tr><td>Blackbody radiation</td><td>§4.1, §4.2 (Stefan–Boltzmann law)</td></tr>
<tr><td>Wien's law</td><td>§4.2</td></tr>
<tr><td>Planck's law</td><td>§4.3, §4.4</td></tr>
</tbody></table>
<div class="objectives"><p class="box-title">Learning objectives</p>
<ul>
<li>define emissive, absorptive and reflecting power, describe a black body and state and prove Kirchhoff's law;</li>
<li>find the energy density and pressure of diffuse radiation and derive the Stefan–Boltzmann law thermodynamically;</li>
<li>derive Wien's displacement and distribution laws;</li>
<li>derive the Rayleigh–Jeans law, explain the ultraviolet catastrophe, and derive Planck's law and its limits.</li>
</ul></div>
<div class="blueprint"><p class="box-title">Core Blueprint (Must-Know)</p>
<ul>
<li>$e_\lambda/a_\lambda=E_\lambda$ (Kirchhoff); $P=\tfrac13E$; $E=aT^4$; $E_b=\sigma T^4$, $\sigma=ac/4$.</li>
<li>$\lambda_mT=b=2.898\times10^{-3}$ m K; $E_\lambda=C\lambda^{-5}f(\lambda T)$.</li>
<li>Rayleigh–Jeans: $E_\lambda d\lambda=8\pi kT\lambda^{-4}d\lambda$.</li>
<li>Planck: $E_\lambda d\lambda=\dfrac{8\pi hc}{\lambda^5}\dfrac{d\lambda}{e^{hc/\lambda kT}-1}$.</li>
</ul></div>

<!-- ============ 4.1 ============ -->
<section class="book-section" id="sec-4-1">
<h2>4.1 Blackbody Radiation &amp; Kirchhoff's Law</h2>
<p><em>Reference: Chapter 19, Arts. 19.1 to 19.8.</em></p>

<h3>Thermal radiation</h3>
<p>Heat passes from a hot body to a cold one even through a vacuum, where conduction and convection are impossible. This is <em>radiation</em>.</p>
<p>Heat rays are electromagnetic waves. They:</p>
<ul>
<li>travel in straight lines at $c=3\times10^8$ m s$^{-1}$;</li>
<li>obey the laws of optics;</li>
<li>carry energy and exert pressure;</li>
<li>give light under proper conditions (below about 550 °C they are almost all infra-red).</li>
</ul>
<p>Radiation can be <em>non-thermal</em> (antenna currents, gas discharge, X-rays from electron impact, $\gamma$-rays, fluorescence) or <em>thermal</em>, emitted by a solid or liquid because it is hot. Only thermal radiation is considered here. Its character depends only on the temperature and, for non-black bodies, on the surface.</p>
<table><thead><tr><th>Region</th><th>Wavelength</th></tr></thead><tbody>
<tr><td>Radio</td><td>$\gt1$ m</td></tr><tr><td>Microwave</td><td>1 mm to 1 m</td></tr><tr><td>Infra-red</td><td>0.7 µm to 1 mm</td></tr><tr><td>Visible</td><td>0.4 to 0.7 µm</td></tr><tr><td>Ultraviolet</td><td>about 10 nm to 0.4 µm</td></tr><tr><td>X-rays</td><td>about 0.01 to 10 nm</td></tr><tr><td>$\gamma$-rays</td><td>$\lt0.01$ nm</td></tr>
</tbody></table>
<p>The <em>monochromatic emittance</em> $W_\lambda$ (energy per unit time per unit area per unit wavelength) plotted against $\lambda$ gives a curve that differs from material to material at the same temperature, but no curve exceeds that of the black body.</p>

<h3>Emission, absorption and Prévost's exchanges</h3>
<p>All bodies radiate continuously. A body hotter than its surroundings emits more than it absorbs and cools; a colder one gains; at equal temperature the two rates are equal (thermal equilibrium). By Prévost's <b>theory of exchanges</b> (1792), <em>all bodies, hot or cold, continually emit radiation and absorb what falls on them</em>; there are no separate "cold rays". Two bodies at unequal temperatures both emit and both absorb; the colder emits less and absorbs more, so it warms until equal temperatures are reached, after which the exchange continues with equal emission and absorption.</p>
<h4>Emittance and absorptance</h4>
<p>Consider opaque bodies in equilibrium with each other and with radiation of uniform intensity $I$ in a narrow band. A body of absorptance $a$ absorbs $aI$ and, to stay in equilibrium, emits the same, so for several bodies $e_1/a_1=e_2/a_2=\dots$: <em>a good emitter is a good absorber, and conversely</em>.</p>

<h3>The black body</h3>
<p>Incident radiation is partly reflected, absorbed and transmitted: $r+a+t=1$ (each may depend on wavelength, $r_\lambda,a_\lambda,t_\lambda$). A <em>perfectly white</em> body has $a=t=0$, $r=1$ (chalk approaches it for visible light). A <em>perfectly black</em> body has $r=t=0$, $a=1$: it absorbs everything and reflects and transmits nothing.</p>
<p>Kirchhoff showed that <b>an enclosure with opaque walls maintained at constant temperature behaves as a black body</b>: radiation entering a small hole is reflected repeatedly inside and finally absorbed, and the radiation inside, and that leaving the hole, is "full" (black-body) radiation depending only on $T$.</p>
<h4>Féry's black body</h4>
<p>A double-walled hollow metal sphere with a small aperture $O$; the inner surface is coated with lamp-black, the outer surface nickel-plated (to reduce loss), and opposite $O$ there is a small conical projection $C$ so that rays entering are not reflected straight back. Radiation entering at $O$ suffers multiple reflections and is absorbed. Only the hole, not the walls, acts as the black-body radiator.</p>

<div class="env definition"><p class="env-head">Definitions</p>
<ul>
<li><b>Emissive power</b> $e_\lambda$: energy emitted per unit area per unit time per unit wavelength interval at $\lambda$; for a black body $E_\lambda$ (depends only on $T$ and $\lambda$).</li>
<li><b>Absorptive power</b> $a_\lambda$: fraction of incident energy of wavelength $\lambda$ absorbed.</li>
<li><b>Reflecting</b> and <b>transmitting powers</b>: the fractions reflected and transmitted; $r+a+t=1$.</li>
<li><b>Surface emissivity</b>: heat radiated per unit area per second per unit temperature difference between the surface and its surroundings. <em>Relative emittance</em> $e$ is the ratio of a body's total emissive power to that of a black body at the same temperature.</li>
</ul>
</div>

<h3>Kirchhoff's law</h3>
<div class="env law"><p class="env-head">Law 4.1 (Kirchhoff, 1859)</p>
<p>The ratio of the emissive power to the absorptive power, for radiation of a given wavelength, is the same for all bodies at the same temperature, and equals the emissive power of a perfectly black body at that temperature and wavelength:</p>
$$\frac{e_\lambda}{a_\lambda}=E_\lambda.\tag{4.1}$$
</div>
<div class="env proof"><p class="env-head">Proof</p>
<p>Place a body in an opaque, insulated enclosure at uniform temperature $T$, and consider a small element $dA$ of its surface.</p>
<ol>
<li><b>Emission.</b> By Lambert's cosine law, the energy sent into the solid angle $d\omega=\sin\theta\,d\theta\,d\phi$ is proportional to $e_\lambda\cos\theta\,d\omega\,dA$. Integrating over the hemisphere gives $\pi e_\lambda\,dA$.</li>
<li><b>Absorption.</b> Let the enclosure walls have emissive power $E'_\lambda$. By the same geometry, $dA$ receives $\pi E'_\lambda\,dA$ and absorbs $\pi a_\lambda E'_\lambda\,dA$.</li>
<li><b>Equilibrium.</b> Emission must equal absorption at each wavelength, so $e_\lambda=a_\lambda E'_\lambda$, or $e_\lambda/a_\lambda=E'_\lambda$.</li>
<li><b>Independence of the enclosure.</b> The ratio $e_\lambda/a_\lambda$ belongs to the body at temperature $T$, so another enclosure at the same $T$ must give the same $E'_\lambda$.</li>
<li><b>Black body.</b> For a black body $a_\lambda=1$, so $e_\lambda=E'_\lambda$. Hence $E'_\lambda$ is the black-body emissive power $E_\lambda$, and $e_\lambda/a_\lambda=E_\lambda$.</li>
</ol></div>
<h3>Applications of Kirchhoff's law</h3>
<p>Kirchhoff's law opened <em>astrophysics</em> and <em>spectrum analysis</em>. The <em>Fraunhofer lines</em>, dark lines in the solar spectrum, arise because the hot photosphere emits a continuous spectrum, and the cooler gases above it absorb exactly the wavelengths they would emit, so each element in the Sun's atmosphere can be identified. Every kind of atom, suitably excited, emits (and absorbs) its own characteristic wavelengths, which identify it.</p>

<h3>Intensity, energy density and pressure of diffuse radiation</h3>
<div class="env derivation"><p class="env-head">Derivation 4.2 (Energy density and pressure)</p>
<p>In an enclosure at uniform $T$, let $K$ be the <em>intensity</em>: energy per second, per unit area normal to the beam, per unit solid angle. It is the same in every direction.</p>
<p><b>(a) Emissive power.</b> Through $dA$, into the solid angle $d\omega$ at angle $\theta$, passes $K\cos\theta\,dA\,d\omega$ per second. Over a hemisphere, the energy crossing unit area per second is</p>
$$E_b=K\int_0^{2\pi}\!\!\int_0^{\pi/2}\cos\theta\sin\theta\,d\theta\,d\phi=\pi K.$$
<p><b>(b) Energy density.</b> Take a small volume $v$ at the centre of a large sphere of radius $r$. A cone from an element $dA$ of the sphere, with cross-section $\sigma$ and length $l$ inside $v$, contributes energy $K\sigma l\,dA/(r^2c)$. Summing over cones ($\sum\sigma l=v$) and over the sphere (area $4\pi r^2$) gives $4\pi Kv/c$. Therefore</p>
$$\begin{gathered}E=\frac{4\pi K}c\\[6pt] E_b=\frac{cE}4.\end{gathered}\tag{4.2}$$
<p><b>(c) Pressure.</b> Consider a perfectly reflecting unit area. Radiation from the annulus at angle $\theta$ brings energy $2\pi K\cos\theta\sin\theta\,d\theta$ per second. On reflection, each unit of energy transfers momentum $2\cos\theta/c$. Over the hemisphere,</p>
$$\begin{gathered}P=\frac{4\pi K}c\int_0^{\pi/2}\cos^2\theta\sin\theta\,d\theta=\frac{4\pi K}{3c}\\[6pt] \text{so}\quad P=\tfrac13E.\end{gathered}\tag{4.3}$$
<p>The pressure of diffuse radiation is one-third of its energy density (for a gas, $P=\tfrac23E_{kin}$).</p></div>
<div class="takeaways"><p class="box-title">Key takeaways</p><ul>
<li>$r+a+t=1$; black body: $a=1$. Good emitter = good absorber.</li>
<li>Kirchhoff: $e_\lambda/a_\lambda=E_\lambda(T)$, universal.</li>
<li>$E=4\pi K/c$, $E_b=cE/4$, $P=E/3$.</li>
</ul></div>
</section>

<!-- ============ 4.2 ============ -->
<section class="book-section" id="sec-4-2">
<h2>4.2 Stefan–Boltzmann Law &amp; Wien's Law</h2>
<p><em>Reference: Chapter 19, Arts. 19.9 and 19.10.</em></p>
<h3>Stefan–Boltzmann law</h3>
<div class="env law"><p class="env-head">Law 4.3 (Stefan–Boltzmann)</p>
<p>The energy emitted per second per unit area by a black body is proportional to the fourth power of its absolute temperature. For a black body at $T$ in black surroundings at $T_0$ the net loss is</p>
$$\begin{gathered}E_b=\sigma T^4\\[6pt] E=\sigma(T^4-T_0^4)\\[6pt] \sigma=5.67\times10^{-8}\ \mathrm{W\,m^{-2}K^{-4}}.\end{gathered}\tag{4.4}$$
<p>A body of relative emittance $e$ loses $e\sigma(T^4-T_0^4)$ per unit area per second.</p></div>
<div class="env derivation"><p class="env-head">Derivation 4.4 (Thermodynamic derivation)</p>
<p>Radiation of energy density $E(T)$ fills volume $V$ with total energy $EV$ and pressure $P=E/3$. Let a small heat $dQ$ enter while $V$ increases by $dV$. By the first law</p>
$$dQ=d(EV)+P\,dV=V\,dE+\tfrac43E\,dV.$$
<p>By the second law $dS=dQ/T$; with $E=E(T)$, $S=S(E,V)$:</p>
$$\begin{gathered}\Big(\frac{\partial S}{\partial E}\Big)_V=\frac VT\\[6pt] \Big(\frac{\partial S}{\partial V}\Big)_E=\frac{4E}{3T}.\end{gathered}$$
<p>Since $dS$ is a perfect differential,</p>
$$\frac{\partial}{\partial V}\Big(\frac VT\Big)_E=\frac{\partial}{\partial E}\Big(\frac{4E}{3T}\Big)_V.$$
<p>$T$ depends on $E$ only, so</p>
$$\frac1T=\frac4{3T}-\frac{4E}{3T^2}\frac{dT}{dE}\quad\Rightarrow\quad\frac{dE}E=4\frac{dT}T.$$
<p>Integrating,</p>
$$\begin{gathered}E=aT^4\\[6pt] E_b=\frac{cE}4=\frac{ac}4T^4=\sigma T^4.\end{gathered}\tag{4.5}$$
<p>$a$ is the radiation-density constant, $\sigma=ac/4$. A black body at $T$ also absorbs the radiation $\sigma T_0^4$ of its black surroundings, giving the net loss in (4.4).</p></div>

<h3>Wien's law</h3>
<p>Stefan–Boltzmann gives the <em>total</em> radiation; the next question is how it is spread over wavelength. The first step was Wien (1893): the spectral energy density can be written</p>
$$E_\lambda\,d\lambda=C\lambda^{-5}f(\lambda T)\,d\lambda,\tag{4.6}$$
<p>and, if radiation of one wavelength is changed adiabatically into another, the temperature changes inversely as the wavelength: $\lambda T=$ constant. This is <b>Wien's displacement law</b>.</p>
<div class="env derivation"><p class="env-head">Derivation 4.5 (Displacement law)</p>
<p>Let black radiation fill a sphere of radius $r$ with perfectly, diffusely reflecting walls that recede slowly at speed $u\ll c$. This adiabatic expansion lowers $T$, but the radiation stays black.</p>
<p><b>Step 1: Doppler shift.</b> At each reflection at incidence angle $\alpha$,</p>
$$\delta\lambda=\frac{2u\cos\alpha}{c}\,\lambda.$$
<p><b>Step 2: Count the reflections.</b> The chord between reflections is $s=2r\cos\alpha$. In time $t$ the ray travels $ct$, so it is reflected $ct/s$ times. Hence</p>
$$\begin{gathered}\frac{\delta\lambda}\lambda=\frac{2u\cos\alpha}{c}\cdot\frac{ct}{s}=\frac{ut}{r}=\frac{\delta r}r\\[6pt] \text{so}\quad\lambda\propto r.\end{gathered}$$
<p><b>Step 3: Temperature change.</b> With $dQ=0$, $V\,dE+\tfrac43E\,dV=0$, so $E\propto V^{-4/3}$. Using $E=aT^4$ gives $TV^{1/3}=$ constant, so $T\propto1/r$.</p>
<p>Combining steps 2 and 3,</p>
$$\lambda T=\text{constant}.\tag{4.7}$$
</div>
<div class="env derivation"><p class="env-head">Derivation 4.6 (Distribution law)</p>
<p>Follow the waves between $\lambda$ and $\lambda+d\lambda$ through the same adiabatic expansion.</p>
<ul>
<li>Their total energy $E_\lambda\,d\lambda\,V$ varies as $r^{-1}$, because the energy of a wave falls as its wavelength rises.</li>
<li>$d\lambda\propto r$ and $V\propto r^3$.</li>
</ul>
<p>So $E_\lambda\propto r^{-5}$, which means $E_\lambda\lambda^5$ stays constant for corresponding wavelengths (equal $\lambda T$). Thus $E_\lambda\lambda^5$ is a function of $\lambda T$ only. Wien's distribution law takes the form</p>
$$E_\lambda\,d\lambda=\frac{c_1}{\lambda^5}e^{-c_2/\lambda T}\,d\lambda,\tag{4.8}$$
<p>where $c_1,c_2$ are constants fitted by Wien. At corresponding wavelengths $E_\lambda$ rises as $T^5$. Maximising (4.8) gives $\lambda_mT=c_2/5\approx0.288$ cm K, a constant (Fig. 4.1).</p></div>
<figure>
<svg viewBox="0 0 360 180" width="360" role="img" aria-label="Black-body spectra at three temperatures; the peak moves to shorter wavelength and rises as temperature increases">
  <path d="M40 150H340M40 150V15" stroke="currentColor" fill="none"/>
  <polyline points="41,150.0 43,150.0 45,150.0 47,150.0 49,150.0 51,150.0 53,150.0 55,150.0 57,150.0 59,150.0 61,150.0 63,150.0 65,150.0 67,149.9 69,149.8 71,149.6 73,149.4 75,149.0 77,148.4 79,147.7 81,146.9 83,146.0 85,144.9 87,143.7 89,142.5 91,141.2 93,139.9 95,138.6 97,137.3 99,136.1 101,134.9 103,133.8 105,132.8 107,131.8 109,130.9 111,130.2 113,129.5 115,128.9 117,128.4 119,128.0 121,127.6 123,127.4 125,127.2 127,127.1 129,127.0 131,127.0 133,127.1 135,127.2 137,127.3 139,127.5 141,127.7 143,127.9 145,128.2 147,128.5 149,128.8 151,129.2 153,129.5 155,129.9 157,130.2 159,130.6 161,131.0 163,131.4 165,131.7 167,132.1 169,132.5 171,132.9 173,133.3 175,133.7 177,134.0 179,134.4 181,134.8 183,135.1 185,135.5 187,135.9 189,136.2 191,136.5 193,136.9 195,137.2 197,137.5 199,137.8 201,138.1 203,138.4 205,138.7 207,139.0 209,139.3 211,139.5 213,139.8 215,140.1 217,140.3 219,140.6 221,140.8 223,141.0 225,141.3 227,141.5 229,141.7 231,141.9 233,142.1 235,142.3 237,142.5 239,142.7 241,142.8 243,143.0 245,143.2 247,143.4 249,143.5 251,143.7 253,143.8 255,144.0 257,144.1 259,144.3 261,144.4 263,144.5 265,144.7 267,144.8 269,144.9 271,145.0 273,145.2 275,145.3 277,145.4 279,145.5 281,145.6 283,145.7 285,145.8 287,145.9 289,146.0 291,146.1 293,146.2 295,146.2 297,146.3 299,146.4 301,146.5 303,146.6 305,146.6 307,146.7 309,146.8 311,146.9 313,146.9 315,147.0 317,147.1 319,147.1 321,147.2 323,147.2 325,147.3 327,147.3 329,147.4 331,147.5 333,147.5 335,147.6" fill="none" stroke-width="2" style="stroke:var(--blue)"/>
  <path d="M130.0 127.0V150" stroke="currentColor" stroke-dasharray="3 3" fill="none"/>
  <text x="138.0" y="129.0" fill="currentColor" font-size="13" font-style="italic">T₁</text>
  <polyline points="41,150.0 43,150.0 45,150.0 47,150.0 49,150.0 51,150.0 53,150.0 55,150.0 57,150.0 59,150.0 61,149.9 63,149.7 65,149.3 67,148.6 69,147.5 71,145.9 73,143.8 75,141.2 77,138.1 79,134.7 81,131.0 83,127.2 85,123.3 87,119.5 89,115.7 91,112.2 93,108.9 95,105.9 97,103.2 99,100.8 101,98.8 103,97.1 105,95.7 107,94.6 109,93.7 111,93.2 113,92.9 115,92.8 117,92.9 119,93.1 121,93.6 123,94.1 125,94.8 127,95.6 129,96.4 131,97.4 133,98.4 135,99.4 137,100.5 139,101.6 141,102.8 143,103.9 145,105.0 147,106.2 149,107.4 151,108.5 153,109.6 155,110.8 157,111.9 159,112.9 161,114.0 163,115.1 165,116.1 167,117.1 169,118.0 171,119.0 173,119.9 175,120.8 177,121.7 179,122.6 181,123.4 183,124.2 185,125.0 187,125.7 189,126.4 191,127.2 193,127.8 195,128.5 197,129.1 199,129.8 201,130.4 203,131.0 205,131.5 207,132.1 209,132.6 211,133.1 213,133.6 215,134.1 217,134.5 219,135.0 221,135.4 223,135.8 225,136.2 227,136.6 229,137.0 231,137.4 233,137.7 235,138.1 237,138.4 239,138.7 241,139.0 243,139.3 245,139.6 247,139.9 249,140.2 251,140.5 253,140.7 255,141.0 257,141.2 259,141.4 261,141.7 263,141.9 265,142.1 267,142.3 269,142.5 271,142.7 273,142.9 275,143.0 277,143.2 279,143.4 281,143.6 283,143.7 285,143.9 287,144.0 289,144.2 291,144.3 293,144.4 295,144.6 297,144.7 299,144.8 301,145.0 303,145.1 305,145.2 307,145.3 309,145.4 311,145.5 313,145.6 315,145.7 317,145.8 319,145.9 321,146.0 323,146.1 325,146.2 327,146.3 329,146.4 331,146.4 333,146.5 335,146.6" fill="none" stroke-width="2" style="stroke:var(--accent)"/>
  <path d="M115.0 92.8V150" stroke="currentColor" stroke-dasharray="3 3" fill="none"/>
  <text x="123.0" y="94.8" fill="currentColor" font-size="13" font-style="italic">T₂</text>
  <polyline points="41,150.0 43,150.0 45,150.0 47,150.0 49,150.0 51,150.0 53,150.0 55,150.0 57,149.9 59,149.6 61,148.8 63,147.2 65,144.4 67,140.1 69,134.4 71,127.2 73,118.9 75,109.7 77,100.0 79,90.2 81,80.6 83,71.4 85,62.9 87,55.2 89,48.4 91,42.6 93,37.7 95,33.8 97,30.7 99,28.5 101,27.1 103,26.4 105,26.3 107,26.8 109,27.7 111,29.1 113,30.8 115,32.8 117,35.1 119,37.5 121,40.1 123,42.8 125,45.6 127,48.5 129,51.4 131,54.3 133,57.2 135,60.1 137,63.0 139,65.8 141,68.5 143,71.3 145,73.9 147,76.5 149,79.0 151,81.5 153,83.8 155,86.1 157,88.4 159,90.5 161,92.6 163,94.6 165,96.6 167,98.4 169,100.2 171,102.0 173,103.7 175,105.3 177,106.8 179,108.3 181,109.8 183,111.1 185,112.5 187,113.8 189,115.0 191,116.2 193,117.3 195,118.4 197,119.5 199,120.5 201,121.5 203,122.4 205,123.3 207,124.2 209,125.0 211,125.8 213,126.6 215,127.3 217,128.1 219,128.7 221,129.4 223,130.1 225,130.7 227,131.3 229,131.8 231,132.4 233,132.9 235,133.4 237,133.9 239,134.4 241,134.9 243,135.3 245,135.7 247,136.2 249,136.6 251,136.9 253,137.3 255,137.7 257,138.0 259,138.4 261,138.7 263,139.0 265,139.3 267,139.6 269,139.9 271,140.1 273,140.4 275,140.7 277,140.9 279,141.2 281,141.4 283,141.6 285,141.8 287,142.0 289,142.2 291,142.4 293,142.6 295,142.8 297,143.0 299,143.2 301,143.3 303,143.5 305,143.7 307,143.8 309,144.0 311,144.1 313,144.3 315,144.4 317,144.5 319,144.7 321,144.8 323,144.9 325,145.0 327,145.1 329,145.2 331,145.4 333,145.5 335,145.6" fill="none" stroke-width="2" style="stroke:var(--amber)"/>
  <path d="M104.3 26.3V150" stroke="currentColor" stroke-dasharray="3 3" fill="none"/>
  <text x="112.3" y="28.3" fill="currentColor" font-size="13" font-style="italic">T₃</text>
  <g fill="currentColor" font-size="14" font-style="italic"><text x="340" y="168">λ</text><text x="46" y="16">E<tspan font-size="10" dy="4">λ</tspan></text></g>
</svg>
<figcaption>Fig. 4.1 — Spectra at $T_1\lt T_2\lt T_3$: the peak rises and moves to shorter $\lambda$ with $\lambda_mT$ constant.</figcaption></figure>
<div class="takeaways"><p class="box-title">Key takeaways</p><ul>
<li>$E=aT^4$ follows from the first and second laws plus $P=E/3$; $\sigma=ac/4$.</li>
<li>Wien displacement: $\lambda T$ constant on adiabatic change; $\lambda_mT=b$.</li>
<li>Wien's distribution is good at short $\lambda$ but fails at long $\lambda$.</li>
</ul></div>
</section>

<!-- ============ 4.3 ============ -->
<section class="book-section" id="sec-4-3">
<h2>4.3 Rayleigh–Jeans Law</h2>
<p><em>Reference: Chapter 19, Art. 19.11.</em></p>
<p>Wien's law is largely empirical (two fitted constants) and fails at long wavelengths (Lummer and Pringsheim's data at 1646 K). Rayleigh and Jeans derived the distribution from classical physics using two theorems: <b>standing waves in a hollow space</b> and <b>equipartition of energy</b>. The enclosure is filled with radiation of all frequencies reflected from the walls; the energy in a wavelength interval is the number of independent standing-wave <em>modes</em> in it times the mean energy of each.</p>
<div class="env derivation"><p class="env-head">Derivation 4.7 (Rayleigh–Jeans law)</p>
<h4>Step 1: Fit standing waves into the box</h4>
<p>Between parallel walls a distance $a$ apart a wave at normal incidence forms standing waves with nodes at the walls, so $a=n\lambda/2$. In a cube of side $a$ a plane wave with direction cosines $l,m,n$ requires $2al/\lambda=n_1$, $2am/\lambda=n_2$, $2an/\lambda=n_3$ (positive integers); squaring and adding, with $l^2+m^2+n^2=1$,</p>
$$n_1^2+n_2^2+n_3^2=\frac{4a^2}{\lambda^2}=\frac{4a^2\nu^2}{c^2}.$$
<p>The integer triples fill a lattice in the positive octant; the modes with frequency between $\nu$ and $\nu+d\nu$ lie in a shell between radii $R=2a\nu/c$ and $R+dR$, of volume $\tfrac18\cdot4\pi R^2dR=\dfrac{4\pi a^3\nu^2}{c^3}d\nu$, i.e. $4\pi\nu^2d\nu/c^3$ per unit volume. </p>
<h4>Step 2: Allow for two polarisations</h4>
<p>Each wave has two independent polarisations, so double the count:</p>
$$\text{modes per unit volume}=\frac{8\pi\nu^2}{c^3}d\nu.$$
<h4>Step 3: Give each mode energy $kT$</h4>
<p>A one-dimensional oscillator has mean kinetic energy $\tfrac12kT$ and equal mean potential energy, so each mode has mean energy $kT$:</p>
$$\begin{gathered}E_\nu\,d\nu=\frac{8\pi\nu^2}{c^3}kT\,d\nu\\[6pt] E_\lambda\,d\lambda=\frac{8\pi kT}{\lambda^4}d\lambda.\end{gathered}\tag{4.9}$$
</div>
<h3>How good is it?</h3>
<ul>
<li><b>Long wavelengths:</b> it fits experiment.</li>
<li><b>Short wavelengths:</b> it rises as $\lambda^{-4}$ without limit, so the total energy comes out infinite. This is the <b>ultraviolet catastrophe</b>.</li>
<li><b>Why it matters:</b> it is rigorously derived from classical physics, with no fitted constants. The failure therefore points to an error in classical physics itself.</li>
</ul>
<div class="takeaways"><p class="box-title">Key takeaways</p><ul>
<li>Modes per unit volume $=8\pi\nu^2d\nu/c^3$; classical mean energy $kT$ per mode.</li>
<li>$E_\lambda d\lambda=8\pi kT\lambda^{-4}d\lambda$: correct for long $\lambda$, diverges for short.</li>
</ul></div>
</section>

<!-- ============ 4.4 ============ -->
<section class="book-section" id="sec-4-4">
<h2>4.4 Planck's Radiation Law</h2>
<p><em>Reference: Chapter 19, Arts. 19.12 to 19.14.</em></p>
<p>Planck first modified Wien's formula empirically to fit the whole curve, then sought a theory. The catastrophe in Rayleigh's derivation comes from assuming that the energy of a mode can take <em>any</em> value (probability $\propto e^{-E/kT}$), so an infinite number of high-frequency modes each take $kT$.</p>
<div class="env law"><p class="env-head">Law 4.8 (Planck's hypothesis)</p>
<p>A mode of frequency $\nu$ can receive energy from the walls only in discrete multiples of a quantum, $\varepsilon=h\nu$, with $h$ Planck's constant ($6.63\times10^{-34}$ J s). Its energy is $0,\varepsilon,2\varepsilon,\dots$</p></div>
<div class="env derivation"><p class="env-head">Derivation 4.9 (Planck's formula)</p>
<h4>Step 1: Find the mean energy of a mode</h4>
<p>By Boltzmann's law the number of oscillators with energy $m\varepsilon$ is $N_0e^{-m\varepsilon/kT}$. With $x=e^{-\varepsilon/kT}\lt1$ the mean energy is</p>
$$\bar\varepsilon=\frac{\sum m\varepsilon\,x^m}{\sum x^m}=\varepsilon\frac{x/(1-x)^2}{1/(1-x)}=\frac{\varepsilon x}{1-x}=\frac{h\nu}{e^{h\nu/kT}-1},$$
<p>This replaces the classical value $kT$.</p>
<h4>Step 2: Multiply by the number of modes</h4>
<p>Multiplying by the number of modes $8\pi\nu^2d\nu/c^3$, and using $\nu=c/\lambda$, $|d\nu|=c\,d\lambda/\lambda^2$:</p>
$$\begin{gathered}E_\nu\,d\nu=\frac{8\pi h\nu^3}{c^3}\frac{d\nu}{e^{h\nu/kT}-1}\\[6pt] E_\lambda\,d\lambda=\frac{8\pi hc}{\lambda^5}\,\frac{d\lambda}{e^{hc/\lambda kT}-1}.\end{gathered}\tag{4.10}$$
</div>
<h3>How Planck avoids the catastrophe</h3>
<p>For $h\nu\gg kT$ the quantum is so large compared with $kT$ that high-frequency modes are almost never excited: the mean energy falls exponentially, cutting off the short-wavelength end.</p>
<h4>What is a quantum?</h4>
<p>The quantum $h\nu$ is the smallest energy a mode of frequency $\nu$ can exchange; the energy of the radiation comes in packets (photons). The average photon energy in cavity radiation is $2.70\,kT$.</p>
<div data-sim="blackbody"></div>
<h3>Deductions from Planck's law</h3>
<p>Planck's law contains all the earlier results. Let $x=hc/\lambda kT$.</p>
<h4>1. Wien's law (short $\lambda$, low $T$)</h4>
<p>Here $x\gg1$, so $e^x-1\approx e^x$:</p>
$$\begin{gathered}E_\lambda\,d\lambda\approx \frac{c_1}{\lambda^{5}}e^{-c_2/\lambda T}d\lambda\\[6pt] c_1=8\pi hc,\quad c_2=\frac{hc}k.\end{gathered}$$
<p>Wien's fitted constants are now expressed through fundamental constants.</p>
<h4>2. Rayleigh–Jeans law (long $\lambda$, high $T$)</h4>
<p>Here $x\ll1$, so $e^x-1\approx x$:</p>
$$E_\lambda\,d\lambda\approx\frac{8\pi kT}{\lambda^{4}}d\lambda.$$
<h4>3. Wien's displacement law</h4>
<p>Setting $dE_\lambda/d\lambda=0$ in (4.10) gives $5(1-e^{-x})=x$, whose root is $x=4.965$. Therefore</p>
$$\lambda_mT=\frac{hc}{4.965\,k}=2.898\times10^{-3}\ \text{m K}.\tag{4.11}$$
<h4>4. Stefan–Boltzmann law</h4>
<p>Integrate (4.10) over all wavelengths, using $\int_0^\infty\dfrac{x^3dx}{e^x-1}=\dfrac{\pi^4}{15}$:</p>
$$E=\frac{8\pi^5k^4}{15h^3c^3}T^4=aT^4.$$
<p>Then</p>
$$\sigma=\frac{ac}4=\frac{2\pi^5k^4}{15h^3c^2}=5.67\times10^{-8}\ \mathrm{W\,m^{-2}K^{-4}}.\tag{4.12}$$
<h3>Comparison of the three laws</h3>
<p>Each law can be written as $\dfrac{8\pi kT}{\lambda^4}$ multiplied by a factor that depends on $x$:</p>
$$\begin{aligned}\text{Planck:}&\quad \frac{x}{e^x-1}\\[4pt]\text{Rayleigh–Jeans:}&\quad 1\\[4pt]\text{Wien:}&\quad x\,e^{-x}\end{aligned}$$
<p>Planck's factor is near 1 for small $x$, agreeing with Rayleigh–Jeans. For large $x$ it tends to zero, which cures the catastrophe, and it agrees with Wien.</p>
<table><thead><tr><th></th><th>Wien</th><th>Rayleigh–Jeans</th><th>Planck</th></tr></thead><tbody>
<tr><td>Basis</td><td>thermodynamics + empirical fit</td><td>classical waves + equipartition</td><td>quantisation $\varepsilon=h\nu$</td></tr>
<tr><td>Valid for</td><td>short $\lambda$, low $T$</td><td>long $\lambda$, high $T$</td><td>all $\lambda$, all $T$</td></tr>
<tr><td>Long $\lambda$</td><td>fails</td><td>correct</td><td>correct</td></tr>
<tr><td>Short $\lambda$</td><td>correct</td><td>diverges</td><td>correct</td></tr>
<tr><td>Maximum?</td><td>yes, $\lambda_mT=0.288$ cm K</td><td>none</td><td>yes, $\lambda_mT=0.2898$ cm K</td></tr>
</tbody></table>
<div class="trap">Wien's displacement law gives where the peak of $E_\lambda$ <em>per unit wavelength</em> lies; the peak per unit frequency is at a different place. Rayleigh–Jeans is not "wrong maths": it is correct classical physics applied where classical physics fails.</div>
<div class="takeaways"><p class="box-title">Key takeaways</p><ul>
<li>$\bar\varepsilon=h\nu/(e^{h\nu/kT}-1)$ replaces $kT$; this gives (4.10).</li>
<li>Limits: Wien ($x\gg1$), Rayleigh–Jeans ($x\ll1$); also $\lambda_mT=0.2898$ cm K and $\sigma=2\pi^5k^4/15h^3c^2$.</li>
</ul></div>
</section>

<div class="formula-sheet"><p class="box-title">Chapter 4 formula sheet</p>
<table>
<thead><tr><th scope="col">Topic</th><th scope="col">Result</th></tr></thead>
<tbody>
<tr><td>Absorption</td><td>$r+a+t=1$; black body $a=1$</td></tr>
<tr><td>Kirchhoff</td><td>$e_\lambda/a_\lambda=E_\lambda$</td></tr>
<tr><td>Diffuse radiation</td><td>$E=4\pi K/c$, $E_b=\pi K=cE/4$, $P=E/3$</td></tr>
<tr><td>Stefan–Boltzmann</td><td>$E=aT^4$, $E_b=\sigma T^4$, $\sigma=ac/4$; net $e\sigma(T^4-T_0^4)$</td></tr>
<tr><td>Wien</td><td>$\lambda T$ const; $E_\lambda d\lambda=c_1\lambda^{-5}e^{-c_2/\lambda T}d\lambda$; $\lambda_mT=2.898\times10^{-3}$ m K</td></tr>
<tr><td>Rayleigh–Jeans</td><td>$8\pi kT\lambda^{-4}d\lambda$; modes $8\pi\nu^2d\nu/c^3$</td></tr>
<tr><td>Planck</td><td>$\dfrac{8\pi hc}{\lambda^5}\dfrac{d\lambda}{e^{hc/\lambda kT}-1}$; $\bar\varepsilon=\dfrac{h\nu}{e^{h\nu/kT}-1}$</td></tr>
</tbody>
</table></div>
<section class="book-section" id="sec-4-5">
<h2>Problems &amp; Self-test</h2>
<p>Try each problem before opening its answer. Answers to the numerical problems are those printed in the reference (problem 21 has a correction note, and problem 26 is worked here). Answers to the solved examples were worked out for this site, so check them against the book.</p>
<div class="quiz" data-title="Self-test: Thermal Radiation">
<div class="q" data-answer="1"><p>A perfectly black body has:</p><ol class="choices"><li>$r=1$, $a=0$</li><li>$a=1$, $r=t=0$</li><li>$t=1$, $a=0$</li></ol><div class="why">It absorbs all incident radiation.</div></div>
<div class="q" data-answer="0"><p>For diffuse radiation, the pressure equals:</p><ol class="choices"><li>$E/3$</li><li>$2E/3$</li><li>$E/4$</li></ol><div class="why">$E/4$ appears in $E_b=cE/4$, which is the emissive power, not the pressure.</div></div>
<div class="q" data-answer="2"><p>If the absolute temperature of a black body is doubled, its emissive power becomes:</p><ol class="choices"><li>2 times</li><li>8 times</li><li>16 times</li></ol><div class="why">$E_b=\sigma T^4$ and $2^4=16$.</div></div>
<div class="q" data-answer="0"><p>When the temperature rises, the wavelength of maximum emission:</p><ol class="choices"><li>becomes shorter</li><li>becomes longer</li><li>stays the same</li></ol><div class="why">$\lambda_mT$ is constant.</div></div>
<div class="q" data-answer="1"><p>The ultraviolet catastrophe is a failure of:</p><ol class="choices"><li>Wien's distribution law</li><li>the Rayleigh–Jeans law</li><li>Planck's law</li></ol><div class="why">Its $\lambda^{-4}$ dependence diverges at short wavelengths.</div></div>
<div class="q" data-answer="2"><p>In Planck's theory, the mean energy of a mode of frequency $\nu$ is:</p><ol class="choices"><li>$kT$</li><li>$h\nu$</li><li>$h\nu/(e^{h\nu/kT}-1)$</li></ol><div class="why">It tends to $kT$ only when $h\nu\ll kT$.</div></div>
</div>
<h3>Solved examples from the reference</h3>
<details class="problem">
<summary><b>Ex. 19.1.</b> Each square metre of the Sun's surface radiates energy at the rate of $6.3\times10^{7}\ \text{J m}^{-2}\text{s}^{-1}$. Assuming Stefan's law applies, find the temperature of the Sun's surface. ($\sigma=5.669\times10^{-8}\ \text{W m}^{-2}\text{K}^{-4}$.)</summary>
<div class="solution"><p>$T=(E/\sigma)^{1/4}\approx5774$ K.</p></div>
</details>
<details class="problem">
<summary><b>Ex. 19.2.</b> Two large, closely spaced concentric spheres (both black-body radiators) are maintained at 200 K and 300 K. The space between them is evacuated. Calculate the net rate of energy transfer between them.</summary>
<div class="solution"><p>Per unit area (closely spaced spheres): $\sigma(300^4-200^4)\approx369$ W m$^{-2}$.</p></div>
</details>
<details class="problem">
<summary><b>Ex. 19.3.</b> The relative emittance of tungsten is approximately 0.35. A tungsten sphere of surface area $10^{-3}\ \text{m}^2$ is suspended inside a large evacuated enclosure whose walls are at 300 K. What power input is required to keep the sphere at 3000 K? (Conduction along the supports is negligible.)</summary>
<div class="solution"><p>$P=e\sigma A(T^4-T_0^4)\approx1607$ W.</p></div>
</details>
<details class="problem">
<summary><b>Ex. 19.4.</b> Calculate the energy radiated per minute from the filament of an incandescent lamp at 2000 K, if its surface area is $5.0\times10^{-5}\ \text{m}^2$ and its relative emittance is 0.85.</summary>
<div class="solution"><p>$Q=e\sigma AT^4t$ with $t=60$ s gives about 2313 J.</p></div>
</details>
<details class="problem">
<summary><b>Ex. 19.5.</b> An iron furnace radiates $1.53\times10^{5}$ calories per hour through an opening of cross-section $10^{-4}\ \text{m}^2$. If the relative emittance of the furnace is 0.80, calculate its temperature. ($\sigma=1.36\times10^{-8}\ \text{cal m}^{-2}\text{s}^{-1}\text{K}^{-4}$.)</summary>
<div class="solution"><p>Convert to cal s$^{-1}$, then $T=(Q/e\sigma A)^{1/4}\approx2500$ K.</p></div>
</details>
<details class="problem">
<summary><b>Ex. 19.6.</b> An aluminium foil of relative emittance 0.1 is placed between two concentric spheres at 300 K and 200 K. Calculate the temperature of the foil when the steady state is reached, and the rate of energy transfer between one of the spheres and the foil. Take the spheres to be perfect black bodies.</summary>
<div class="solution"><p>Heat in equals heat out, so $T_f^4=(300^4+200^4)/2$ and $T_f\approx263.9$ K. Transfer rate $=e\sigma(300^4-T_f^4)\approx18.4$ W m$^{-2}$.</p></div>
</details>
<details class="problem">
<summary><b>Ex. 19.8.</b> Radiation from a perfect black body at 127 °C falls on one face of a thermocouple connected to a mirror galvanometer, and the deflection is 2°. The thermocouple is then turned toward a furnace and the deflection is 32°. Calculate the temperature of the furnace, assuming the other junction to be at 0 °C and the thermocouple response to be linear.</summary>
<div class="solution"><p>Deflection $\propto T^4-273^4$, so $T^4-273^4=16\,(400^4-273^4)$ and $T\approx756$ K.</p></div>
</details>
<details class="problem">
<summary><b>Ex. 19.11.</b> Calculate the black-body temperature of the Sun from the data: Stefan's constant $\sigma=1.37\times10^{-12}\ \text{cal cm}^{-2}\text{s}^{-1}\text{K}^{-4}$; solar constant $S=2.3\ \text{cal cm}^{-2}\text{min}^{-1}$; radius of the Sun $r=7\times10^{10}$ cm; Sun–Earth distance $R=1.5\times10^{13}$ cm.</summary>
<div class="solution"><p>$\sigma T^4=S\,(R/r)^2$, with $S$ in cal cm$^{-2}$s$^{-1}$, gives $T\approx5987$ K.</p></div>
</details>
<details class="problem">
<summary><b>Ex. 19.12.</b> A black body at 1646 K has the wavelength of maximum emission $\lambda_m=1.78\ \mu\text{m}$. Find the temperature of the Moon (assumed a black body) if its $\lambda_m$ is 14 µm.</summary>
<div class="solution"><p>$\lambda_mT$ is constant, so $T=1646\times1.78/14\approx209$ K.</p></div>
</details>
<details class="problem">
<summary><b>Ex. 19.13.</b> Use Stefan's law to show that the total radiant energy emitted by the Sun per second is $3.95\times10^{26}$ J, and that the rate at which energy reaches the top of the Earth's atmosphere is 1.4 kW m$^{-2}$. Assume the Sun is a black body at 5800 K. (Radius of the Sun $r=7\times10^{8}$ m; Sun–Earth distance $R=1.5\times10^{11}$ m; $\sigma=5.672\times10^{-8}$ SI.)</summary>
<div class="solution"><p>Total power $=4\pi r^2\sigma T^4\approx3.95\times10^{26}$ J s$^{-1}$. Divide by $4\pi R^2$ to get about 1.4 kW m$^{-2}$.</p></div>
</details>
<details class="problem">
<summary><b>Ex. 19.15.</b> Show that the average energy of the photons in cavity radiation at temperature $T$ is $\bar\varepsilon=2.70\,kT$, and that the total number of photons emitted per second per unit area by a black body at temperature $T$ is $\sigma T^3/(2.70\,k)$.</summary>
<div class="solution"><p>Divide the energy density by the photon number density: $\bar\varepsilon=\dfrac{\int x^3dx/(e^x-1)}{\int x^2dx/(e^x-1)}kT=\dfrac{\pi^4/15}{2.404}kT=2.70\,kT$. The emitted power $\sigma T^4$ divided by $\bar\varepsilon$ gives $\sigma T^3/(2.70\,k)$ photons per unit area per second.</p></div>
</details>
<h3>Theory questions</h3>
<h4>Black body and Kirchhoff's law</h4>
<ol class="theory-list">
<li value="1">Define <em>emissive power</em> and <em>absorptive power</em> of a substance in connection with thermal radiation. What is a black body, and what is meant by black-body radiation?</li>
<li value="2">Define the term "perfectly black body". Discuss the possibility of realizing one in practice. Discuss the analogy between black-body radiation and a perfect gas. Derive an expression for the pressure of radiation inside a black-body chamber.</li>
<li value="3">What is a black body? State and prove Kirchhoff's law of thermal radiation.</li>
<li value="7">A material at initial temperature $T_1$ is placed in a hollow enclosure maintained at constant temperature $T$. Show that equilibrium is attained when (i) the temperature of the material is $T$, and (ii) $e_\lambda/a_\lambda=E_\lambda$, where $e_\lambda$ and $a_\lambda$ are the emissive and absorptive powers of the material and $E_\lambda$ is the emissive power of a perfect black body for wavelength $\lambda$ at temperature $T$.</li>
</ol>
<h4>Energy density and pressure</h4>
<ol class="theory-list">
<li value="4">Show that the pressure due to diffuse black-body radiation is one-third of the energy density of the radiation.</li>
<li value="6">Show that the energy density of radiation inside a uniformly heated enclosure is $E=4\pi K/c$, where $K$ is the specific intensity of radiation and $c$ the velocity of light.</li>
</ol>
<h4>Stefan–Boltzmann and Wien</h4>
<ol class="theory-list">
<li value="5">Show that the energy density of black-body radiation is proportional to the fourth power of its absolute temperature.</li>
<li value="8">Applying the principles of thermodynamics, prove that the energy density $E$ of black-body radiation in a cavity with perfectly reflecting walls at constant temperature $T$ is $E=aT^4$, where $a$ is a constant.</li>
<li value="9">State and prove the Stefan–Boltzmann law of radiation.</li>
<li value="10">Derive Wien's law for the energy distribution in the spectrum of black-body radiation. Hence deduce Wien's displacement law.</li>
</ol>
<h4>Rayleigh–Jeans and Planck</h4>
<ol class="theory-list">
<li value="11">Derive and discuss Rayleigh–Jeans' formula for the distribution of energy in the spectrum of a black body.</li>
<li value="12">What is the quantum theory of radiation? Derive Planck's formula for the energy distribution in the spectrum of a black body at absolute temperature $T$. Show that Wien's and Rayleigh–Jeans' formulae are particular cases of Planck's formula.</li>
<li value="13">Write down the Stefan–Boltzmann law of radiation and derive it from Planck's formula.</li>
</ol>
<h4>Short notes</h4>
<ol class="theory-list">
<li value="14">Write notes on: (i) Kirchhoff's law and its applications in spectroscopy and astrophysics; (ii) the Stefan–Boltzmann law; (iii) the black body; (iv) Wien's displacement law; (v) the Rayleigh–Jeans law; (vi) Planck's law of radiation.</li>
</ol>
<h3>Numerical problems</h3>
<details class="problem">
<summary><b>16.</b> Calculate the radiant emittance of a black body at (i) 200 K and (ii) 2000 K. ($\sigma=5.672\times10^{-8}$ SI.)</summary>
<div class="solution"><p><b>Answer:</b> (i) 90.75 W m$^{-2}$; (ii) 907.5 kW m$^{-2}$</p></div>
</details>
<details class="problem">
<summary><b>17.</b> Two ideal black bodies $A$ and $B$ at 127 °C and 227 °C are placed in an evacuated enclosure whose blackened walls are at 27 °C. Compare their rates of cooling.</summary>
<div class="solution"><p><b>Answer:</b> $A:B=175:544$</p></div>
</details>
<details class="problem">
<summary><b>18.</b> Calculate the energy radiated per minute from the filament of an incandescent lamp at 3000 K if its surface area is $10^{-4}\ \text{m}^2$ and its relative emittance is 0.425. ($\sigma=5.67\times10^{-8}$ SI.)</summary>
<div class="solution"><p><b>Answer:</b> 11 710 J</p></div>
</details>
<details class="problem">
<summary><b>19.</b> A small blackened copper sphere of diameter 2 cm is maintained at 127 °C in surroundings at 27 °C. What is the net heat radiated by the sphere in one minute, in calories? ($\sigma=5.67\times10^{-8}$ SI; $J=4.2\ \text{J cal}^{-1}$.)</summary>
<div class="solution"><p><b>Answer:</b> ≈ 18 cal</p></div>
</details>
<details class="problem">
<summary><b>20.</b> The relative emittance of tungsten is about 0.70. A tungsten sphere of area $5\times10^{-4}\ \text{m}^2$ is suspended inside a large evacuated enclosure whose walls are at 300 K. What power input is needed to maintain it at 3000 K? Conduction along the supports is negligible. ($\sigma=5.672\times10^{-8}$ SI.)</summary>
<div class="solution"><p><b>Answer:</b> 1609 W</p></div>
</details>
<details class="problem">
<summary><b>21.</b> Calculate the maximum net rate of loss of heat by radiation from a sphere of radius 10 cm at 2000 °C when the surroundings are at 20 °C.</summary>
<div class="solution"><p><b>Answer:</b> Printed answer: 72.7 cal/s. This does not match the data given, which lead to about $4.5\times10^{4}$ cal/s.</p></div>
</details>
<details class="problem">
<summary><b>22.</b> Deduce the temperature at which a black body loses thermal energy at the rate of 1 W cm$^{-2}$. ($\sigma=5.672\times10^{-8}$ SI.)</summary>
<div class="solution"><p><b>Answer:</b> 648 K</p></div>
</details>
<details class="problem">
<summary><b>23.</b> An aluminium foil of relative emittance 0.2 is placed between two concentric spheres at 300 K and 200 K. Calculate the temperature of the foil in the steady state, and the rate of energy transfer between one of the spheres and the foil. Assume the spheres are perfect black bodies. ($\sigma=5.672\times10^{-8}$ SI.)</summary>
<div class="solution"><p><b>Answer:</b> 263.8 K; ≈ 36.9 W m$^{-2}$</p></div>
</details>
<details class="problem">
<summary><b>24.</b> Calculate the wavelength corresponding to the maximum in the spectral distribution of the Sun, assuming it radiates as a black body at 6000 K.</summary>
<div class="solution"><p><b>Answer:</b> $4.83\times10^{-7}$ m</p></div>
</details>
<details class="problem">
<summary><b>25.</b> An iron furnace radiates $7.65\times10^{4}$ calories per hour through an opening of cross-section $10^{-4}\ \text{m}^2$. If the relative emittance of the furnace is 0.40, calculate its temperature.</summary>
<div class="solution"><p><b>Answer:</b> 2500 K</p></div>
</details>
<details class="problem">
<summary><b>26.</b> The wavelengths of maximum emission were found to be: Show that the results agree with Wien's displacement law.</summary>
<table><thead><tr><th scope="row">Temperature (K)</th><th>723</th><th>903</th><th>1094</th><th>1460</th><th>1646</th></tr></thead>
<tbody><tr><th scope="row">$\lambda_m$ (µm)</th><td>4.08</td><td>3.28</td><td>2.71</td><td>2.04</td><td>1.78</td></tr></tbody></table>
<div class="solution"><p><b>Answer:</b> Multiply each pair: $\lambda_mT\approx2.93$ to $2.98\times10^{3}\ \mu$m K. The product is nearly constant, as Wien's law requires.</p></div>
</details>
</section>

` };
