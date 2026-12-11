(function() {
  const MODULE_ID = "ta-inside-branch";
  const STYLE_ID = "ta-inside-branch-style";

  function isVisible(el) {
    if (!el) return false;
    const cs = window.getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) === 0) return false;
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }

  function findOpenTechniquesAnalyseDetailContainer() {
    const all = Array.from(document.querySelectorAll("main, section, article, div"));
    let best = null;
    let bestScore = -Infinity;

    for (const el of all) {
      if (!el || el.id === MODULE_ID || el.closest("#" + MODULE_ID)) continue;
      if (!isVisible(el)) continue;

      const rect = el.getBoundingClientRect();
      if (rect.width < 300 || rect.height < 180) continue;

      const rawText = (el.innerText || "").trim();
      const lower = rawText.toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ");

      const hasRetour = lower.includes("retour aux branches") || lower.includes("retour");
      const hasTA = lower.includes("techniques d'analyse") || lower.includes("technique d'analyse") || lower.includes("techniques danalyse");
      const hasDetailMarkers =
        lower.includes("les axes de techniques d'analyse") ||
        lower.includes("résumé complet") ||
        lower.includes("vidéo — techniques d'analyse") ||
        lower.includes("vidéo - techniques d'analyse") ||
        lower.includes("axe 1") ||
        lower.includes("axe 2") ||
        lower.includes("axe 3");

      if (!hasRetour || !hasTA || !hasDetailMarkers) continue;

      const hasOtherBranchCards =
        lower.includes("biostatistique") &&
        lower.includes("thermodynamique") &&
        !lower.includes("retour aux branches");

      if (hasOtherBranchCards) continue;

      let score = 5000;
      if (lower.includes("retour aux branches")) score += 3000;
      if (lower.includes("les axes de techniques d'analyse")) score += 2500;
      if (lower.includes("résumé complet")) score += 2000;
      if (el.tagName === "SECTION" || el.tagName === "ARTICLE" || el.tagName === "MAIN") {
        score += 1200;
      }
      score -= (rect.width * rect.height) * 0.0005;

      if (score > bestScore) {
        bestScore = score;
        best = el;
      }
    }

    return best;
  }

  function ensureStyle() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      #${MODULE_ID} {
        margin: 24px 0 12px;
        padding: 18px;
        border-radius: 16px;
        background: radial-gradient(circle at top, #1b2856 0%, #0d132b 62%, #090c1d 100%);
        border: 1px solid rgba(167, 139, 250, 0.35);
        color: #f8fafc;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        width: 100%;
        box-sizing: border-box;
        position: relative;
        z-index: 20;
      }
      #${MODULE_ID} .ta-top {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding-bottom: 12px;
        margin-bottom: 14px;
        border-bottom: 1px solid rgba(167, 139, 250, 0.22);
      }
      #${MODULE_ID} .ta-badge-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        background: #b794f4;
        color: #120b29;
        font-weight: 800;
        font-size: 0.78rem;
        padding: 5px 12px;
        border-radius: 999px;
      }
      #${MODULE_ID} .ta-top h3 {
        margin: 6px 0 0;
        font-size: 1.15rem;
        color: #ffffff;
      }
      #${MODULE_ID} .ta-sub {
        margin: 3px 0 0;
        font-size: 0.82rem;
        color: #cbd5e1;
      }
      #${MODULE_ID} .ta-nav {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 14px;
      }
      #${MODULE_ID} .ta-tab {
        background: rgba(255,255,255,0.07);
        color: #e2e8f0;
        border: 1px solid rgba(167,139,250,0.3);
        padding: 8px 14px;
        border-radius: 999px;
        font-size: 0.82rem;
        font-weight: 700;
        cursor: pointer;
        transition: 0.15s ease;
      }
      #${MODULE_ID} .ta-tab.active {
        background: #f6ad55;
        color: #141008;
        border-color: #f6ad55;
      }
      #${MODULE_ID} .ta-section {
        display: none;
      }
      #${MODULE_ID} .ta-section.active {
        display: block;
      }
      #${MODULE_ID} .ta-cards {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
        gap: 16px;
      }
      #${MODULE_ID} .ta-card {
        background: linear-gradient(180deg, rgba(25, 39, 82, 0.94), rgba(11, 17, 38, 0.98));
        border: 1px solid rgba(148, 163, 184, 0.25);
        border-radius: 16px;
        padding: 14px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      #${MODULE_ID} .ta-card.light-hplc {
        background: linear-gradient(180deg, #f8fafc 0%, #eef2ff 100%);
        color: #0f172a;
        border-color: #cbd5e1;
      }
      #${MODULE_ID} .ta-card-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      #${MODULE_ID} .ta-step-pill {
        background: #34d399;
        color: #06281e;
        font-weight: 800;
        font-size: 0.74rem;
        padding: 3px 10px;
        border-radius: 999px;
        white-space: nowrap;
      }
      #${MODULE_ID} .ta-step-pill.pink {
        background: #f472b6;
        color: #2b0618;
      }
      #${MODULE_ID} .ta-step-pill.gold {
        background: #fbbf24;
        color: #291a02;
      }
      #${MODULE_ID} .ta-step-pill.cyan {
        background: #38bdf8;
        color: #062538;
      }
      #${MODULE_ID} .ta-card h4 {
        margin: 0;
        font-size: 0.98rem;
        font-weight: 800;
      }
      #${MODULE_ID} canvas.ta-stage {
        width: 100%;
        height: 315px;
        border-radius: 14px;
        display: block;
      }
      #${MODULE_ID} .ta-caption-box {
        background: rgba(9, 13, 28, 0.94);
        border: 1px solid rgba(167, 139, 250, 0.35);
        border-radius: 12px;
        padding: 10px 13px;
        text-align: center;
        font-size: 0.86rem;
        font-weight: 700;
        color: #ffffff;
        line-height: 1.45;
      }
      #${MODULE_ID} .ta-card.light-hplc .ta-caption-box {
        background: #0f172a;
        color: #ffffff;
        border-color: #1e293b;
      }
      #${MODULE_ID} .ta-caption-box .em {
        color: #fbbf24;
      }
      #${MODULE_ID} .ta-legend {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 7px;
        font-size: 0.74rem;
        font-weight: 700;
      }
      #${MODULE_ID} .ta-leg-item {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 3px 9px;
        border-radius: 999px;
        background: rgba(255,255,255,0.1);
      }
      #${MODULE_ID} .ta-card.light-hplc .ta-leg-item {
        background: rgba(15,23,42,0.08);
        color: #0f172a;
      }
      #${MODULE_ID} .ta-dot {
        width: 9px;
        height: 9px;
        border-radius: 50%;
        display: inline-block;
      }
      #${MODULE_ID} .ta-bar {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
      }
      #${MODULE_ID} .ta-btn {
        background: rgba(183, 148, 244, 0.22);
        color: #e9d5ff;
        border: 1px solid rgba(183, 148, 244, 0.5);
        padding: 6px 12px;
        border-radius: 999px;
        font-size: 0.78rem;
        font-weight: 700;
        cursor: pointer;
      }
      #${MODULE_ID} .ta-card.light-hplc .ta-btn {
        background: #1e293b;
        color: #ffffff;
        border-color: #0f172a;
      }
      #${MODULE_ID} .ta-btn.active-mode {
        background: #fbbf24;
        color: #111827;
        border-color: #fbbf24;
      }
      #${MODULE_ID} .ta-ctl {
        display: flex;
        flex-direction: column;
        gap: 2px;
        flex: 1;
        min-width: 115px;
        font-size: 0.75rem;
      }
      #${MODULE_ID} .ta-ctl input,
      #${MODULE_ID} .ta-ctl select {
        width: 100%;
        accent-color: #fbbf24;
        background: #0f172a;
        color: #ffffff;
        border: 1px solid #475569;
        border-radius: 7px;
        padding: 4px 6px;
        font-size: 0.75rem;
      }
      #${MODULE_ID} .ta-lcd {
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        font-size: 0.75rem;
        font-weight: 700;
        background: #fbbf24;
        color: #111827;
        padding: 5px 10px;
        border-radius: 999px;
        white-space: nowrap;
      }
    `;
    document.head.appendChild(style);
  }

  function createModuleElement() {
    const wrap = document.createElement("div");
    wrap.id = MODULE_ID;
    wrap.innerHTML = `
      <div class="ta-top">
        <div>
          <span class="ta-badge-pill">🧪 Techniques d'analyse • Simulations détaillées</span>
          <h3>Simulations interactives — CCM, HPLC, Exclusion stérique &amp; Échange d'ions</h3>
          <p class="ta-sub">من البداية (Lancer / Injection) إلى النهاية (Éluant / Détection / Sortie) داخل فرع Techniques d'analyse.</p>
        </div>
        <button class="ta-btn" id="ta-toggle-inside">Masquer / Afficher</button>
      </div>

      <div id="ta-inside-body">
        <div class="ta-nav">
          <button class="ta-tab active" data-ta-sec="ccm">1. CCM &amp; Capillarité</button>
          <button class="ta-tab" data-ta-sec="hplc">2. HPLC &amp; Ordre C18</button>
          <button class="ta-tab" data-ta-sec="sec">3. Exclusion stérique (SEC)</button>
          <button class="ta-tab" data-ta-sec="iex">4. Échange d'ions &amp; Adsorption</button>
          <button class="ta-tab" data-ta-sec="spectro">5. Spectrophotométrie</button>
        </div>

        <!-- 1. CCM -->
        <div id="ta-sec-ccm" class="ta-section active">
          <div class="ta-cards">
            <div class="ta-card">
              <div class="ta-card-top">
                <h4>Le principe • Plaque CCM (Étapes 1 &amp; 2)</h4>
                <span class="ta-step-pill gold">Toujours 2 phases</span>
              </div>
              <canvas id="cv-ccm-prep" class="ta-stage" width="520" height="315"></canvas>
              <div class="ta-caption-box" id="cap-ccm-prep">
                <span class="em">Phase fixe</span> (plaque/papier) + <span class="em">Phase mobile</span> (solvant = éluant)
              </div>
              <div class="ta-bar">
                <button class="ta-btn active-mode" id="btn-ccm-p1">Principe (2 phases)</button>
                <button class="ta-btn" id="btn-ccm-p2">Plaque CCM</button>
                <button class="ta-btn" id="btn-ccm-p3">Étape 1 : Ligne</button>
                <button class="ta-btn" id="btn-ccm-p4">Étape 2 : Goutte</button>
              </div>
            </div>

            <div class="ta-card">
              <div class="ta-card-top">
                <h4>Lancer → Capillarité → Rf (M, A, B)</h4>
                <span class="ta-step-pill">Lancer → Fin</span>
              </div>
              <canvas id="cv-ccm-mig" class="ta-stage" width="520" height="315"></canvas>
              <div class="ta-caption-box" id="cap-ccm-mig">
                Cliquez sur <span class="em">Lancer</span> : montée capillaire de l'éluant et séparation de M, A, B
              </div>
              <div class="ta-legend">
                <span class="ta-leg-item"><i class="ta-dot" style="background:#92400e"></i>M (Mélange)</span>
                <span class="ta-leg-item"><i class="ta-dot" style="background:#ef4444"></i>A (Rf élevé)</span>
                <span class="ta-leg-item"><i class="ta-dot" style="background:#22c55e"></i>B (Rf moyen)</span>
                <span class="ta-leg-item"><i class="ta-dot" style="background:#3b82f6"></i>Retenue</span>
              </div>
              <div class="ta-bar">
                <button class="ta-btn active-mode" id="btn-ccm-run">▶ Lancer / Rejouer</button>
                <div class="ta-ctl">
                  <label>Éluant : <span id="lbl-ccm-solv">75%</span></label>
                  <input type="range" id="rng-ccm-solv" min="25" max="100" value="75">
                </div>
                <div class="ta-lcd" id="lcd-ccm-rf">Rf(A) = --</div>
              </div>
            </div>
          </div>
        </div>

        <!-- 2. HPLC -->
        <div id="ta-sec-hplc" class="ta-section">
          <div class="ta-cards">
            <div class="ta-card light-hplc">
              <div class="ta-card-top">
                <h4>HPLC Complet : Pompe → Colonne → UV → Pics</h4>
                <span class="ta-step-pill">LANCER → FIN</span>
              </div>
              <canvas id="cv-hplc-col" class="ta-stage" width="520" height="315"></canvas>
              <div class="ta-caption-box" id="cap-hplc-col">
                <span class="em">Injection</span> → traversée de colonne → <span class="em">Détecteur UV</span> → chromatogramme
              </div>
              <div class="ta-legend">
                <span class="ta-leg-item"><i class="ta-dot" style="background:#38bdf8"></i>polaire</span>
                <span class="ta-leg-item"><i class="ta-dot" style="background:#4ade80"></i>intermédiaire</span>
                <span class="ta-leg-item"><i class="ta-dot" style="background:#fb923c"></i>apolaire</span>
              </div>
              <div class="ta-bar">
                <button class="ta-btn active-mode" id="btn-hplc-inj">▶ Lancer injection</button>
                <div class="ta-ctl">
                  <label>Pression (bar) : <span id="lbl-hplc-bar">180</span></label>
                  <input type="range" id="rng-hplc-bar" min="80" max="320" value="180">
                </div>
                <div class="ta-lcd" id="lcd-hplc-stage">Prêt</div>
              </div>
            </div>

            <div class="ta-card light-hplc">
              <div class="ta-card-top">
                <h4>Séparation C18 : Interaction → Élution finale</h4>
                <span class="ta-step-pill pink">Chaînes C18</span>
              </div>
              <canvas id="cv-hplc-c18" class="ta-stage" width="520" height="315"></canvas>
              <div class="ta-caption-box" id="cap-hplc-c18">
                <span class="em">Le polaire</span> sort en premier (phase inverse + éluant polaire)
              </div>
              <div class="ta-legend">
                <span class="ta-leg-item"><i class="ta-dot" style="background:#0ea5e9"></i>polaire</span>
                <span class="ta-leg-item"><i class="ta-dot" style="background:#4ade80"></i>intermédiaire</span>
                <span class="ta-leg-item"><i class="ta-dot" style="background:#fb923c"></i>apolaire</span>
                <span class="ta-leg-item"><i class="ta-dot" style="background:#facc15"></i>chaînes C18</span>
              </div>
              <div class="ta-bar">
                <div class="ta-ctl">
                  <label>Mode chromatographique</label>
                  <select id="sel-hplc-mode">
                    <option value="rp">Phase inverse • Mobile polaire</option>
                    <option value="np">Phase normale • Mobile apolaire</option>
                  </select>
                </div>
                <button class="ta-btn active-mode" id="btn-hplc-sep">▶ Lancer séparation</button>
              </div>
            </div>
          </div>
        </div>

        <!-- 3. EXCLUSION STÉRIQUE (SEC / GPC) -->
        <div id="ta-sec-sec" class="ta-section">
          <div class="ta-cards">
            <div class="ta-card">
              <div class="ta-card-top">
                <h4>Chromatographie d'exclusion stérique (SEC / GPC)</h4>
                <span class="ta-step-pill cyan">Taille moléculaire</span>
              </div>
              <canvas id="cv-sec-main" class="ta-stage" width="520" height="315"></canvas>
              <div class="ta-caption-box" id="cap-sec-main">
                <span class="em">Grandes molécules</span> exclues des pores → sortent <span class="em">en premier</span> (Ve petit) • <span class="em">Petites</span> entrent dans les pores → sortent <span class="em">en dernier</span>
              </div>
              <div class="ta-legend">
                <span class="ta-leg-item"><i class="ta-dot" style="background:#f472b6"></i>Grande (exclue • sort 1ère)</span>
                <span class="ta-leg-item"><i class="ta-dot" style="background:#fbbf24"></i>Moyenne (pores partiels)</span>
                <span class="ta-leg-item"><i class="ta-dot" style="background:#38bdf8"></i>Petite (entre dans pores • sort dernière)</span>
                <span class="ta-leg-item"><i class="ta-dot" style="background:#94a3b8"></i>Billes poreuses (gel)</span>
              </div>
              <div class="ta-bar">
                <button class="ta-btn active-mode" id="btn-sec-run">▶ Lancer élution SEC</button>
                <div class="ta-ctl">
                  <label>Taille des pores : <span id="lbl-sec-pore">Moyens (100 Å)</span></label>
                  <input type="range" id="rng-sec-pore" min="1" max="3" step="1" value="2">
                </div>
                <div class="ta-lcd" id="lcd-sec-order">1er : Grande</div>
              </div>
            </div>

            <div class="ta-card">
              <div class="ta-card-top">
                <h4>Profil d'élution SEC : Volume d'élution (Ve) &amp; Masse (M)</h4>
                <span class="ta-step-pill gold">Vo → Vt</span>
              </div>
              <canvas id="cv-sec-curve" class="ta-stage" width="520" height="315"></canvas>
              <div class="ta-caption-box" id="cap-sec-curve">
                Volume mort <span class="em">Vo</span> (exclusion totale) → <span class="em">Ve</span> intermédiaire → Volume total <span class="em">Vt</span> (perméation totale)
              </div>
              <div class="ta-legend">
                <span class="ta-leg-item"><i class="ta-dot" style="background:#f472b6"></i>Pic Grande (Vo)</span>
                <span class="ta-leg-item"><i class="ta-dot" style="background:#fbbf24"></i>Pic Moyenne</span>
                <span class="ta-leg-item"><i class="ta-dot" style="background:#38bdf8"></i>Pic Petite (Vt)</span>
              </div>
              <div class="ta-bar">
                <button class="ta-btn active-mode" id="btn-sec-replay">↻ Rejouer pic par pic</button>
                <div class="ta-lcd" id="lcd-sec-ve">Vo &lt; Ve &lt; Vt</div>
              </div>
            </div>
          </div>
        </div>

        <!-- 4. ÉCHANGE D'IONS & ADSORPTION -->
        <div id="ta-sec-iex" class="ta-section">
          <div class="ta-cards">
            <div class="ta-card">
              <div class="ta-card-top">
                <h4>Chromatographie d'échange d'ions (IEX) : Fixation → Élution</h4>
                <span class="ta-step-pill pink">Charges (+ / −)</span>
              </div>
              <canvas id="cv-iex-main" class="ta-stage" width="520" height="315"></canvas>
              <div class="ta-caption-box" id="cap-iex-main">
                1. <span class="em">Fixation</span> électrostatique sur la résine → 2. Ajout de <span class="em">sel / pH</span> → 3. <span class="em">Déplacement &amp; élution</span>
              </div>
              <div class="ta-legend">
                <span class="ta-leg-item"><i class="ta-dot" style="background:#ef4444"></i>Cation (+) retenu (échangeur cationique −)</span>
                <span class="ta-leg-item"><i class="ta-dot" style="background:#38bdf8"></i>Anion / neutre non retenu</span>
                <span class="ta-leg-item"><i class="ta-dot" style="background:#fbbf24"></i>Ion éluant (Na⁺ / sel)</span>
              </div>
              <div class="ta-bar">
                <button class="ta-btn active-mode" id="btn-iex-run">▶ Lancer Fixation → Élution</button>
                <div class="ta-ctl">
                  <label>Force ionique (sel) : <span id="lbl-iex-salt">60%</span></label>
                  <input type="range" id="rng-iex-salt" min="10" max="100" value="60">
                </div>
                <div class="ta-lcd" id="lcd-iex-step">Étape : --</div>
              </div>
            </div>

            <div class="ta-card">
              <div class="ta-card-top">
                <h4>Chromatographie d'adsorption (Phase solide active)</h4>
                <span class="ta-step-pill">Adsorption / Désorption</span>
              </div>
              <canvas id="cv-ads-main" class="ta-stage" width="520" height="315"></canvas>
              <div class="ta-caption-box" id="cap-ads-main">
                Les molécules <span class="em">fortement adsorbées</span> (polaires sur silice/alumine) restent plus longtemps que les <span class="em">faiblement adsorbées</span>
              </div>
              <div class="ta-legend">
                <span class="ta-leg-item"><i class="ta-dot" style="background:#34d399"></i>Faiblement adsorbé (sort vite)</span>
                <span class="ta-leg-item"><i class="ta-dot" style="background:#f97316"></i>Fortement adsorbé (désorbé par éluant fort)</span>
                <span class="ta-leg-item"><i class="ta-dot" style="background:#a78bfa"></i>Sites actifs d'adsorption</span>
              </div>
              <div class="ta-bar">
                <button class="ta-btn active-mode" id="btn-ads-run">▶ Lancer Adsorption</button>
                <div class="ta-ctl">
                  <label>Pouvoir éluant : <span id="lbl-ads-el">70%</span></label>
                  <input type="range" id="rng-ads-el" min="20" max="100" value="70">
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 5. SPECTROPHOTOMÉTRIE -->
        <div id="ta-sec-spectro" class="ta-section">
          <div class="ta-cards">
            <div class="ta-card">
              <div class="ta-card-top">
                <h4>Spectrophotométrie • Onde, Faisceau &amp; Beer-Lambert</h4>
                <span class="ta-step-pill gold">λ &amp; Absorbance</span>
              </div>
              <canvas id="cv-sp-main" class="ta-stage" width="520" height="315"></canvas>
              <div class="ta-caption-box" id="cap-sp-main">
                Faisceau <span class="em">λ</span> → Cuve échantillon → <span class="em">Absorbance A = ε·l·C</span>
              </div>
              <div class="ta-bar">
                <div class="ta-ctl">
                  <label>λ : <span id="lbl-sp-nm">480 nm</span></label>
                  <input type="range" id="rng-sp-nm" min="380" max="700" value="480">
                </div>
                <div class="ta-ctl">
                  <label>C : <span id="lbl-sp-c">5.0 mg/L</span></label>
                  <input type="range" id="rng-sp-c" min="0" max="10" step="0.5" value="5">
                </div>
                <div class="ta-lcd" id="lcd-sp-a">A = 0.312</div>
              </div>
            </div>

            <div class="ta-card">
              <div class="ta-card-top">
                <h4>Gamme d'étalonnage • Courbe A = f(C)</h4>
                <span class="ta-step-pill">Cx inconnu</span>
              </div>
              <canvas id="cv-sp-cal" class="ta-stage" width="520" height="315"></canvas>
              <div class="ta-caption-box" id="cap-sp-cal">
                Pour <span class="em">Ax = 0.312</span> → <span class="em">Cx = 5.0 mg/L</span>
              </div>
              <div class="ta-bar">
                <div class="ta-ctl">
                  <label>C2 (mg/L) : <span id="lbl-cal-c">5.0</span></label>
                  <input type="range" id="rng-cal-c" min="0" max="10" step="0.5" value="5">
                </div>
                <div class="ta-lcd" id="lcd-cal-v">V1 = 0.50 mL | A = 0.312</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    return wrap;
  }

  function syncPlacement() {
    const existing = document.getElementById(MODULE_ID);
    const branchHost = findOpenTechniquesAnalyseDetailContainer();

    if (!branchHost) {
      if (existing) existing.remove();
      return;
    }

    if (existing) {
      if (existing.parentElement !== branchHost) {
        branchHost.appendChild(existing);
      }
      return;
    }

    ensureStyle();
    const mod = createModuleElement();
    branchHost.appendChild(mod);
    wireUpSimulations();
  }

  function drawRoundRect(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function drawPill(ctx, x, y, w, h, r, fill, text, textColor, font) {
    drawRoundRect(ctx, x, y, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();
    if (text) {
      ctx.fillStyle = textColor || "#fff";
      ctx.font = font || "bold 12px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const lines = String(text).split("\n");
      if (lines.length === 1) {
        ctx.fillText(lines[0], x + w / 2, y + h / 2 + 0.5);
      } else {
        ctx.fillText(lines[0], x + w / 2, y + h * 0.34);
        ctx.fillText(lines[1], x + w / 2, y + h * 0.72);
      }
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";
    }
  }

  function wireUpSimulations() {
    const toggleBtn = document.getElementById("ta-toggle-inside");
    const bodyWrap = document.getElementById("ta-inside-body");
    if (toggleBtn && bodyWrap) {
      toggleBtn.onclick = () => {
        bodyWrap.style.display = bodyWrap.style.display === "none" ? "block" : "none";
      };
    }

    const tabs = document.querySelectorAll(`#${MODULE_ID} .ta-tab`);
    const secs = document.querySelectorAll(`#${MODULE_ID} .ta-section`);
    tabs.forEach(tb => {
      tb.onclick = () => {
        tabs.forEach(x => x.classList.remove("active"));
        secs.forEach(s => s.classList.remove("active"));
        tb.classList.add("active");
        const target = document.getElementById("ta-sec-" + tb.dataset.taSec);
        if (target) target.classList.add("active");
      };
    });

    let ccmPrepMode = "principle";
    const prepBtns = [
      ["btn-ccm-p1", "principle", "Phase fixe (plaque/papier) + Phase mobile (solvant = éluant)"],
      ["btn-ccm-p2", "plate", "Exemple : la chromatographie sur couche mince (CCM)"],
      ["btn-ccm-p3", "step1", "Étape 1 : On trace au crayon la ligne de dépôt..."],
      ["btn-ccm-p4", "step2", "Étape 2 : On dépose une goutte du mélange + substances M, A, B"]
    ];
    prepBtns.forEach(([id, mode, cap]) => {
      document.getElementById(id).onclick = () => {
        ccmPrepMode = mode;
        document.getElementById("cap-ccm-prep").textContent = cap;
        prepBtns.forEach(([bid]) => document.getElementById(bid).classList.remove("active-mode"));
        document.getElementById(id).classList.add("active-mode");
      };
    });

    let migT = 0;
    let migRunning = true;
    document.getElementById("btn-ccm-run").onclick = () => {
      migT = 0;
      migRunning = true;
    };

    let hplcInjT = 0;
    let hplcInjRunning = true;
    document.getElementById("btn-hplc-inj").onclick = () => {
      hplcInjT = 0;
      hplcInjRunning = true;
    };

    let c18T = 0;
    let c18Running = true;
    document.getElementById("btn-hplc-sep").onclick = () => {
      c18T = 0;
      c18Running = true;
    };

    let secT = 0;
    let secRunning = true;
    document.getElementById("btn-sec-run").onclick = () => {
      secT = 0;
      secRunning = true;
    };
    document.getElementById("btn-sec-replay").onclick = () => {
      secT = 0;
      secRunning = true;
    };

    let iexT = 0;
    let iexRunning = true;
    document.getElementById("btn-iex-run").onclick = () => {
      iexT = 0;
      iexRunning = true;
    };

    let adsT = 0;
    let adsRunning = true;
    document.getElementById("btn-ads-run").onclick = () => {
      adsT = 0;
      adsRunning = true;
    };

    let tick = 0;

    function renderAll() {
      const modEl = document.getElementById(MODULE_ID);
      if (!modEl) {
        requestAnimationFrame(renderAll);
        return;
      }
      tick += 0.04;

      const cvPrep = document.getElementById("cv-ccm-prep");
      const ctxP = cvPrep && cvPrep.getContext("2d");
      if (ctxP) {
        ctxP.clearRect(0, 0, 520, 315);
        drawPill(ctxP, 130, 12, 260, 28, 14, "#b794f4", "🧪 Chimie • La chromatographie", "#120b29", "bold 12px sans-serif");

        if (ccmPrepMode === "principle") {
          drawPill(ctxP, 50, 58, 150, 28, 14, "#ffffff", "Phase fixe", "#0f172a");
          drawPill(ctxP, 58, 92, 134, 24, 12, "#ffffff", "🔒 ne bouge pas", "#0f172a", "bold 11px sans-serif");
          ctxP.fillStyle = "#ffffff";
          drawRoundRect(ctxP, 82, 126, 86, 132, 6);
          ctxP.fill();
          drawPill(ctxP, 58, 266, 134, 24, 12, "#ffffff", "plaque / papier", "#0f172a", "bold 11px sans-serif");

          drawPill(ctxP, 315, 58, 155, 28, 14, "#93c5fd", "Phase mobile", "#0f172a");
          drawPill(ctxP, 325, 92, 135, 24, 12, "#ffffff", "🌊 elle bouge", "#0f172a", "bold 11px sans-serif");
          for (let a = 0; a < 3; a++) {
            const ay = 132 + a * 18 - ((tick * 12) % 12);
            ctxP.fillStyle = "#93c5fd";
            ctxP.beginPath();
            ctxP.moveTo(392, ay);
            ctxP.lineTo(404, ay + 11);
            ctxP.lineTo(380, ay + 11);
            ctxP.closePath();
            ctxP.fill();
          }
          ctxP.fillStyle = "#60a5fa";
          drawRoundRect(ctxP, 350, 192, 84, 66, 8);
          ctxP.fill();
          drawPill(ctxP, 345, 264, 94, 22, 11, "#93c5fd", "Solvant", "#0f172a", "bold 11px sans-serif");
        } else if (ccmPrepMode === "plate") {
          drawPill(ctxP, 45, 96, 95, 28, 14, "#ffffff", "Plaque", "#0f172a");
          drawPill(ctxP, 380, 96, 95, 28, 14, "#b794f4", "CCM", "#120b29");
          ctxP.fillStyle = "#ffffff";
          drawRoundRect(ctxP, 205, 56, 110, 226, 6);
          ctxP.fill();
        } else if (ccmPrepMode === "step1") {
          drawPill(ctxP, 20, 52, 92, 26, 13, "#fbbf24", "Étape 1", "#111827", "bold 12px sans-serif");
          ctxP.fillStyle = "#ffffff";
          drawRoundRect(ctxP, 205, 56, 110, 226, 6);
          ctxP.fill();
          ctxP.strokeStyle = "#475569";
          ctxP.lineWidth = 2;
          ctxP.beginPath();
          ctxP.moveTo(215, 254);
          ctxP.lineTo(305, 254);
          ctxP.stroke();
          drawPill(ctxP, 36, 238, 146, 28, 14, "#fbbf24", "Ligne de dépôt", "#111827", "bold 11px sans-serif");
          ctxP.fillStyle = "#f59e0b";
          ctxP.beginPath();
          ctxP.arc(312 + Math.sin(tick * 3) * 8, 246, 7, 0, Math.PI * 2);
          ctxP.fill();
        } else {
          drawPill(ctxP, 20, 52, 92, 26, 13, "#f472b6", "Étape 2", "#111827", "bold 12px sans-serif");
          ctxP.fillStyle = "#ffffff";
          drawRoundRect(ctxP, 205, 56, 110, 226, 6);
          ctxP.fill();
          ctxP.strokeStyle = "#475569";
          ctxP.lineWidth = 2;
          ctxP.beginPath();
          ctxP.moveTo(215, 254);
          ctxP.lineTo(305, 254);
          ctxP.stroke();
          const cols = ["#92400e", "#ef4444", "#22c55e"];
          const lbls = ["M", "A", "B"];
          cols.forEach((c, i) => {
            const sx = 230 + i * 30;
            ctxP.fillStyle = c;
            ctxP.beginPath();
            ctxP.arc(sx, 254, 6.5, 0, Math.PI * 2);
            ctxP.fill();
            drawPill(ctxP, sx - 12, 286, 24, 20, 10, c, lbls[i], "#fff", "bold 10px sans-serif");
          });
        }
      }

      const cvMig = document.getElementById("cv-ccm-mig");
      const ctxM = cvMig && cvMig.getContext("2d");
      if (ctxM) {
        ctxM.clearRect(0, 0, 520, 315);
        const solv = parseInt(document.getElementById("rng-ccm-solv").value, 10) / 100;
        document.getElementById("lbl-ccm-solv").textContent = Math.round(solv * 100) + "%";
        if (migRunning) {
          migT = Math.min(1, migT + 0.006 * (0.55 + solv * 0.7));
          if (migT >= 1) migRunning = false;
        }

        drawPill(ctxM, 18, 16, 105, 26, 13, "#34d399", migT < 0.05 ? "DÉPART" : (migT < 0.99 ? "EN COURS" : "FIN / Rf"), "#06281e", "bold 11px sans-serif");
        drawPill(ctxM, 135, 14, 250, 26, 13, "#b794f4", "🧪 CCM • Capillarité & Front d'éluant", "#120b29", "bold 11px sans-serif");

        ctxM.strokeStyle = "#cbd5e1";
        ctxM.lineWidth = 3;
        ctxM.strokeRect(185, 52, 150, 225);
        ctxM.fillStyle = "rgba(96, 165, 250, 0.35)";
        ctxM.fillRect(187, 242, 146, 33);

        const frontY = 242 - migT * 165;
        ctxM.fillStyle = "rgba(147, 197, 253, 0.28)";
        ctxM.fillRect(198, frontY, 124, 242 - frontY);

        ctxM.strokeStyle = "#38bdf8";
        ctxM.setLineDash([4, 3]);
        ctxM.beginPath();
        ctxM.moveTo(198, frontY);
        ctxM.lineTo(322, frontY);
        ctxM.stroke();
        ctxM.setLineDash([]);

        ctxM.strokeStyle = "#475569";
        ctxM.lineWidth = 1.5;
        ctxM.beginPath();
        ctxM.moveTo(198, 236);
        ctxM.lineTo(322, 236);
        ctxM.stroke();

        const rfA = Math.min(0.92, 0.32 + solv * 0.56);
        const rfB = Math.min(0.65, 0.16 + solv * 0.42);
        const yA = 236 - migT * 165 * rfA;
        const yB = 236 - migT * 165 * rfB;
        const yBlue = 236 - migT * 165 * 0.12;

        ctxM.fillStyle = "#92400e";
        ctxM.beginPath();
        ctxM.arc(224, 236 - migT * 165 * 0.05, 6.5, 0, Math.PI * 2);
        ctxM.fill();

        ctxM.fillStyle = "#ef4444";
        ctxM.beginPath();
        ctxM.arc(224, yA, 6.5, 0, Math.PI * 2);
        ctxM.arc(260, yA, 6.5, 0, Math.PI * 2);
        ctxM.fill();

        ctxM.fillStyle = "#22c55e";
        ctxM.beginPath();
        ctxM.arc(224, yB, 6.5, 0, Math.PI * 2);
        ctxM.arc(296, yB, 6.5, 0, Math.PI * 2);
        ctxM.fill();

        ctxM.fillStyle = "#3b82f6";
        ctxM.beginPath();
        ctxM.arc(224, yBlue, 6.5, 0, Math.PI * 2);
        ctxM.fill();

        drawPill(ctxM, 350, 74, 152, 26, 13, "#10b981", "↑ Capillarité (" + Math.round(migT * 100) + "%)", "#fff", "bold 11px sans-serif");
        drawPill(ctxM, 350, 108, 152, 24, 12, "#ffffff", "Front : " + (242 - frontY).toFixed(0) + " px", "#0f172a", "bold 10px sans-serif");
        if (migT > 0.2) {
          drawPill(ctxM, 18, 122, 154, 26, 13, "#ef4444", "🚀 A monte plus haut", "#fff", "bold 11px sans-serif");
        }
        ["M", "A", "B"].forEach((l, i) => {
          const c = ["#92400e", "#ef4444", "#22c55e"][i];
          drawPill(ctxM, 212 + i * 38, 286, 26, 20, 10, c, l, "#fff", "bold 10px sans-serif");
        });

        document.getElementById("lcd-ccm-rf").textContent = "Rf(A) = " + rfA.toFixed(2);
        document.getElementById("cap-ccm-mig").textContent =
          migT < 0.99
            ? "Montée capillaire en cours : les composés migrent selon leur affinité avec l'éluant..."
            : "Terminé ! Rf(A) = " + rfA.toFixed(2) + " et Rf(B) = " + rfB.toFixed(2) + " — le mélange M contient A et B.";
      }

      const cvH1 = document.getElementById("cv-hplc-col");
      const ctxH1 = cvH1 && cvH1.getContext("2d");
      if (ctxH1) {
        ctxH1.clearRect(0, 0, 520, 315);
        const barVal = parseInt(document.getElementById("rng-hplc-bar").value, 10);
        document.getElementById("lbl-hplc-bar").textContent = barVal;
        if (hplcInjRunning) {
          hplcInjT = Math.min(1.2, hplcInjT + 0.007 * (barVal / 180));
          if (hplcInjT >= 1.2) hplcInjRunning = false;
        }

        ctxH1.fillStyle = "#0f172a";
        ctxH1.font = "900 18px sans-serif";
        ctxH1.fillText("L'HPLC", 18, 30);
        drawPill(ctxH1, 330, 12, 172, 24, 12, "#bae6fd", "Chimie analytique", "#0369a1", "bold 11px sans-serif");

        ctxH1.fillStyle = "#bae6fd";
        ctxH1.fillRect(24, 48, 36, 52);
        ctxH1.fillStyle = "#ddd6fe";
        ctxH1.fillRect(72, 48, 36, 52);
        ctxH1.fillStyle = "#0284c7";
        ctxH1.font = "bold 12px sans-serif";
        ctxH1.fillText("A", 37, 65);
        ctxH1.fillText("B", 85, 65);

        ctxH1.fillStyle = "#f1f5f9";
        ctxH1.strokeStyle = "#94a3b8";
        ctxH1.lineWidth = 2;
        ctxH1.strokeRect(22, 114, 92, 48);
        ctxH1.fillRect(23, 115, 90, 46);
        ctxH1.beginPath();
        ctxH1.arc(68, 140, 16, 0, Math.PI * 2);
        ctxH1.fillStyle = "#ffffff";
        ctxH1.fill();
        ctxH1.stroke();
        ctxH1.fillStyle = "#dc2626";
        ctxH1.font = "bold 9px sans-serif";
        ctxH1.fillText(barVal + " bar", 53, 143);

        ctxH1.strokeStyle = "#60a5fa";
        ctxH1.lineWidth = 3;
        ctxH1.beginPath();
        ctxH1.moveTo(114, 136);
        ctxH1.lineTo(416, 136);
        ctxH1.lineTo(416, 52);
        ctxH1.stroke();

        ctxH1.strokeStyle = "#94a3b8";
        ctxH1.lineWidth = 3;
        ctxH1.strokeRect(396, 52, 40, 185);

        const pPos = Math.min(1, hplcInjT);
        ctxH1.fillStyle = "#fb923c";
        ctxH1.beginPath();
        ctxH1.arc(416, 68 + pPos * 155 * 0.48, 7, 0, Math.PI * 2);
        ctxH1.fill();
        ctxH1.fillStyle = "#4ade80";
        ctxH1.beginPath();
        ctxH1.arc(416, 68 + pPos * 155 * 0.75, 7, 0, Math.PI * 2);
        ctxH1.fill();
        ctxH1.fillStyle = "#38bdf8";
        ctxH1.beginPath();
        ctxH1.arc(416, 68 + pPos * 155 * 1.0, 7, 0, Math.PI * 2);
        ctxH1.fill();

        ctxH1.fillStyle = "#10b981";
        ctxH1.fillRect(386, 237, 60, 22);
        ctxH1.fillStyle = "#ffffff";
        ctxH1.font = "bold 9px sans-serif";
        ctxH1.fillText("UV", 410, 251);

        ctxH1.fillStyle = "#1e293b";
        ctxH1.fillRect(162, 168, 195, 114);
        ctxH1.strokeStyle = "#38bdf8";
        ctxH1.strokeRect(172, 178, 175, 88);
        ctxH1.strokeStyle = "#38bdf8";
        ctxH1.lineWidth = 2;
        ctxH1.beginPath();
        ctxH1.moveTo(182, 252);
        for (let sx = 0; sx <= 150; sx += 3) {
          const u = sx / 150;
          const pk1 = hplcInjT > 0.42 ? 42 * Math.exp(-Math.pow((u - 0.25) / 0.05, 2)) : 0;
          const pk2 = hplcInjT > 0.72 ? 36 * Math.exp(-Math.pow((u - 0.52) / 0.05, 2)) : 0;
          const pk3 = hplcInjT > 0.98 ? 48 * Math.exp(-Math.pow((u - 0.80) / 0.05, 2)) : 0;
          ctxH1.lineTo(182 + sx, 252 - (pk1 + pk2 + pk3));
        }
        ctxH1.stroke();
        ctxH1.fillStyle = "#94a3b8";
        ctxH1.font = "bold 9px sans-serif";
        ctxH1.fillText("signal UV", 175, 191);
        ctxH1.fillText("temps (tR)", 305, 262);

        const stg = document.getElementById("lcd-hplc-stage");
        const cap = document.getElementById("cap-hplc-col");
        if (hplcInjT < 0.42) {
          stg.textContent = "1. Injection";
          cap.textContent = "Étape 1 : Pompe à " + barVal + " bar pousse l'échantillon dans la colonne...";
        } else if (hplcInjT < 0.98) {
          stg.textContent = "2. Séparation";
          cap.textContent = "Étape 2 : Séparation progressive des molécules dans la colonne...";
        } else {
          stg.textContent = "3. 3 Pics UV";
          cap.textContent = "Terminé ! Les 3 pics apparaissent sur le chromatogramme selon leur temps de rétention.";
        }
      }

      const cvH2 = document.getElementById("cv-hplc-c18");
      const ctxH2 = cvH2 && cvH2.getContext("2d");
      if (ctxH2) {
        ctxH2.clearRect(0, 0, 520, 315);
        const hMode = document.getElementById("sel-hplc-mode").value;
        if (c18Running) {
          c18T = Math.min(1, c18T + 0.0065);
          if (c18T >= 1) c18Running = false;
        }

        ctxH2.fillStyle = "#0f172a";
        ctxH2.font = "900 17px sans-serif";
        ctxH2.fillText("L'ORDRE DE SORTIE", 16, 28);
        drawPill(ctxH2, 16, 38, 125, 34, 8, "#fff", "PRESSION\nhaute", "#dc2626", "bold 10px sans-serif");
        drawPill(ctxH2, 150, 38, 175, 34, 8, "#fff", hMode === "rp" ? "MODE\nphase inverse" : "MODE\nphase normale", "#d97706", "bold 10px sans-serif");
        drawPill(ctxH2, 334, 38, 170, 34, 8, "#fff", hMode === "rp" ? "PHASE MOBILE\npolaire" : "PHASE MOBILE\napolaire", "#0284c7", "bold 10px sans-serif");

        const beads = [[115, 130], [395, 130], [135, 226], [395, 226]];
        beads.forEach(([bx, by]) => {
          ctxH2.fillStyle = "#e2e8f0";
          ctxH2.beginPath();
          ctxH2.arc(bx, by, 43, 0, Math.PI * 2);
          ctxH2.fill();
          ctxH2.strokeStyle = "#facc15";
          ctxH2.lineWidth = 3;
          for (let k = 0; k < 10; k++) {
            const ang = (k / 10) * Math.PI * 2;
            ctxH2.beginPath();
            ctxH2.moveTo(bx + Math.cos(ang) * 43, by + Math.sin(ang) * 43);
            ctxH2.lineTo(bx + Math.cos(ang) * 57, by + Math.sin(ang) * 57);
            ctxH2.stroke();
          }
        });

        const polY = hMode === "rp" ? 84 + c18T * 192 : 84 + c18T * 68;
        const apoY = hMode === "rp" ? 84 + c18T * 68 : 84 + c18T * 192;
        const midY = 84 + c18T * 130;

        ctxH2.fillStyle = "#0ea5e9";
        ctxH2.beginPath();
        ctxH2.arc(240, polY, 10, 0, Math.PI * 2);
        ctxH2.fill();

        ctxH2.fillStyle = "#4ade80";
        ctxH2.beginPath();
        ctxH2.arc(272, midY, 10, 0, Math.PI * 2);
        ctxH2.fill();

        ctxH2.fillStyle = "#fb923c";
        ctxH2.beginPath();
        ctxH2.arc(304, apoY, 10, 0, Math.PI * 2);
        ctxH2.fill();

        document.getElementById("cap-hplc-c18").textContent =
          hMode === "rp"
            ? (c18T < 0.99 ? "Phase inverse : le polaire file avec l'éluant polaire, l'apolaire s'accroche aux C18..." : "Sortie terminée : 1° Polaire → 2° Intermédiaire → 3° Apolaire (retenu sur C18).")
            : (c18T < 0.99 ? "Phase normale : l'apolaire sort en premier, le polaire est retenu..." : "Sortie terminée : 1° Apolaire → 2° Intermédiaire → 3° Polaire.");
      }

      const cvSec = document.getElementById("cv-sec-main");
      const ctxSec = cvSec && cvSec.getContext("2d");
      if (ctxSec) {
        ctxSec.clearRect(0, 0, 520, 315);
        const poreLvl = parseInt(document.getElementById("rng-sec-pore").value, 10);
        const poreLabels = { 1: "Petits (50 Å)", 2: "Moyens (100 Å)", 3: "Grands (300 Å)" };
        document.getElementById("lbl-sec-pore").textContent = poreLabels[poreLvl];

        if (secRunning) {
          secT = Math.min(1.25, secT + 0.0065);
          if (secT >= 1.25) secRunning = false;
        }

        drawPill(ctxSec, 18, 14, 105, 26, 13, "#38bdf8", secT < 0.05 ? "DÉPART" : (secT < 1.2 ? "ÉLUTION" : "SORTI"), "#062538", "bold 11px sans-serif");
        drawPill(ctxSec, 135, 14, 255, 26, 13, "#b794f4", "🧬 Exclusion stérique (Taille moléculaire)", "#120b29", "bold 11px sans-serif");

        ctxSec.strokeStyle = "#cbd5e1";
        ctxSec.lineWidth = 2.5;
        drawRoundRect(ctxSec, 175, 52, 170, 215, 10);
        ctxSec.stroke();

        const gelPos = [
          [215, 105], [295, 105],
          [255, 150],
          [215, 198], [295, 198]
        ];
        gelPos.forEach(([gx, gy]) => {
          ctxSec.fillStyle = "#64748b";
          ctxSec.beginPath();
          ctxSec.arc(gx, gy, 24, 0, Math.PI * 2);
          ctxSec.fill();
          ctxSec.fillStyle = "#0f172a";
          const pCount = poreLvl === 1 ? 3 : (poreLvl === 2 ? 4 : 5);
          for (let p = 0; p < pCount; p++) {
            const ang = (p / pCount) * Math.PI * 2 + 0.3;
            ctxSec.beginPath();
            ctxSec.arc(gx + Math.cos(ang) * 11, gy + Math.sin(ang) * 11, poreLvl === 1 ? 2.5 : (poreLvl === 2 ? 3.8 : 5), 0, Math.PI * 2);
            ctxSec.fill();
          }
        });

        const bigP = Math.min(1, secT * 1.35);
        const bigY = 66 + bigP * 208;
        const bigX = 255 + Math.sin(bigP * Math.PI * 3) * 28;
        ctxSec.fillStyle = "#f472b6";
        ctxSec.beginPath();
        ctxSec.arc(bigX, bigY, 11, 0, Math.PI * 2);
        ctxSec.fill();

        const midP = Math.min(1, Math.max(0, (secT - 0.12) * 1.05));
        const poreEnterMid = midP > 0.25 && midP < 0.72 ? Math.sin(((midP - 0.25) / 0.47) * Math.PI) * 10 : 0;
        const midY = 66 + midP * 208;
        const midX = 215 + poreEnterMid;
        ctxSec.fillStyle = "#fbbf24";
        ctxSec.beginPath();
        ctxSec.arc(midX, midY, 7.5, 0, Math.PI * 2);
        ctxSec.fill();

        const smP = Math.min(1, Math.max(0, (secT - 0.22) * 0.82));
        const poreEnterSm = smP > 0.2 && smP < 0.8 ? Math.sin(((smP - 0.2) / 0.6) * Math.PI) * 14 : 0;
        const smY = 66 + smP * 208;
        const smX = 295 + poreEnterSm;
        ctxSec.fillStyle = "#38bdf8";
        ctxSec.beginPath();
        ctxSec.arc(smX, smY, 4.8, 0, Math.PI * 2);
        ctxSec.fill();

        drawPill(ctxSec, 360, 88, 145, 28, 14, "#f472b6", "1° Grande (rapide)", "#2b0618", "bold 10px sans-serif");
        drawPill(ctxSec, 360, 142, 145, 28, 14, "#fbbf24", "2° Moyenne", "#291a02", "bold 10px sans-serif");
        drawPill(ctxSec, 360, 196, 145, 28, 14, "#38bdf8", "3° Petite (lente)", "#062538", "bold 10px sans-serif");
        drawPill(ctxSec, 185, 278, 150, 24, 12, "#10b981", "→ Sortie / Détection", "#fff", "bold 10px sans-serif");

        document.getElementById("lcd-sec-order").textContent = "1er : Grande";
        document.getElementById("cap-sec-main").textContent =
          secT < 1.2
            ? "La grande molécule contourne les billes (chemin court) tandis que la petite explore les pores (chemin long)."
            : "Élué : la GRANDE sort en 1er, puis la MOYENNE, puis la PETITE en dernier.";
      }

      const cvSecC = document.getElementById("cv-sec-curve");
      const ctxSecC = cvSecC && cvSecC.getContext("2d");
      if (ctxSecC) {
        ctxSecC.clearRect(0, 0, 520, 315);
        drawPill(ctxSecC, 120, 14, 280, 26, 13, "#fbbf24", "📊 Chromatogramme SEC : Signal vs Volume (Ve)", "#111827", "bold 11px sans-serif");

        ctxSecC.strokeStyle = "#94a3b8";
        ctxSecC.lineWidth = 2;
        ctxSecC.beginPath();
        ctxSecC.moveTo(64, 58);
        ctxSecC.lineTo(64, 255);
        ctxSecC.lineTo(478, 255);
        ctxSecC.stroke();

        ctxSecC.strokeStyle = "rgba(244,114,182,0.5)";
        ctxSecC.setLineDash([4, 4]);
        ctxSecC.beginPath();
        ctxSecC.moveTo(135, 58);
        ctxSecC.lineTo(135, 255);
        ctxSecC.moveTo(415, 58);
        ctxSecC.lineTo(415, 255);
        ctxSecC.stroke();
        ctxSecC.setLineDash([]);

        ctxSecC.fillStyle = "#f472b6";
        ctxSecC.font = "bold 11px sans-serif";
        ctxSecC.fillText("Vo", 126, 272);
        ctxSecC.fillStyle = "#38bdf8";
        ctxSecC.fillText("Vt", 408, 272);
        ctxSecC.fillStyle = "#cbd5e1";
        ctxSecC.fillText("Volume d'élution Ve →", 355, 292);

        const prog = Math.min(1, secT / 1.15);
        const peaks = [
          { center: 0.18, h: 130, col: "#f472b6", start: 0.15 },
          { center: 0.48, h: 105, col: "#fbbf24", start: 0.45 },
          { center: 0.80, h: 145, col: "#38bdf8", start: 0.75 }
        ];

        peaks.forEach(pk => {
          if (prog < pk.start) return;
          ctxSecC.strokeStyle = pk.col;
          ctxSecC.lineWidth = 3;
          ctxSecC.beginPath();
          for (let i = 0; i <= 120; i++) {
            const u = i / 120;
            if (u > prog) break;
            const g = pk.h * Math.exp(-Math.pow((u - pk.center) / 0.065, 2));
            const px = 64 + u * 395;
            const py = 255 - g;
            if (i === 0) ctxSecC.moveTo(px, py); else ctxSecC.lineTo(px, py);
          }
          ctxSecC.stroke();
        });
      }

      const cvIex = document.getElementById("cv-iex-main");
      const ctxIex = cvIex && cvIex.getContext("2d");
      if (ctxIex) {
        ctxIex.clearRect(0, 0, 520, 315);
        const salt = parseInt(document.getElementById("rng-iex-salt").value, 10) / 100;
        document.getElementById("lbl-iex-salt").textContent = Math.round(salt * 100) + "%";

        if (iexRunning) {
          iexT = Math.min(1.2, iexT + 0.006);
          if (iexT >= 1.2) iexRunning = false;
        }

        drawPill(ctxIex, 115, 14, 290, 26, 13, "#f472b6", "⚡ Échange d'ions (Fixation → Déplacement → Élution)", "#2b0618", "bold 11px sans-serif");

        ctxIex.strokeStyle = "#cbd5e1";
        ctxIex.lineWidth = 2.5;
        drawRoundRect(ctxIex, 175, 54, 170, 205, 10);
        ctxIex.stroke();

        const sites = [[212, 118], [298, 118], [212, 196], [298, 196]];
        sites.forEach(([sx, sy]) => {
          ctxIex.fillStyle = "#334155";
          ctxIex.beginPath();
          ctxIex.arc(sx, sy, 22, 0, Math.PI * 2);
          ctxIex.fill();
          ctxIex.fillStyle = "#f472b6";
          ctxIex.font = "900 14px sans-serif";
          ctxIex.fillText("−", sx - 4.5, sy + 5);
        });

        const anY = 66 + Math.min(1, iexT * 1.45) * 195;
        ctxIex.fillStyle = "#38bdf8";
        ctxIex.beginPath();
        ctxIex.arc(255, anY, 8, 0, Math.PI * 2);
        ctxIex.fill();

        let catX = 212;
        let catY = 66 + Math.min(1, iexT * 1.5) * 52;
        const releaseThreshold = 0.92 - salt * 0.45;
        if (iexT > releaseThreshold) {
          const relP = Math.min(1, (iexT - releaseThreshold) / (1.15 - releaseThreshold));
          catY = 118 + relP * 145;
          catX = 212 + relP * 28;
        }
        ctxIex.fillStyle = "#ef4444";
        ctxIex.beginPath();
        ctxIex.arc(catX, catY, 8.5, 0, Math.PI * 2);
        ctxIex.fill();

        if (iexT > 0.35) {
          const sP = Math.min(1, (iexT - 0.35) / 0.65);
          ctxIex.fillStyle = "#fbbf24";
          ctxIex.beginPath();
          ctxIex.arc(232, 65 + sP * 55, 6, 0, Math.PI * 2);
          ctxIex.arc(282, 65 + sP * 95, 6, 0, Math.PI * 2);
          ctxIex.fill();
        }

        drawPill(ctxIex, 18, 92, 145, 28, 14, "#38bdf8", "Anion : passe vite", "#062538", "bold 10px sans-serif");
        drawPill(ctxIex, 18, 134, 145, 28, 14, "#ef4444", "Cation (+) : fixé sur −", "#fff", "bold 10px sans-serif");
        drawPill(ctxIex, 358, 118, 146, 32, 14, "#fbbf24", "Sel (Na⁺) déplace\nle cation (+)", "#111827", "bold 10px sans-serif");
        drawPill(ctxIex, 185, 272, 150, 26, 13, "#10b981", "Élution en bas de colonne", "#fff", "bold 10px sans-serif");

        const stp = document.getElementById("lcd-iex-step");
        const cap = document.getElementById("cap-iex-main");
        if (iexT < 0.45) {
          stp.textContent = "1. Fixation";
          cap.textContent = "Étape 1 : L'anion passe librement ; le cation (+) est retenu sur le site négatif (−).";
        } else if (iexT < releaseThreshold) {
          stp.textContent = "2. Ajout sel";
          cap.textContent = "Étape 2 : L'éluant riche en sel (Na⁺) entre en compétition avec le cation fixé.";
        } else {
          stp.textContent = "3. Élution";
          cap.textContent = "Étape 3 : Le cation (+) est déplacé par Na⁺ et sort élué en bas de colonne !";
        }
      }

      const cvAds = document.getElementById("cv-ads-main");
      const ctxAds = cvAds && cvAds.getContext("2d");
      if (ctxAds) {
        ctxAds.clearRect(0, 0, 520, 315);
        const elPow = parseInt(document.getElementById("rng-ads-el").value, 10) / 100;
        document.getElementById("lbl-ads-el").textContent = Math.round(elPow * 100) + "%";

        if (adsRunning) {
          adsT = Math.min(1.2, adsT + 0.0065);
          if (adsT >= 1.2) adsRunning = false;
        }

        drawPill(ctxAds, 115, 14, 290, 26, 13, "#34d399", "🧲 Adsorption (Sites actifs → Désorption éluant)", "#06281e", "bold 11px sans-serif");

        ctxAds.strokeStyle = "#cbd5e1";
        ctxAds.lineWidth = 2.5;
        drawRoundRect(ctxAds, 175, 54, 170, 205, 10);
        ctxAds.stroke();

        const aSites = [[205, 115], [305, 115], [205, 190], [305, 190]];
        aSites.forEach(([ax, ay]) => {
          ctxAds.fillStyle = "#a78bfa";
          ctxAds.beginPath();
          ctxAds.arc(ax, ay, 14, 0, Math.PI * 2);
          ctxAds.fill();
          ctxAds.fillStyle = "#090d1c";
          ctxAds.font = "bold 9px sans-serif";
          ctxAds.fillText("ADS", ax - 9, ay + 3);
        });

        const weakY = 66 + Math.min(1, adsT * 1.35) * 195;
        ctxAds.fillStyle = "#34d399";
        ctxAds.beginPath();
        ctxAds.arc(255, weakY, 8, 0, Math.PI * 2);
        ctxAds.fill();

        const desorbStart = 0.9 - elPow * 0.45;
        let strY = 66 + Math.min(1, adsT * 1.4) * 49;
        let strX = 205;
        if (adsT > desorbStart) {
          const dP = Math.min(1, (adsT - desorbStart) / (1.15 - desorbStart));
          strY = 115 + dP * 146;
          strX = 205 + dP * 45;
        }
        ctxAds.fillStyle = "#f97316";
        ctxAds.beginPath();
        ctxAds.arc(strX, strY, 8.5, 0, Math.PI * 2);
        ctxAds.fill();

        drawPill(ctxAds, 18, 95, 145, 28, 14, "#34d399", "Faible adsorption\n(sort en 1er)", "#06281e", "bold 10px sans-serif");
        drawPill(ctxAds, 358, 105, 146, 32, 14, "#f97316", "Forte adsorption\n(désorbé par éluant)", "#fff", "bold 10px sans-serif");
        drawPill(ctxAds, 185, 272, 150, 26, 13, "#a78bfa", "Éluat en sortie de colonne", "#090d1c", "bold 10px sans-serif");

        document.getElementById("cap-ads-main").textContent =
          adsT < desorbStart
            ? "Le composé vert passe vite ; le composé orange s'adsorbe fortement sur les sites actifs."
            : "L'éluant (" + Math.round(elPow * 100) + "%) désorbe le composé fortement adsorbé vers la sortie !";
      }

      const nmSp = parseInt(document.getElementById("rng-sp-nm").value, 10);
      const cSp = parseFloat(document.getElementById("rng-sp-c").value);
      document.getElementById("lbl-sp-nm").textContent = nmSp + " nm";
      document.getElementById("lbl-sp-c").textContent = cSp.toFixed(1) + " mg/L";
      const absSp = 0.0624 * cSp * (0.4 + 0.6 * Math.exp(-Math.pow((nmSp - 480) / 70, 2)));
      document.getElementById("lcd-sp-a").textContent = "A = " + absSp.toFixed(3);

      const cvSp = document.getElementById("cv-sp-main");
      const ctxSp = cvSp && cvSp.getContext("2d");
      if (ctxSp) {
        ctxSp.clearRect(0, 0, 520, 315);
        drawPill(ctxSp, 135, 14, 250, 26, 13, "#b794f4", "💡 Spectrophotométrie • λ & A", "#120b29", "bold 11px sans-serif");
        const hue = Math.max(0, Math.min(280, (700 - nmSp) / (700 - 380) * 280));
        const wCol = `hsl(${hue}, 92%, 58%)`;
        ctxSp.strokeStyle = wCol;
        ctxSp.lineWidth = 3.5;
        ctxSp.beginPath();
        for (let x = 24; x <= 215; x += 3) {
          const y = 135 + Math.sin(x * 0.06 - tick * 4) * 26;
          if (x === 24) ctxSp.moveTo(x, y); else ctxSp.lineTo(x, y);
        }
        ctxSp.stroke();

        ctxSp.fillStyle = `rgba(56, 189, 248, ${Math.min(0.8, 0.15 + absSp * 0.9)})`;
        ctxSp.fillRect(225, 78, 72, 114);
        ctxSp.strokeStyle = "#93c5fd";
        ctxSp.lineWidth = 2;
        ctxSp.strokeRect(225, 78, 72, 114);

        ctxSp.strokeStyle = "#34d399";
        ctxSp.lineWidth = 3;
        ctxSp.beginPath();
        ctxSp.moveTo(297, 135);
        ctxSp.lineTo(378, 135);
        ctxSp.stroke();

        drawPill(ctxSp, 378, 96, 122, 78, 14, "#090d1c", "A = " + absSp.toFixed(3), "#34d399", "bold 16px monospace");
      }

      const cCal = parseFloat(document.getElementById("rng-cal-c").value);
      document.getElementById("lbl-cal-c").textContent = cCal.toFixed(1);
      const v1Cal = (cCal * 10) / 100;
      const aCal = 0.0624 * cCal;
      document.getElementById("lcd-cal-v").textContent = `V1 = ${v1Cal.toFixed(2)} mL | A = ${aCal.toFixed(3)}`;

      const cvCal = document.getElementById("cv-sp-cal");
      const ctxCal = cvCal && cvCal.getContext("2d");
      if (ctxCal) {
        ctxCal.clearRect(0, 0, 520, 315);
        drawPill(ctxCal, 130, 14, 260, 26, 13, "#fbbf24", "📈 Gamme d'étalonnage A = f(C)", "#111827", "bold 11px sans-serif");
        ctxCal.strokeStyle = "#94a3b8";
        ctxCal.lineWidth = 2;
        ctxCal.beginPath();
        ctxCal.moveTo(64, 58);
        ctxCal.lineTo(64, 265);
        ctxCal.lineTo(475, 265);
        ctxCal.stroke();

        ctxCal.strokeStyle = "#38bdf8";
        ctxCal.lineWidth = 3;
        ctxCal.beginPath();
        ctxCal.moveTo(64, 265);
        ctxCal.lineTo(455, 265 - (0.624 / 0.7) * 185);
        ctxCal.stroke();

        ctxCal.fillStyle = "#f472b6";
        ctxCal.beginPath();
        ctxCal.arc(64 + (cCal / 10) * 391, 265 - (aCal / 0.7) * 185, 8, 0, Math.PI * 2);
        ctxCal.fill();
      }

      requestAnimationFrame(renderAll);
    }

    renderAll();
  }

  syncPlacement();
  const observer = new MutationObserver(() => syncPlacement());
  if (document.body) {
    observer.observe(document.body, { childList: true, subtree: true });
  }
  window.addEventListener("DOMContentLoaded", syncPlacement);
  window.addEventListener("load", syncPlacement);
  window.addEventListener("hashchange", syncPlacement);
  window.addEventListener("popstate", syncPlacement);
  window.addEventListener("click", () => setTimeout(syncPlacement, 80));
  setInterval(syncPlacement, 600);
})();
