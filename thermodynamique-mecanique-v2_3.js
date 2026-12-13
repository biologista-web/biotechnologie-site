/**
 * ============================================================================
 * THERMODYNAMIQUE & MÉCANIQUE CLASSIQUE — BRANCHE & COURS COMPLETS
 * Auteur : Omar Benahmed Biologiste
 * Intégration : Carte "Thermodynamique & Mécanique" (images/ther.jpg)
 *   -> Choix de deux branches :
 *      1) Thermodynamique (images/thermos.jpg) — Parties 1 à 4
 *         avec simulations interactives animées :
 *         - Partie 2 : Simulation Adiabatique (PV^γ = const vs PV = const)
 *         - Partie 4 : Simulation Cycle de Carnot (1->2, 2->3, 3->4, 4->1 + P-V & T-S)
 *      2) Mécanique Classique (images/meca.jpg) — Parties 1 & 2
 * ============================================================================
 */

(function () {
  "use strict";

  const PALETTE = {
    bond: "#e2e8f0",
    teal: "#2dd4bf",
    blue: "#38bdf8",
    red: "#f87171",
    amber: "#fbbf24",
    purple: "#a78bfa",
    green: "#4ade80",
    text: "#f8fafc",
    muted: "#94a3b8"
  };

  const MAIN_CARD_IMG = "images/ther.jpg";
  const THERMO_IMG = "images/thermos.jpg";
  const MECA_IMG = "images/meca.jpg";

  const MAIN_BRANCH_TITLE = "Thermodynamique & Mécanique";
  const MAIN_BRANCH_SUBTITLE =
    "Choisissez votre branche : Thermodynamique (thermométrie, calorimétrie, gaz parfait, 1er & 2nd principes, entropie, simulations interactives et machines) ou Mécanique Classique (cinématique, coordonnées polaires/cylindriques, dynamique, énergie et annales de Nador).";

  const THERMO_AXES = [
    {
      id: "tm-axe-1",
      target: "tm-part-1",
      shortTitle: "Parties 1 & 2 : Thermométrie, Calorimétrie & Gaz Parfait",
      fullTitle: "Thermodynamique — Parties 1 & 2 : Équilibre, Calorimétrie, DTE, Cinétique, Adiabatique & Travail",
      summary:
        "Systèmes (isolé, fermé, ouvert), équilibre thermodynamique, échelles de température (Celsius, Kelvin, Fahrenheit), calorimétrie (effet Joule Q = RI²t), DTE, coefficients thermoélastiques (α, β, χT), théorie cinétique, diagrammes (Clapeyron, Amagat), simulation adiabatique (PV^γ = const vs PV = const), Laplace et travail W."
    },
    {
      id: "tm-axe-2",
      target: "tm-part-3",
      shortTitle: "Partie 3 : 1er Principe, Énergie Interne & Enthalpie",
      fullTitle: "Thermodynamique — Partie 3 : Premier Principe, U, H, Robert-Mayer & Détentes de Joule",
      summary:
        "Énergie interne (U), enthalpie (H = U + PV), 1re et 2e lois de Joule, relation de Robert-Mayer (Cp − Cv = nR), gaz parfait monoatomique, détente de Joule-Gay-Lussac (ΔU = 0) et détente de Joule-Thomson (ΔH = 0)."
    },
    {
      id: "tm-axe-3",
      target: "tm-part-4",
      shortTitle: "Partie 4 : 2nd Principe, Entropie & Cycle de Carnot",
      fullTitle: "Thermodynamique — Partie 4 : Clausius, Entropie (S), Simulation Cycle de Carnot (P-V & T-S) & Moteurs",
      summary:
        "Énoncés de Clausius et Kelvin, inégalité de Clausius, entropie d'échange et entropie créée (Sc ≥ 0), variations ΔS du gaz parfait, simulation interactive du Cycle de Carnot (1→2, 2→3, 3→4, 4→1 + diagrammes P-V et T-S) et rendement moteur ρ = |W|/QC."
    }
  ];

  const MECA_AXES = [
    {
      id: "mc-axe-1",
      target: "mc-part-1",
      shortTitle: "Partie 1 : Cinématique & Coordonnées Polaires",
      fullTitle: "Mécanique Classique — Partie 1 : Repères Cartésiens, Polaires, Mouvement Circulaire & Examen 2026",
      summary:
        "Point matériel et solide, base fixe cartésienne, base mobile polaire (ur, uθ) et cylindrique, dérivées temporelles, vitesse et accélération, mouvement circulaire uniforme et corrigé de l'examen officiel du 23 janvier 2026 (Nador)."
    },
    {
      id: "mc-axe-2",
      target: "mc-part-2",
      shortTitle: "Partie 2 : Dynamique, Lois de Newton & Énergie",
      fullTitle: "Mécanique Classique — Partie 2 : PFD, Travail, Puissance, Énergie Potentielle, TEC & Pendule Conique",
      summary:
        "Quantité de mouvement, 3 lois de Newton, puissance et travail élémentaire, forces conservatives, énergie mécanique Em = Ec + Ep, théorème de l'énergie cinétique (TEC) et corrigé du pendule conique (examen du 15 janvier 2025, Nador)."
    }
  ];

  function svgSystemesEquilibre() {
    return `
      <div class="tm-figure-card">
        <svg viewBox="0 0 760 175" class="tm-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Types de systèmes thermodynamiques et équilibre">
          <rect x="20" y="16" width="225" height="142" rx="10" fill="rgba(30,41,59,0.78)" stroke="${PALETTE.blue}" stroke-width="1.6"/>
          <text x="132" y="38" text-anchor="middle" fill="${PALETTE.blue}" font-weight="800" font-size="11.5">Système Isolé</text>
          <rect x="67" y="54" width="130" height="58" rx="7" fill="#0f2942" stroke="${PALETTE.teal}" stroke-width="1.8"/>
          <text x="132" y="80" text-anchor="middle" fill="#ffffff" font-weight="800" font-size="11">0 Matière</text>
          <text x="132" y="98" text-anchor="middle" fill="#99f6e4" font-weight="700" font-size="10.5">0 Énergie (Q, W)</text>
          <text x="132" y="136" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Ex: Calorimètre idéal</text>

          <rect x="267" y="16" width="225" height="142" rx="10" fill="rgba(30,41,59,0.78)" stroke="${PALETTE.teal}" stroke-width="1.6"/>
          <text x="379" y="38" text-anchor="middle" fill="${PALETTE.teal}" font-weight="800" font-size="11.5">Système Fermé</text>
          <rect x="314" y="54" width="130" height="58" rx="7" fill="#0d2b2a" stroke="${PALETTE.teal}" stroke-width="1.8"/>
          <text x="379" y="80" text-anchor="middle" fill="#ffffff" font-weight="800" font-size="11">0 Matière</text>
          <text x="379" y="98" text-anchor="middle" fill="${PALETTE.amber}" font-weight="700" font-size="10.5">Énergie seule (Q, W)</text>
          <text x="379" y="136" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Ex: Gaz dans cylindre fermé</text>

          <rect x="514" y="16" width="226" height="142" rx="10" fill="rgba(30,41,59,0.78)" stroke="${PALETTE.amber}" stroke-width="1.6"/>
          <text x="627" y="38" text-anchor="middle" fill="${PALETTE.amber}" font-weight="800" font-size="11.5">Système Ouvert</text>
          <rect x="562" y="54" width="130" height="58" rx="7" fill="#291d0e" stroke="${PALETTE.amber}" stroke-width="1.8"/>
          <text x="627" y="80" text-anchor="middle" fill="#ffffff" font-weight="800" font-size="11">Matière + Énergie</text>
          <text x="627" y="98" text-anchor="middle" fill="#fde68a" font-weight="700" font-size="10.5">Échanges continus</text>
          <text x="627" y="136" text-anchor="middle" fill="#cbd5e1" font-size="9.5">3 Équilibres : P, T, Chimique</text>
        </svg>
        <div class="tm-fig-caption">SCHÉMA (PARTIE 1) : Échanges (matière / énergie) et conditions d'équilibre thermodynamique.</div>
      </div>
    `;
  }

  function svgDiagrammesClapeyronAmagat() {
    return `
      <div class="tm-figure-card">
        <svg viewBox="0 0 760 185" class="tm-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrammes de Clapeyron et d'Amagat">
          <text x="190" y="20" text-anchor="middle" fill="${PALETTE.blue}" font-weight="800" font-size="11.5">Diagramme de Clapeyron (P, V) &amp; Travail W</text>
          <line x1="55" y1="150" x2="340" y2="150" stroke="${PALETTE.bond}" stroke-width="2"/>
          <line x1="55" y1="32" x2="55" y2="150" stroke="${PALETTE.bond}" stroke-width="2"/>
          <text x="40" y="38" fill="${PALETTE.text}" font-weight="700" font-size="10.5">P</text>
          <text x="346" y="154" fill="${PALETTE.text}" font-weight="700" font-size="10.5">V</text>

          <polygon points="115,56 265,108 265,150 115,150" fill="rgba(248,113,113,0.18)"/>
          <path d="M100,46 Q175,85 285,114" fill="none" stroke="${PALETTE.red}" stroke-width="2.5"/>
          <text x="275" y="95" fill="${PALETTE.blue}" font-weight="800" font-size="10">Isotherme (T)</text>
          <text x="190" y="128" text-anchor="middle" fill="#fecaca" font-weight="800" font-size="10.5">|W| = Aire sous P(V)</text>
          <line x1="115" y1="56" x2="115" y2="150" stroke="#94a3b8" stroke-dasharray="3,3"/>
          <line x1="265" y1="108" x2="265" y2="150" stroke="#94a3b8" stroke-dasharray="3,3"/>
          <text x="115" y="165" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Vi</text>
          <text x="265" y="165" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Vf</text>

          <line x1="380" y1="15" x2="380" y2="175" stroke="#475569" stroke-dasharray="4,4"/>

          <text x="570" y="20" text-anchor="middle" fill="${PALETTE.teal}" font-weight="800" font-size="11.5">Diagramme d'Amagat (PV, P) — Gaz Parfait</text>
          <line x1="425" y1="150" x2="725" y2="150" stroke="${PALETTE.bond}" stroke-width="2"/>
          <line x1="425" y1="32" x2="425" y2="150" stroke="${PALETTE.bond}" stroke-width="2"/>
          <text x="404" y="38" fill="${PALETTE.text}" font-weight="700" font-size="10.5">PV</text>
          <text x="732" y="154" fill="${PALETTE.text}" font-weight="700" font-size="10.5">P</text>

          <line x1="425" y1="62" x2="700" y2="62" stroke="${PALETTE.red}" stroke-width="2.4"/>
          <text x="706" y="65" fill="${PALETTE.red}" font-weight="800" font-size="10">T2</text>

          <line x1="425" y1="106" x2="700" y2="106" stroke="${PALETTE.blue}" stroke-width="2.4"/>
          <text x="706" y="109" fill="${PALETTE.blue}" font-weight="800" font-size="10">T1 &lt; T2</text>
          <text x="570" y="168" text-anchor="middle" fill="#99f6e4" font-size="9.5">Isothermes PV = nRT : droites horizontales</text>
        </svg>
        <div class="tm-fig-caption">SCHÉMA (PARTIE 2) : Diagrammes de Clapeyron (P, V) et d'Amagat (PV, P) pour un gaz parfait.</div>
      </div>
    `;
  }

  // =========================================================================
  // SIMULATION INTERACTIVE 1 (PARTIE 2) : ADIABATIC PROCESS (PV^γ = const)
  // Inspirée des deux captures Adiabatic Process (Q = 0, INSULATION, V, P, T,
  // courbe PV^γ = const vs PV = const, curseur / lecture / animation)
  // =========================================================================
  function simAdiabaticProcessHTML() {
    return `
      <div class="tm-sim-card" id="tm-sim-adiabatic">
        <div class="tm-sim-top">
          <div>
            <span class="tm-sim-tag">SIMULATION INTERACTIVE • PARTIE 2</span>
            <h4 class="tm-sim-title">Processus adiabatique — <code>PV<sup>γ</sup> = const</code> &nbsp;|&nbsp; <code>γ = 5/3</code> (monoatomique) &nbsp;|&nbsp; <code>Q = 0</code></h4>
          </div>
          <div class="tm-sim-controls-bar">
            <button type="button" class="tm-sim-btn" id="tm-ad-play">▶ Lecture / Pause</button>
            <button type="button" class="tm-sim-btn" id="tm-ad-compress">⬇ Compression (0.35)</button>
            <button type="button" class="tm-sim-btn" id="tm-ad-reset">↺ Reset (V = 1.0)</button>
          </div>
        </div>

        <div class="tm-sim-grid-ad">
          <div class="tm-sim-left-ad">
            <div class="tm-ad-status" id="tm-ad-status-text">Q = 0 • gaz au repos (V = 1.000)</div>

            <div class="tm-ad-piston-wrap">
              <div class="tm-ad-insulation-badge">ISOLATION</div>
              <svg viewBox="0 0 260 250" class="tm-ad-svg" id="tm-ad-piston-svg" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="tmGasGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#1e3a5f" stop-opacity="0.88"/>
                    <stop offset="100%" stop-color="#0f2942" stop-opacity="0.96"/>
                  </linearGradient>
                  <pattern id="tmInsulHatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                    <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="2"/>
                  </pattern>
                </defs>

                <!-- Parois isolées (INSULATION) -->
                <rect x="62" y="34" width="14" height="196" fill="url(#tmInsulHatch)" stroke="#94a3b8" stroke-width="1.5"/>
                <rect x="184" y="34" width="14" height="196" fill="url(#tmInsulHatch)" stroke="#94a3b8" stroke-width="1.5"/>
                <rect x="62" y="216" width="136" height="14" fill="url(#tmInsulHatch)" stroke="#94a3b8" stroke-width="1.5"/>

                <!-- Chambre du gaz -->
                <rect id="tm-ad-gas-box" x="76" y="76" width="108" height="140" fill="url(#tmGasGrad)"/>

                <!-- Particules animées par JS -->
                <g id="tm-ad-particles"></g>

                <!-- Piston mobile + tige -->
                <g id="tm-ad-piston-group">
                  <rect x="76" y="68" width="108" height="11" rx="2" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.2"/>
                  <rect x="122" y="12" width="16" height="56" fill="#64748b" stroke="#cbd5e1" stroke-width="1.2"/>
                  <path id="tm-ad-arrow" d="M130,22 L130,44 M124,38 L130,45 L136,38" stroke="#f87171" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
                </g>
              </svg>
            </div>

            <div class="tm-ad-readout">
              <div class="tm-ad-row"><span>V</span><span>=</span><strong id="tm-ad-val-v">1.000</strong></div>
              <div class="tm-ad-row"><span>P</span><span>=</span><strong id="tm-ad-val-p">1.000</strong></div>
              <div class="tm-ad-row"><span>T</span><span>=</span><strong id="tm-ad-val-t">1.000</strong></div>
              <div class="tm-ad-divider"></div>
              <div class="tm-ad-row tm-ad-row-accent"><span>PV<sup>γ</sup></span><span>=</span><strong id="tm-ad-val-pvgamma">1.000</strong></div>
            </div>
          </div>

          <div class="tm-sim-right-ad">
            <div class="tm-slider-box">
              <label for="tm-ad-slider">Volume <code>V</code> (unités arbitraires) : <strong id="tm-ad-slider-lbl">1.00</strong></label>
              <input type="range" id="tm-ad-slider" min="0.35" max="1.20" step="0.005" value="1.00" class="tm-range"/>
            </div>

            <svg viewBox="0 0 420 235" class="tm-ad-chart-svg" id="tm-ad-chart" xmlns="http://www.w3.org/2000/svg">
              <line x1="42" y1="18" x2="42" y2="195" stroke="#94a3b8" stroke-width="1.6"/>
              <line x1="42" y1="195" x2="395" y2="195" stroke="#94a3b8" stroke-width="1.6"/>
              <text x="26" y="24" fill="#cbd5e1" font-size="11" font-weight="700">P</text>
              <text x="218" y="224" text-anchor="middle" fill="#cbd5e1" font-size="11" font-weight="700">Volume V (unités arb.)</text>

              <!-- Graduations axe P -->
              <text x="34" y="198" text-anchor="end" fill="#94a3b8" font-size="9">0</text>
              <text x="34" y="168" text-anchor="end" fill="#94a3b8" font-size="9">1</text>
              <text x="34" y="138" text-anchor="end" fill="#94a3b8" font-size="9">2</text>
              <text x="34" y="108" text-anchor="end" fill="#94a3b8" font-size="9">3</text>
              <text x="34" y="78" text-anchor="end" fill="#94a3b8" font-size="9">4</text>
              <text x="34" y="48" text-anchor="end" fill="#94a3b8" font-size="9">5</text>
              <text x="34" y="24" text-anchor="end" fill="#94a3b8" font-size="9">6</text>

              <!-- Graduations axe V -->
              <text x="42" y="208" text-anchor="middle" fill="#94a3b8" font-size="9">0.0</text>
              <text x="105" y="208" text-anchor="middle" fill="#94a3b8" font-size="9">0.2</text>
              <text x="168" y="208" text-anchor="middle" fill="#94a3b8" font-size="9">0.4</text>
              <text x="231" y="208" text-anchor="middle" fill="#94a3b8" font-size="9">0.6</text>
              <text x="294" y="208" text-anchor="middle" fill="#94a3b8" font-size="9">0.8</text>
              <text x="357" y="208" text-anchor="middle" fill="#94a3b8" font-size="9">1.0</text>

              <!-- Courbe isotherme pointillée PV = const -->
              <path id="tm-ad-iso-curve" fill="none" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="5,4" opacity="0.8"/>
              <text x="148" y="156" fill="#38bdf8" font-size="11" font-weight="800">PV = const</text>

              <!-- Courbe adiabatique PV^γ = const -->
              <path id="tm-ad-curve" fill="none" stroke="#fb923c" stroke-width="2.2" opacity="0.55"/>
              <path id="tm-ad-trail" fill="none" stroke="#fb923c" stroke-width="3.6" stroke-linecap="round"/>
              <text x="206" y="76" fill="#fb923c" font-size="12" font-weight="800">PV<tspan dy="-4" font-size="9">γ</tspan><tspan dy="4"> = const</tspan></text>

              <!-- Point courant -->
              <circle id="tm-ad-dot" cx="357" cy="165" r="5.5" fill="#fde68a" stroke="#fb923c" stroke-width="2"/>
            </svg>
          </div>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // SIMULATION INTERACTIVE 2 (PARTIE 4) : CARNOT CYCLE (4 ÉTAPES + P-V & T-S)
  // Inspirée des captures Carnot Cycle (GAUGEHOW, Four reversible steps :
  // 1->2 Isothermal expansion T=600K, 2->3 Adiabatic expansion 600->300K,
  // 3->4 Isothermal compression T=300K, 4->1 Adiabatic compression,
  // et vue Area = work P-V diagram & T-S diagram rectangle)
  // =========================================================================
  function simCarnotCycleHTML() {
    return `
      <div class="tm-sim-card" id="tm-sim-carnot">
        <div class="tm-sim-top">
          <div>
            <span class="tm-sim-tag tm-sim-tag-amber">SIMULATION INTERACTIVE • PARTIE 4</span>
            <h4 class="tm-sim-title">Cycle de Carnot — Quatre étapes réversibles &amp; Aire = travail (<code>P–V</code> &amp; <code>T–S</code>)</h4>
          </div>
          <div class="tm-sim-controls-bar">
            <button type="button" class="tm-sim-btn" id="tm-cn-play">▶ Cycle Auto</button>
            <button type="button" class="tm-sim-btn tm-cn-step-btn" data-step="1">1 → 2 Isotherme (600 K)</button>
            <button type="button" class="tm-sim-btn tm-cn-step-btn" data-step="2">2 → 3 Adiabatique</button>
            <button type="button" class="tm-sim-btn tm-cn-step-btn" data-step="3">3 → 4 Isotherme (300 K)</button>
            <button type="button" class="tm-sim-btn tm-cn-step-btn" data-step="4">4 → 1 Adiabatique</button>
            <button type="button" class="tm-sim-btn" id="tm-cn-area-mode">📐 Area = Work (P–V &amp; T–S)</button>
          </div>
        </div>

        <div id="tm-cn-steps-panel" class="tm-cn-panel">
          <div class="tm-cn-grid">
            <div class="tm-cn-cyl-col">
              <div class="tm-cn-temp-readout" id="tm-cn-temp-label">T = 600 K</div>
              <div class="tm-cn-substatus" id="tm-cn-gas-action">gas does work</div>

              <svg viewBox="0 0 220 245" class="tm-cn-cyl-svg" xmlns="http://www.w3.org/2000/svg">
                <line x1="48" y1="30" x2="48" y2="188" stroke="#cbd5e1" stroke-width="2.5"/>
                <line x1="172" y1="30" x2="172" y2="188" stroke="#cbd5e1" stroke-width="2.5"/>

                <rect id="tm-cn-gas-rect" x="50" y="128" width="120" height="60" fill="rgba(248,113,113,0.28)"/>
                <g id="tm-cn-particles"></g>

                <!-- Piston -->
                <rect id="tm-cn-piston-plate" x="50" y="118" width="120" height="10" rx="2" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.2"/>
                <rect id="tm-cn-piston-rod" x="103" y="42" width="14" height="76" fill="#64748b" stroke="#cbd5e1" stroke-width="1.2"/>

                <!-- Flammes animées sous la source chaude (CHAUD 600 K) -->
                <g id="tm-cn-flames-group" opacity="0">
                  <path class="tm-cn-flame-1" d="M62,222 Q56,208 64,198 Q72,208 66,222 Z" fill="#fb923c"/>
                  <path class="tm-cn-flame-2" d="M84,224 Q77,205 86,193 Q95,205 88,224 Z" fill="#ef4444"/>
                  <path class="tm-cn-flame-3" d="M110,225 Q101,203 110,190 Q119,203 110,225 Z" fill="#fbbf24"/>
                  <path class="tm-cn-flame-4" d="M136,224 Q129,205 138,193 Q147,205 140,224 Z" fill="#ef4444"/>
                  <path class="tm-cn-flame-5" d="M158,222 Q152,208 160,198 Q168,208 162,222 Z" fill="#fb923c"/>
                </g>

                <!-- Source en bas (CHAUD 600 K / FROID 300 K / ISOLÉ) -->
                <rect id="tm-cn-source-box" x="44" y="188" width="132" height="32" rx="6" fill="rgba(248,113,113,0.2)" stroke="#f87171" stroke-width="1.8"/>
                <text id="tm-cn-source-text" x="110" y="208" text-anchor="middle" fill="#fca5a5" font-size="11" font-weight="800">CHAUD 600 K</text>
              </svg>
            </div>

            <div class="tm-cn-pv-col">
              <svg viewBox="0 0 320 230" class="tm-cn-pv-svg" xmlns="http://www.w3.org/2000/svg">
                <!-- Axes P et V -->
                <line x1="42" y1="196" x2="296" y2="196" stroke="#e2e8f0" stroke-width="2"/>
                <polygon points="302,196 293,192 293,200" fill="#e2e8f0"/>
                <text x="306" y="208" fill="#e2e8f0" font-size="13" font-style="italic" font-weight="700">V</text>

                <line x1="42" y1="196" x2="42" y2="24" stroke="#e2e8f0" stroke-width="2"/>
                <polygon points="42,18 38,27 46,27" fill="#e2e8f0"/>
                <text x="24" y="28" fill="#e2e8f0" font-size="13" font-style="italic" font-weight="700">P</text>

                <!-- Aire du cycle (visible en mode Area ou progression) -->
                <path id="tm-cn-area-fill" d="" fill="rgba(251,191,36,0.22)" opacity="0.9"/>

                <!-- 4 branches du cycle -->
                <!-- 1 -> 2 : Isotherme chaude TH (rouge) -->
                <path id="tm-cn-path-12" d="M 68 42 Q 112 88 154 114" fill="none" stroke="#f87171" stroke-width="3.2" stroke-linecap="round"/>
                <!-- 2 -> 3 : Adiabatique détente (ambre/jaune) -->
                <path id="tm-cn-path-23" d="M 154 114 Q 205 154 266 174" fill="none" stroke="#fbbf24" stroke-width="3.2" stroke-linecap="round"/>
                <!-- 3 -> 4 : Isotherme froide TC (bleu) -->
                <path id="tm-cn-path-34" d="M 266 174 Q 186 164 134 144" fill="none" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"/>
                <!-- 4 -> 1 : Adiabatique compression (violet/corail) -->
                <path id="tm-cn-path-41" d="M 134 144 Q 90 98 68 42" fill="none" stroke="#fb7185" stroke-width="3.2" stroke-linecap="round"/>

                <!-- Étiquettes TH et TC -->
                <text x="116" y="72" fill="#f87171" font-size="12" font-style="italic" font-weight="800">T<tspan dy="3" font-size="9">H</tspan></text>
                <text x="196" y="162" fill="#38bdf8" font-size="12" font-style="italic" font-weight="800">T<tspan dy="3" font-size="9">C</tspan></text>

                <!-- Sommets 1, 2, 3, 4 -->
                <circle cx="68" cy="42" r="4.5" fill="#ffffff"/>
                <text x="56" y="38" fill="#cbd5e1" font-size="11" font-weight="700">1</text>

                <circle cx="154" cy="114" r="4.5" fill="#ffffff"/>
                <text x="162" y="110" fill="#cbd5e1" font-size="11" font-weight="700">2</text>

                <circle cx="266" cy="174" r="4.5" fill="#ffffff"/>
                <text x="266" y="190" fill="#cbd5e1" font-size="11" font-weight="700">3</text>

                <circle cx="134" cy="144" r="4.5" fill="#ffffff"/>
                <text x="122" y="156" fill="#cbd5e1" font-size="11" font-weight="700">4</text>

                <!-- Point actif -->
                <circle id="tm-cn-active-dot" cx="154" cy="114" r="7" fill="#fef08a" stroke="#ffffff" stroke-width="2"/>
              </svg>
            </div>
          </div>

          <div class="tm-cn-caption-box">
            <div class="tm-cn-step-heading" id="tm-cn-step-title">1 → 2 Détente isotherme</div>
            <div class="tm-cn-step-sub" id="tm-cn-step-desc">contact avec la source chaude • T reste à 600 K • chaleur absorbée</div>
          </div>
        </div>

        <!-- Vue 3 : Area = work (Diagrammes P-V et T-S) -->
        <div id="tm-cn-area-panel" class="tm-cn-panel" style="display:none;">
          <div class="tm-cn-area-grid">
            <div class="tm-cn-area-diagram">
              <div class="tm-cn-diag-title">Diagramme P–V</div>
              <svg viewBox="0 0 260 190" class="tm-cn-pv-svg" xmlns="http://www.w3.org/2000/svg">
                <line x1="36" y1="164" x2="232" y2="164" stroke="#e2e8f0" stroke-width="2"/>
                <polygon points="238,164 230,160 230,168" fill="#e2e8f0"/>
                <text x="242" y="176" fill="#e2e8f0" font-size="12" font-style="italic" font-weight="700">V</text>

                <line x1="36" y1="164" x2="36" y2="20" stroke="#e2e8f0" stroke-width="2"/>
                <polygon points="36,14 32,22 40,22" fill="#e2e8f0"/>
                <text x="20" y="24" fill="#e2e8f0" font-size="12" font-style="italic" font-weight="700">P</text>

                <path d="M 60 32 Q 96 72 130 96 Q 172 130 220 146 Q 154 138 112 120 Q 78 82 60 32 Z" fill="rgba(251,191,36,0.24)"/>
                <path d="M 60 32 Q 96 72 130 96" fill="none" stroke="#f87171" stroke-width="2.8"/>
                <path d="M 130 96 Q 172 130 220 146" fill="none" stroke="#fbbf24" stroke-width="2.8"/>
                <path d="M 220 146 Q 154 138 112 120" fill="none" stroke="#38bdf8" stroke-width="2.8"/>
                <path d="M 112 120 Q 78 82 60 32" fill="none" stroke="#fb7185" stroke-width="2.8"/>
                <text x="128" y="116" text-anchor="middle" fill="#fbbf24" font-size="15" font-style="italic" font-weight="800">W</text>
              </svg>
            </div>

            <div class="tm-cn-area-diagram">
              <div class="tm-cn-diag-title">Diagramme T–S</div>
              <svg viewBox="0 0 260 190" class="tm-cn-pv-svg" xmlns="http://www.w3.org/2000/svg">
                <line x1="44" y1="164" x2="232" y2="164" stroke="#e2e8f0" stroke-width="2"/>
                <polygon points="238,164 230,160 230,168" fill="#e2e8f0"/>
                <text x="242" y="176" fill="#e2e8f0" font-size="12" font-style="italic" font-weight="700">S</text>

                <line x1="44" y1="164" x2="44" y2="20" stroke="#e2e8f0" stroke-width="2"/>
                <polygon points="44,14 40,22 48,22" fill="#e2e8f0"/>
                <text x="28" y="24" fill="#e2e8f0" font-size="12" font-style="italic" font-weight="700">T</text>

                <!-- Rectangle parfait de Carnot dans (T, S) -->
                <rect x="86" y="54" width="114" height="64" fill="rgba(251,191,36,0.22)"/>
                <line x1="86" y1="54" x2="200" y2="54" stroke="#f87171" stroke-width="3"/>
                <line x1="200" y1="54" x2="200" y2="118" stroke="#fbbf24" stroke-width="3"/>
                <line x1="200" y1="118" x2="86" y2="118" stroke="#38bdf8" stroke-width="3"/>
                <line x1="86" y1="118" x2="86" y2="54" stroke="#fb7185" stroke-width="3"/>

                <text x="64" y="58" text-anchor="middle" fill="#f87171" font-size="12" font-style="italic" font-weight="800">T<tspan dy="3" font-size="9">H</tspan></text>
                <text x="64" y="122" text-anchor="middle" fill="#38bdf8" font-size="12" font-style="italic" font-weight="800">T<tspan dy="3" font-size="9">C</tspan></text>
                <text x="143" y="92" text-anchor="middle" fill="#fbbf24" font-size="16" font-style="italic" font-weight="800">W</text>
              </svg>
            </div>
          </div>

          <div class="tm-cn-caption-box">
            <div class="tm-cn-step-heading">Aire à l'intérieur du cycle = travail net par cycle</div>
            <div class="tm-cn-step-sub">sur un diagramme T–S, le cycle de Carnot est un rectangle parfait (<code>ρ = 1 − T<sub>C</sub>/T<sub>H</sub> = 50%</code> pour <code>600 K</code> et <code>300 K</code>)</div>
          </div>
        </div>
      </div>
    `;
  }

  function simPenduleConiqueHTML() {
    return `
      <div class="tm-sim-card tm-sim-card-teal" id="tm-sim-pendule">
        <div class="tm-sim-top">
          <div>
            <span class="tm-sim-tag tm-sim-tag-teal">SIMULATION INTERACTIVE • MÉCANIQUE PARTIE 2</span>
            <h4 class="tm-sim-title tm-sim-title-teal">Pendule conique &amp; mouvement circulaire — <code>ω = √(g / (l cos α))</code> &nbsp;|&nbsp; <code>T = mg / cos α</code></h4>
          </div>
          <div class="tm-sim-controls-bar">
            <button type="button" class="tm-sim-btn tm-mc-btn" id="tm-mc-play">⏸ Pause / Lecture</button>
            <button type="button" class="tm-sim-btn tm-mc-btn active" id="tm-mc-vec-forces">⚖ Forces (P, T)</button>
            <button type="button" class="tm-sim-btn tm-mc-btn" id="tm-mc-vec-kine">↗ Cinématique (v, a)</button>
            <button type="button" class="tm-sim-btn tm-mc-btn" id="tm-mc-reset">↺ Réinitialiser</button>
          </div>
        </div>

        <div class="tm-sim-grid-ad">
          <div class="tm-sim-left-ad">
            <div class="tm-ad-status tm-mc-status" id="tm-mc-status">Mouvement circulaire uniforme • α = 30° • ω = 3.39 rad/s</div>

            <div class="tm-ad-piston-wrap tm-mc-stage-wrap">
              <svg viewBox="0 0 280 245" class="tm-mc-svg" id="tm-mc-svg" xmlns="http://www.w3.org/2000/svg">
                <rect x="75" y="16" width="130" height="7" rx="3" fill="#64748b"/>
                <line x1="140" y1="23" x2="140" y2="218" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4,4"/>
                <text x="148" y="214" fill="#cbd5e1" font-size="11" font-weight="700">Oz</text>
                <circle cx="140" cy="23" r="4.5" fill="#ffffff"/>
                <text x="125" y="21" fill="#ffffff" font-size="11" font-weight="800">O</text>

                <ellipse id="tm-mc-orbit" cx="140" cy="128" rx="68" ry="18" fill="none" stroke="#2dd4bf" stroke-width="1.6" stroke-dasharray="5,4" opacity="0.75"/>
                <line id="tm-mc-radius-line" x1="140" y1="128" x2="208" y2="128" stroke="#2dd4bf" stroke-width="1.4" stroke-dasharray="3,3"/>

                <line id="tm-mc-cord" x1="140" y1="23" x2="208" y2="128" stroke="#e2e8f0" stroke-width="2.4"/>

                <g id="tm-mc-forces-group">
                  <line id="tm-mc-vec-p" x1="208" y1="128" x2="208" y2="176" stroke="#f87171" stroke-width="2.6"/>
                  <polygon id="tm-mc-arr-p" points="208,182 203,172 213,172" fill="#f87171"/>
                  <text id="tm-mc-lbl-p" x="216" y="176" fill="#fca5a5" font-size="11" font-weight="800">P</text>

                  <line id="tm-mc-vec-t" x1="208" y1="128" x2="174" y2="76" stroke="#38bdf8" stroke-width="2.6"/>
                  <polygon id="tm-mc-arr-t" points="171,71 171,82 180,77" fill="#38bdf8"/>
                  <text id="tm-mc-lbl-t" x="186" y="82" fill="#7dd3fc" font-size="11" font-weight="800">T</text>
                </g>

                <g id="tm-mc-kine-group" style="display:none;">
                  <line id="tm-mc-vec-v" x1="208" y1="128" x2="252" y2="136" stroke="#4ade80" stroke-width="2.6"/>
                  <polygon id="tm-mc-arr-v" points="258,137 248,131 247,141" fill="#4ade80"/>
                  <text id="tm-mc-lbl-v" x="256" y="128" fill="#86efac" font-size="11" font-weight="800">v</text>

                  <line id="tm-mc-vec-a" x1="208" y1="128" x2="162" y2="128" stroke="#fbbf24" stroke-width="2.6"/>
                  <polygon id="tm-mc-arr-a" points="156,128 166,123 166,133" fill="#fbbf24"/>
                  <text id="tm-mc-lbl-a" x="158" y="144" fill="#fde68a" font-size="11" font-weight="800">a</text>
                </g>

                <circle id="tm-mc-mass" cx="208" cy="128" r="8" fill="#2dd4bf" stroke="#0f172a" stroke-width="1.8"/>
                <text id="tm-mc-lbl-m" x="219" y="123" fill="#ffffff" font-size="11" font-weight="800">M</text>
              </svg>
            </div>

            <div class="tm-ad-readout tm-mc-readout">
              <div class="tm-ad-row"><span>α</span><span>=</span><strong id="tm-mc-val-alpha">30.0°</strong></div>
              <div class="tm-ad-row"><span>r</span><span>=</span><strong id="tm-mc-val-r">0.500 m</strong></div>
              <div class="tm-ad-row"><span>ω</span><span>=</span><strong id="tm-mc-val-omega">3.39 rad/s</strong></div>
              <div class="tm-ad-row"><span>v</span><span>=</span><strong id="tm-mc-val-v">1.69 m/s</strong></div>
              <div class="tm-ad-divider"></div>
              <div class="tm-ad-row tm-ad-row-teal"><span>T/mg</span><span>=</span><strong id="tm-mc-val-tmg">1.155</strong></div>
            </div>
          </div>

          <div class="tm-sim-right-ad">
            <div class="tm-slider-box tm-mc-slider-box">
              <label for="tm-mc-alpha-slider">Angle d'inclinaison <code>α</code> : <strong id="tm-mc-alpha-lbl">30°</strong></label>
              <input type="range" id="tm-mc-alpha-slider" min="10" max="60" step="1" value="30" class="tm-range tm-mc-range"/>
            </div>

            <div class="tm-slider-box tm-mc-slider-box">
              <label for="tm-mc-len-slider">Longueur du fil <code>l</code> : <strong id="tm-mc-len-lbl">1.00 m</strong></label>
              <input type="range" id="tm-mc-len-slider" min="0.5" max="1.8" step="0.05" value="1.00" class="tm-range tm-mc-range"/>
            </div>

            <div class="tm-mc-info-panel">
              <div class="tm-mc-info-head">Équations du mouvement (PFD sur base cylindrique)</div>
              <p class="tm-mc-info-line">• Rayon horizontal : <code>r = l sin α</code></p>
              <p class="tm-mc-info-line">• Vitesse angulaire : <code>ω = √(g / (l cos α))</code> (avec <code>g = 9,81 m/s²</code>)</p>
              <p class="tm-mc-info-line">• Tension du fil : <code>T = mg / cos α</code> (travail nul car <code>T ⊥ v</code>)</p>
              <p class="tm-mc-info-line">• Accélération centripète : <code>a_n = rω² = g tan α</code></p>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function mountPenduleSimulation(container) {
    const simRoot = container.querySelector("#tm-sim-pendule");
    if (!simRoot) return;

    const alphaSlider = simRoot.querySelector("#tm-mc-alpha-slider");
    const lenSlider = simRoot.querySelector("#tm-mc-len-slider");
    const alphaLbl = simRoot.querySelector("#tm-mc-alpha-lbl");
    const lenLbl = simRoot.querySelector("#tm-mc-len-lbl");
    const statusEl = simRoot.querySelector("#tm-mc-status");

    const valAlpha = simRoot.querySelector("#tm-mc-val-alpha");
    const valR = simRoot.querySelector("#tm-mc-val-r");
    const valOmega = simRoot.querySelector("#tm-mc-val-omega");
    const valV = simRoot.querySelector("#tm-mc-val-v");
    const valTmg = simRoot.querySelector("#tm-mc-val-tmg");

    const orbitEl = simRoot.querySelector("#tm-mc-orbit");
    const radiusLine = simRoot.querySelector("#tm-mc-radius-line");
    const cordEl = simRoot.querySelector("#tm-mc-cord");
    const massEl = simRoot.querySelector("#tm-mc-mass");
    const lblM = simRoot.querySelector("#tm-mc-lbl-m");

    const forcesGroup = simRoot.querySelector("#tm-mc-forces-group");
    const kineGroup = simRoot.querySelector("#tm-mc-kine-group");
    const vecP = simRoot.querySelector("#tm-mc-vec-p");
    const arrP = simRoot.querySelector("#tm-mc-arr-p");
    const lblP = simRoot.querySelector("#tm-mc-lbl-p");
    const vecT = simRoot.querySelector("#tm-mc-vec-t");
    const arrT = simRoot.querySelector("#tm-mc-arr-t");
    const lblT = simRoot.querySelector("#tm-mc-lbl-t");

    const vecV = simRoot.querySelector("#tm-mc-vec-v");
    const arrV = simRoot.querySelector("#tm-mc-arr-v");
    const lblV = simRoot.querySelector("#tm-mc-lbl-v");
    const vecA = simRoot.querySelector("#tm-mc-vec-a");
    const arrA = simRoot.querySelector("#tm-mc-arr-a");
    const lblA = simRoot.querySelector("#tm-mc-lbl-a");

    const playBtn = simRoot.querySelector("#tm-mc-play");
    const forcesBtn = simRoot.querySelector("#tm-mc-vec-forces");
    const kineBtn = simRoot.querySelector("#tm-mc-vec-kine");
    const resetBtn = simRoot.querySelector("#tm-mc-reset");

    const g = 9.81;
    const pivotX = 140;
    const pivotY = 23;
    let alphaDeg = 30;
    let lengthM = 1.0;
    let phi = 0;
    let playing = true;
    let showKine = false;
    let rafId = null;
    let lastTs = null;

    function computePhysics() {
      const alphaRad = (alphaDeg * Math.PI) / 180;
      const cosA = Math.cos(alphaRad);
      const sinA = Math.sin(alphaRad);
      const rM = lengthM * sinA;
      const omega = Math.sqrt(g / (lengthM * cosA));
      const vMs = rM * omega;
      const tOverMg = 1 / cosA;
      return { alphaRad, cosA, sinA, rM, omega, vMs, tOverMg };
    }

    function updateReadouts() {
      const phys = computePhysics();
      if (alphaLbl) alphaLbl.textContent = `${alphaDeg}°`;
      if (lenLbl) lenLbl.textContent = `${lengthM.toFixed(2)} m`;
      if (valAlpha) valAlpha.textContent = `${alphaDeg.toFixed(1)}°`;
      if (valR) valR.textContent = `${phys.rM.toFixed(3)} m`;
      if (valOmega) valOmega.textContent = `${phys.omega.toFixed(2)} rad/s`;
      if (valV) valV.textContent = `${phys.vMs.toFixed(2)} m/s`;
      if (valTmg) valTmg.textContent = `${phys.tOverMg.toFixed(3)}`;
      if (statusEl) {
        statusEl.textContent = `Mouvement circulaire uniforme • α = ${alphaDeg}° • ω = ${phys.omega.toFixed(2)} rad/s`;
      }
    }

    function renderFrame(ts) {
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;

      const phys = computePhysics();
      if (playing) {
        const visualOmega = Math.min(7.5, phys.omega * 0.85);
        phi += visualOmega * dt;
      }

      const pxPerM = 95;
      const cordPx = Math.min(165, lengthM * pxPerM);
      const circleY = pivotY + cordPx * phys.cosA;
      const rxPx = Math.max(18, Math.min(115, cordPx * phys.sinA));
      const ryPx = Math.max(7, rxPx * 0.28);

      const mx = pivotX + rxPx * Math.cos(phi);
      const my = circleY + ryPx * Math.sin(phi);

      if (orbitEl) {
        orbitEl.setAttribute("cy", circleY.toFixed(1));
        orbitEl.setAttribute("rx", rxPx.toFixed(1));
        orbitEl.setAttribute("ry", ryPx.toFixed(1));
      }
      if (radiusLine) {
        radiusLine.setAttribute("y1", circleY.toFixed(1));
        radiusLine.setAttribute("x2", mx.toFixed(1));
        radiusLine.setAttribute("y2", my.toFixed(1));
      }
      if (cordEl) {
        cordEl.setAttribute("x2", mx.toFixed(1));
        cordEl.setAttribute("y2", my.toFixed(1));
      }
      if (massEl) {
        massEl.setAttribute("cx", mx.toFixed(1));
        massEl.setAttribute("cy", my.toFixed(1));
      }
      if (lblM) {
        lblM.setAttribute("x", (mx + 10).toFixed(1));
        lblM.setAttribute("y", (my - 5).toFixed(1));
      }

      const pLen = 40;
      const pxEnd = mx;
      const pyEnd = my + pLen;
      if (vecP) {
        vecP.setAttribute("x1", mx.toFixed(1));
        vecP.setAttribute("y1", my.toFixed(1));
        vecP.setAttribute("x2", pxEnd.toFixed(1));
        vecP.setAttribute("y2", pyEnd.toFixed(1));
      }
      if (arrP) {
        arrP.setAttribute("points", `${pxEnd.toFixed(1)},${(pyEnd + 5).toFixed(1)} ${(pxEnd - 4.5).toFixed(1)},${(pyEnd - 4).toFixed(1)} ${(pxEnd + 4.5).toFixed(1)},${(pyEnd - 4).toFixed(1)}`);
      }
      if (lblP) {
        lblP.setAttribute("x", (pxEnd + 7).toFixed(1));
        lblP.setAttribute("y", (pyEnd + 2).toFixed(1));
      }

      const dxCord = pivotX - mx;
      const dyCord = pivotY - my;
      const distCord = Math.hypot(dxCord, dyCord) || 1;
      const tLen = Math.min(64, 40 * phys.tOverMg);
      const txEnd = mx + (dxCord / distCord) * tLen;
      const tyEnd = my + (dyCord / distCord) * tLen;
      if (vecT) {
        vecT.setAttribute("x1", mx.toFixed(1));
        vecT.setAttribute("y1", my.toFixed(1));
        vecT.setAttribute("x2", txEnd.toFixed(1));
        vecT.setAttribute("y2", tyEnd.toFixed(1));
      }
      if (arrT) {
        const angT = Math.atan2(tyEnd - my, txEnd - mx);
        const tipX = txEnd + Math.cos(angT) * 5;
        const tipY = tyEnd + Math.sin(angT) * 5;
        const b1x = txEnd + Math.cos(angT + 2.5) * 6;
        const b1y = tyEnd + Math.sin(angT + 2.5) * 6;
        const b2x = txEnd + Math.cos(angT - 2.5) * 6;
        const b2y = tyEnd + Math.sin(angT - 2.5) * 6;
        arrT.setAttribute("points", `${tipX.toFixed(1)},${tipY.toFixed(1)} ${b1x.toFixed(1)},${b1y.toFixed(1)} ${b2x.toFixed(1)},${b2y.toFixed(1)}`);
      }
      if (lblT) {
        lblT.setAttribute("x", (txEnd + 7).toFixed(1));
        lblT.setAttribute("y", (tyEnd - 2).toFixed(1));
      }

      const tangX = -rxPx * Math.sin(phi);
      const tangY = ryPx * Math.cos(phi);
      const tangMag = Math.hypot(tangX, tangY) || 1;
      const vLen = Math.min(48, 22 + phys.vMs * 6);
      const vxEnd = mx + (tangX / tangMag) * vLen;
      const vyEnd = my + (tangY / tangMag) * vLen;
      if (vecV) {
        vecV.setAttribute("x1", mx.toFixed(1));
        vecV.setAttribute("y1", my.toFixed(1));
        vecV.setAttribute("x2", vxEnd.toFixed(1));
        vecV.setAttribute("y2", vyEnd.toFixed(1));
      }
      if (arrV) {
        const angV = Math.atan2(vyEnd - my, vxEnd - mx);
        const tipVX = vxEnd + Math.cos(angV) * 5;
        const tipVY = vyEnd + Math.sin(angV) * 5;
        const v1x = vxEnd + Math.cos(angV + 2.5) * 6;
        const v1y = vyEnd + Math.sin(angV + 2.5) * 6;
        const v2x = vxEnd + Math.cos(angV - 2.5) * 6;
        const v2y = vyEnd + Math.sin(angV - 2.5) * 6;
        arrV.setAttribute("points", `${tipVX.toFixed(1)},${tipVY.toFixed(1)} ${v1x.toFixed(1)},${v1y.toFixed(1)} ${v2x.toFixed(1)},${v2y.toFixed(1)}`);
      }
      if (lblV) {
        lblV.setAttribute("x", (vxEnd + 6).toFixed(1));
        lblV.setAttribute("y", (vyEnd - 4).toFixed(1));
      }

      const radX = pivotX - mx;
      const radY = circleY - my;
      const radMag = Math.hypot(radX, radY) || 1;
      const aLen = Math.min(46, 20 + phys.sinA * 32);
      const axEnd = mx + (radX / radMag) * aLen;
      const ayEnd = my + (radY / radMag) * aLen;
      if (vecA) {
        vecA.setAttribute("x1", mx.toFixed(1));
        vecA.setAttribute("y1", my.toFixed(1));
        vecA.setAttribute("x2", axEnd.toFixed(1));
        vecA.setAttribute("y2", ayEnd.toFixed(1));
      }
      if (arrA) {
        const angA = Math.atan2(ayEnd - my, axEnd - mx);
        const tipAX = axEnd + Math.cos(angA) * 5;
        const tipAY = ayEnd + Math.sin(angA) * 5;
        const a1x = axEnd + Math.cos(angA + 2.5) * 6;
        const a1y = ayEnd + Math.sin(angA + 2.5) * 6;
        const a2x = axEnd + Math.cos(angA - 2.5) * 6;
        const a2y = ayEnd + Math.sin(angA - 2.5) * 6;
        arrA.setAttribute("points", `${tipAX.toFixed(1)},${tipAY.toFixed(1)} ${a1x.toFixed(1)},${a1y.toFixed(1)} ${a2x.toFixed(1)},${a2y.toFixed(1)}`);
      }
      if (lblA) {
        lblA.setAttribute("x", (axEnd - 4).toFixed(1));
        lblA.setAttribute("y", (ayEnd + 13).toFixed(1));
      }

      rafId = requestAnimationFrame(renderFrame);
    }

    if (alphaSlider) {
      alphaSlider.addEventListener("input", () => {
        alphaDeg = parseFloat(alphaSlider.value);
        updateReadouts();
      });
    }
    if (lenSlider) {
      lenSlider.addEventListener("input", () => {
        lengthM = parseFloat(lenSlider.value);
        updateReadouts();
      });
    }
    if (playBtn) {
      playBtn.addEventListener("click", () => {
        playing = !playing;
        playBtn.textContent = playing ? "⏸ Pause / Lecture" : "▶ Lecture / Pause";
      });
    }
    if (forcesBtn) {
      forcesBtn.addEventListener("click", () => {
        showKine = false;
        forcesBtn.classList.add("active");
        if (kineBtn) kineBtn.classList.remove("active");
        if (forcesGroup) forcesGroup.style.display = "";
        if (kineGroup) kineGroup.style.display = "none";
      });
    }
    if (kineBtn) {
      kineBtn.addEventListener("click", () => {
        showKine = true;
        kineBtn.classList.add("active");
        if (forcesBtn) forcesBtn.classList.remove("active");
        if (forcesGroup) forcesGroup.style.display = "none";
        if (kineGroup) kineGroup.style.display = "";
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        alphaDeg = 30;
        lengthM = 1.0;
        phi = 0;
        playing = true;
        if (alphaSlider) alphaSlider.value = "30";
        if (lenSlider) lenSlider.value = "1.00";
        if (playBtn) playBtn.textContent = "⏸ Pause / Lecture";
        updateReadouts();
      });
    }

    updateReadouts();
    rafId = requestAnimationFrame(renderFrame);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }

  function svgJouleGayLussac() {
    return `
      <div class="tm-figure-card">
        <svg viewBox="0 0 760 155" class="tm-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Détente de Joule-Gay-Lussac dans le vide">
          <rect x="65" y="24" width="630" height="104" rx="12" fill="rgba(15,23,42,0.88)" stroke="${PALETTE.amber}" stroke-width="2.4"/>
          <text x="380" y="17" text-anchor="middle" fill="${PALETTE.amber}" font-weight="800" font-size="10.5">Enceinte adiabatique &amp; rigide (Q = 0, W = 0)</text>

          <rect x="85" y="40" width="245" height="72" rx="8" fill="rgba(56,189,248,0.18)" stroke="${PALETTE.blue}" stroke-width="1.6"/>
          <text x="207" y="72" text-anchor="middle" fill="#ffffff" font-weight="800" font-size="11.5">Gaz Parfait (Pi, Vi, Ti)</text>
          <text x="207" y="92" text-anchor="middle" fill="#7dd3fc" font-size="10">Détente libre vers le vide</text>

          <line x1="365" y1="36" x2="365" y2="116" stroke="#f8fafc" stroke-width="3" stroke-dasharray="6,4"/>
          <text x="365" y="143" text-anchor="middle" fill="#f8fafc" font-size="9.5" font-weight="700">Robinet ouvert</text>

          <rect x="405" y="40" width="270" height="72" rx="8" fill="rgba(30,41,59,0.5)" stroke="#64748b" stroke-dasharray="4,3"/>
          <text x="540" y="72" text-anchor="middle" fill="#cbd5e1" font-weight="800" font-size="11">Vide (V2)</text>
          <text x="540" y="92" text-anchor="middle" fill="${PALETTE.green}" font-weight="800" font-size="10.5">ΔU = 0  ⇒  Gaz Parfait : ΔT = 0</text>
        </svg>
        <div class="tm-fig-caption">SCHÉMA (PARTIE 3) : Détente de Joule-Gay-Lussac (détente libre dans le vide).</div>
      </div>
    `;
  }

  function svgBasePolaire() {
    return `
      <div class="tm-figure-card">
        <svg viewBox="0 0 760 175" class="tm-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Base polaire locale (ur, uθ) et coordonnées">
          <line x1="80" y1="145" x2="360" y2="145" stroke="${PALETTE.bond}" stroke-width="2"/>
          <line x1="80" y1="155" x2="80" y2="22" stroke="${PALETTE.bond}" stroke-width="2"/>
          <text x="368" y="149" fill="${PALETTE.text}" font-weight="800" font-size="11">x</text>
          <text x="66" y="28" fill="${PALETTE.text}" font-weight="800" font-size="11">y</text>
          <text x="64" y="156" fill="${PALETTE.text}" font-weight="800" font-size="11">O</text>

          <path d="M135,145 A55,55 0 0,0 124,110" fill="none" stroke="${PALETTE.green}" stroke-width="2"/>
          <text x="145" y="133" fill="${PALETTE.green}" font-weight="800" font-size="11">θ</text>

          <line x1="80" y1="145" x2="235" y2="62" stroke="${PALETTE.bond}" stroke-width="2.2"/>
          <text x="150" y="96" fill="#e2e8f0" font-weight="800" font-size="11">r</text>

          <path d="M235,62 A180,180 0 0,1 275,120" fill="none" stroke="#94a3b8" stroke-dasharray="4,4"/>

          <line x1="235" y1="62" x2="292" y2="31" stroke="${PALETTE.red}" stroke-width="2.5"/>
          <polygon points="296,29 285,30 290,39" fill="${PALETTE.red}"/>
          <text x="302" y="34" fill="${PALETTE.red}" font-weight="800" font-size="11">u_r</text>

          <line x1="235" y1="62" x2="204" y2="18" stroke="${PALETTE.blue}" stroke-width="2.5"/>
          <polygon points="201,14 200,25 209,19" fill="${PALETTE.blue}"/>
          <text x="182" y="20" fill="${PALETTE.blue}" font-weight="800" font-size="11">u_θ</text>

          <circle cx="235" cy="62" r="5" fill="#0f172a" stroke="#ffffff" stroke-width="2"/>
          <text x="246" y="76" fill="#ffffff" font-weight="800" font-size="11">M(r, θ)</text>

          <rect x="405" y="24" width="335" height="128" rx="10" fill="rgba(30,41,59,0.78)" stroke="${PALETTE.blue}" stroke-width="1.5"/>
          <text x="572" y="45" text-anchor="middle" fill="${PALETTE.blue}" font-weight="800" font-size="11">Cinématique Polaire &amp; Circulaire</text>
          <text x="420" y="67" fill="${PALETTE.text}" font-size="10">• v(M) = ṙ·u_r + rθ̇·u_θ</text>
          <text x="420" y="86" fill="${PALETTE.text}" font-size="10">• a(M) = (r̈ − rθ̇²)·u_r + (rθ̈ + 2ṙθ̇)·u_θ</text>
          <text x="420" y="106" fill="${PALETTE.teal}" font-weight="700" font-size="10">• Circulaire (r = R) : v = Rω·u_θ</text>
          <text x="420" y="125" fill="${PALETTE.amber}" font-weight="700" font-size="10">• Circulaire uniforme : a = −Rω²·u_r</text>
          <text x="420" y="143" fill="#cbd5e1" font-size="9.5">• du_r/dt = θ̇·u_θ  |  du_θ/dt = −θ̇·u_r</text>
        </svg>
        <div class="tm-fig-caption">SCHÉMA (MÉCANIQUE — PARTIE 1) : Base locale mobile (u_r, u_θ) et relations cinématiques.</div>
      </div>
    `;
  }

  function svgPenduleConique() {
    return `
      <div class="tm-figure-card">
        <svg viewBox="0 0 760 180" class="tm-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schéma géométrique et bilan des forces du pendule conique">
          <line x1="185" y1="18" x2="185" y2="165" stroke="#94a3b8" stroke-dasharray="4,4" stroke-width="1.6"/>
          <text x="194" y="28" fill="#cbd5e1" font-weight="800" font-size="11">z</text>
          <circle cx="185" cy="24" r="4.5" fill="#ffffff"/>
          <text x="168" y="22" fill="#ffffff" font-weight="800" font-size="11">O</text>

          <path d="M185,54 A30,30 0 0,0 198,50" fill="none" stroke="${PALETTE.green}" stroke-width="2"/>
          <text x="193" y="48" fill="${PALETTE.green}" font-weight="800" font-size="10.5">α</text>

          <line x1="185" y1="24" x2="245" y2="108" stroke="#e2e8f0" stroke-width="2.4"/>
          <text x="224" y="64" fill="#e2e8f0" font-weight="800" font-size="11">l</text>

          <line x1="185" y1="108" x2="245" y2="108" stroke="${PALETTE.teal}" stroke-dasharray="3,3" stroke-width="1.5"/>
          <ellipse cx="185" cy="108" rx="60" ry="14" fill="none" stroke="#94a3b8" stroke-dasharray="4,3"/>
          <text x="215" y="102" text-anchor="middle" fill="${PALETTE.teal}" font-weight="700" font-size="9.5">r = l·sin α</text>

          <line x1="245" y1="108" x2="212" y2="62" stroke="${PALETTE.blue}" stroke-width="2.6"/>
          <polygon points="210,59 211,70 219,64" fill="${PALETTE.blue}"/>
          <text x="232" y="84" fill="${PALETTE.blue}" font-weight="800" font-size="11">T</text>

          <line x1="245" y1="108" x2="245" y2="156" stroke="${PALETTE.red}" stroke-width="2.6"/>
          <polygon points="245,160 240,150 250,150" fill="${PALETTE.red}"/>
          <text x="255" y="148" fill="${PALETTE.red}" font-weight="800" font-size="10.5">P = −mg·e_z</text>

          <circle cx="245" cy="108" r="7" fill="${PALETTE.green}" stroke="#0f172a" stroke-width="1.5"/>
          <text x="257" y="112" fill="#ffffff" font-weight="800" font-size="11">M(m)</text>

          <rect x="345" y="24" width="395" height="132" rx="10" fill="rgba(30,41,59,0.78)" stroke="${PALETTE.teal}" stroke-width="1.5"/>
          <text x="542" y="45" text-anchor="middle" fill="${PALETTE.teal}" font-weight="800" font-size="11">Examen Nador (15 Janvier 2025) — Pendule Conique</text>
          <text x="360" y="67" fill="${PALETTE.text}" font-size="10">• OM = (l sin α)e_r − (l cos α)e_z</text>
          <text x="360" y="86" fill="${PALETTE.text}" font-size="10">• Sur e_r : mlω² sin α = T sin α  ⇒  T = mlω²</text>
          <text x="360" y="105" fill="${PALETTE.text}" font-size="10">• Sur e_z : T cos α − mg = 0  ⇒  T = mg / cos α</text>
          <text x="360" y="126" fill="${PALETTE.amber}" font-weight="800" font-size="10.5">• Vitesse angulaire constante : ω = √(g / (l cos α))</text>
          <text x="360" y="145" fill="#cbd5e1" font-size="9.5">• Tension du fil : travail nul (T ⊥ v)</text>
        </svg>
        <div class="tm-fig-caption">SCHÉMA (MÉCANIQUE — PARTIE 2) : Pendule conique et projection du PFD.</div>
      </div>
    `;
  }

  // =========================================================================
  // INITIALISATION DES SIMULATIONS INTERACTIVES
  // =========================================================================
  function mountAdiabaticSimulation(container) {
    const simRoot = container.querySelector("#tm-sim-adiabatic");
    if (!simRoot) return;

    const slider = simRoot.querySelector("#tm-ad-slider");
    const sliderLbl = simRoot.querySelector("#tm-ad-slider-lbl");
    const valV = simRoot.querySelector("#tm-ad-val-v");
    const valP = simRoot.querySelector("#tm-ad-val-p");
    const valT = simRoot.querySelector("#tm-ad-val-t");
    const valPvg = simRoot.querySelector("#tm-ad-val-pvgamma");
    const statusText = simRoot.querySelector("#tm-ad-status-text");
    const gasBox = simRoot.querySelector("#tm-ad-gas-box");
    const pistonGroup = simRoot.querySelector("#tm-ad-piston-group");
    const arrowEl = simRoot.querySelector("#tm-ad-arrow");
    const particlesGroup = simRoot.querySelector("#tm-ad-particles");
    const isoCurve = simRoot.querySelector("#tm-ad-iso-curve");
    const adCurve = simRoot.querySelector("#tm-ad-curve");
    const adTrail = simRoot.querySelector("#tm-ad-trail");
    const adDot = simRoot.querySelector("#tm-ad-dot");
    const playBtn = simRoot.querySelector("#tm-ad-play");
    const compressBtn = simRoot.querySelector("#tm-ad-compress");
    const resetBtn = simRoot.querySelector("#tm-ad-reset");

    const gamma = 5 / 3;
    const bottomY = 216;
    const maxChamberHeight = 148; // pour V = 1.0 => y_piston = 216 - 148 = 68

    function vToSvgX(v) {
      return 42 + (v / 1.12) * 353;
    }
    function pToSvgY(p) {
      const clampedP = Math.min(p, 6.4);
      return 195 - (clampedP / 6.0) * 171;
    }

    // Construire courbes PV = 1 et PV^γ = 1
    let isoPts = [];
    let adPts = [];
    for (let v = 0.34; v <= 1.15; v += 0.015) {
      const pIso = 1 / v;
      const pAd = Math.pow(v, -gamma);
      const sx = vToSvgX(v).toFixed(1);
      if (pIso <= 6.2) {
        isoPts.push(`${sx},${pToSvgY(pIso).toFixed(1)}`);
      }
      if (pAd <= 6.2) {
        adPts.push(`${sx},${pToSvgY(pAd).toFixed(1)}`);
      }
    }
    if (isoCurve) isoCurve.setAttribute("d", "M " + isoPts.join(" L "));
    if (adCurve) adCurve.setAttribute("d", "M " + adPts.join(" L "));

    // Particules du gaz
    const numParticles = 34;
    const particles = [];
    if (particlesGroup) {
      particlesGroup.innerHTML = "";
      for (let i = 0; i < numParticles; i++) {
        const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        circle.setAttribute("r", "2.6");
        circle.setAttribute("fill", "#fef08a");
        circle.setAttribute("opacity", "0.9");
        particlesGroup.appendChild(circle);
        particles.push({
          el: circle,
          rx: 0.12 + ((i * 37) % 76) / 100,
          ry: 0.12 + ((i * 53) % 76) / 100,
          vx: ((i % 2 === 0 ? 1 : -1) * (0.45 + (i % 5) * 0.14)),
          vy: ((i % 3 === 0 ? -1 : 1) * (0.45 + (i % 4) * 0.16))
        });
      }
    }

    let currentV = 1.0;
    let prevV = 1.0;
    let targetV = null;
    let playing = false;
    let playDir = -1;
    let rafId = null;
    let lastTs = null;

    function updateReadoutAndPiston(v) {
      const p = Math.pow(v, -gamma);
      const t = Math.pow(v, 1 - gamma);
      const pvg = p * Math.pow(v, gamma);

      const chamberH = Math.max(24, Math.min(182, v * maxChamberHeight));
      const pistonY = bottomY - chamberH;

      if (gasBox) {
        gasBox.setAttribute("y", pistonY.toFixed(1));
        gasBox.setAttribute("height", chamberH.toFixed(1));
        // Couleur du gaz : bleu froid -> orangé/chaud quand T augmente
        const heatRatio = Math.max(0, Math.min(1, (t - 1) / 1.2));
        const r = Math.round(24 + heatRatio * 145);
        const g = Math.round(62 - heatRatio * 14);
        const b = Math.round(108 - heatRatio * 74);
        gasBox.setAttribute("fill", `rgba(${r}, ${g}, ${b}, 0.88)`);
      }

      if (pistonGroup) {
        const deltaY = pistonY - 68;
        pistonGroup.setAttribute("transform", `translate(0, ${deltaY.toFixed(1)})`);
      }

      if (arrowEl) {
        if (v < prevV - 0.001) {
          arrowEl.setAttribute("d", "M130,22 L130,44 M124,38 L130,45 L136,38");
          arrowEl.setAttribute("stroke", "#f87171");
        } else if (v > prevV + 0.001) {
          arrowEl.setAttribute("d", "M130,45 L130,23 M124,29 L130,22 L136,29");
          arrowEl.setAttribute("stroke", "#38bdf8");
        } else {
          arrowEl.setAttribute("d", "M130,22 L130,44 M124,38 L130,45 L136,38");
          arrowEl.setAttribute("stroke", "#fbbf24");
        }
      }

      if (statusText) {
        if (v < 0.985) {
          if (v <= 0.37) {
            statusText.textContent = "T reste élevée • aucune chaleur ne s'échappe (Q = 0)";
            statusText.style.color = "#fb923c";
          } else {
            statusText.textContent = "Q = 0 • le gaz chauffe (compression)";
            statusText.style.color = "#fbbf24";
          }
        } else if (v > 1.015) {
          statusText.textContent = "Q = 0 • le gaz refroidit (détente)";
          statusText.style.color = "#7dd3fc";
        } else {
          statusText.textContent = "Q = 0 • isolation active (V ≈ 1.000)";
          statusText.style.color = "#99f6e4";
        }
      }

      if (valV) valV.textContent = v.toFixed(3);
      if (valP) valP.textContent = p.toFixed(3);
      if (valT) valT.textContent = t.toFixed(3);
      if (valPvg) valPvg.textContent = pvg.toFixed(3);
      if (sliderLbl) sliderLbl.textContent = v.toFixed(2);

      // Mise à jour du tracé et du point sur le graphique P-V
      const startX = vToSvgX(1.0);
      const startY = pToSvgY(1.0);
      const curX = vToSvgX(v);
      const curY = pToSvgY(p);

      let trailPts = [];
      const steps = 40;
      for (let i = 0; i <= steps; i++) {
        const vv = 1.0 + ((v - 1.0) * i) / steps;
        const pp = Math.pow(vv, -gamma);
        if (pp <= 6.2) {
          trailPts.push(`${vToSvgX(vv).toFixed(1)},${pToSvgY(pp).toFixed(1)}`);
        }
      }
      if (adTrail) {
        adTrail.setAttribute("d", trailPts.length > 1 ? "M " + trailPts.join(" L ") : `M ${startX.toFixed(1)},${startY.toFixed(1)}`);
      }
      if (adDot) {
        adDot.setAttribute("cx", curX.toFixed(1));
        adDot.setAttribute("cy", curY.toFixed(1));
      }

      prevV = v;
    }

    // Initialize concrete pixel coordinates for realistic piston & wall bounces
    const adSimPts = [];
    if (particlesGroup) {
      particlesGroup.innerHTML = "";
      for (let i = 0; i < numParticles; i++) {
        const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        circle.setAttribute("r", "2.8");
        circle.setAttribute("fill", "#fef08a");
        circle.setAttribute("stroke", "#f59e0b");
        circle.setAttribute("stroke-width", "0.6");
        particlesGroup.appendChild(circle);
        const initX = 82 + ((i * 23) % 94);
        const initY = 86 + ((i * 31) % 120);
        const angle = (i * 1.17) % (Math.PI * 2);
        const baseSpd = 68 + (i % 6) * 14;
        adSimPts.push({
          el: circle,
          x: initX,
          y: initY,
          vx: Math.cos(angle) * baseSpd,
          vy: Math.sin(angle) * baseSpd
        });
      }
    }

    function stepParticles(dt, v) {
      const chamberH = Math.max(24, Math.min(182, v * maxChamberHeight));
      const pistonY = bottomY - chamberH;
      const pistonBottomY = pistonY + 11;
      // Piston velocity in px/s (positive when moving down = compression, negative when going up = expansion)
      const pistonVy = ((currentV - prevV) / Math.max(0.004, dt)) * maxChamberHeight;

      const t = Math.pow(v, 1 - gamma);
      const speedFactor = Math.sqrt(Math.max(0.45, t)) * (v < 0.985 ? 1.25 : 0.85);

      const leftBound = 79;
      const rightBound = 181;
      const topBound = pistonBottomY + 2.5;
      const botBound = bottomY - 2.5;

      adSimPts.forEach(pt => {
        pt.x += pt.vx * speedFactor * dt;
        pt.y += pt.vy * speedFactor * dt;

        // Normalize speed smoothly around thermal kinetic energy
        const spd = Math.hypot(pt.vx, pt.vy) || 1;
        const targetSpd = (72 + (spd % 35)) * speedFactor;
        pt.vx = (pt.vx / spd) * targetSpd;
        pt.vy = (pt.vy / spd) * targetSpd;

        if (pt.x < leftBound) {
          pt.x = leftBound;
          pt.vx = Math.abs(pt.vx);
        } else if (pt.x > rightBound) {
          pt.x = rightBound;
          pt.vx = -Math.abs(pt.vx);
        }

        if (pt.y > botBound) {
          pt.y = botBound;
          pt.vy = -Math.abs(pt.vy);
        }

        // Elastic-like reflection with moving piston face
        if (pt.y < topBound) {
          pt.y = topBound;
          // If piston moves down (pistonVy > 0), particles gain extra downward/bouncing momentum
          const extraKick = pistonVy > 0 ? pistonVy * 0.45 : pistonVy * 0.25;
          pt.vy = Math.abs(pt.vy) + Math.max(12, extraKick);
        }

        // Keep strictly inside chamber even on rapid piston motion
        if (pt.y < pistonBottomY + 1.5) {
          pt.y = Math.min(botBound, pistonBottomY + 2.0);
        }

        pt.el.setAttribute("cx", pt.x.toFixed(1));
        pt.el.setAttribute("cy", pt.y.toFixed(1));
        if (v < 0.97) {
          pt.el.setAttribute("fill", "#fde047");
          pt.el.setAttribute("stroke", "#ef4444");
        } else if (v > 1.02) {
          pt.el.setAttribute("fill", "#bae6fd");
          pt.el.setAttribute("stroke", "#38bdf8");
        } else {
          pt.el.setAttribute("fill", "#fef08a");
          pt.el.setAttribute("stroke", "#f59e0b");
        }
      });
    }

    function animate(ts) {
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;

      if (targetV !== null) {
        const diff = targetV - currentV;
        if (Math.abs(diff) < 0.003) {
          currentV = targetV;
          targetV = null;
        } else {
          currentV += diff * Math.min(1, dt * 5.5);
        }
        if (slider) slider.value = currentV.toFixed(3);
      } else if (playing) {
        currentV += playDir * dt * 0.24;
        if (currentV <= 0.35) {
          currentV = 0.35;
          playDir = 1;
        } else if (currentV >= 1.0) {
          currentV = 1.0;
          playDir = -1;
        }
        if (slider) slider.value = currentV.toFixed(3);
      }

      updateReadoutAndPiston(currentV);
      stepParticles(dt, currentV);
      rafId = requestAnimationFrame(animate);
    }

    if (slider) {
      slider.addEventListener("input", () => {
        targetV = null;
        playing = false;
        currentV = parseFloat(slider.value);
        updateReadoutAndPiston(currentV);
      });
    }

    if (playBtn) {
      playBtn.addEventListener("click", () => {
        targetV = null;
        playing = !playing;
        playBtn.textContent = playing ? "⏸ Pause" : "▶ Lecture / Pause";
      });
    }

    if (compressBtn) {
      compressBtn.addEventListener("click", () => {
        playing = false;
        if (playBtn) playBtn.textContent = "▶ Lecture / Pause";
        targetV = 0.35;
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        playing = false;
        if (playBtn) playBtn.textContent = "▶ Lecture / Pause";
        targetV = 1.0;
      });
    }

    updateReadoutAndPiston(1.0);
    stepParticles(0.016, 1.0);
    rafId = requestAnimationFrame(animate);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }

  function mountCarnotSimulation(container) {
    const simRoot = container.querySelector("#tm-sim-carnot");
    if (!simRoot) return;

    const stepsPanel = simRoot.querySelector("#tm-cn-steps-panel");
    const areaPanel = simRoot.querySelector("#tm-cn-area-panel");
    const areaBtn = simRoot.querySelector("#tm-cn-area-mode");
    const playBtn = simRoot.querySelector("#tm-cn-play");
    const stepBtns = simRoot.querySelectorAll(".tm-cn-step-btn");

    const tempLabel = simRoot.querySelector("#tm-cn-temp-label");
    const gasAction = simRoot.querySelector("#tm-cn-gas-action");
    const gasRect = simRoot.querySelector("#tm-cn-gas-rect");
    const pistonPlate = simRoot.querySelector("#tm-cn-piston-plate");
    const pistonRod = simRoot.querySelector("#tm-cn-piston-rod");
    const sourceBox = simRoot.querySelector("#tm-cn-source-box");
    const sourceText = simRoot.querySelector("#tm-cn-source-text");
    const flamesGroup = simRoot.querySelector("#tm-cn-flames-group");
    const stepTitle = simRoot.querySelector("#tm-cn-step-title");
    const stepDesc = simRoot.querySelector("#tm-cn-step-desc");
    const activeDot = simRoot.querySelector("#tm-cn-active-dot");
    const particlesGroup = simRoot.querySelector("#tm-cn-particles");

    const STEP_META = {
      1: {
        title: "1 → 2 Détente isotherme",
        desc: "contact avec la source chaude • T reste à 600 K • chaleur absorbée",
        temp: "T = 600 K",
        action: "le gaz fournit un travail (détente)",
        sourceLabel: "CHAUD 600 K",
        sourceStroke: "#f87171",
        sourceFill: "rgba(248,113,113,0.22)",
        sourceTextFill: "#fca5a5",
        gasFill: "rgba(248,113,113,0.28)",
        hasFlames: true,
        pistonY: 96,
        dotX: 154,
        dotY: 114
      },
      2: {
        title: "2 → 3 Détente adiabatique",
        desc: "parois isolées • Q = 0 • le gaz refroidit 600 → 300 K",
        temp: "T = 300 K",
        action: "détente adiabatique (isolée)",
        sourceLabel: "ISOLÉ",
        sourceStroke: "#94a3b8",
        sourceFill: "rgba(100,116,139,0.25)",
        sourceTextFill: "#e2e8f0",
        gasFill: "rgba(56,189,248,0.22)",
        hasFlames: false,
        pistonY: 74,
        dotX: 266,
        dotY: 174
      },
      3: {
        title: "3 → 4 Compression isotherme",
        desc: "contact avec la source froide • T reste à 300 K • chaleur cédée",
        temp: "T = 300 K",
        action: "compression sur source froide",
        sourceLabel: "FROID 300 K",
        sourceStroke: "#38bdf8",
        sourceFill: "rgba(56,189,248,0.22)",
        sourceTextFill: "#7dd3fc",
        gasFill: "rgba(56,189,248,0.25)",
        hasFlames: false,
        pistonY: 124,
        dotX: 134,
        dotY: 144
      },
      4: {
        title: "4 → 1 Compression adiabatique",
        desc: "parois isolées • Q = 0 • le gaz chauffe 300 → 600 K",
        temp: "T = 600 K",
        action: "compression adiabatique (isolée)",
        sourceLabel: "ISOLÉ",
        sourceStroke: "#94a3b8",
        sourceFill: "rgba(100,116,139,0.25)",
        sourceTextFill: "#e2e8f0",
        gasFill: "rgba(251,113,133,0.25)",
        hasFlames: false,
        pistonY: 142,
        dotX: 68,
        dotY: 42
      }
    };

    const cnParticles = [];
    if (particlesGroup) {
      particlesGroup.innerHTML = "";
      for (let i = 0; i < 28; i++) {
        const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        c.setAttribute("r", "2.6");
        c.setAttribute("fill", "#7dd3fc");
        particlesGroup.appendChild(c);
        const ang = (i * 1.31) % (Math.PI * 2);
        const spd = 55 + (i % 5) * 14;
        cnParticles.push({
          el: c,
          x: 56 + ((i * 29) % 108),
          y: 120 + ((i * 19) % 58),
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd
        });
      }
    }

    let currentStep = 2;
    let animatedPistonY = 78;
    let animatedDotX = 266;
    let animatedDotY = 174;
    let isAreaView = false;
    let autoPlay = false;
    let autoTimer = null;
    let rafId = null;
    let lastCnTs = null;

    function applyStep(stepNum) {
      currentStep = stepNum;
      const meta = STEP_META[stepNum] || STEP_META[2];

      stepBtns.forEach(btn => {
        btn.classList.toggle("active", !isAreaView && Number(btn.dataset.step) === stepNum);
      });

      if (tempLabel) tempLabel.textContent = meta.temp;
      if (gasAction) gasAction.textContent = meta.action;
      if (stepTitle) stepTitle.textContent = meta.title;
      if (stepDesc) stepDesc.textContent = meta.desc;

      if (sourceText) {
        sourceText.textContent = meta.sourceLabel;
        sourceText.setAttribute("fill", meta.sourceTextFill);
      }
      if (sourceBox) {
        sourceBox.setAttribute("stroke", meta.sourceStroke);
        sourceBox.setAttribute("fill", meta.sourceFill);
      }
      if (flamesGroup) {
        flamesGroup.setAttribute("opacity", meta.hasFlames ? "1" : "0");
      }
      if (gasRect) {
        gasRect.setAttribute("fill", meta.gasFill);
      }
    }

    function tickParticles(ts) {
      if (!lastCnTs) lastCnTs = ts;
      const dt = Math.min(0.05, (ts - lastCnTs) / 1000);
      lastCnTs = ts;

      const meta = STEP_META[currentStep] || STEP_META[2];
      animatedPistonY += (meta.pistonY - animatedPistonY) * Math.min(1, dt * 6);
      animatedDotX += (meta.dotX - animatedDotX) * Math.min(1, dt * 6);
      animatedDotY += (meta.dotY - animatedDotY) * Math.min(1, dt * 6);

      const chamberTop = animatedPistonY + 10;
      const chamberH = Math.max(24, 188 - chamberTop);
      if (pistonPlate) pistonPlate.setAttribute("y", animatedPistonY.toFixed(1));
      if (pistonRod) {
        pistonRod.setAttribute("y", Math.max(14, animatedPistonY - 76).toFixed(1));
        pistonRod.setAttribute("height", "76");
      }
      if (gasRect) {
        gasRect.setAttribute("y", chamberTop.toFixed(1));
        gasRect.setAttribute("height", chamberH.toFixed(1));
      }
      if (activeDot) {
        activeDot.setAttribute("cx", animatedDotX.toFixed(1));
        activeDot.setAttribute("cy", animatedDotY.toFixed(1));
      }

      // Flicker flames when CHAUD 600 K is active
      if (flamesGroup && meta.hasFlames) {
        const flicker = 0.9 + 0.16 * Math.sin(ts * 0.018);
        flamesGroup.setAttribute("transform", `translate(110, 224) scale(1, ${flicker.toFixed(2)}) translate(-110, -224)`);
      }

      const pTopBound = chamberTop + 2.5;
      const pBotBound = 185.5;
      const isHot = meta.temp.includes("600");
      const speedMult = isHot ? 1.45 : 0.78;

      cnParticles.forEach((p, idx) => {
        p.x += p.vx * speedMult * dt;
        p.y += p.vy * speedMult * dt;

        const curSpd = Math.hypot(p.vx, p.vy) || 1;
        const desiredSpd = (56 + (idx % 5) * 14) * speedMult;
        p.vx = (p.vx / curSpd) * desiredSpd;
        p.vy = (p.vy / curSpd) * desiredSpd;

        if (p.x < 53) { p.x = 53; p.vx = Math.abs(p.vx); }
        if (p.x > 167) { p.x = 167; p.vx = -Math.abs(p.vx); }
        if (p.y > pBotBound) { p.y = pBotBound; p.vy = -Math.abs(p.vy); }
        if (p.y < pTopBound) { p.y = Math.min(pBotBound, pTopBound + 1.5); p.vy = Math.abs(p.vy); }

        p.el.setAttribute("cx", p.x.toFixed(1));
        p.el.setAttribute("cy", p.y.toFixed(1));
        p.el.setAttribute("fill", isHot ? "#fb923c" : "#7dd3fc");
      });

      rafId = requestAnimationFrame(tickParticles);
    }

    function stopAuto() {
      autoPlay = false;
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
      if (playBtn) playBtn.textContent = "▶ Cycle Auto";
    }

    stepBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        stopAuto();
        isAreaView = false;
        if (stepsPanel) stepsPanel.style.display = "block";
        if (areaPanel) areaPanel.style.display = "none";
        if (areaBtn) areaBtn.classList.remove("active");
        applyStep(Number(btn.dataset.step));
      });
    });

    if (areaBtn) {
      areaBtn.addEventListener("click", () => {
        stopAuto();
        isAreaView = !isAreaView;
        areaBtn.classList.toggle("active", isAreaView);
        if (stepsPanel) stepsPanel.style.display = isAreaView ? "none" : "block";
        if (areaPanel) areaPanel.style.display = isAreaView ? "block" : "none";
        stepBtns.forEach(b => b.classList.remove("active"));
      });
    }

    if (playBtn) {
      playBtn.addEventListener("click", () => {
        if (autoPlay) {
          stopAuto();
          return;
        }
        isAreaView = false;
        if (stepsPanel) stepsPanel.style.display = "block";
        if (areaPanel) areaPanel.style.display = "none";
        if (areaBtn) areaBtn.classList.remove("active");

        autoPlay = true;
        playBtn.textContent = "⏸ Stop Auto";
        let idx = currentStep;
        applyStep(idx);
        autoTimer = setInterval(() => {
          idx = (idx % 4) + 1;
          applyStep(idx);
        }, 1700);
      });
    }

    applyStep(2);
    rafId = requestAnimationFrame(tickParticles);

    return () => {
      stopAuto();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }

  // Contenu complet de Thermodynamique (Parties 1 à 4) + Simulations intégrées
  function buildThermodynamiqueHTML() {
    return `
      <div class="tm-chapters-wrap" id="tm-thermo-chapters">
        <div class="tm-box">
          <h4>PLAN DU DOCUMENT — THERMODYNAMIQUE (OMAR BENAHMED BIOLOGISTE)</h4>
          <ol>
            <li><strong>PARTIE 1 :</strong> Thermométrie, Calorimétrie &amp; Outils Mathématiques</li>
            <li><strong>PARTIE 2 :</strong> Étude Cinétique du Gaz Parfait, Transformations, Simulation Adiabatique &amp; Travail</li>
            <li><strong>PARTIE 3 :</strong> Premier Principe de la Thermodynamique, Énergie Interne, Enthalpie &amp; Lois de Joule</li>
            <li><strong>PARTIE 4 :</strong> Second Principe de la Thermodynamique, Entropie, Simulation Cycle de Carnot &amp; Machines</li>
          </ol>
        </div>

        <section class="tm-section" id="tm-part-1">
          <h3>PARTIE 1 : Thermométrie, Calorimétrie &amp; Outils Mathématiques</h3>
          <h4>I. Résumé Détaillé du Cours (Partie 1)</h4>
          <ul>
            <li><strong>Thermodynamique classique :</strong> Étudie les propriétés macroscopiques des systèmes (solide, liquide, gaz) susceptibles d'échanger de l'énergie avec le milieu extérieur sous forme de chaleur (<code>Q</code>) ou de travail (<code>W</code>). <em>Étymologie :</em> Thermo = chaleur, Dynamique = puissance (grec).</li>
            <li><strong>Système thermodynamique :</strong> Portion de matière ou objet susceptible d'échanger de l'énergie ou de la matière avec le milieu extérieur.
              <ul>
                <li><strong>Système isolé :</strong> N'échange ni matière ni énergie avec le milieu extérieur.</li>
                <li><strong>Système fermé :</strong> Échange de l'énergie mais pas de matière.</li>
                <li><strong>Système ouvert :</strong> Échange à la fois de la matière et de l'énergie.</li>
              </ul>
            </li>
            <li><strong>Variables d'état :</strong> Paramètres physiques ou chimiques (<code>P, V, T, m, n</code>) permettant de caractériser l'état d'un système à un instant donné.</li>
            <li><strong>Phase d'un système :</strong> Structure homogène et stable possédant les mêmes propriétés physiques et chimiques en tous ses points.</li>
            <li><strong>État d'équilibre thermodynamique :</strong> Variables d'état constantes au cours du temps, exigeant trois conditions simultanées :
              <ol>
                <li><strong>Équilibre mécanique :</strong> Pression <code>P</code> uniforme et constante dans tout le système.</li>
                <li><strong>Équilibre thermique :</strong> Température <code>T</code> uniforme et constante.</li>
                <li><strong>Équilibre chimique :</strong> Composition chimique du système invariable.</li>
              </ol>
            </li>
          </ul>
          ${svgSystemesEquilibre()}

          <ul>
            <li><strong>Principe Zéro de la Thermodynamique :</strong> Deux corps mis en contact à des températures différentes atteignent une température unique d'équilibre <code>θₑ</code>, caractérisant l'équilibre thermique.</li>
            <li><strong>Thermomètre à colonne liquide (isobare, P = cste) :</strong> Repose sur <code>V = V₀(1 + αθ)</code> (<code>α</code> : coefficient de dilatation à pression constante) ; <code>(θ − 0)/(100 − 0) = (V − V₀)/(V₁₀₀ − V₀)</code>.</li>
            <li><strong>Thermomètre à gaz (isochore, V = cste) :</strong> Repose sur <code>P = P₀(1 + βθ)</code> (<code>β</code> : coefficient de variation de pression à volume constant) ; <code>(θ − 0)/(100 − 0) = (P − P₀)/(P₁₀₀ − P₀)</code> et <code>T = 273,15 + θ(°C)</code> (car <code>1/β ≈ 273,15</code> aux faibles pressions).</li>
            <li><strong>Calorimétrie et Transferts de Chaleur :</strong> Mesure des quantités de chaleur échangées à l'intérieur d'un dispositif isolé (calorimètre).
              <ul>
                <li><strong>Règle de conservation de la chaleur :</strong> Dans un calorimètre (milieu isolé), la somme des quantités de chaleur échangées est nulle : <code>∑ mᵢ cᵢ (θₑ − θᵢ) = 0 ⇒ θₑ = (∑ mᵢ cᵢ θᵢ) / (∑ mᵢ cᵢ)</code> (cas particulier <code>c₁ = c₂ : θₑ = (m₁θ₁ + m₂θ₂)/(m₁ + m₂)</code>).</li>
                <li><strong>Grandeurs calorimétriques :</strong> Capacité calorifique <code>C = mc</code> (en <code>J/K</code> ou <code>cal/°C</code>) ; chaleur massique <code>c = (1/m)(δQ/dT)</code> ; <code>1 cal = 4,184 J</code> ; chaleur latente de changement d'état <code>L₁→₂ = Q/m</code> (en <code>J/kg</code>).</li>
                <li><strong>Méthodes expérimentales :</strong> Méthode des mélanges, méthode de changement d'état, méthode électrique par effet Joule (<code>Q = R I² t</code>) et effet Peltier.</li>
              </ul>
            </li>
            <li><strong>Outils Mathématiques — DTE &amp; Coefficients Thermoélastiques :</strong>
              <ul>
                <li><strong>Différentielle Totale Exacte (DTE) :</strong> <code>df = A(x, y) dx + B(x, y) dy</code> est une DTE si et seulement si <code>(∂A/∂y)ₓ = (∂B/∂x)ᵧ</code> (Théorème de Schwarz).</li>
                <li><strong>Coefficients thermoélastiques d'un fluide :</strong> <code>α = (1/V)(∂V/∂T)ₚ</code> ; <code>β = (1/P)(∂P/∂T)ᵥ</code> ; <code>χₜ = −(1/V)(∂V/∂P)ₜ</code>.</li>
              </ul>
            </li>
          </ul>

          <div class="tm-box">
            <h4>II. Démonstrations Mathématiques Clés de la Partie 1</h4>
            <p><strong>Démonstration 1 — Relation entre les coefficients thermoélastiques (α = P · β · χₜ) :</strong><br/>
            Soit un fluide homogène d'équation d'état <code>g(P, V, T) = 0</code>. Sa différentielle totale s'écrit : <code>dg = (∂g/∂P)ᵥ,ₜ dP + (∂g/∂V)ₚ,ₜ dV + (∂g/∂T)ₚ,ᵥ dT = 0</code>. À volume constant (<code>dV = 0</code>) on tire : <code>(∂P/∂V)ₜ · (∂V/∂T)ₚ · (∂T/∂P)ᵥ = −1</code>. En remplaçant <code>(∂V/∂T)ₚ = αV</code>, <code>(∂T/∂P)ᵥ = 1/(βP)</code> et <code>(∂P/∂V)ₜ = −1/(χₜV)</code> : <code>(−1/(χₜV)) · (αV) · (1/(βP)) = −1 ⇒ −α/(χₜβP) = −1 ⇒ α = P · β · χₜ</code>.</p>
            <p><strong>Démonstration 2 — Relation entre les échelles Fahrenheit et Celsius &amp; Point de Croisement :</strong><br/>
            Sur l'échelle Fahrenheit, la fusion de la glace vaut <code>32°F (0°C)</code> et l'ébullition de l'eau vaut <code>212°F (100°C)</code>. Avec <code>θ_F = a · θ_C + b</code> : pour <code>0°C ⇒ b = 32</code> ; pour <code>100°C ⇒ 212 = 100a + 32 ⇒ a = 1,8 = 9/5</code>. Ainsi <code>θ_F = 1,8 · θ_C + 32</code> et <code>θ_C = (5/9)(θ_F − 32)</code>. Point d'égalité : <code>x = 1,8x + 32 ⇒ −0,8x = 32 ⇒ x = −40° (−40°C = −40°F)</code>.</p>
          </div>

          <div class="tm-box">
            <h4>III. Exercice Corrigé Détaillé de la Partie 1 (Tiré du TD 1)</h4>
            <p><strong>Énoncé (Calorimétrie par Méthode Électrique - Effet Joule) :</strong> On veut déterminer la chaleur massique <code>c</code> d'un liquide de masse <code>m = 250 g</code> placé dans un calorimètre de capacité calorifique propre <code>μ = 40 J/K</code> à la température initiale <code>T₁ = 18°C</code>. On fait circuler dans une résistance électrique <code>R = 12 Ω</code> immergée dans le liquide un courant <code>I = 1,5 A</code> pendant une durée <code>t = 10 minutes</code>. La température finale à l'équilibre atteint <code>T₂ = 34°C</code>. Déterminer la valeur de <code>c</code>.</p>
            <ol>
              <li><strong>Énergie thermique fournie par effet Joule :</strong> Avec <code>t = 10 min = 600 s</code> : <code>Q_électrique = R · I² · t = 12 × (1,5)² × 600 = 12 × 2,25 × 600 = 16 200 J</code>.</li>
              <li><strong>Chaleur absorbée par le système (liquide + calorimètre) :</strong> <code>Q_reçue = (m · c + μ)(T₂ − T₁)</code>.</li>
              <li><strong>Conservation de l'énergie et isolation de c :</strong> <code>R · I² · t = (m · c + μ)(T₂ − T₁) ⇒ c = (1/m)((R · I² · t)/(T₂ − T₁) − μ)</code>. Avec <code>m = 0,250 kg</code>, <code>T₂ − T₁ = 16 K</code> et <code>16 200 / 16 = 1012,5 J/K</code> : <code>c = (1/0,250)(1012,5 − 40) = 4 × 972,5 = 3 890 J/(kg·K)</code>.</li>
            </ol>
          </div>

          <div class="tm-tip-box">
            <h4>IV &amp; V. Astuces, Pièges &amp; Questions Fréquentes d'Examen (Partie 1)</h4>
            <ul>
              <li><strong>Signe moins de χₜ :</strong> <code>χₜ = −(1/V)(∂V/∂P)ₜ</code>. Comme <code>(∂V/∂P)ₜ &lt; 0</code>, le signe moins garantit <code>χₜ &gt; 0</code>.</li>
              <li><strong>Unité du temps :</strong> Toujours convertir <code>t</code> en secondes (<code>s</code>) dans <code>Q = R I² t</code>.</li>
              <li><strong>Valeur en eau :</strong> Si donnée sous forme de masse équivalente <code>m_eau_éq</code>, alors <code>μ = m_eau_éq · c_eau</code>.</li>
              <li><strong>DTE :</strong> Vérifier <code>∂A/∂y = ∂B/∂x</code> pour <code>df = Adx + Bdy</code>.</li>
              <li><strong>QCM Nador :</strong> Relation exacte entre les trois coefficients thermoélastiques → <code>α = P · β · χₜ</code>. Trois conditions d'équilibre thermodynamique → Mécanique (<code>P</code>), Thermique (<code>T</code>), Chimique (composition).</li>
            </ul>
          </div>
        </section>

        <section class="tm-section" id="tm-part-2">
          <h3>PARTIE 2 : Étude Cinétique du Gaz Parfait, Transformations &amp; Travail des Forces de Pression</h3>
          <h4>I. Résumé Détaillé du Cours (Partie 2)</h4>
          <ul>
            <li><strong>Éléments de la Théorie Cinétique des Gaz :</strong>
              <ul>
                <li>Vitesse quadratique moyenne : Pour des molécules de masse <code>m</code> et de vitesse <code>U</code>, <code>⟨Ec⟩ = (1/2) m ⟨U²⟩</code>. Pour un gaz isotrope : <code>U² = Ux² + Uy² + Uz² ⇒ ⟨Ux²⟩ = ⟨Uy²⟩ = ⟨Uz²⟩ = (1/3) ⟨U²⟩</code>.</li>
                <li>Pression cinétique : <code>P V = (1/3) m N ⟨U²⟩</code> (<code>N</code> : nombre total de molécules, <code>V</code> : volume).</li>
                <li>Température cinétique : <code>⟨Ec⟩ = (1/2) m ⟨U²⟩ = (3/2) k T ⇒ T = (m ⟨U²⟩)/(3k)</code> (<code>k = 1,38 × 10⁻²³ J/K</code>).</li>
                <li>Gaz parfait : Avec <code>R = N_A · k = 8,314 J/(mol·K)</code>, on obtient <code>P V = n R T</code>.</li>
              </ul>
            </li>
            <li><strong>Transformations Thermodynamiques et Diagrammes :</strong> Réversible = succession continue d'états d'équilibre (lente) ; Irréversible = passage brusque sans équilibres intermédiaires définis. Diagrammes de <strong>Clapeyron (P, V)</strong> (isothermes = hyperboles) et d'<strong>Amagat (PV, P)</strong> (isothermes d'un gaz parfait = droites horizontales).</li>
          </ul>
          ${svgDiagrammesClapeyronAmagat()}

          <ul>
            <li><strong>Coefficients calorimétriques et formes différentielles de δQ :</strong> En <code>(T, V) : δQ = Cv dT + l dV</code> ; En <code>(T, P) : δQ = Cp dT + h dP</code> ; En <code>(P, V) : δQ = λ dP + μ dV</code>. Pour un gaz parfait : <code>l = P</code>, <code>h = −V</code>, <code>λ = V/(γ − 1)</code> et <code>μ = (γ P)/(γ − 1)</code> (avec <code>γ = Cp/Cv</code>).</li>
            <li><strong>Transformation adiabatique (δQ = 0 / Q = 0) réversible d'un gaz parfait :</strong> <code>P · V^γ = cste</code> ; <code>T · V^(γ−1) = cste</code> ; <code>P^(1−γ) · T^γ = cste</code>. Lors d'une compression adiabatique (<code>INSULATION</code>, <code>Q = 0</code>), aucune chaleur ne s'échappe et la température <code>T</code> augmente fortement (plus vite que sur l'isotherme <code>PV = const</code>).</li>
          </ul>
          ${simAdiabaticProcessHTML()}

          <ul>
            <li><strong>Travail des forces de pression :</strong> Travail élémentaire reçu : <code>δW = −P_ext dV</code> (Compression <code>dV &lt; 0 ⇒ δW &gt; 0</code> ; Détente <code>dV &gt; 0 ⇒ δW &lt; 0</code>). Réversible (<code>P_ext = P</code>) : <code>W = −∫ P dV</code>. Cycle fermé : <code>|W| = Aire_cycle</code> dans <code>(P, V)</code> ; sens horaire : <code>W_cycle &lt; 0</code> (Moteur) ; sens anti-horaire : <code>W_cycle &gt; 0</code> (Récepteur).</li>
          </ul>

          <div class="tm-box">
            <h4>II. Démonstrations Mathématiques Clés de la Partie 2</h4>
            <p><strong>Démonstration 1 — Pression Cinétique (P = (1/3)(mN/V)⟨U²⟩) :</strong> Dans un volume balayé <code>V' = S Ux Δt</code>, la moitié des molécules se dirige vers la paroi (+x) : <code>r = (1/2)(N/V)(S Ux Δt)</code>. Lors d'un choc élastique, <code>Δpₓ = 2mUₓ</code>, d'où la force moyenne <code>fₓ = (2mUₓ)/Δt</code>. La force globale est <code>⟨Fₓ⟩ = r · fₓ = (mNS/V)⟨Uₓ²⟩ ⇒ P = ⟨Fₓ⟩/S = (1/3)(mN/V)⟨U²⟩</code>.</p>
            <p><strong>Démonstration 2 — Relations de Laplace :</strong> Pour <code>δQ = 0</code> réversible : <code>Cv dT + P dV = 0</code> et <code>Cp dT − V dP = 0</code>. En divisant membre à membre : <code>γ = Cp/Cv = −(V/P)(dP/dV) ⇒ γ(dV/V) + (dP/P) = 0 ⇒ P · V^γ = cste</code>. En substituant <code>V = nRT/P</code>, on obtient <code>P^(1−γ) · T^γ = cste</code>.</p>
            <p><strong>Démonstration 3 — Travail d'une Détente Isotherme Réversible (T = T₀ = cste) :</strong> <code>W_AB = −∫_{V_A}^{V_B} P dV = −∫_{V_A}^{V_B} (nRT₀/V) dV = −nRT₀ ln(V_B/V_A) = −nRT₀ ln(P_A/P_B)</code>.</p>
          </div>

          <div class="tm-box">
            <h4>III. Exercice Corrigé Détaillé de la Partie 2 (Examen Janvier 2026 - Nador)</h4>
            <p><strong>Énoncé (Examen Janvier 2026 - Exercice 1) :</strong> Une masse <code>m = 28 g</code> de diazote (<code>N₂</code>), gaz parfait de masse molaire <code>M = 28 g/mol</code> et <code>γ = 1,4</code>, part de l'état <code>A(P_A, V_A, T_A)</code>. (1) Compression isotherme réversible de A à B avec <code>P_B = 5 P_A</code> : exprimer <code>W_AB</code> en fonction de <code>n, R, T_A</code>. (2) Depuis A, compression adiabatique réversible jusqu'à C avec <code>P_C = 5 P_A</code> : calculer <code>V_C</code> et <code>T_C</code>.</p>
            <ul>
              <li><strong>Nombre de moles :</strong> <code>n = 28/28 = 1 mol</code>.</li>
              <li><strong>Travail W_AB :</strong> Avec <code>V_B/V_A = P_A/P_B = 1/5</code> : <code>W_AB = −nRT_A ln(1/5) = nRT_A ln(5) ≈ 1,609 · nRT_A</code> (<code>W_AB &gt; 0</code>, compression).</li>
              <li><strong>Volume V_C :</strong> <code>P_A V_A^{1,4} = P_C V_C^{1,4} ⇒ V_C = V_A (1/5)^{1/1,4} ≈ 0,317 · V_A</code>.</li>
              <li><strong>Température T_C :</strong> <code>P_A^{1−γ} T_A^γ = P_C^{1−γ} T_C^γ ⇒ T_C = T_A (5)^{0,4/1,4} ≈ 1,584 · T_A</code>.</li>
            </ul>
          </div>

          <div class="tm-tip-box">
            <h4>IV &amp; V. Astuces, Pièges &amp; Questions Fréquentes d'Examen (Partie 2)</h4>
            <ul>
              <li><strong>Travail réversible vs irréversible :</strong> Réversible <code>⇒ W = −∫ P dV</code> ; Irréversible à pression extérieure constante <code>P_ext = P_f ⇒ W = −P_f(V_f − V_i)</code>.</li>
              <li><strong>Sens du cycle :</strong> Horaire = moteur (<code>W &lt; 0</code>) ; Anti-horaire = récepteur (<code>W &gt; 0</code>).</li>
              <li><strong>Valeurs usuelles de γ :</strong> Monoatomique <code>γ = 5/3 ≈ 1,67</code> ; Diatomique <code>γ = 7/5 = 1,4</code>.</li>
              <li><strong>QCM Nador :</strong> Équations adiabatiques réversibles GP → <code>P · V^γ = cste</code> et <code>P^(1−γ) · T^γ = cste</code>. Travail élémentaire reçu réversible → <code>δW = −P dV</code>.</li>
            </ul>
          </div>
        </section>

        <section class="tm-section" id="tm-part-3">
          <h3>PARTIE 3 : Premier Principe de la Thermodynamique, Énergie Interne, Enthalpie &amp; Lois de Joule</h3>
          <h4>I. Résumé Détaillé du Cours (Partie 3)</h4>
          <ul>
            <li><strong>Énergie Interne (U) et Premier Principe :</strong> Moyenne de l'énergie cinétique d'agitation thermique et de l'énergie potentielle d'interaction intermoléculaire ; fonction d'état (<code>ΔU</code> indépendant du chemin). Forme différentielle : <code>dU = δW + δQ</code> (DTE, contrairement à <code>δW</code> et <code>δQ</code>). Transformation finie : <code>ΔU = U₂ − U₁ = W + Q</code>. Sur un cycle fermé : <code>ΔU_cycle = 0 ⇒ W_cycle = −Q_cycle</code>.</li>
            <li><strong>Première Loi de Joule et Capacité Calorifique Cv :</strong> Pour un gaz parfait, <code>U = U(T)</code> uniquement (<code>(∂U/∂V)_T = 0</code>) ; <code>dU = Cv dT</code> et <code>ΔU = ∫ Cv dT</code> avec <code>Cv = (∂U/∂T)_V</code>.</li>
            <li><strong>Enthalpie (H) et Deuxième Loi de Joule :</strong> Fonction d'état définie par <code>H = U + PV</code>. À pression constante réversible : <code>Q_p = ΔH</code>. Pour un gaz parfait, <code>H = H(T)</code> uniquement (<code>(∂H/∂P)_T = 0</code>) ; <code>dH = Cp dT</code> et <code>Cp = (∂H/∂T)_P</code>.</li>
            <li><strong>Relation de Robert-Mayer et Capacités d'un Gaz Parfait :</strong> <code>Cp − Cv = R</code> (pour 1 mol) ou <code>nR</code> (pour <code>n</code> moles). En fonction de <code>γ</code> : <code>Cv = nR/(γ − 1)</code> et <code>Cp = nγR/(γ − 1)</code>. Gaz parfait monoatomique : <code>U = (3/2) nRT</code>, <code>Cv = (3/2) nR</code>, <code>H = (5/2) nRT</code>, <code>Cp = (5/2) nR</code>, <code>γ = 5/3 ≈ 1,67</code>.</li>
            <li><strong>Détentes de Joule :</strong>
              <ul>
                <li><strong>Joule-Gay-Lussac (détente libre dans le vide) :</strong> <code>Q = 0, W = 0 ⇒ ΔU = 0</code> (isoénergétique) ; pour un gaz parfait, <code>ΔT = 0</code>.</li>
                <li><strong>Joule-Thomson (écoulement adiabatique à travers un tampon poreux) :</strong> <code>Q = 0, W_T = P₁V₁ − P₂V₂ ⇒ ΔH = 0</code> (isoenthalpique).</li>
              </ul>
            </li>
          </ul>
          ${svgJouleGayLussac()}

          <div class="tm-box">
            <h4>II. Démonstrations Mathématiques Clés de la Partie 3</h4>
            <p><strong>Démonstration 1 — Relation de Robert-Mayer (Cp − Cv = R) :</strong> Pour 1 mol de gaz parfait (<code>PV = RT</code>), <code>δQ = Cv dT + l dV</code> et <code>dV = (R/P) dT − (RT/P²) dP</code>. En substituant : <code>δQ = (Cv + l(R/P)) dT − l(RT/P²) dP</code>. Par identification avec <code>δQ = Cp dT + h dP</code> et <code>l = P</code> : <code>Cp = Cv + P(R/P) ⇒ Cp − Cv = R</code>.</p>
            <p><strong>Démonstration 2 — Conservation de l'Enthalpie dans la Détente de Joule-Thomson (ΔH = 0) :</strong> Dans un écoulement adiabatique (<code>Q = 0</code>) à travers un bouchon poreux : <code>W₁ = P₁V₁</code> et <code>W₂ = −P₂V₂</code>, soit <code>W_T = P₁V₁ − P₂V₂</code>. Le premier principe donne <code>U₂ − U₁ = P₁V₁ − P₂V₂ ⇒ U₂ + P₂V₂ = U₁ + P₁V₁ ⇒ H₂ = H₁ ⇒ ΔH = 0</code>.</p>
            <p><strong>Démonstration 3 — Énergies et Capacités d'un Gaz Parfait Monoatomique :</strong> Avec <code>Ec = (3/2) N k T = (3/2) n R T</code> et <code>Ep = 0</code> : <code>U = (3/2) n R T ⇒ Cv = (3/2) n R</code>, puis <code>H = U + PV = (5/2) n R T ⇒ Cp = (5/2) n R</code> et <code>γ = 5/3</code>.</p>
          </div>

          <div class="tm-box">
            <h4>III. Exercice Corrigé Détaillé de la Partie 3 (Épreuve de Nador)</h4>
            <p><strong>Énoncé (Remplissage d'un Récipient Vide - Examen de Nador) :</strong> Un récipient vide rigide et adiabatique de volume <code>V₁ = 2 L</code> s'ouvre sur l'air ambiant (<code>T₀ = 330 K, P₀ = 1 atm = 10⁵ Pa, γ = 1,4</code>) jusqu'à égalité des pressions. Déterminer la température finale <code>T₁</code> et la variation d'énergie interne <code>ΔU</code> de l'air entré.</p>
            <ul>
              <li><strong>Bilan énergétique :</strong> Pour la masse d'air entrant dans le récipient adiabatique (<code>Q = 0</code>), le travail reçu est <code>W = P₀V₀ = nRT₀</code>. Le premier principe donne <code>ΔU = Cv(T₁ − T₀) = W = nRT₀</code>.</li>
              <li><strong>Température finale T₁ :</strong> Avec <code>Cv = nR/(γ − 1)</code> : <code>(T₁ − T₀)/(γ − 1) = T₀ ⇒ T₁ = γ T₀ = 1,4 × 330 = 462 K</code>.</li>
              <li><strong>Variation d'énergie interne ΔU :</strong> Comme <code>P₀V₁ = nRT₁</code> : <code>ΔU = nRT₀ = (P₀V₁)/γ = (10⁵ × 2·10⁻³)/1,4 ≈ 142,86 J</code>.</li>
            </ul>
          </div>

          <div class="tm-tip-box">
            <h4>IV &amp; V. Astuces, Pièges &amp; Questions Fréquentes d'Examen (Partie 3)</h4>
            <ul>
              <li><strong>Fonctions d'état :</strong> <code>U</code> et <code>H</code> sont des fonctions d'état (<code>ΔU_cycle = 0, ΔH_cycle = 0</code>) ; <code>W</code> et <code>Q</code> n'en sont pas.</li>
              <li><strong>Formule dU = Cv dT :</strong> Toujours valable pour un gaz parfait quelle que soit la transformation.</li>
              <li><strong>QCM Nador :</strong> Détente de Joule-Gay-Lussac GP → <code>T</code> reste rigoureusement constante. Grandeurs fonctions d'état → L'énergie interne <code>U</code> et L'enthalpie <code>H</code>.</li>
            </ul>
          </div>
        </section>

        <section class="tm-section" id="tm-part-4">
          <h3>PARTIE 4 : Second Principe de la Thermodynamique, Entropie &amp; Machines Thermiques</h3>
          <h4>I. Résumé Détaillé du Cours (Partie 4)</h4>
          <ul>
            <li><strong>Nécessité du Second Principe et Sources de Chaleur :</strong> Le premier principe ne fixe pas le sens d'évolution spontanée. Transformation monotherme (une source à <code>T</code>) ou ditherme (deux sources à <code>T₁</code> et <code>T₂</code>).
              <ul>
                <li><strong>Énoncé de Clausius :</strong> Pas de transfert spontané de chaleur d'une source froide vers une source chaude sans apport extérieur.</li>
                <li><strong>Énoncé de Kelvin :</strong> Impossible de transformer intégralement en travail la chaleur prélevée d'une seule source monotherme.</li>
              </ul>
            </li>
            <li><strong>Inégalité de Clausius et Fonction Entropie (S) :</strong> <code>∮ (δQ/T) ≤ 0</code> (égalité si réversible) ; <code>dS = δQ_rev / T</code>. <code>S_e = ∫ (δQ/T)</code> (entropie d'échange) et <code>S_c = σ</code> (entropie créée : <code>S_c = 0</code> réversible, <code>S_c &gt; 0</code> irréversible).</li>
            <li><strong>Machines Thermiques Dithermes et Cycle de Carnot (Four reversible steps &amp; Area = work) :</strong>
              <ul>
                <li><strong>1 → 2 Détente isotherme :</strong> Contact avec la source chaude (<code>CHAUD 600 K</code>), <code>T</code> reste constante (<code>600 K</code>), la chaleur entre et le gaz fournit du travail.</li>
                <li><strong>2 → 3 Détente adiabatique :</strong> Enceinte isolée (<code>ISOLÉ</code>), pas d'échange de chaleur (<code>Q = 0</code>), le gaz se détend et refroidit (<code>600 → 300 K</code>).</li>
                <li><strong>3 → 4 Compression isotherme :</strong> Contact avec la source froide (<code>FROID 300 K</code>), <code>T</code> reste constante (<code>300 K</code>), de la chaleur est cédée.</li>
                <li><strong>4 → 1 Compression adiabatique :</strong> Enceinte isolée (<code>ISOLÉ</code>), pas d'échange de chaleur (<code>Q = 0</code>), le gaz se réchauffe (<code>300 → 600 K</code>).</li>
                <li><strong>Area = work (P–V &amp; T–S) :</strong> L'aire intérieure du cycle représente le travail net par cycle ; sur un diagramme <code>T–S</code>, le cycle de Carnot est un rectangle parfait de rendement <code>ρ_Carnot = 1 − (T_C / T_H)</code>.</li>
              </ul>
            </li>
          </ul>
          ${simCarnotCycleHTML()}

          <div class="tm-box">
            <h4>II. Démonstrations Mathématiques Clés de la Partie 4</h4>
            <p><strong>Démonstration 1 — Entropie comme Fonction d'État :</strong> Pour un cycle réversible formé de deux chemins (1) et (2) entre A et B : <code>∮ (δQ_rev/T) = ∫_{A(1)}^{B} (δQ_rev/T) − ∫_{A(2)}^{B} (δQ_rev/T) = 0 ⇒ ∫_{A(1)}^{B} (δQ_rev/T) = ∫_{A(2)}^{B} (δQ_rev/T)</code>. L'intégrale est indépendante du chemin : elle définit <code>S</code> par <code>ΔS = ∫_{A}^{B} (δQ_rev/T)</code>.</p>
            <p><strong>Démonstration 2 — Rendement du Cycle de Carnot (ρ = 1 − T_F/T_C) :</strong> Sur un cycle moteur réversible : <code>ΔU = 0 ⇒ |W| = Q_C − |Q_F|</code>, et <code>ΔS_cycle = Q_C/T_C + Q_F/T_F = 0 ⇒ |Q_F|/Q_C = T_F/T_C</code>. Ainsi : <code>ρ = 1 − |Q_F|/Q_C = 1 − T_F/T_C</code>.</p>
            <p><strong>Démonstration 3 — Variations d'Entropie (ΔS) d'un Gaz Parfait :</strong> Isochore (<code>V = cste</code>) : <code>ΔS = m Cv ln(T₂/T₁)</code> ; Isobare (<code>P = cste</code>) : <code>ΔS = m Cp ln(T₂/T₁)</code> ; Isotherme (<code>T = cste</code>) : <code>ΔS = n R ln(V₂/V₁)</code>.</p>
          </div>

          <div class="tm-box">
            <h4>III. Exercice Corrigé Détaillé de la Partie 4 (Examen 2020-2021 &amp; 2022 - Nador)</h4>
            <p><strong>Énoncé (Moteur Thermique Réversible - Faculté de Nador) :</strong> Un moteur thermique ditherme réversible reçoit <code>Q_C = 420 J</code> d'une source chaude à <code>θ_C = 200°C</code> et fournit un travail <code>|W| = 320 J</code>. Calculer le rendement <code>ρ</code> et en déduire la température <code>T_F</code> de la source froide.</p>
            <ul>
              <li><strong>Rendement moteur :</strong> <code>ρ = |W|/Q_C = 320/420 = 16/21 ≈ 0,7619 (76,19%)</code>.</li>
              <li><strong>Température de la source froide :</strong> <code>T_C = 200 + 273,15 = 473,15 K</code>. Comme le cycle est réversible : <code>T_F = T_C(1 − ρ) = 473,15 × (1 − 16/21) = 473,15 × (5/21) ≈ 112,65 K</code> (soit <code>−160,5°C</code>).</li>
            </ul>
          </div>

          <div class="tm-tip-box">
            <h4>IV &amp; V. Astuces, Pièges &amp; Questions Fréquentes d'Examen (Partie 4)</h4>
            <ul>
              <li><strong>Kelvin obligatoire :</strong> Toujours exprimer <code>T_C</code> et <code>T_F</code> en Kelvin (<code>K</code>) dans <code>ρ = 1 − T_F/T_C</code>.</li>
              <li><strong>ΔS vs S_c :</strong> L'entropie créée vérifie toujours <code>S_c ≥ 0</code>, alors que <code>ΔS</code> peut être négative (refroidissement). Sur tout cycle fermé, <code>ΔS_cycle = 0</code>.</li>
              <li><strong>Signes :</strong> Reçu <code>⇒ &gt; 0</code> ; Cédé <code>⇒ &lt; 0</code>.</li>
              <li><strong>QCM Nador :</strong> Signe de l'entropie créée <code>S_c = σ</code> → Nul ou positif (<code>≥ 0</code>). Rendement d'un cycle moteur de Carnot → <code>ρ = 1 − T_F/T_C</code> (et <code>1 + Q_F/Q_C</code> avec <code>Q_F &lt; 0</code>).</li>
            </ul>
          </div>
        </section>
      </div>
    `;
  }

  // Contenu complet de Mécanique Classique (Parties 1 & 2) + SVG intégrés à leur place
  function buildMecaniqueHTML() {
    return `
      <div class="tm-chapters-wrap" id="tm-meca-chapters">
        <div class="tm-box">
          <h4>SOMMAIRE DU DOCUMENT — MÉCANIQUE CLASSIQUE (OMAR BENAHMED BIOLOGISTE)</h4>
          <ol>
            <li><strong>PARTIE 1 :</strong> Cinématique du Point Matériel &amp; Systèmes de Coordonnées (Cartésiennes, Polaires &amp; Mouvement Circulaire)</li>
            <li><strong>PARTIE 2 :</strong> Dynamique du Point Matériel &amp; Énergie (Lois de Newton, Travail, Puissance, Forces Conservatives &amp; TEC)</li>
          </ol>
        </div>

        <section class="tm-section" id="mc-part-1">
          <h3>PARTIE 1 : Cinématique du Point Matériel &amp; Systèmes de Coordonnées</h3>
          <h4>I. Résumé Détaillé du Cours (Partie 1)</h4>
          <ul>
            <li><strong>Notion de Point Matériel et Solide :</strong>
              <ul>
                <li><strong>Solide matériel :</strong> Système formé d'un ensemble de points dont les distances respectives restent rigoureusement constantes et invariantes au cours du temps.</li>
                <li><strong>Point matériel :</strong> Modèle simplificateur représentant un corps dont les dimensions spatiales sont négligeables par rapport aux distances caractéristiques de son mouvement. Sa position est repérée par un point géométrique unique <code>M</code> affecté de la masse totale <code>m</code>.</li>
              </ul>
            </li>
            <li><strong>Système de Coordonnées Cartésiennes (Base Fixe) :</strong> Repère cartésien d'origine fixe <code>O</code> et de base orthonormée directe fixe <code>(u_x, u_y, u_z)</code> ou <code>(i, j, k)</code> (vecteurs unitaires constants : <code>du_x/dt = 0</code>) : <code>OM(t) = x(t)u_x + y(t)u_y + z(t)u_z</code> ; <code>dOM = dx u_x + dy u_y + dz u_z</code> ; <code>v(M) = dOM/dt = ẋ u_x + ẏ u_y + ż u_z</code> ; <code>a(M) = dv(M)/dt = ẍ u_x + ÿ u_y + z̈ u_z</code>.</li>
            <li><strong>Système de Coordonnées Polaires et Cylindriques (Base Mobile) :</strong> Dans le plan <code>(OXY)</code>, position de <code>M</code> repérée par <code>r = ||OM|| ≥ 0</code> et <code>θ = (u_x, OM)</code>. Passage Cartésiennes → Polaires : <code>x = r cos θ</code>, <code>y = r sin θ</code> et <code>r = √(x² + y²)</code>, <code>θ = arctan(y/x)</code>. Base locale mobile : <code>u_r = cos θ u_x + sin θ u_y</code> et <code>u_θ = −sin θ u_x + cos θ u_y</code>. Vecteur position et déplacement élémentaire : <code>OM = r u_r</code> et <code>dOM = dr u_r + r dθ u_θ</code>.</li>
            <li><strong>Vitesse et Accélération en Coordonnées Polaires :</strong> <code>v(M) = ṙ u_r + rθ̇ u_θ</code> (<code>v_r = ṙ</code> radiale, <code>v_θ = rθ̇</code> orthoradiale) ; <code>a(M) = (r̈ − rθ̇²) u_r + (rθ̈ + 2ṙθ̇) u_θ</code> (<code>a_r</code> radiale, <code>a_θ</code> orthoradiale).</li>
            <li><strong>Mouvement Circulaire (r = R = constante, ṙ = r̈ = 0) :</strong> Vitesse : <code>v(M) = Rθ̇ u_θ = Rω u_θ</code> (purement orthoradiale, orthogonale à <code>OM</code>). Accélération : <code>a(M) = −Rω² u_r + Rω̇ u_θ</code>. Si le mouvement est circulaire uniforme (<code>ω = cste ⇒ ω̇ = 0</code>), l'accélération est purement centripète : <code>a(M) = −Rω² u_r</code>.</li>
          </ul>
          ${svgBasePolaire()}

          <div class="tm-box">
            <h4>II. Démonstrations Mathématiques Clés de la Partie 1</h4>
            <p><strong>Démonstration 1 — Dérivation temporelle des vecteurs de la base polaire (du_r/dt et du_θ/dt) :</strong><br/>
            En appliquant la règle de dérivation en chaîne <code>d/dt = θ̇ (d/dθ)</code> :<br/>
            <code>du_r/dt = θ̇ (d/dθ)(cos θ u_x + sin θ u_y) = θ̇ (−sin θ u_x + cos θ u_y) = θ̇ u_θ</code>.<br/>
            <code>du_θ/dt = θ̇ (d/dθ)(−sin θ u_x + cos θ u_y) = −θ̇ (cos θ u_x + sin θ u_y) = −θ̇ u_r</code>.</p>
            <p><strong>Démonstration 2 — Dérivation complète de l'Accélération en Coordonnées Polaires :</strong><br/>
            À partir de <code>OM = r u_r</code>, on a <code>v(M) = ṙ u_r + rθ̇ u_θ</code>. En dérivant par rapport au temps : <code>a(M) = (d/dt)(ṙ u_r) + (d/dt)(rθ̇ u_θ) = (r̈ u_r + ṙθ̇ u_θ) + (ṙθ̇ u_θ + rθ̈ u_θ − rθ̇² u_r)</code>. En regroupant les composantes : <code>a(M) = (r̈ − rθ̇²) u_r + (rθ̈ + 2ṙθ̇) u_θ</code>.</p>
          </div>

          <div class="tm-box">
            <h4>III. Exercice Corrigé Détaillé de la Partie 1 (Examen Officiel - 23 Janvier 2026, Nador)</h4>
            <p><strong>Énoncé (Exercice 2 Examen de Session Normale 2026) :</strong> Dans le plan <code>(XOY)</code> d'un repère <code>R(O; (e_x, e_y, e_z))</code>, un point matériel <code>M</code> se déplace selon : <code>OM = r₀(1 − cos ωt) e_x + r₀(1 − sin ωt) e_y</code> (<code>r₀, ω &gt; 0</code>). (1) Équation de la trajectoire. (2) Nature du mouvement. (3) Expressions de <code>v(M/R)</code> et <code>a(M/R)</code>. (4) Normes <code>||v||</code> et <code>||a||</code>. (5) Instants <code>t</code> où <code>v(M/R)</code> est perpendiculaire à <code>OM</code>.</p>
            <ol>
              <li><strong>Équation de la trajectoire :</strong> On a <code>x − r₀ = −r₀ cos ωt</code> et <code>y − r₀ = −r₀ sin ωt</code>. En élevant au carré et en sommant (<code>cos² + sin² = 1</code>) : <code>(x − r₀)² + (y − r₀)² = r₀²</code>. C'est un cercle de centre <code>C(r₀, r₀)</code> et de rayon <code>R = r₀</code>.</li>
              <li><strong>Nature du mouvement :</strong> Trajectoire circulaire de rayon fixe <code>r₀</code> et vitesse angulaire <code>ω</code> constante → mouvement circulaire uniforme.</li>
              <li><strong>Vecteurs vitesse et accélération :</strong> <code>v(M/R) = r₀ω sin(ωt) e_x − r₀ω cos(ωt) e_y</code> ; <code>a(M/R) = r₀ω² cos(ωt) e_x + r₀ω² sin(ωt) e_y</code>.</li>
              <li><strong>Normes :</strong> <code>||v|| = r₀ω</code> (constante) et <code>||a|| = r₀ω²</code>.</li>
              <li><strong>Orthogonalité (v · OM = 0) :</strong> <code>r₀² ω [sin(ωt)(1 − cos ωt) − cos(ωt)(1 − sin ωt)] = 0 ⇒ sin(ωt) = cos(ωt) ⇒ tan(ωt) = 1</code>. D'où <code>ωt = π/4 + kπ (k ∈ ℕ)</code>, soit <code>t = π/(4ω) + kπ/ω</code>.</li>
            </ol>
          </div>

          <div class="tm-tip-box">
            <h4>IV &amp; V. Astuces, Pièges &amp; Questions Fréquentes d'Examen (Partie 1)</h4>
            <ul>
              <li><strong>Terme croisé 2ṙθ̇ :</strong> Ne jamais oublier le facteur <code>2</code> dans <code>a_θ = rθ̈ + 2ṙθ̇</code>.</li>
              <li><strong>Dérivation de la base :</strong> Base fixe <code>⇒ du_x/dt = 0</code> ; Base polaire mobile <code>⇒ du_r/dt = θ̇ u_θ</code> et <code>du_θ/dt = −θ̇ u_r</code>.</li>
              <li><strong>Élimination du temps :</strong> Utiliser <code>cos² + sin² = 1</code> pour passer des équations horaires à l'équation cartésienne de la trajectoire.</li>
              <li><strong>Questions fréquentes (Nador) :</strong> Vitesse et accélération polaires → <code>v = ṙ u_r + rθ̇ u_θ</code> et <code>a = (r̈ − rθ̇²) u_r + (rθ̈ + 2ṙθ̇) u_θ</code>. Mouvement circulaire uniforme → <code>v = Rω u_θ</code> (<code>v = Rω</code>) et <code>a = −Rω² u_r</code> (purement centripète).</li>
            </ul>
          </div>
        </section>

        <section class="tm-section" id="mc-part-2">
          <h3>PARTIE 2 de Mécanique Classique : Dynamique du Point Matériel &amp; Énergie</h3>
          <h4>I. Résumé Détaillé du Cours (Partie 2)</h4>
          <ul>
            <li><strong>Notion de Force et Quantité de Mouvement :</strong> Quantité de mouvement : <code>p_{/R}(M) = m · v_{/R}(M)</code>. La force traduit l'action mécanique extérieure ; un point isolé ne subit aucune interaction extérieure.</li>
            <li><strong>Les Trois Lois de Newton (Principes de la Dynamique) :</strong>
              <ul>
                <li><strong>1re Loi (Principe d'Inertie) :</strong> Dans un référentiel galiléen, si <code>∑ Fᵢ = 0</code>, <code>v</code> et <code>p</code> sont constants (repos ou mouvement rectiligne uniforme).</li>
                <li><strong>2e Loi (PFD) :</strong> Dans un référentiel galiléen, <code>dp_{/R}(M)/dt = ∑ Fᵢ</code>, soit pour une masse constante : <code>m a(M) = ∑ Fᵢ</code>.</li>
                <li><strong>3e Loi (Actions réciproques) :</strong> <code>F_{B→A} = −F_{A→B}</code>.</li>
              </ul>
            </li>
            <li><strong>Travail et Puissance d'une Force :</strong> Puissance : <code>𝒫 = F(M) · v_{/R}(M)</code> (<code>𝒫 &gt; 0</code> motrice, <code>𝒫 &lt; 0</code> résistante, <code>𝒫 = 0</code> si <code>F ⊥ v</code>). Travail élémentaire : <code>δW(M) = F(M) · dOM = 𝒫 · dt</code>.</li>
            <li><strong>Forces Conservatives et Énergie Potentielle :</strong> Une force conservative a un travail indépendant du chemin suivi et dérive d'une énergie potentielle <code>Ep</code> : <code>δW = −dEp ⇒ W_{A→B} = Ep(A) − Ep(B) = −ΔEp</code>. Énergie mécanique : <code>Em = Ec + Ep</code> (conservée si seules des forces conservatives travaillent).</li>
            <li><strong>Théorème de l'Énergie Cinétique (TEC) :</strong> <code>ΔEc = Ec(B) − Ec(A) = W_{A→B}(F_totales) = ∫_{A}^{B} F_totales · dOM</code>.</li>
          </ul>
          ${svgPenduleConique()}
          ${simPenduleConiqueHTML()}

          <div class="tm-box">
            <h4>II. Démonstrations Mathématiques Clés de la Partie 2</h4>
            <p><strong>Démonstration 1 — Théorème de l'Énergie Cinétique (TEC) :</strong><br/>
            À partir du PFD <code>m (dv/dt) = F_totales</code>, multiplions scalairement par <code>dOM = v dt</code> : <code>m v · dv = F_totales · dOM</code>. Comme <code>d(v²) = 2 v · dv</code>, on obtient <code>d((1/2) mv²) = δW(F_totales)</code>, d'où en intégrant de A à B : <code>ΔEc = Ec(B) − Ec(A) = W_{A→B}(F_totales)</code>.</p>
            <p><strong>Démonstration 2 — Énergie potentielle de pesanteur Ep(z) = mgz + C :</strong><br/>
            Avec <code>P = −mg k</code> et <code>dOM = dx i + dy j + dz k</code> : <code>δW(P) = −mg dz = −dEp ⇒ dEp = mg dz ⇒ Ep(z) = mgz + C</code>.</p>
          </div>

          <div class="tm-box">
            <h4>III. Exercice Corrigé Détaillé de la Partie 2 (Examen du 15 Janvier 2025, Nador)</h4>
            <p><strong>Énoncé (Exercice 2 - Examen Officiel 2025 : Pendule Conique) :</strong> Dans un référentiel galiléen <code>R(O, e_x, e_y, e_z)</code>, un point matériel <code>M</code> de masse <code>m</code> est suspendu en <code>O</code> par un fil inextensible de longueur <code>l</code>, formant un angle constant <code>α</code> avec l'axe vertical <code>Oz</code>. Base locale cylindrique : <code>(e_r, e_θ, e_z)</code>. (1) Montrer que <code>OM = l sin α e_r − l cos α e_z</code>. (2) Exprimer <code>v(M)</code> et <code>a(M)</code>. (3) Bilan des forces et PFD. (4) Montrer que <code>ω = θ̇</code> est constante et établir <code>ω = √(g / (l cos α))</code>.</p>
            <ol>
              <li><strong>Vecteur position :</strong> Le rayon horizontal est <code>r = l sin α</code> et la cote est <code>z = −l cos α</code>, donc : <code>OM = (l sin α) e_r − (l cos α) e_z</code>.</li>
              <li><strong>Vitesse et accélération :</strong> Avec <code>l</code> et <code>α</code> constants et <code>ω = θ̇</code> : <code>v(M) = lω sin α e_θ</code> et <code>a(M) = −lω² sin α e_r + lω̇ sin α e_θ</code>.</li>
              <li><strong>Bilan des forces et PFD :</strong> <code>P = −mg e_z</code> et <code>T = −T sin α e_r + T cos α e_z</code>. Le PFD s'écrit : <code>m(−lω² sin α e_r + lω̇ sin α e_θ) = −T sin α e_r + (T cos α − mg) e_z</code>.</li>
              <li><strong>Projections et vitesse angulaire :</strong>
                <ul>
                  <li>Sur <code>e_θ</code> : <code>mlω̇ sin α = 0 ⇒ ω̇ = 0 ⇒ ω = constante</code>.</li>
                  <li>Sur <code>e_r</code> : <code>−mlω² sin α = −T sin α ⇒ T = mlω²</code> (1).</li>
                  <li>Sur <code>e_z</code> : <code>0 = T cos α − mg ⇒ T = mg / cos α</code> (2).</li>
                  <li>En égalant (1) et (2) : <code>mlω² = mg / cos α ⇒ ω = √(g / (l cos α))</code>.</li>
                </ul>
              </li>
            </ol>
          </div>

          <div class="tm-tip-box">
            <h4>IV &amp; V. Astuces, Pièges &amp; Questions Fréquentes d'Examen (Partie 2)</h4>
            <ul>
              <li><strong>Sens de la tension :</strong> Le fil tire vers le point fixe <code>O</code>, d'où la composante radiale négative <code>−T sin α e_r</code>.</li>
              <li><strong>Forces à travail nul :</strong> Tension d'un fil de longueur fixe (<code>T ⊥ v</code>) et réaction normale sans frottement (<code>R_N ⊥ dOM</code>).</li>
              <li><strong>Énergie mécanique :</strong> Si <code>ΔEm = 0</code> (ou <code>Em = cste</code>), utiliser <code>Ec(A) + Ep(A) = Ec(B) + Ep(B)</code> pour gagner du temps.</li>
              <li><strong>Questions fréquentes (Nador) :</strong> Trois lois de Newton → 1re (Inertie : <code>∑ F = 0 ⇒ v = cste</code>), 2e (PFD : <code>m a = ∑ Fᵢ</code> en repère galiléen), 3e (Actions réciproques : <code>F_{B→A} = −F_{A→B}</code>). Force conservative et énergie potentielle → Travail indépendant du chemin, <code>δW = −dEp</code>.</li>
            </ul>
          </div>
        </section>
      </div>
    `;
  }

  function buildChoiceHubHTML() {
    return `
      <div class="tm-choice-page" id="tm-choice-hub">
        <button type="button" class="tm-back-btn" id="tm-back-to-branches">✕ Retour aux branches</button>

        <div class="tm-detail-header">
          <h2>${MAIN_BRANCH_TITLE}</h2>
          <p>${MAIN_BRANCH_SUBTITLE}</p>
        </div>

        <div class="tm-subbranch-grid">
          <div class="tm-subcard" id="tm-open-thermo" role="button" tabindex="0">
            <img src="${THERMO_IMG}" alt="Thermodynamique" class="tm-subcard-img" onerror="this.style.display='none'"/>
            <div class="tm-subcard-body">
              <span class="tm-badge tm-badge-thermo">THERMODYNAMIQUE • PARTIES 1 À 4</span>
              <h3>Thermodynamique</h3>
              <p>Thermométrie, calorimétrie, DTE, coefficients thermoélastiques, théorie cinétique du gaz parfait, diagrammes (Clapeyron, Amagat), simulation adiabatique, Laplace, travail, 1er principe et 2nd principe (simulation cycle de Carnot &amp; entropie).</p>
              <span class="tm-enter-link">Ouvrir le cours de Thermodynamique →</span>
            </div>
          </div>

          <div class="tm-subcard" id="tm-open-meca" role="button" tabindex="0">
            <img src="${MECA_IMG}" alt="Mécanique Classique" class="tm-subcard-img" onerror="this.style.display='none'"/>
            <div class="tm-subcard-body">
              <span class="tm-badge tm-badge-meca">MÉCANIQUE CLASSIQUE • PARTIES 1 &amp; 2</span>
              <h3>Mécanique Classique</h3>
              <p>Cinématique du point matériel et solide, repères cartésiens, coordonnées polaires et cylindriques, mouvement circulaire, lois de Newton, PFD, travail, énergie potentielle, TEC et annales corrigées de Nador (2025 &amp; 2026).</p>
              <span class="tm-enter-link">Ouvrir le cours de Mécanique Classique →</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function buildSubbranchHubHTML(subjectKey) {
    const isThermo = subjectKey === "thermo";
    const subjectTitle = isThermo ? "Thermodynamique" : "Mécanique Classique";
    const subjectLower = isThermo ? "Thermodynamique" : "Mécanique";
    const sectionPrefix = "tm-" + subjectKey;
    const cardPrefix = "tm-open-" + subjectKey;
    const subbranches = [
      {
        id: cardPrefix + "-course",
        badge: isThermo ? "COURS COMPLET • PARTIES 1 À 4" : "COURS COMPLET • PARTIES 1 & 2",
        title: "Cours",
        description: `Accédez au cours complet actuel de ${subjectTitle}, à ses chapitres, exercices corrigés et simulations interactives.`,
        link: "Ouvrir le cours →"
      },
      {
        id: cardPrefix + "-td",
        badge: "TRAVAUX DIRIGÉS",
        title: "TD",
        description: `Retrouvez dans cette section les travaux dirigés de ${subjectLower} et leurs exercices.`,
        link: "Ouvrir les TD →"
      },
      {
        id: cardPrefix + "-exams",
        badge: "EXAMENS & ANNALES",
        title: "Examens",
        description: `Retrouvez dans cette section les examens et annales de ${subjectLower}.`,
        link: "Ouvrir les examens →"
      },
      {
        id: cardPrefix + "-video",
        badge: "VIDÉO EXPLICATIVE",
        title: "Vidéo explicative",
        description: `Accédez à l’espace dédié à la vidéo explicative de ${subjectLower}.`,
        link: "Ouvrir la vidéo explicative →"
      }
    ];

    return `
      <div class="tm-choice-page" id="${sectionPrefix}-subbranch-hub">
        <div class="tm-nav-row">
          <button type="button" class="tm-back-btn" id="${sectionPrefix}-back-to-branches">← Retour aux branches</button>
          <button type="button" class="tm-back-btn" id="${sectionPrefix}-back-to-choice">✕ Retour au choix des disciplines</button>
        </div>

        <div class="tm-detail-header">
          <h2>${subjectTitle}</h2>
          <p>Choisissez une sous-branche pour accéder au cours, aux TD, aux examens ou à la vidéo explicative.</p>
        </div>

        <div class="tm-subbranch-grid">
          ${subbranches.map(item => `
            <div class="tm-subcard tm-resource-card" id="${item.id}" role="button" tabindex="0">
              <div class="tm-subcard-body">
                <span class="tm-badge tm-badge-thermo">${item.badge}</span>
                <h3>${item.title}</h3>
                <p>${item.description}</p>
                <span class="tm-enter-link">${item.link}</span>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  function buildSubjectResourceHTML(subjectKey, section) {
    const subjectTitle = subjectKey === "thermo" ? "Thermodynamique" : "Mécanique";
    const content = {
      td: {
        title: `TD de ${subjectTitle}`,
        description: `Cette section est dédiée aux travaux dirigés de ${subjectTitle}.`,
        message: subjectKey === "thermo" ? "Les travaux dirigés seront regroupés ici." : `Les travaux dirigés de ${subjectTitle} seront regroupés ici.`,
        document: subjectKey === "thermo"
          ? "td_100_exercices_thermodynamique_etapes.html"
          : "td_100_exercices_mecanique_etapes.html"
      },
      exams: {
        title: `Examens et annales de ${subjectTitle}`,
        description: `Cette section est dédiée aux examens et annales de ${subjectTitle}.`,
        message: subjectKey === "thermo" ? "Les examens et annales seront regroupés ici." : `Les examens et annales de ${subjectTitle} seront regroupés ici.`
      },
      video: {
        title: `Vidéo explicative de ${subjectTitle}`,
        description: `Cette section est dédiée à la vidéo explicative de ${subjectTitle}.`,
        message: subjectKey === "thermo" ? "L’espace vidéo est prêt à accueillir la vidéo explicative." : `L’espace vidéo est prêt à accueillir la vidéo explicative de ${subjectTitle}.`
      }
    }[section];

    return `
      <div class="tm-course-view tm-subject-resource-view">
        <div class="tm-nav-row">
          <button type="button" class="tm-back-btn" id="tm-resource-back-to-subbranches">← Retour aux sous-branches</button>
          <button type="button" class="tm-back-btn" id="tm-resource-back-to-branches">✕ Retour aux branches</button>
        </div>
        <div class="tm-detail-header">
          <h2>${content.title}</h2>
          <p>${content.description}</p>
        </div>
        <section class="tm-box tm-resource-placeholder">
          <h3>${content.title}</h3>
          <p>${content.message}</p>
          ${section === "td" ? `
            <div class="tm-td-embed">
              <a class="tm-enter-link tm-td-embed-link" href="${content.document}" target="_blank" rel="noopener">
                Ouvrir le TD dans un nouvel onglet ↗
              </a>
              <iframe
                class="tm-td-iframe"
                src="${content.document}"
                title="${content.title} — 100 exercices interactifs"
                loading="lazy"
                allow="fullscreen"
                allowfullscreen
              ></iframe>
            </div>
          ` : ""}
        </section>
      </div>
    `;
  }

  function buildSubjectCourseHTML(subjectKey) {
    const isThermo = subjectKey === "thermo";
    const title = isThermo ? "Thermodynamique" : "Mécanique Classique";
    const subtitle = isThermo
      ? "Cours complet, simulations interactives (Adiabatique & Cycle de Carnot), démonstrations clés, exercices corrigés & QCM : Parties 1 à 4."
      : "Cours complet, simulation interactive du pendule conique, démonstrations clés, schémas des bases et du pendule conique, exercices corrigés & annales de Nador (2025 & 2026) : Parties 1 & 2.";
    const imgSrc = isThermo ? THERMO_IMG : MECA_IMG;
    const axes = isThermo ? THERMO_AXES : MECA_AXES;
    const firstAxe = axes[0];
    const bannerLabel = isThermo
      ? "Cours complet de Thermodynamique : Parties 1 à 4 + Simulations Interactives"
      : "Cours complet de Mécanique Classique : Parties 1 & 2 (Cinématique, Coordonnées Polaires, Dynamique & Énergie)";
    const chaptersHTML = isThermo ? buildThermodynamiqueHTML() : buildMecaniqueHTML();

    const axisButtons = axes.map((ax, idx) => `
      <button type="button" class="tm-axe-tab ${idx === 0 ? "active" : ""}" data-axe-id="${ax.id}">
        ${ax.shortTitle}
      </button>
    `).join("");

    return `
      <div class="tm-course-view" data-subject="${subjectKey}">
        <div class="tm-nav-row">
          <button type="button" class="tm-back-btn" id="tm-back-to-choice">${isThermo ? "← Retour aux sous-branches Thermodynamique" : "← Retour aux sous-branches Mécanique Classique"}</button>
          <button type="button" class="tm-back-btn" id="tm-course-back-branches">✕ Retour aux branches</button>
        </div>

        <div class="tm-detail-header">
          <h2>${title}</h2>
          <p>${subtitle}</p>
        </div>

        <div class="tm-top-split">
          <div class="tm-media-box">
            <div class="tm-media-label">Illustration — ${title} (${imgSrc})</div>
            <div class="tm-media-frame">
              <img src="${imgSrc}" alt="${title}" class="tm-media-img" onerror="this.style.display='none'"/>
            </div>
          </div>

          <div class="tm-axes-box">
            <div class="tm-axes-kicker">${title.toUpperCase()} • AXES PRINCIPAUX</div>
            <h3>Les axes de ${title}</h3>
            <div class="tm-axes-list">
              ${axisButtons}
            </div>
            <div class="tm-axe-card" id="tm-active-axe-card">
              <div class="tm-axe-card-title" id="tm-active-axe-title">${firstAxe.fullTitle}</div>
              <p class="tm-axe-card-desc" id="tm-active-axe-desc">${firstAxe.summary}</p>
              <button type="button" class="tm-jump-axe-btn" id="tm-jump-to-axe" data-target="${firstAxe.target}">
                Aller à la section du cours ↓
              </button>
            </div>
          </div>
        </div>

        <div class="tm-resume-banner" id="tm-toggle-resume" role="button" tabindex="0">
          <span>${bannerLabel}</span>
          <span class="tm-resume-toggle-icon" id="tm-resume-icon">▼</span>
        </div>

        <div class="tm-resume-content" id="tm-resume-content">
          ${chaptersHTML}
        </div>
      </div>
    `;
  }

  function injectThermomecaStyles() {
    if (document.getElementById("tm-thermomeca-styles")) return;
    const style = document.createElement("style");
    style.id = "tm-thermomeca-styles";
    style.textContent = `
      .tm-branch-card {
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        height: 100%;
        min-width: 0;
        background: linear-gradient(165deg, rgba(19, 49, 108, 0.92), rgba(15, 23, 42, 0.96));
        border: 1px solid rgba(56, 189, 248, 0.45);
        border-radius: 14px;
        overflow: hidden;
        cursor: pointer;
        text-align: left;
        transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
        box-shadow: 0 8px 22px rgba(0, 0, 0, 0.28);
      }
      .tm-branch-card:hover {
        transform: translateY(-3px);
        border-color: #38bdf8;
        box-shadow: 0 12px 28px rgba(56, 189, 248, 0.25);
      }
      .tm-card-thumb {
        width: 100%;
        height: 155px;
        object-fit: cover;
        display: block;
        border-bottom: 1px solid rgba(56, 189, 248, 0.25);
      }
      .tm-branch-body {
        padding: 16px 18px 18px;
      }
      .tm-branch-title {
        margin: 0 0 8px;
        color: #ffffff;
        font-size: 1.05rem;
        font-weight: 800;
      }
      .tm-branch-desc {
        margin: 0;
        color: #cbd5e1;
        font-size: 0.86rem;
        line-height: 1.48;
      }

      .tm-detail-page {
        width: 100%;
        color: #e2e8f0;
        line-height: 1.68;
      }
      .tm-nav-row {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        margin-bottom: 14px;
      }
      .tm-back-btn {
        background: rgba(30, 41, 59, 0.85);
        color: #e2e8f0;
        border: 1px solid rgba(148, 163, 184, 0.3);
        border-radius: 8px;
        padding: 7px 14px;
        font-size: 0.86rem;
        font-weight: 700;
        cursor: pointer;
      }
      .tm-back-btn:hover {
        border-color: #38bdf8;
        color: #ffffff;
      }
      .tm-detail-header h2 {
        margin: 0 0 6px;
        font-size: 1.55rem;
        color: #ffffff;
        font-weight: 800;
      }
      .tm-detail-header p {
        margin: 0 0 18px;
        color: #94a3b8;
        font-size: 0.95rem;
      }

      .tm-subbranch-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 20px;
        margin-top: 10px;
      }
      .tm-resource-card {
        min-height: 190px;
      }
      .tm-resource-placeholder {
        margin-top: 12px;
      }
      .tm-resource-placeholder h3 {
        margin: 0 0 8px;
        color: #ffffff;
      }
      .tm-resource-placeholder p {
        margin: 0;
        color: #cbd5e1;
      }
      .tm-td-embed {
        margin-top: 14px;
      }
      .tm-td-embed-link {
        display: inline-block;
        margin-bottom: 10px;
      }
      .tm-td-iframe {
        display: block;
        width: 100%;
        height: 78vh;
        min-height: 620px;
        max-height: 1100px;
        border: 1px solid rgba(56, 189, 248, 0.3);
        border-radius: 10px;
        background: #070d19;
      }
      @media (max-width: 640px) {
        .tm-td-iframe {
          height: 75vh;
          min-height: 500px;
        }
      }
      .tm-subcard {
        display: flex;
        flex-direction: column;
        background: linear-gradient(165deg, rgba(15, 29, 44, 0.96), rgba(15, 23, 42, 0.98));
        border: 1px solid rgba(56, 189, 248, 0.32);
        border-radius: 16px;
        overflow: hidden;
        cursor: pointer;
        transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
        box-shadow: 0 10px 26px rgba(0, 0, 0, 0.3);
      }
      .tm-subcard:hover {
        transform: translateY(-4px);
        border-color: #38bdf8;
        box-shadow: 0 14px 32px rgba(56, 189, 248, 0.25);
      }
      .tm-subcard-img {
        width: 100%;
        height: 195px;
        object-fit: cover;
        display: block;
        border-bottom: 1px solid rgba(56, 189, 248, 0.25);
      }
      .tm-subcard-body {
        padding: 18px 20px 22px;
        display: flex;
        flex-direction: column;
        gap: 10px;
        flex: 1;
      }
      .tm-badge {
        display: inline-block;
        width: fit-content;
        font-size: 0.72rem;
        font-weight: 800;
        letter-spacing: 0.06em;
        padding: 4px 10px;
        border-radius: 999px;
      }
      .tm-badge-thermo {
        background: rgba(248, 113, 113, 0.16);
        color: #fca5a5;
        border: 1px solid rgba(248, 113, 113, 0.35);
      }
      .tm-badge-meca {
        background: rgba(45, 212, 191, 0.16);
        color: #5eead4;
        border: 1px solid rgba(45, 212, 191, 0.35);
      }
      .tm-subcard-body h3 {
        margin: 0;
        color: #ffffff;
        font-size: 1.24rem;
        font-weight: 800;
      }
      .tm-subcard-body p {
        margin: 0;
        color: #cbd5e1;
        font-size: 0.9rem;
        line-height: 1.55;
        flex: 1;
      }
      .tm-enter-link {
        color: #38bdf8;
        font-weight: 800;
        font-size: 0.9rem;
        margin-top: 6px;
      }

      .tm-top-split {
        display: grid;
        grid-template-columns: minmax(0, 1.35fr) minmax(300px, 1fr);
        gap: 18px;
        align-items: stretch;
        margin-bottom: 18px;
      }
      @media (max-width: 880px) {
        .tm-top-split {
          grid-template-columns: 1fr;
        }
      }
      .tm-media-box {
        background: rgba(15, 23, 42, 0.85);
        border: 1px solid rgba(56, 189, 248, 0.25);
        border-radius: 14px;
        padding: 14px 16px;
        display: flex;
        flex-direction: column;
      }
      .tm-media-label {
        font-size: 0.86rem;
        font-weight: 700;
        color: #7dd3fc;
        margin-bottom: 10px;
      }
      .tm-media-frame {
        flex: 1;
        min-height: 240px;
        background: #060d1a;
        border-radius: 10px;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .tm-media-img {
        width: 100%;
        height: 100%;
        max-height: 360px;
        object-fit: cover;
        display: block;
      }
      .tm-axes-box {
        background: rgba(15, 29, 44, 0.92);
        border: 1px solid rgba(56, 189, 248, 0.28);
        border-radius: 14px;
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .tm-axes-kicker {
        font-size: 0.72rem;
        font-weight: 800;
        letter-spacing: 0.08em;
        color: #38bdf8;
        text-transform: uppercase;
      }
      .tm-axes-box h3 {
        margin: 0 0 4px;
        font-size: 1.12rem;
        color: #ffffff;
        font-weight: 800;
      }
      .tm-axes-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .tm-axe-tab {
        width: 100%;
        text-align: left;
        padding: 10px 12px;
        border-radius: 8px;
        border: 1px solid rgba(148, 163, 184, 0.2);
        background: rgba(30, 41, 59, 0.65);
        color: #e2e8f0;
        font-size: 0.88rem;
        font-weight: 700;
        cursor: pointer;
        transition: all 0.18s ease;
      }
      .tm-axe-tab:hover,
      .tm-axe-tab.active {
        background: #0284c7;
        border-color: #38bdf8;
        color: #ffffff;
      }
      .tm-axe-card {
        background: rgba(30, 41, 59, 0.55);
        border: 1px solid rgba(56, 189, 248, 0.25);
        border-radius: 10px;
        padding: 12px 14px;
        margin-top: 4px;
      }
      .tm-axe-card-title {
        font-size: 0.94rem;
        font-weight: 800;
        color: #7dd3fc;
        margin-bottom: 6px;
      }
      .tm-axe-card-desc {
        margin: 0 0 10px;
        font-size: 0.85rem;
        color: #cbd5e1;
        line-height: 1.5;
      }
      .tm-jump-axe-btn {
        background: rgba(56, 189, 248, 0.18);
        color: #ffffff;
        border: 1px solid #38bdf8;
        border-radius: 7px;
        padding: 6px 12px;
        font-size: 0.82rem;
        font-weight: 700;
        cursor: pointer;
      }
      .tm-jump-axe-btn:hover {
        background: #0284c7;
      }
      .tm-resume-banner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        background: rgba(15, 29, 44, 0.92);
        border: 1px solid rgba(56, 189, 248, 0.3);
        border-radius: 12px;
        padding: 14px 18px;
        color: #ffffff;
        font-weight: 700;
        font-size: 0.95rem;
        cursor: pointer;
        margin-bottom: 16px;
      }
      .tm-resume-banner:hover {
        border-color: #38bdf8;
      }
      .tm-resume-toggle-icon {
        color: #38bdf8;
        font-size: 0.9rem;
      }
      .tm-resume-content {
        display: block;
      }
      .tm-resume-content.collapsed {
        display: none;
      }

      .tm-section {
        background: rgba(15, 23, 42, 0.78);
        border: 1px solid rgba(148, 163, 184, 0.16);
        border-radius: 14px;
        padding: 22px 24px;
        margin-bottom: 20px;
        scroll-margin-top: 90px;
        transition: border-color 0.3s ease, box-shadow 0.3s ease;
      }
      .tm-section.tm-flash {
        border-color: #38bdf8;
        box-shadow: 0 0 0 2px rgba(56, 189, 248, 0.35);
      }
      .tm-section h3 {
        margin: 0 0 14px;
        color: #38bdf8;
        font-size: 1.24rem;
        border-bottom: 1px solid rgba(56, 189, 248, 0.25);
        padding-bottom: 8px;
      }
      .tm-section h4 {
        margin: 16px 0 8px;
        color: #f8fafc;
        font-size: 1.03rem;
      }
      .tm-section ul, .tm-section ol {
        padding-left: 20px;
        margin: 8px 0 12px;
      }
      .tm-section li {
        margin-bottom: 6px;
      }
      .tm-section code {
        background: rgba(56, 189, 248, 0.14);
        color: #7dd3fc;
        padding: 2px 6px;
        border-radius: 5px;
        font-family: "Fira Code", monospace;
        font-size: 0.9em;
      }
      .tm-box {
        background: rgba(30, 41, 59, 0.58);
        border: 1px solid rgba(148, 163, 184, 0.15);
        border-radius: 10px;
        padding: 14px 16px;
        margin-bottom: 12px;
      }
      .tm-tip-box {
        background: rgba(217, 119, 6, 0.12);
        border: 1px solid rgba(251, 191, 36, 0.32);
        border-radius: 10px;
        padding: 14px 16px;
        margin-top: 12px;
      }
      .tm-tip-box h4 {
        color: #fbbf24;
        margin-top: 0;
      }
      .tm-figure-card {
        background: rgba(15, 23, 42, 0.9);
        border: 1px solid rgba(56, 189, 248, 0.25);
        border-radius: 12px;
        padding: 12px;
        margin: 14px 0;
        text-align: center;
      }
      .tm-svg {
        width: 100%;
        max-width: 760px;
        height: auto;
      }
      .tm-fig-caption {
        margin-top: 8px;
        font-size: 0.82rem;
        color: #94a3b8;
        font-style: italic;
      }

      /* Styles des simulations interactives */
      .tm-sim-card {
        background: #060a12;
        border: 1px solid rgba(251, 146, 60, 0.35);
        border-radius: 16px;
        padding: 18px 20px;
        margin: 18px 0;
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
      }
      .tm-sim-top {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        margin-bottom: 14px;
      }
      .tm-sim-tag {
        display: inline-block;
        font-size: 0.7rem;
        font-weight: 800;
        letter-spacing: 0.08em;
        padding: 3px 9px;
        border-radius: 999px;
        background: rgba(251, 146, 60, 0.16);
        color: #fdba74;
        border: 1px solid rgba(251, 146, 60, 0.35);
        margin-bottom: 5px;
      }
      .tm-sim-tag-amber {
        background: rgba(251, 191, 36, 0.16);
        color: #fde68a;
        border-color: rgba(251, 191, 36, 0.38);
      }
      .tm-sim-title {
        margin: 0 !important;
        font-size: 1.08rem !important;
        color: #fbbf24 !important;
        font-weight: 800;
      }
      .tm-sim-controls-bar {
        display: flex;
        flex-wrap: wrap;
        gap: 7px;
      }
      .tm-sim-btn {
        background: rgba(30, 41, 59, 0.9);
        color: #f8fafc;
        border: 1px solid rgba(148, 163, 184, 0.32);
        border-radius: 8px;
        padding: 6px 11px;
        font-size: 0.78rem;
        font-weight: 700;
        cursor: pointer;
        transition: all 0.15s ease;
      }
      .tm-sim-btn:hover,
      .tm-sim-btn.active {
        background: #ea580c;
        border-color: #fb923c;
        color: #ffffff;
      }
      .tm-sim-grid-ad {
        display: grid;
        grid-template-columns: minmax(260px, 1fr) minmax(290px, 1.25fr);
        gap: 18px;
        align-items: center;
      }
      @media (max-width: 820px) {
        .tm-sim-grid-ad {
          grid-template-columns: 1fr;
        }
      }
      .tm-sim-left-ad {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
      }
      .tm-ad-status {
        font-size: 0.88rem;
        font-weight: 800;
        color: #fb923c;
        text-align: center;
      }
      .tm-ad-piston-wrap {
        position: relative;
        width: 100%;
        max-width: 250px;
        display: flex;
        justify-content: center;
      }
      .tm-ad-insulation-badge {
        position: absolute;
        left: 0;
        top: 66px;
        background: #0f172a;
        color: #e2e8f0;
        border: 1px solid #64748b;
        border-radius: 4px;
        padding: 2px 6px;
        font-size: 0.65rem;
        font-weight: 800;
        letter-spacing: 0.05em;
      }
      .tm-ad-svg {
        width: 220px;
        height: 215px;
      }
      .tm-ad-readout {
        width: 100%;
        max-width: 220px;
        font-family: "Fira Code", monospace;
        font-size: 0.92rem;
        color: #f8fafc;
        background: rgba(15, 23, 42, 0.8);
        border: 1px solid rgba(148, 163, 184, 0.2);
        border-radius: 10px;
        padding: 10px 14px;
      }
      .tm-ad-row {
        display: grid;
        grid-template-columns: 44px 18px 1fr;
        align-items: center;
        margin-bottom: 3px;
      }
      .tm-ad-row-accent {
        color: #fbbf24;
        margin-top: 4px;
      }
      .tm-ad-divider {
        border-top: 1px solid rgba(226, 232, 240, 0.35);
        margin: 5px 0;
      }
      .tm-sim-right-ad {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .tm-slider-box {
        background: rgba(15, 23, 42, 0.85);
        border: 1px solid rgba(148, 163, 184, 0.22);
        border-radius: 10px;
        padding: 10px 14px;
        font-size: 0.85rem;
      }
      .tm-range {
        width: 100%;
        margin-top: 6px;
        accent-color: #fb923c;
        cursor: pointer;
      }
      .tm-ad-chart-svg {
        width: 100%;
        height: auto;
        background: rgba(15, 23, 42, 0.65);
        border-radius: 10px;
        border: 1px solid rgba(148, 163, 184, 0.16);
      }

      /* Styles Carnot */
      .tm-cn-panel {
        background: rgba(15, 23, 42, 0.78);
        border: 1px solid rgba(148, 163, 184, 0.2);
        border-radius: 12px;
        padding: 14px;
      }
      .tm-cn-grid {
        display: grid;
        grid-template-columns: minmax(190px, 0.9fr) minmax(240px, 1.3fr);
        gap: 14px;
        align-items: center;
      }
      @media (max-width: 780px) {
        .tm-cn-grid {
          grid-template-columns: 1fr;
        }
      }
      .tm-cn-cyl-col {
        display: flex;
        flex-direction: column;
        align-items: center;
      }
      .tm-cn-temp-readout {
        font-size: 1rem;
        font-weight: 800;
        color: #7dd3fc;
      }
      .tm-cn-substatus {
        font-size: 0.78rem;
        color: #cbd5e1;
        margin-bottom: 4px;
      }
      .tm-cn-cyl-svg {
        width: 195px;
        height: 215px;
      }
      .tm-cn-pv-svg {
        width: 100%;
        height: auto;
      }
      .tm-cn-area-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 16px;
        align-items: center;
      }
      .tm-cn-area-diagram {
        text-align: center;
      }
      .tm-cn-diag-title {
        font-size: 0.95rem;
        font-weight: 700;
        color: #e2e8f0;
        margin-bottom: 4px;
      }
      .tm-cn-caption-box {
        text-align: center;
        margin-top: 10px;
        padding-top: 10px;
        border-top: 1px solid rgba(148, 163, 184, 0.16);
      }
      .tm-cn-step-heading {
        font-size: 1.02rem;
        font-weight: 800;
        color: #ffffff;
      }

      .tm-sim-card-teal {
        border-color: rgba(45, 212, 191, 0.38);
      }
      .tm-sim-tag-teal {
        background: rgba(45, 212, 191, 0.16);
        color: #5eead4;
        border-color: rgba(45, 212, 191, 0.38);
      }
      .tm-sim-title-teal {
        color: #2dd4bf !important;
      }
      .tm-mc-btn.active {
        background: #0d9488;
        border-color: #2dd4bf;
        color: #ffffff;
      }
      .tm-mc-status {
        color: #2dd4bf;
      }
      .tm-mc-svg {
        width: 245px;
        height: 215px;
      }
      .tm-mc-readout {
        max-width: 245px;
      }
      .tm-ad-row-teal {
        color: #5eead4;
        margin-top: 4px;
      }
      .tm-mc-range {
        accent-color: #2dd4bf;
      }
      .tm-mc-info-panel {
        background: rgba(15, 23, 42, 0.82);
        border: 1px solid rgba(45, 212, 191, 0.24);
        border-radius: 10px;
        padding: 12px 14px;
      }
      .tm-mc-info-head {
        font-size: 0.9rem;
        font-weight: 800;
        color: #5eead4;
        margin-bottom: 6px;
      }
      .tm-mc-info-line {
        margin: 4px 0;
        font-size: 0.84rem;
        color: #cbd5e1;
      }

      .tm-cn-step-sub {
        font-size: 0.84rem;
        color: #94a3b8;
        margin-top: 3px;
      }
    `;
    document.head.appendChild(style);
  }

  function findDisciplinesGridAndLastCard() {
    const biostatCard = document.getElementById("bs-biostat-branch-card");
    if (biostatCard && biostatCard.parentElement) {
      return { grid: biostatCard.parentElement, anchorCard: biostatCard };
    }

    const cellCard = document.getElementById("bc-complete-course-card");
    if (cellCard && cellCard.parentElement) {
      return { grid: cellCard.parentElement, anchorCard: cellCard };
    }

    const headings = Array.from(document.querySelectorAll("h1, h2, h3, h4, h5, a, button, div, span, p"));
    const titleEl = headings.find(el => {
      if (el.children.length > 0) return false;
      const t = el.textContent && el.textContent.trim();
      return t === "Biostatistique" || t === "biologie cellulaire cours complete" || t === "Géologie";
    });
    if (!titleEl) return { grid: null, anchorCard: null };

    let curr = titleEl.parentElement;
    while (curr && curr !== document.body) {
      const parent = curr.parentElement;
      if (parent && parent.children.length >= 2) {
        const pStyle = window.getComputedStyle(parent);
        const isRowOrGrid =
          pStyle.display.includes("grid") ||
          (pStyle.display.includes("flex") && pStyle.flexDirection !== "column") ||
          parent.id === "disciplines" ||
          (parent.className && String(parent.className).toLowerCase().includes("grid"));
        if (isRowOrGrid) {
          return { grid: parent, anchorCard: curr };
        }
      }
      curr = curr.parentElement;
    }

    const fallbackCard = titleEl.closest("a, button, article, li, [class*='card'], [class*='discipline'], [class*='item']") || titleEl.parentElement;
    return { grid: fallbackCard ? fallbackCard.parentElement : null, anchorCard: fallbackCard };
  }

  function ensureThermomecaBranchCard() {
    if (document.getElementById("tm-thermomeca-branch-card")) return;
    const { grid, anchorCard } = findDisciplinesGridAndLastCard();
    if (!grid) return;

    const card = document.createElement("div");
    card.id = "tm-thermomeca-branch-card";
    card.className = "tm-branch-card";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.innerHTML = `
      <img src="${MAIN_CARD_IMG}" alt="${MAIN_BRANCH_TITLE}" class="tm-card-thumb" onerror="this.style.display='none'"/>
      <div class="tm-branch-body">
        <h3 class="tm-branch-title">${MAIN_BRANCH_TITLE}</h3>
        <p class="tm-branch-desc">${MAIN_BRANCH_SUBTITLE}</p>
      </div>
    `;

    const triggerOpen = (e) => {
      e.preventDefault();
      e.stopPropagation();
      openThermomecaHub();
    };

    card.addEventListener("click", triggerOpen, true);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") triggerOpen(e);
    });

    if (anchorCard && anchorCard.parentElement === grid) {
      anchorCard.insertAdjacentElement("afterend", card);
    } else {
      grid.appendChild(card);
    }
  }

  let activeSimCleanups = [];
  function runSimCleanups() {
    activeSimCleanups.forEach(fn => {
      try { if (typeof fn === "function") fn(); } catch (_) {}
    });
    activeSimCleanups = [];
  }

  function restoreMainPage(container, parent) {
    runSimCleanups();
    if (container) container.style.display = "none";
    Array.from(parent.children).forEach(child => {
      if (child.id !== "tm-thermomeca-detail-view" && child.dataset.tmPrevDisplay) {
        child.style.display = child.dataset.tmPrevDisplay === "__EMPTY__" ? "" : child.dataset.tmPrevDisplay;
      }
    });
  }

  function bindSubjectCourseEvents(container, parent, subjectKey) {
    runSimCleanups();
    if (subjectKey === "meca") {
      const cleanMc = mountPenduleSimulation(container);
      if (cleanMc) activeSimCleanups.push(cleanMc);
    }
    if (subjectKey === "thermo") {
      const cleanAd = mountAdiabaticSimulation(container);
      const cleanCn = mountCarnotSimulation(container);
      if (cleanAd) activeSimCleanups.push(cleanAd);
      if (cleanCn) activeSimCleanups.push(cleanCn);
    }

    const axes = subjectKey === "thermo" ? THERMO_AXES : MECA_AXES;

    const backToChoiceBtn = container.querySelector("#tm-back-to-choice");
    if (backToChoiceBtn) {
      backToChoiceBtn.addEventListener("click", () => {
        runSimCleanups();
        renderSubbranchHub(container, parent, subjectKey);
      });
    }

    const backToBranchesBtn = container.querySelector("#tm-course-back-branches");
    if (backToBranchesBtn) {
      backToBranchesBtn.addEventListener("click", () => {
        restoreMainPage(container, parent);
      });
    }

    const axeTabs = container.querySelectorAll(".tm-axe-tab");
    const titleEl = container.querySelector("#tm-active-axe-title");
    const descEl = container.querySelector("#tm-active-axe-desc");
    const jumpBtn = container.querySelector("#tm-jump-to-axe");

    axeTabs.forEach(tab => {
      tab.addEventListener("click", () => {
        const axeId = tab.getAttribute("data-axe-id");
        const axe = axes.find(a => a.id === axeId) || axes[0];
        axeTabs.forEach(t => t.classList.toggle("active", t === tab));
        if (titleEl) titleEl.textContent = axe.fullTitle;
        if (descEl) descEl.textContent = axe.summary;
        if (jumpBtn) jumpBtn.setAttribute("data-target", axe.target);
      });
    });

    if (jumpBtn) {
      jumpBtn.addEventListener("click", () => {
        const targetId = jumpBtn.getAttribute("data-target");
        const resumeContent = container.querySelector("#tm-resume-content");
        const resumeIcon = container.querySelector("#tm-resume-icon");
        if (resumeContent && resumeContent.classList.contains("collapsed")) {
          resumeContent.classList.remove("collapsed");
          if (resumeIcon) resumeIcon.textContent = "▼";
        }
        const sec = container.querySelector("#" + targetId);
        if (sec) {
          sec.scrollIntoView({ behavior: "smooth", block: "start" });
          sec.classList.remove("tm-flash");
          void sec.offsetWidth;
          sec.classList.add("tm-flash");
          setTimeout(() => sec.classList.remove("tm-flash"), 1800);
        }
      });
    }

    const resumeBanner = container.querySelector("#tm-toggle-resume");
    if (resumeBanner) {
      const toggleFn = () => {
        const content = container.querySelector("#tm-resume-content");
        const icon = container.querySelector("#tm-resume-icon");
        if (!content) return;
        const isCollapsed = content.classList.toggle("collapsed");
        if (icon) icon.textContent = isCollapsed ? "▶" : "▼";
      };
      resumeBanner.addEventListener("click", toggleFn);
      resumeBanner.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleFn();
        }
      });
    }
  }

  function renderSubjectCourse(container, parent, subjectKey) {
    container.innerHTML = buildSubjectCourseHTML(subjectKey);
    bindSubjectCourseEvents(container, parent, subjectKey);
    container.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderChoiceHub(container, parent) {
    runSimCleanups();
    container.innerHTML = buildChoiceHubHTML();

    const backBtn = container.querySelector("#tm-back-to-branches");
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        restoreMainPage(container, parent);
      });
    }

    const thermoCard = container.querySelector("#tm-open-thermo");
    if (thermoCard) {
      const openThermo = (e) => {
        e.preventDefault();
        e.stopPropagation();
        renderSubbranchHub(container, parent, "thermo");
      };
      thermoCard.addEventListener("click", openThermo);
      thermoCard.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") openThermo(e);
      });
    }

    const mecaCard = container.querySelector("#tm-open-meca");
    if (mecaCard) {
      const openMeca = (e) => {
        e.preventDefault();
        e.stopPropagation();
        renderSubbranchHub(container, parent, "meca");
      };
      mecaCard.addEventListener("click", openMeca);
      mecaCard.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") openMeca(e);
      });
    }

    container.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderSubjectResource(container, parent, subjectKey, section) {
    runSimCleanups();
    container.innerHTML = buildSubjectResourceHTML(subjectKey, section);

    const backToSubbranchesBtn = container.querySelector("#tm-resource-back-to-subbranches");
    if (backToSubbranchesBtn) {
      backToSubbranchesBtn.addEventListener("click", () => {
        renderSubbranchHub(container, parent, subjectKey);
      });
    }

    const backToBranchesBtn = container.querySelector("#tm-resource-back-to-branches");
    if (backToBranchesBtn) {
      backToBranchesBtn.addEventListener("click", () => {
        restoreMainPage(container, parent);
      });
    }

    container.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderSubbranchHub(container, parent, subjectKey) {
    runSimCleanups();
    const sectionPrefix = "tm-" + subjectKey;
    const cardPrefix = "tm-open-" + subjectKey;
    container.innerHTML = buildSubbranchHubHTML(subjectKey);

    const backToBranchesBtn = container.querySelector("#" + sectionPrefix + "-back-to-branches");
    if (backToBranchesBtn) {
      backToBranchesBtn.addEventListener("click", () => {
        restoreMainPage(container, parent);
      });
    }

    const backToChoiceBtn = container.querySelector("#" + sectionPrefix + "-back-to-choice");
    if (backToChoiceBtn) {
      backToChoiceBtn.addEventListener("click", () => {
        renderChoiceHub(container, parent);
      });
    }

    const subbranches = [
      { id: cardPrefix + "-course", open: () => renderSubjectCourse(container, parent, subjectKey) },
      { id: cardPrefix + "-td", open: () => renderSubjectResource(container, parent, subjectKey, "td") },
      { id: cardPrefix + "-exams", open: () => renderSubjectResource(container, parent, subjectKey, "exams") },
      { id: cardPrefix + "-video", open: () => renderSubjectResource(container, parent, subjectKey, "video") }
    ];

    subbranches.forEach(item => {
      const card = container.querySelector("#" + item.id);
      if (!card) return;
      const open = event => {
        event.preventDefault();
        event.stopPropagation();
        item.open();
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") open(event);
      });
    });

    container.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function openThermomecaHub() {
    const { grid } = findDisciplinesGridAndLastCard();
    const parent = (grid && grid.parentElement) || document.querySelector("main") || document.body;
    if (!parent) return;

    Array.from(parent.children).forEach(child => {
      if (child.id !== "tm-thermomeca-detail-view") {
        if (!child.dataset.tmPrevDisplay) {
          child.dataset.tmPrevDisplay = child.style.display || "__EMPTY__";
        }
        child.style.display = "none";
      }
    });

    let detailView = document.getElementById("tm-thermomeca-detail-view");
    if (!detailView) {
      detailView = document.createElement("div");
      detailView.id = "tm-thermomeca-detail-view";
      detailView.className = "tm-detail-page";
      parent.appendChild(detailView);
    } else {
      detailView.style.display = "block";
    }

    renderChoiceHub(detailView, parent);
  }

  function syncThermomeca() {
    injectThermomecaStyles();
    ensureThermomecaBranchCard();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", syncThermomeca);
  } else {
    syncThermomeca();
  }

  const tmObserver = new MutationObserver(() => {
    syncThermomeca();
  });
  tmObserver.observe(document.body, { childList: true, subtree: true });

  window.openThermomecaHub = openThermomecaHub;
})();
