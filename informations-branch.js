(function() {
  const NAV_LINK_ID = "om-info-nav-link";
  const MODAL_ID = "om-info-modal";
  const PANEL_ID = "om-info-panel";
  const STYLE_ID = "om-info-style";

  const INFO_LINES_FR = [
    "Passionné par l'application des systèmes biologiques et cellulaires, j'explore les procédés biotechnologiques modernes au service de la santé, de l'environnement et de l'innovation.",
    "Ce portail rassemble mes notes de cours, schémas explicatifs, synthèses techniques et simulations interactives pour faciliter la compréhension des disciplines scientifiques.",
    "En biotechnologie, l'analyse rigoureuse, la maîtrise des techniques expérimentales et l'interprétation des données jouent un rôle essentiel au laboratoire comme sur le terrain.",
    "Chaque section de ce site est conçue pour offrir une lecture claire, visuelle et progressive, adaptée aussi bien à la révision qu'à l'approfondissement.",
    "Les outils interactifs permettent d'observer concrètement les mécanismes de séparation, d'analyse et de mesure afin de relier la théorie à la pratique.",
    "Cet espace évolue continuellement avec de nouveaux résumés, ressources structurées et modules pensés pour être partagés facilement avec mes camarades et collègues.",
    "Merci pour votre visite sur ce portail académique dédié à l'apprentissage, au partage scientifique et à la découverte de la biotechnologie."
  ];

  function isVisible(el) {
    if (!el) return false;
    const cs = window.getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) === 0) return false;
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }

  function findAccueilElement() {
    const candidates = Array.from(document.querySelectorAll("header a, header button, nav a, nav button, a, button"));
    let best = null;
    let bestScore = -Infinity;

    for (const el of candidates) {
      if (!el || el.id === NAV_LINK_ID || el.closest("#" + MODAL_ID)) continue;
      if (!isVisible(el)) continue;

      const txt = (el.textContent || "").trim().toLowerCase();
      if (txt !== "accueil") continue;

      const rect = el.getBoundingClientRect();
      let score = 0;
      if (rect.top < 180) score += 1000;
      if (el.closest("header") || el.closest("nav")) score += 800;
      if (el.tagName === "A") score += 200;
      score -= rect.top;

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
      #${NAV_LINK_ID} {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        margin-right: 14px;
        padding: 6px 13px;
        border-radius: 999px;
        background: rgba(52, 211, 153, 0.14);
        border: 1px solid rgba(52, 211, 153, 0.45);
        color: #ecfdf5 !important;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        font-size: 0.9rem;
        font-weight: 700;
        text-decoration: none !important;
        cursor: pointer;
        transition: all 0.2s ease;
        vertical-align: middle;
        line-height: 1.2;
      }
      #${NAV_LINK_ID}:hover {
        background: #34d399;
        color: #06281e !important;
        border-color: #34d399;
        transform: translateY(-1px);
      }
      #${NAV_LINK_ID} .om-dot-badge {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: #34d399;
        display: inline-block;
      }
      #${NAV_LINK_ID}:hover .om-dot-badge {
        background: #06281e;
      }

      #${MODAL_ID} {
        position: fixed;
        inset: 0;
        z-index: 99999;
        display: none;
        align-items: center;
        justify-content: center;
        padding: 20px;
        background: rgba(4, 8, 18, 0.78);
        backdrop-filter: blur(8px);
        font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      }
      #${MODAL_ID}.open {
        display: flex;
      }
      #${PANEL_ID} {
        width: 100%;
        max-width: 720px;
        max-height: 88vh;
        overflow-y: auto;
        border-radius: 20px;
        background: linear-gradient(165deg, #13222b 0%, #0b141a 55%, #070d12 100%);
        border: 1px solid rgba(52, 211, 153, 0.35);
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
        color: #f1f5f9;
        padding: 24px;
        box-sizing: border-box;
        position: relative;
      }
      #${PANEL_ID} .om-header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 14px;
        padding-bottom: 16px;
        margin-bottom: 18px;
        border-bottom: 1px solid rgba(148, 163, 184, 0.2);
      }
      #${PANEL_ID} .om-tag {
        display: inline-block;
        padding: 4px 11px;
        border-radius: 999px;
        background: rgba(52, 211, 153, 0.18);
        color: #6ee7b7;
        font-size: 0.75rem;
        font-weight: 800;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        margin-bottom: 8px;
      }
      #${PANEL_ID} h2 {
        margin: 0;
        font-size: 1.45rem;
        font-weight: 800;
        color: #ffffff;
        letter-spacing: -0.01em;
      }
      #${PANEL_ID} .om-close {
        background: rgba(255, 255, 255, 0.08);
        color: #e2e8f0;
        border: 1px solid rgba(255, 255, 255, 0.18);
        width: 36px;
        height: 36px;
        border-radius: 999px;
        font-size: 1.1rem;
        font-weight: 700;
        cursor: pointer;
        flex-shrink: 0;
        transition: 0.15s ease;
      }
      #${PANEL_ID} .om-close:hover {
        background: #ef4444;
        color: #ffffff;
        border-color: #ef4444;
      }
      #${PANEL_ID} .om-meta-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 12px;
        margin-bottom: 18px;
      }
      #${PANEL_ID} .om-meta-card {
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(148, 163, 184, 0.18);
        border-radius: 14px;
        padding: 12px 14px;
      }
      #${PANEL_ID} .om-meta-label {
        font-size: 0.72rem;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: #94a3b8;
        font-weight: 700;
        margin-bottom: 4px;
      }
      #${PANEL_ID} .om-meta-val {
        font-size: 0.94rem;
        font-weight: 700;
        color: #ffffff;
        line-height: 1.35;
      }
      #${PANEL_ID} .om-lines-box {
        background: rgba(6, 12, 18, 0.75);
        border: 1px solid rgba(52, 211, 153, 0.22);
        border-radius: 16px;
        padding: 16px 18px;
      }
      #${PANEL_ID} .om-lines-title {
        font-size: 0.82rem;
        font-weight: 800;
        color: #6ee7b7;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        margin: 0 0 12px;
      }
      #${PANEL_ID} .om-lines-list {
        margin: 0;
        padding-left: 20px;
        display: flex;
        flex-direction: column;
        gap: 9px;
      }
      #${PANEL_ID} .om-lines-list li {
        font-size: 0.92rem;
        line-height: 1.55;
        color: #e2e8f0;
      }
      #${PANEL_ID} .om-footer {
        margin-top: 16px;
        display: flex;
        justify-content: flex-end;
      }
      #${PANEL_ID} .om-btn-primary {
        background: #34d399;
        color: #06281e;
        border: none;
        padding: 9px 18px;
        border-radius: 999px;
        font-size: 0.86rem;
        font-weight: 800;
        cursor: pointer;
      }
      #${PANEL_ID} .om-btn-primary:hover {
        background: #6ee7b7;
      }
    `;
    document.head.appendChild(style);
  }

  function createModal() {
    if (document.getElementById(MODAL_ID)) return document.getElementById(MODAL_ID);

    const modal = document.createElement("div");
    modal.id = MODAL_ID;
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "om-modal-title");

    const linesHtml = INFO_LINES_FR.map(line => `<li>${line}</li>`).join("");

    modal.innerHTML = `
      <div id="${PANEL_ID}">
        <div class="om-header">
          <div>
            <span class="om-tag">Informations &amp; Profil Académique</span>
            <h2 id="om-modal-title">Benahmed Omar</h2>
          </div>
          <button type="button" class="om-close" id="om-close-btn" aria-label="Fermer">&times;</button>
        </div>

        <div class="om-meta-grid">
          <div class="om-meta-card">
            <div class="om-meta-label">Nom complet</div>
            <div class="om-meta-val">Benahmed Omar</div>
          </div>
          <div class="om-meta-card">
            <div class="om-meta-label">Établissement</div>
            <div class="om-meta-val">Étudiant à la Faculté des Sciences Appliquées de Nador</div>
          </div>
          <div class="om-meta-card">
            <div class="om-meta-label">Filière</div>
            <div class="om-meta-val">Biotechnologie</div>
          </div>
        </div>

        <div class="om-lines-box">
          <p class="om-lines-title">Présentation • Biotechnologie &amp; Portail</p>
          <ol class="om-lines-list">
            ${linesHtml}
          </ol>
        </div>

        <div class="om-footer">
          <button type="button" class="om-btn-primary" id="om-done-btn">Fermer</button>
        </div>
      </div>
    `;

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });

    document.body.appendChild(modal);

    document.getElementById("om-close-btn").addEventListener("click", closeModal);
    document.getElementById("om-done-btn").addEventListener("click", closeModal);

    return modal;
  }

  function openModal() {
    const modal = createModal();
    modal.classList.add("open");
  }

  function closeModal() {
    const modal = document.getElementById(MODAL_ID);
    if (modal) modal.classList.remove("open");
  }

  function placeNavLink() {
    const accueilEl = findAccueilElement();
    if (!accueilEl || !accueilEl.parentElement) return;

    ensureStyle();
    createModal();

    let link = document.getElementById(NAV_LINK_ID);
    if (!link) {
      link = document.createElement("a");
      link.id = NAV_LINK_ID;
      link.href = "#informations";
      link.innerHTML = `<span class="om-dot-badge"></span><span>Informations</span>`;
      link.addEventListener("click", (e) => {
        e.preventDefault();
        openModal();
      });
    }

    if (link.nextSibling !== accueilEl || link.parentElement !== accueilEl.parentElement) {
      accueilEl.parentElement.insertBefore(link, accueilEl);
    }
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  placeNavLink();

  const observer = new MutationObserver(() => placeNavLink());
  if (document.body) {
    observer.observe(document.body, { childList: true, subtree: true });
  }
  window.addEventListener("DOMContentLoaded", placeNavLink);
  window.addEventListener("load", placeNavLink);
  window.addEventListener("hashchange", placeNavLink);
  window.addEventListener("popstate", placeNavLink);
  setInterval(placeNavLink, 700);
})();
