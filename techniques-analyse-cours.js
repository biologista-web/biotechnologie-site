(function() {
  const MODULE_ID = "ta-inside-branch";
  const STYLE_ID = "ta-inside-branch-style";

  function ensureStyle() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      #${MODULE_ID} {
        margin: 18px 0 6px;
        padding: 18px;
        border-radius: 16px;
        background: radial-gradient(circle at top, #1b2856 0%, #0d132b 62%, #090c1d 100%);
        border: 1px solid rgba(167, 139, 250, 0.35);
        color: #f8fafc;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        width: 100%;
        box-sizing: border-box;
      }
      #${MODULE_ID} .ta-top {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding-bottom: 12px;
        margin-bottom: 14px;
        border-bottom: 1px solid rgba(167, 139, 250, 0.2);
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
        grid-template-columns: repeat(auto-fit, minmax(335px, 1fr));
        gap: 16px;
      }
      #${MODULE_ID} .ta-card {
        background: linear-gradient(180deg, rgba(25, 39, 82, 0.92), rgba(11, 17, 38, 0.96));
        border: 1px solid rgba(148, 163, 184, 0.24);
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
      }
      #${MODULE_ID} .ta-step-pill.pink {
        background: #f472b6;
        color: #2b0618;
      }
      #${MODULE_ID} .ta-step-pill.gold {
        background: #fbbf24;
        color: #291a02;
      }
      #${MODULE_ID} .ta-card h4 {
        margin: 0;
        font-size: 0.98rem;
        font-weight: 800;
      }
      #${MODULE_ID} canvas.ta-stage {
        width: 100%;
        height: 310px;
        border-radius: 14px;
        display: block;
      }
      #${MODULE_ID} .ta-caption-box {
        background: rgba(9, 13, 28, 0.92);
        border: 1px solid rgba(167, 139, 250, 0.35);
        border-radius: 12px;
        padding: 10px 13px;
        text-align: center;
        font-size: 0.88rem;
        font-weight: 700;
        color: #ffffff;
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
        gap: 8px;
        font-size: 0.75rem;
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
        background: rgba(15,23,42,0.07);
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
        min-width: 110px;
        font-size: 0.76rem;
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
        font-size: 0.76rem;
      }
      #${MODULE_ID} .ta-lcd {
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        font-size: 0.76rem;
        font-weight: 700;
        background: #fbbf24;
        color: #111827;
        padding: 5px 10px;
        border-radius: 999px;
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
          <span class="ta-badge-pill">🧪 Chimie • Techniques d'analyse</span>
          <h3>Simulations visuelles — Style CCM &amp; HPLC</h3>
          <p class="ta-sub">Deux phases, plaque CCM (ligne de dépôt, goutte, mélange + M/A/B, capillarité) et HPLC (pompe, colonne, détecteur UV, chromatogramme et C18).</p>
        </div>
        <button class="ta-btn" id="ta-toggle-inside">Masquer / Afficher</button>
      </div>

      <div id="ta-inside-body">
        <div class="ta-nav">
          <button class="ta-tab active" data-ta-sec="ccm">1. CCM — Principe &amp; Étapes</button>
          <button class="ta-tab" data-ta-sec="hplc">2. HPLC — Colonne, UV &amp; C18</button>
          <button class="ta-tab" data-ta-sec="spectro">3. Spectrophotométrie &amp; Étalonnage</button>
        </div>

        <div id="ta-sec-ccm" class="ta-section active">
          <div class="ta-cards">
            <div class="ta-card">
              <div class="ta-card-top">
                <h4>Le principe • Plaque CCM (Étapes 1 &amp; 2)</h4>
                <span class="ta-step-pill gold">Toujours 2 phases</span>
              </div>
              <canvas id="cv-ccm-prep" class="ta-stage" width="520" height="310"></canvas>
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
                <h4>Mélange + M, A, B • Étape 4 Capillarité</h4>
                <span class="ta-step-pill">Étape 4</span>
              </div>
              <canvas id="cv-ccm-mig" class="ta-stage" width="520" height="310"></canvas>
              <div class="ta-caption-box" id="cap-ccm-mig">
                ... comme l'eau qui monte dans un <span class="em">sucre</span> (capillarité)
              </div>
              <div class="ta-legend">
                <span class="ta-leg-item"><i class="ta-dot" style="background:#92400e"></i>M (Mélange)</span>
                <span class="ta-leg-item"><i class="ta-dot" style="background:#ef4444"></i>A (aime le solvant)</span>
                <span class="ta-leg-item"><i class="ta-dot" style="background:#22c55e"></i>B (intermédiaire)</span>
                <span class="ta-leg-item"><i class="ta-dot" style="background:#3b82f6"></i>Retenue</span>
              </div>
              <div class="ta-bar">
                <button class="ta-btn active-mode" id="btn-ccm-run">Lancer / Rejouer migration</button>
                <div class="ta-ctl">
                  <label>Éluant : <span id="lbl-ccm-solv">75%</span></label>
                  <input type="range" id="rng-ccm-solv" min="25" max="100" value="75">
                </div>
              </div>
            </div>
          </div>
        </div>

        <div id="ta-sec-hplc" class="ta-section">
          <div class="ta-cards">
            <div class="ta-card light-hplc">
              <div class="ta-card-top">
                <h4>L'HPLC • Colonne, UV &amp; Chromatogramme</h4>
                <span class="ta-step-pill">SCHÉMA EN CODE</span>
              </div>
              <canvas id="cv-hplc-col" class="ta-stage" width="520" height="310"></canvas>
              <div class="ta-caption-box">
                <span class="em">Trois molécules ensemble</span> → détection UV → pics sur l'écran
              </div>
              <div class="ta-legend">
                <span class="ta-leg-item"><i class="ta-dot" style="background:#38bdf8"></i>polaire</span>
                <span class="ta-leg-item"><i class="ta-dot" style="background:#4ade80"></i>intermédiaire</span>
                <span class="ta-leg-item"><i class="ta-dot" style="background:#fb923c"></i>apolaire</span>
              </div>
              <div class="ta-bar">
                <button class="ta-btn active-mode" id="btn-hplc-inj">Injecter échantillon</button>
                <div class="ta-ctl">
                  <label>Pression (bar) : <span id="lbl-hplc-bar">180</span></label>
                  <input type="range" id="rng-hplc-bar" min="80" max="320" value="180">
                </div>
              </div>
            </div>

            <div class="ta-card light-hplc">
              <div class="ta-card-top">
                <h4>La séparation • L'ordre de sortie</h4>
                <span class="ta-step-pill pink">Chaînes C18</span>
              </div>
              <canvas id="cv-hplc-c18" class="ta-stage" width="520" height="310"></canvas>
              <div class="ta-caption-box" id="cap-hplc-c18">
                <span class="em">Le polaire</span> sort en premier (phase inverse + éluant polaire)
              </div>
              <div class="ta-legend">
                <span class="ta-leg-item"><i class="ta-dot" style="background:#93c5fd"></i>phase mobile</span>
                <span class="ta-leg-item"><i class="ta-dot" style="background:#0ea5e9"></i>polaire</span>
                <span class="ta-leg-item"><i class="ta-dot" style="background:#4ade80"></i>intermédiaire</span>
                <span class="ta-leg-item"><i class="ta-dot" style="background:#fb923c"></i>apolaire</span>
                <span class="ta-leg-item"><i class="ta-dot" style="background:#facc15"></i>chaînes C18</span>
              </div>
              <div class="ta-bar">
                <div class="ta-ctl">
                  <label>Mode</label>
                  <select id="sel-hplc-mode">
                    <option value="rp">Phase inverse • Mobile polaire</option>
                    <option value="np">Phase normale • Mobile apolaire</option>
                  </select>
                </div>
                <button class="ta-btn active-mode" id="btn-hplc-sep">Lancer séparation</button>
              </div>
            </div>
          </div>
        </div>

        <div id="ta-sec-spectro" class="ta-section">
          <div class="ta-cards">
            <div class="ta-card">
              <div class="ta-card-top">
                <h4>Spectrophotométrie • Onde, Faisceau &amp; Beer-Lambert</h4>
                <span class="ta-step-pill gold">λ &amp; Absorbance</span>
              </div>
              <canvas id="cv-sp-main" class="ta-stage" width="520" height="310"></canvas>
              <div class="ta-caption-box" id="cap-sp-main">
                Faisceau <span class="em">λ</span> → Échantillon → <span class="em">Absorbance A</span>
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
              <canvas id="cv-sp-cal" class="ta-stage" width="520" height="310"></canvas>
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

  function isVisible(el) {
    if (!el) return false;
    const rect = el.getBoundingClientRect();
    const style = window.getComputedStyle(el);
    return (
      style.display !== "none" &&
      style.visibility !== "hidden" &&
      rect.width > 120 &&
      rect.height > 80
    );
  }

  function findActiveBranchDetailHost() {
    const candidates = Array.from(document.querySelectorAll("div, section, main, article"));
    let bestHost = null;
    let bestScore = -1;

    for (const el of candidates) {
      if (el.id === MODULE_ID || el.closest("#" + MODULE_ID)) continue;
      if (!isVisible(el)) continue;

      const txt = (el.innerText || "").trim();
      const hasReturnBtn = /retour\s+aux\s+branches/i.test(txt);
      const hasVideoLabel = /vid[ée]o\s*[—-]\s*techniques?\s+d['’]analyse/i.test(txt);
      const hasAxesTitle = /les\s+axes\s+de\s+techniques?\s+d['’]analyse/i.test(txt);
      const hasResume = /r[ée]sum[ée]\s+complet/i.test(txt);

      const signals = (hasReturnBtn ? 3 : 0) + (hasVideoLabel ? 3 : 0) + (hasAxesTitle ? 2 : 0) + (hasResume ? 2 : 0);
      if (signals >= 2) {
        const rect = el.getBoundingClientRect();
        const score = signals * 10000 - Math.abs(rect.width - window.innerWidth) * 0.2;
        if (score > bestScore && rect.width >= 300) {
          bestScore = score;
          bestHost = el;
        }
      }
    }
    return bestHost;
  }

  function syncBranchModulePlacement() {
    const existing = document.getElementById(MODULE_ID);
    const activeHost = findActiveBranchDetailHost();

    if (!activeHost) {
      if (existing) existing.remove();
      return;
    }

    if (existing) {
      if (existing.parentElement !== activeHost) {
        activeHost.appendChild(existing);
      }
      return;
    }

    ensureStyle();
    const mod = createModuleElement();
    activeHost.appendChild(mod);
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
      const lines = String(text).split("
");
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
    document.getElementById("btn-ccm-run").onclick = () => { migT = 0; };

    let hplcInjT = 0.55;
    document.getElementById("btn-hplc-inj").onclick = () => { hplcInjT = 0.02; };

    let c18T = 0.35;
    document.getElementById("btn-hplc-sep").onclick = () => { c18T = 0.02; };

    let tick = 0;

    function renderAll() {
      if (!document.getElementById(MODULE_ID)) {
        requestAnimationFrame(renderAll);
        return;
      }
      tick += 0.04;

      const cvPrep = document.getElementById("cv-ccm-prep");
      const ctxP = cvPrep.getContext("2d");
      ctxP.clearRect(0, 0, 520, 310);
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

      const cvMig = document.getElementById("cv-ccm-mig");
      const ctxM = cvMig.getContext("2d");
      ctxM.clearRect(0, 0, 520, 310);
      const solv = parseInt(document.getElementById("rng-ccm-solv").value, 10) / 100;
      document.getElementById("lbl-ccm-solv").textContent = Math.round(solv * 100) + "%";
      migT = Math.min(1, migT + 0.008 * (0.5 + solv * 0.8));

      drawPill(ctxM, 18, 16, 92, 26, 13, "#34d399", "Étape 4", "#06281e", "bold 12px sans-serif");
      drawPill(ctxM, 135, 14, 250, 26, 13, "#b794f4", "🧪 Chimie • Capillarité", "#120b29", "bold 11px sans-serif");

      ctxM.strokeStyle = "#cbd5e1";
      ctxM.lineWidth = 3;
      ctxM.strokeRect(185, 52, 150, 225);
      ctxM.fillStyle = "rgba(96, 165, 250, 0.35)";
      ctxM.fillRect(187, 242, 146, 33);

      const frontY = 242 - migT * 165;
      ctxM.fillStyle = "rgba(147, 197, 253, 0.26)";
      ctxM.fillRect(198, frontY, 124, 242 - frontY);

      ctxM.strokeStyle = "#475569";
      ctxM.lineWidth = 1.5;
      ctxM.beginPath();
      ctxM.moveTo(198, 236);
      ctxM.lineTo(322, 236);
      ctxM.stroke();

      const yA = 236 - migT * 145 * (0.4 + solv * 0.6);
      const yB = 236 - migT * 92 * (0.4 + solv * 0.6);
      const yBlue = 236 - migT * 36 * (0.4 + solv * 0.6);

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

      drawPill(ctxM, 355, 82, 145, 26, 13, "#10b981", "↑ Capillarité", "#fff", "bold 11px sans-serif");
      drawPill(ctxM, 355, 114, 145, 24, 12, "#ffffff", "🏁 Chacune sa vitesse", "#0f172a", "bold 10px sans-serif");
      if (migT > 0.25) {
        drawPill(ctxM, 18, 122, 152, 26, 13, "#ef4444", "🚀 aime le solvant", "#fff", "bold 11px sans-serif");
      }
      ["M", "A", "B"].forEach((l, i) => {
        const c = ["#92400e", "#ef4444", "#22c55e"][i];
        drawPill(ctxM, 212 + i * 38, 282, 26, 20, 10, c, l, "#fff", "bold 10px sans-serif");
      });

      const cvH1 = document.getElementById("cv-hplc-col");
      const ctxH1 = cvH1.getContext("2d");
      ctxH1.clearRect(0, 0, 520, 310);
      const barVal = parseInt(document.getElementById("rng-hplc-bar").value, 10);
      document.getElementById("lbl-hplc-bar").textContent = barVal;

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

      if (hplcInjT > 0 && hplcInjT < 1.5) {
        hplcInjT = Math.min(1.5, hplcInjT + 0.009 * (barVal / 180));
      }
      const pPos = hplcInjT > 0 ? Math.min(1, hplcInjT) : 0.45;
      ctxH1.fillStyle = "#fb923c";
      ctxH1.beginPath();
      ctxH1.arc(416, 68 + pPos * 155 * 0.45, 7, 0, Math.PI * 2);
      ctxH1.fill();
      ctxH1.fillStyle = "#4ade80";
      ctxH1.beginPath();
      ctxH1.arc(416, 68 + pPos * 155 * 0.72, 7, 0, Math.PI * 2);
      ctxH1.fill();
      ctxH1.fillStyle = "#38bdf8";
      ctxH1.beginPath();
      ctxH1.arc(416, 68 + pPos * 155 * 0.98, 7, 0, Math.PI * 2);
      ctxH1.fill();

      ctxH1.fillStyle = "#10b981";
      ctxH1.fillRect(386, 237, 60, 22);
      ctxH1.fillStyle = "#1e293b";
      ctxH1.fillRect(162, 168, 195, 112);
      ctxH1.strokeStyle = "#38bdf8";
      ctxH1.strokeRect(172, 178, 175, 86);
      ctxH1.strokeStyle = "#38bdf8";
      ctxH1.lineWidth = 2;
      ctxH1.beginPath();
      ctxH1.moveTo(182, 250);
      for (let sx = 0; sx <= 150; sx += 3) {
        const u = sx / 150;
        const pk1 = hplcInjT > 0.45 ? 42 * Math.exp(-Math.pow((u - 0.25) / 0.05, 2)) : 14 * Math.exp(-Math.pow((u - 0.25) / 0.05, 2));
        const pk2 = hplcInjT > 0.72 ? 36 * Math.exp(-Math.pow((u - 0.52) / 0.05, 2)) : 0;
        const pk3 = hplcInjT > 0.96 ? 48 * Math.exp(-Math.pow((u - 0.80) / 0.05, 2)) : 0;
        ctxH1.lineTo(182 + sx, 250 - (pk1 + pk2 + pk3));
      }
      ctxH1.stroke();
      ctxH1.fillStyle = "#94a3b8";
      ctxH1.font = "bold 9px sans-serif";
      ctxH1.fillText("signal", 175, 191);
      ctxH1.fillText("temps", 316, 260);

      const cvH2 = document.getElementById("cv-hplc-c18");
      const ctxH2 = cvH2.getContext("2d");
      ctxH2.clearRect(0, 0, 520, 310);
      const hMode = document.getElementById("sel-hplc-mode").value;
      c18T = Math.min(1, c18T + 0.008);

      ctxH2.fillStyle = "#0f172a";
      ctxH2.font = "900 17px sans-serif";
      ctxH2.fillText("L'ORDRE DE SORTIE", 16, 28);
      drawPill(ctxH2, 16, 38, 125, 34, 8, "#fff", "PRESSION
haute", "#dc2626", "bold 10px sans-serif");
      drawPill(ctxH2, 150, 38, 175, 34, 8, "#fff", hMode === "rp" ? "MODE
phase inverse" : "MODE
phase normale", "#d97706", "bold 10px sans-serif");
      drawPill(ctxH2, 334, 38, 170, 34, 8, "#fff", hMode === "rp" ? "PHASE MOBILE
polaire" : "PHASE MOBILE
apolaire", "#0284c7", "bold 10px sans-serif");

      const beads = [[115, 128], [395, 128], [135, 224], [395, 224]];
      beads.forEach(([bx, by]) => {
        ctxH2.fillStyle = "#e2e8f0";
        ctxH2.beginPath();
        ctxH2.arc(bx, by, 44, 0, Math.PI * 2);
        ctxH2.fill();
        ctxH2.strokeStyle = "#facc15";
        ctxH2.lineWidth = 3;
        for (let k = 0; k < 10; k++) {
          const ang = (k / 10) * Math.PI * 2;
          ctxH2.beginPath();
          ctxH2.moveTo(bx + Math.cos(ang) * 44, by + Math.sin(ang) * 44);
          ctxH2.lineTo(bx + Math.cos(ang) * 58, by + Math.sin(ang) * 58);
          ctxH2.stroke();
        }
      });

      const polY = hMode === "rp" ? 85 + c18T * 185 : 85 + c18T * 65;
      const apoY = hMode === "rp" ? 85 + c18T * 65 : 85 + c18T * 185;
      const midY = 85 + c18T * 125;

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
        hMode === "rp" ? "Le polaire sort en premier (phase inverse)" : "L'apolaire sort en premier (phase normale)";

      const nmSp = parseInt(document.getElementById("rng-sp-nm").value, 10);
      const cSp = parseFloat(document.getElementById("rng-sp-c").value);
      document.getElementById("lbl-sp-nm").textContent = nmSp + " nm";
      document.getElementById("lbl-sp-c").textContent = cSp.toFixed(1) + " mg/L";
      const absSp = 0.0624 * cSp * (0.4 + 0.6 * Math.exp(-Math.pow((nmSp - 480) / 70, 2)));
      document.getElementById("lcd-sp-a").textContent = "A = " + absSp.toFixed(3);

      const ctxSp = document.getElementById("cv-sp-main").getContext("2d");
      ctxSp.clearRect(0, 0, 520, 310);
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

      const cCal = parseFloat(document.getElementById("rng-cal-c").value);
      document.getElementById("lbl-cal-c").textContent = cCal.toFixed(1);
      const v1Cal = (cCal * 10) / 100;
      const aCal = 0.0624 * cCal;
      document.getElementById("lcd-cal-v").textContent = `V1 = ${v1Cal.toFixed(2)} mL | A = ${aCal.toFixed(3)}`;

      const ctxCal = document.getElementById("cv-sp-cal").getContext("2d");
      ctxCal.clearRect(0, 0, 520, 310);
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

      requestAnimationFrame(renderAll);
    }

    renderAll();
  }

  syncBranchModulePlacement();
  const observer = new MutationObserver(() => {
    syncBranchModulePlacement();
  });
  observer.observe(document.body, { childList: true, subtree: true });
  window.addEventListener("hashchange", syncBranchModulePlacement);
  window.addEventListener("click", () => setTimeout(syncBranchModulePlacement, 60));
})();
