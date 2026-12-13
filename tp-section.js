(function () {
  "use strict";

  const TP_CELL_KEY = "technique-observation-cellules-microscope";
  const TP_CELL_TITLE = "Technique d’observation des cellules par le microscope";
  const TP_CELL_DESC =
    "Initiation au microscope optique, préparation des lames, vidéo explicative, photos d’observation et simulation interactive.";
  const TP_CELL_IMG = "images/cell.jpg";
  const TP_CELL_VIDEO_SRC = "videos/cell.mp4";

  const TP_THERMO_KEY = "tp-thermodynamique-calorimetrie";
  const TP_THERMO_TITLE = "TP Thermodynamique — Manipulation de Calorimétrie";
  const TP_THERMO_DESC =
    "Détermination de la capacité calorifique d’un calorimètre par méthode des mélanges, protocole expérimental en 6 étapes et simulation interactive.";
  const TP_THERMO_IMG_CANDIDATES = [
    "mique.jpg",
    "images/mique.jpg",
    "mique.jpeg",
    "images/mique.jpeg",
    "mique.png",
    "images/mique.png"
  ];
  const TP_THERMO_VIDEO_SRC = "videos/thermodynamique.mp4";

  const CELL_SIM_CANDIDATES = [
    "tp-microscope-simulateur.html",
    "TP_Biologie_Cellulaire___Simulateur_de_Microscopie_Photonique.html",
    "TP Biologie Cellulaire ___ Simulateur de Microscopie Photonique.html",
    "simulations/tp-microscope-simulateur.html",
    "sim/tp-microscope-simulateur.html"
  ];

  const THERMO_SIM_CANDIDATES = [
    "tp-calorimetrie-simulateur-v3_2.html",
    "tp-calorimetrie-simulateur-v3.html",
    "simulation.html",
    "simulations/tp-calorimetrie-simulateur-v3_2.html",
    "sim/tp-calorimetrie-simulateur-v3_2.html"
  ];

  const OBSERVATION_GROUPS = [
    {
      groupTitle: "Observation et dessin des cellules de l’épiderme de l’oignon",
      groupSubtitle: "Photos 1, 5 et 6 — Cellules végétales allongées et jointives",
      items: [
        {
          obsNumber: 1,
          file: "images/obs-oignon-1.jpg",
          candidates: [
            "images/obs-oignon-1.jpg",
            "images/obs-oignon-1.jpeg",
            "images/obs-oignon-1.png",
            "images/IMG_2979.jpeg",
            "images/IMG_2979.jpg"
          ],
          title: "Photo 1 — Épiderme d’oignon (vue 1)",
          caption:
            "Cellules allongées et jointives observées au microscope optique, illustrant l'organisation régulière des parois cellulaires et la coloration."
        },
        {
          obsNumber: 5,
          file: "images/obs-oignon-2.jpg",
          candidates: [
            "images/obs-oignon-2.jpg",
            "images/obs-oignon-2.jpeg",
            "images/obs-oignon-2.png",
            "images/IMG_2986.jpeg",
            "images/IMG_2986.jpg"
          ],
          title: "Photo 5 — Épiderme d’oignon (vue 2)",
          caption:
            "Alignement régulier de cellules allongées de l'épiderme d'oignon permettant de distinguer nettement les contours cellulaires."
        },
        {
          obsNumber: 6,
          file: "images/obs-oignon-3.jpg",
          candidates: [
            "images/obs-oignon-3.jpg",
            "images/obs-oignon-3.jpeg",
            "images/obs-oignon-3.png",
            "images/IMG_2988.jpeg",
            "images/IMG_2988.jpg"
          ],
          title: "Photo 6 — Épiderme d’oignon (vue 3)",
          caption:
            "Vue d'ensemble des cellules jointives de l'épiderme d'oignon montrant la structure géométrique et les contrastes d'observation."
        }
      ]
    },
    {
      groupTitle: "Observation et dessin des cellules de l’épithélium buccal",
      groupSubtitle: "Photo 3 — Cellule eucaryote animale",
      items: [
        {
          obsNumber: 3,
          file: "images/obs-cellule-bleue.jpg",
          candidates: [
            "images/obs-cellule-bleue.jpg",
            "images/obs-cellule-bleue.jpeg",
            "images/obs-cellule-bleue.png",
            "images/IMG_2980.jpeg",
            "images/IMG_2980.jpg"
          ],
          title: "Photo 3 — Cellule de l’épithélium buccal",
          caption:
            "Observation d'une cellule bien individualisée avec coloration bleue et zone centrale dense mettant en évidence l'organisation cellulaire."
        }
      ]
    },
    {
      groupTitle: "Observation et dessin de la cellule d’un champignon",
      groupSubtitle: "Photo 2 — Cellule eucaryote fongique",
      items: [
        {
          obsNumber: 2,
          file: "images/obs-preparation-bleu-1.jpg",
          candidates: [
            "images/obs-preparation-bleu-1.jpg",
            "images/obs-preparation-bleu-1.jpeg",
            "images/obs-preparation-bleu-1.png",
            "images/IMG_2981.jpeg",
            "images/IMG_2981.jpg"
          ],
          title: "Photo 2 — Préparation de cellule fongique (champignon)",
          caption:
            "Champ microscopique montrant la zone de coloration bleue et la texture de la préparation fongique."
        }
      ]
    },
    {
      groupTitle: "Observation et dessin de quelques cellules des bactéries lactiques",
      groupSubtitle: "Photo 4 — Cellules procaryotes (bactéries)",
      items: [
        {
          obsNumber: 4,
          file: "images/obs-chloroplastes-bleu.jpg",
          candidates: [
            "images/obs-chloroplastes-bleu.jpg",
            "images/obs-chloroplastes-bleu.jpeg",
            "images/obs-chloroplastes-bleu.png",
            "images/IMG_2982.jpeg",
            "images/IMG_2982.jpg"
          ],
          title: "Photo 4 — Cellules bactériennes lactiques",
          caption:
            "Vue microscopique montrant des structures bleues et de petites granulations/éléments dispersés dans le champ d'observation."
        }
      ]
    }
  ];

  let activeTPKey = null;
  let activeTPSec = null;

  function injectTPStyles() {
    if (document.getElementById("om-tp-full-styles")) return;
    const style = document.createElement("style");
    style.id = "om-tp-full-styles";
    style.textContent = `
      .om-hero-actions {
        display: inline-flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 12px;
      }
      .om-hero-tp-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 13px 22px;
        border-radius: 12px;
        font-size: 0.95rem;
        font-weight: 700;
        text-decoration: none;
        cursor: pointer;
        color: #5eead4;
        background: rgba(15, 23, 42, 0.78);
        border: 1.5px solid rgba(45, 212, 191, 0.55);
        backdrop-filter: blur(8px);
        transition: transform 0.18s ease, background 0.18s ease, border-color 0.18s ease;
      }
      .om-hero-tp-btn:hover {
        transform: translateY(-2px);
        background: rgba(20, 184, 166, 0.22);
        border-color: #2dd4bf;
        color: #ffffff;
      }

      .om-branches-cadre {
        background: rgba(15, 23, 42, 0.72);
        border: 1px solid rgba(56, 189, 248, 0.28);
        border-radius: 18px;
        padding: 22px;
        margin-top: 16px;
        box-shadow: 0 12px 30px rgba(2, 6, 23, 0.35);
      }

      .om-tp-section {
        margin-top: 34px;
        padding-top: 10px;
        scroll-margin-top: 90px;
      }
      .om-tp-header {
        margin-bottom: 14px;
      }
      .om-tp-header h2 {
        margin: 0 0 4px;
        color: #f8fafc;
      }
      .om-tp-subtitle {
        margin: 0;
        color: #94a3b8;
        font-size: 0.92rem;
      }
      .om-tp-cadre {
        background: rgba(15, 23, 42, 0.72);
        border: 1px solid rgba(45, 212, 191, 0.3);
        border-radius: 18px;
        padding: 22px;
        box-shadow: 0 12px 30px rgba(2, 6, 23, 0.35);
      }
      .om-tp-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
        gap: 18px;
      }

      .om-tp-card {
        background: rgba(15, 23, 42, 0.92);
        border: 1px solid rgba(56, 189, 248, 0.28);
        border-radius: 16px;
        overflow: hidden;
        cursor: pointer;
        transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
        text-align: left;
        color: #f8fafc;
        display: flex;
        flex-direction: column;
      }
      .om-tp-card:hover,
      .om-tp-card.selected {
        transform: translateY(-4px);
        border-color: #2dd4bf;
        box-shadow: 0 14px 28px rgba(15, 23, 42, 0.55);
      }
      .om-tp-card img {
        width: 100%;
        height: 175px;
        object-fit: cover;
        display: block;
        background: #09101f;
      }
      .om-tp-card-body {
        padding: 16px;
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 10px;
      }
      .om-tp-card-title {
        margin: 0;
        font-size: 1.05rem;
        font-weight: 800;
        color: #ffffff;
      }
      .om-tp-card-desc {
        margin: 0;
        font-size: 0.86rem;
        color: #cbd5e1;
        line-height: 1.5;
      }
      .om-tp-card-cta {
        font-size: 0.84rem;
        font-weight: 700;
        color: #5eead4;
      }

      .om-tp-panel {
        margin-top: 18px;
        background: rgba(15, 23, 42, 0.96);
        border: 1px solid rgba(45, 212, 191, 0.35);
        border-radius: 16px;
        padding: 22px;
        color: #e2e8f0;
      }
      .om-tp-panel-top {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding-bottom: 14px;
        margin-bottom: 18px;
        border-bottom: 1px solid rgba(148, 163, 184, 0.18);
      }
      .om-tp-back-btn {
        background: rgba(30, 41, 59, 0.95);
        color: #5eead4;
        border: 1px solid rgba(45, 212, 191, 0.45);
        border-radius: 10px;
        padding: 8px 14px;
        font-size: 0.86rem;
        font-weight: 700;
        cursor: pointer;
      }
      .om-tp-back-btn:hover {
        background: rgba(20, 184, 166, 0.22);
      }
      .om-tp-subgrid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
        gap: 14px;
      }
      .om-tp-subcard {
        background: linear-gradient(155deg, rgba(15, 118, 110, 0.32), rgba(15, 23, 42, 0.95));
        border: 1px solid rgba(45, 212, 191, 0.3);
        border-radius: 14px;
        padding: 18px;
        text-align: left;
        color: #f8fafc;
        cursor: pointer;
        transition: transform 0.18s ease, border-color 0.18s ease;
      }
      .om-tp-subcard:hover,
      .om-tp-subcard.active {
        transform: translateY(-3px);
        border-color: #38bdf8;
      }
      .om-tp-subnum {
        font-size: 0.72rem;
        font-weight: 800;
        letter-spacing: 0.08em;
        color: #5eead4;
        margin-bottom: 6px;
      }
      .om-tp-subname {
        font-size: 1.06rem;
        font-weight: 800;
        margin: 0 0 6px;
      }
      .om-tp-subdesc {
        font-size: 0.85rem;
        color: #cbd5e1;
        margin: 0 0 10px;
        line-height: 1.45;
      }
      .om-tp-subcta {
        font-size: 0.83rem;
        font-weight: 700;
        color: #7dd3fc;
      }

      .om-tp-content-box {
        margin-top: 20px;
        background: rgba(9, 16, 31, 0.92);
        border: 1px solid rgba(148, 163, 184, 0.22);
        border-radius: 14px;
        padding: 22px;
        line-height: 1.7;
      }
      .om-tp-content-box h3 {
        margin: 0 0 12px;
        color: #5eead4;
        font-size: 1.25rem;
      }
      .om-tp-content-box h4 {
        margin: 18px 0 8px;
        color: #7dd3fc;
        font-size: 1.05rem;
        border-bottom: 1px solid rgba(125, 211, 252, 0.18);
        padding-bottom: 4px;
      }
      .om-tp-figure-card {
        background: #f8fafc;
        color: #0f172a;
        border-radius: 12px;
        padding: 14px;
        margin: 14px 0 18px;
        border: 1px solid rgba(148, 163, 184, 0.35);
      }
      .om-tp-figure-card svg {
        width: 100%;
        height: auto;
        display: block;
      }
      .om-tp-figure-caption {
        margin-top: 8px;
        font-size: 0.84rem;
        color: #334155;
        font-weight: 600;
        text-align: center;
      }
      .om-tp-table-wrap {
        overflow-x: auto;
        margin: 12px 0 16px;
      }
      .om-tp-table {
        width: 100%;
        border-collapse: collapse;
        font-size: 0.88rem;
        background: rgba(15, 23, 42, 0.85);
      }
      .om-tp-table th,
      .om-tp-table td {
        border: 1px solid rgba(148, 163, 184, 0.25);
        padding: 9px 11px;
        text-align: left;
        vertical-align: top;
      }
      .om-tp-table th {
        background: rgba(15, 118, 110, 0.35);
        color: #ffffff;
        font-weight: 800;
      }
      .om-tp-formula {
        background: rgba(30, 41, 59, 0.85);
        border-left: 3px solid #2dd4bf;
        padding: 8px 12px;
        border-radius: 8px;
        margin: 8px 0;
        font-family: Consolas, monospace;
        color: #a7f3d0;
        font-size: 0.9rem;
      }

      .om-tp-group-block {
        margin-top: 22px;
        padding: 16px;
        border-radius: 14px;
        background: rgba(15, 23, 42, 0.65);
        border: 1px solid rgba(56, 189, 248, 0.22);
      }
      .om-tp-group-title {
        margin: 0 0 4px;
        font-size: 1.06rem;
        font-weight: 800;
        color: #5eead4;
      }
      .om-tp-group-sub {
        margin: 0 0 12px;
        font-size: 0.84rem;
        color: #94a3b8;
      }
      .om-tp-photos-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(260px, 340px));
        justify-content: flex-start;
        gap: 18px;
      }
      .om-tp-photo-card {
        background: #0f172a;
        border: 1px solid rgba(148, 163, 184, 0.22);
        border-radius: 12px;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        width: 100%;
        max-width: 340px;
      }
      .om-tp-photo-card img {
        width: 100%;
        height: 210px;
        object-fit: cover;
        object-position: center;
        background: #020408;
        display: block;
      }
      .om-tp-missing-badge {
        margin-top: 8px;
        padding: 8px 10px;
        border-radius: 8px;
        background: rgba(245, 158, 11, 0.14);
        border: 1px solid rgba(245, 158, 11, 0.45);
        color: #fde68a;
        font-size: 0.78rem;
      }
      .om-tp-photo-info {
        padding: 12px 14px;
      }
      .om-tp-photo-title {
        font-weight: 800;
        color: #ffffff;
        font-size: 0.94rem;
        margin: 0 0 4px;
      }
      .om-tp-photo-file {
        font-family: monospace;
        font-size: 0.76rem;
        color: #5eead4;
        margin-bottom: 6px;
      }
      .om-tp-photo-cap {
        font-size: 0.84rem;
        color: #cbd5e1;
        margin: 0;
        line-height: 1.45;
      }
      .om-tp-video {
        width: 100%;
        max-height: 520px;
        border-radius: 12px;
        background: #020408;
        display: block;
      }
      .om-tp-iframe {
        width: 100%;
        height: 920px;
        border: 1px solid rgba(56, 189, 248, 0.25);
        border-radius: 12px;
        background: #060b16;
        display: block;
        margin-top: 12px;
      }
    `;
    document.head.appendChild(style);
  }

  function addHeroTPButton() {
    if (document.getElementById("om-hero-tp-btn")) return;
    const hero = document.getElementById("accueil") || document.querySelector(".hero");
    if (!hero) return;

    const candidates = hero.querySelectorAll("a, button");
    let disciplinesBtn = null;
    for (const el of candidates) {
      const txt = (el.textContent || "").toLowerCase();
      if (txt.includes("découvrir") || txt.includes("discipline")) {
        disciplinesBtn = el;
        break;
      }
    }
    if (!disciplinesBtn) return;

    const parent = disciplinesBtn.parentElement;
    if (parent && !parent.classList.contains("om-hero-actions")) {
      const wrapper = document.createElement("div");
      wrapper.className = "om-hero-actions";
      parent.insertBefore(wrapper, disciplinesBtn);
      wrapper.appendChild(disciplinesBtn);
    }

    const tpBtn = document.createElement("a");
    tpBtn.id = "om-hero-tp-btn";
    tpBtn.href = "#travaux-pratiques-section";
    tpBtn.className = "om-hero-tp-btn";
    tpBtn.textContent = "Découvrir les TP";

    tpBtn.addEventListener("click", (e) => {
      e.preventDefault();
      ensureTPSectionBelowCadre();
      const target = document.getElementById("travaux-pratiques-section");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    disciplinesBtn.insertAdjacentElement("afterend", tpBtn);
  }

  function wrapBranchesInCadre() {
    const grid = document.getElementById("branches-grid");
    if (!grid) return null;

    const parentSection = grid.closest("section") || grid.parentElement;
    if (!parentSection) return null;

    let cadre = parentSection.querySelector(":scope > .om-branches-cadre");
    if (!cadre) {
      cadre = document.createElement("div");
      cadre.className = "om-branches-cadre";
      grid.parentNode.insertBefore(cadre, grid);
      cadre.appendChild(grid);
    }

    return { grid, parentSection, cadre };
  }

  function restoreOnlyHiddenByTP() {
    const explorer = document.getElementById("explorateur");
    if (!explorer) return;
    const container =
      explorer.querySelector(".explorer-container") ||
      explorer.querySelector(".explorer-workspace") ||
      explorer;
    if (!container) return;

    Array.from(container.children).forEach((child) => {
      if (child.id !== "om-tp-detail-panel" && "tpOrigDisplay" in child.dataset) {
        child.style.display = child.dataset.tpOrigDisplay;
        delete child.dataset.tpOrigDisplay;
      }
    });
  }

  function updateSelectedCardState() {
    document.querySelectorAll("#tp-grid .om-tp-card").forEach((card) => {
      card.classList.toggle("selected", card.dataset.tpKey === activeTPKey);
    });
  }

  function closeTPDetail() {
    activeTPKey = null;
    activeTPSec = null;
    updateSelectedCardState();

    const panel = document.getElementById("om-tp-detail-panel");
    if (panel) {
      panel.innerHTML = "";
      panel.style.display = "none";
    }

    restoreOnlyHiddenByTP();

    const explorer = document.getElementById("explorateur");
    if (explorer) {
      explorer.classList.add("hidden");
    }

    const tpSection = document.getElementById("travaux-pratiques-section");
    if (tpSection) {
      tpSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function getFigure1MicroscopeSVG() {
    return `
      <div class="om-tp-figure-card">
        <svg viewBox="0 0 820 360" xmlns="http://www.w3.org/2000/svg">
          <text x="155" y="28" fill="#0f766e" font-size="13" font-weight="800" text-anchor="middle">PARTIE OPTIQUE</text>
          <text x="580" y="28" fill="#1e3a8a" font-size="13" font-weight="800" text-anchor="middle">PARTIE MÉCANIQUE</text>
          <polygon points="348,295 372,295 366,140 354,140" fill="#fef08a" opacity="0.75"/>
          <rect x="342" y="45" width="36" height="32" rx="4" fill="#1e293b"/>
          <line x1="210" y1="60" x2="342" y2="60" stroke="#334155" stroke-width="1.5"/>
          <text x="202" y="64" fill="#0f172a" font-size="12" font-weight="700" text-anchor="end">Oculaire (10×)</text>
          <rect x="345" y="77" width="30" height="34" fill="#64748b"/>
          <line x1="420" y1="90" x2="375" y2="90" stroke="#334155" stroke-width="1.5"/>
          <text x="428" y="94" fill="#0f172a" font-size="12" font-weight="700">Tube optique</text>
          <rect x="330" y="111" width="60" height="16" rx="6" fill="#334155"/>
          <line x1="420" y1="119" x2="390" y2="119" stroke="#334155" stroke-width="1.5"/>
          <text x="428" y="123" fill="#0f172a" font-size="12" font-weight="700">Tourelle (Revolver porte-objectifs)</text>
          <rect x="336" y="127" width="12" height="22" fill="#475569"/>
          <rect x="354" y="127" width="12" height="26" fill="#475569"/>
          <rect x="372" y="127" width="12" height="22" fill="#475569"/>
          <line x1="210" y1="138" x2="336" y2="138" stroke="#334155" stroke-width="1.5"/>
          <text x="202" y="142" fill="#0f172a" font-size="12" font-weight="700" text-anchor="end">Objectifs (à sec / à immersion)</text>
          <path d="M375,85 C425,110 425,235 385,295 L408,295 C445,230 445,105 375,78 Z" fill="#475569"/>
          <line x1="440" y1="168" x2="424" y2="168" stroke="#334155" stroke-width="1.5"/>
          <text x="448" y="172" fill="#0f172a" font-size="12" font-weight="700">Potence</text>
          <rect x="295" y="185" width="115" height="9" rx="3" fill="#1e293b"/>
          <rect x="342" y="180" width="26" height="4" fill="#38bdf8"/>
          <line x1="440" y1="190" x2="410" y2="190" stroke="#334155" stroke-width="1.5"/>
          <text x="448" y="194" fill="#0f172a" font-size="12" font-weight="700">Platine, Chariot et Valets</text>
          <rect x="342" y="205" width="36" height="16" rx="3" fill="#94a3b8"/>
          <line x1="210" y1="213" x2="342" y2="213" stroke="#334155" stroke-width="1.5"/>
          <text x="202" y="217" fill="#0f172a" font-size="12" font-weight="700" text-anchor="end">Condenseur et Diaphragme</text>
          <circle cx="424" cy="235" r="14" fill="#64748b" stroke="#1e293b" stroke-width="2"/>
          <circle cx="424" cy="235" r="6" fill="#cbd5e1"/>
          <line x1="445" y1="235" x2="438" y2="235" stroke="#334155" stroke-width="1.5"/>
          <text x="453" y="239" fill="#0f172a" font-size="12" font-weight="700">Vis macrométrique &amp; micrométrique</text>
          <circle cx="360" cy="296" r="11" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
          <line x1="210" y1="296" x2="349" y2="296" stroke="#334155" stroke-width="1.5"/>
          <text x="202" y="300" fill="#0f172a" font-size="12" font-weight="700" text-anchor="end">Système d'éclairage (Lampe)</text>
          <rect x="275" y="312" width="175" height="22" rx="6" fill="#334155"/>
          <line x1="450" y1="323" x2="465" y2="323" stroke="#334155" stroke-width="1.5"/>
          <text x="473" y="327" fill="#0f172a" font-size="12" font-weight="700">Pied (Base de stabilité)</text>
        </svg>
        <div class="om-tp-figure-caption">Figure 1 : Organisation structurale et fonctionnelle du microscope optique (partie optique à gauche, partie mécanique à droite).</div>
      </div>
    `;
  }

  function getFigure2ProkEukSVG() {
    return `
      <div class="om-tp-figure-card">
        <svg viewBox="0 0 820 250" xmlns="http://www.w3.org/2000/svg">
          <text x="205" y="28" fill="#15803d" font-size="14" font-weight="800" text-anchor="middle">CELLULE PROCARYOTE (Bactérie)</text>
          <text x="615" y="28" fill="#1d4ed8" font-size="14" font-weight="800" text-anchor="middle">CELLULE EUCARYOTE</text>
          <line x1="410" y1="18" x2="410" y2="232" stroke="#94a3b8" stroke-dasharray="5,5" stroke-width="1.5"/>
          <rect x="95" y="75" width="210" height="92" rx="46" fill="#fef3c7" stroke="#ea580c" stroke-width="5"/>
          <rect x="103" y="83" width="194" height="76" rx="38" fill="none" stroke="#0284c7" stroke-width="2.5"/>
          <path d="M165,118 Q182,102 200,118 Q218,134 235,118 Q218,138 200,126 Q182,138 165,118 Z" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.5"/>
          <circle cx="135" cy="105" r="2.5" fill="#1e293b"/>
          <circle cx="255" cy="135" r="2.5" fill="#1e293b"/>
          <path d="M305,121 Q335,102 355,122 Q372,138 388,116" fill="none" stroke="#334155" stroke-width="2.5"/>
          <text x="200" y="62" fill="#0f172a" font-size="12" font-weight="700" text-anchor="middle">Capsule + Paroi + Membrane</text>
          <text x="362" y="102" fill="#0f172a" font-size="12" font-weight="700" text-anchor="middle">Flagelle</text>
          <text x="200" y="192" fill="#1d4ed8" font-size="12" font-weight="800" text-anchor="middle">Nucléoïde (ADN libre sans enveloppe)</text>
          <text x="200" y="212" fill="#475569" font-size="11" font-weight="600" text-anchor="middle">Taille : 1 à 10 µm | Pas d'organites</text>
          <circle cx="615" cy="122" r="64" fill="#eff6ff" stroke="#1d4ed8" stroke-width="4"/>
          <circle cx="615" cy="122" r="24" fill="#ddd6fe" stroke="#5b21b6" stroke-width="2.5"/>
          <circle cx="615" cy="122" r="8" fill="#4c1d95"/>
          <ellipse cx="578" cy="86" rx="14" ry="7" transform="rotate(-28 578 86)" fill="#fca5a5" stroke="#dc2626" stroke-width="1.5"/>
          <ellipse cx="652" cy="152" rx="14" ry="7" transform="rotate(24 652 152)" fill="#fca5a5" stroke="#dc2626" stroke-width="1.5"/>
          <path d="M592,154 Q615,164 638,154" fill="none" stroke="#15803d" stroke-width="2.5"/>
          <text x="548" y="68" fill="#dc2626" font-size="12" font-weight="700" text-anchor="end">Mitochondrie</text>
          <text x="688" y="114" fill="#0f172a" font-size="12" font-weight="800">Noyau vrai</text>
          <text x="688" y="129" fill="#0f172a" font-size="12" font-weight="700">+ Nucléole</text>
          <text x="688" y="156" fill="#0f172a" font-size="12" font-weight="700">Membrane</text>
          <text x="615" y="212" fill="#475569" font-size="11" font-weight="600" text-anchor="middle">Taille : 10 à 100 µm | Compartiments endomembranaires</text>
        </svg>
        <div class="om-tp-figure-caption">Figure 2 : Organisation comparée d'une cellule procaryote (à gauche) et d'une cellule eucaryote (à droite).</div>
      </div>
    `;
  }

  function getFigure3ThreeEukSVG() {
    return `
      <div class="om-tp-figure-card">
        <svg viewBox="0 0 840 240" xmlns="http://www.w3.org/2000/svg">
          <text x="140" y="24" fill="#15803d" font-size="13" font-weight="800" text-anchor="middle">1. Cellule Végétale</text>
          <rect x="78" y="38" width="124" height="124" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="5"/>
          <rect x="92" y="54" width="56" height="92" rx="14" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
          <text x="120" y="104" fill="#0f172a" font-size="11" font-weight="700" text-anchor="middle">Vacuole</text>
          <circle cx="174" cy="76" r="16" fill="#ddd6fe" stroke="#6d28d9" stroke-width="2"/>
          <text x="174" y="80" fill="#0f172a" font-size="10" font-weight="700" text-anchor="middle">Noyau</text>
          <ellipse cx="172" cy="118" rx="9" ry="5" fill="#22c55e"/>
          <ellipse cx="176" cy="134" rx="9" ry="5" fill="#22c55e"/>
          <text x="140" y="182" fill="#0f172a" font-size="11" font-weight="700" text-anchor="middle">Forme géométrique fixe</text>
          <text x="140" y="198" fill="#15803d" font-size="11" font-weight="700" text-anchor="middle">Paroi cellulosique + Chloroplastes</text>
          <text x="420" y="24" fill="#1d4ed8" font-size="13" font-weight="800" text-anchor="middle">2. Cellule Animale</text>
          <path d="M362,75 C375,40 465,40 478,80 C492,120 468,162 418,160 C368,158 348,115 362,75 Z" fill="#eff6ff" stroke="#1d4ed8" stroke-width="3.5"/>
          <circle cx="420" cy="105" r="20" fill="#ddd6fe" stroke="#5b21b6" stroke-width="2"/>
          <text x="420" y="109" fill="#0f172a" font-size="10" font-weight="700" text-anchor="middle">Noyau</text>
          <line x1="452" y1="68" x2="462" y2="68" stroke="#b45309" stroke-width="2.5"/>
          <line x1="457" y1="63" x2="457" y2="73" stroke="#b45309" stroke-width="2.5"/>
          <text x="420" y="182" fill="#0f172a" font-size="11" font-weight="700" text-anchor="middle">Forme irrégulière / arrondie</text>
          <text x="420" y="198" fill="#1d4ed8" font-size="11" font-weight="700" text-anchor="middle">Sans paroi + Centrioles</text>
          <text x="700" y="24" fill="#b45309" font-size="13" font-weight="800" text-anchor="middle">3. Cellule de Champignon</text>
          <path d="M625,102 C625,62 695,62 715,88 C735,76 765,86 765,104 C765,122 735,128 715,116 C695,144 625,142 625,102 Z" fill="#fef3c7" stroke="#b45309" stroke-width="4"/>
          <circle cx="668" cy="102" r="16" fill="#ddd6fe" stroke="#6d28d9" stroke-width="2"/>
          <text x="668" y="106" fill="#0f172a" font-size="10" font-weight="700" text-anchor="middle">Noyau</text>
          <circle cx="744" cy="103" r="10" fill="#ddd6fe" stroke="#6d28d9" stroke-width="1.8"/>
          <text x="700" y="182" fill="#0f172a" font-size="11" font-weight="700" text-anchor="middle">Forme ovoïde (Bourgeonnement)</text>
          <text x="700" y="198" fill="#b45309" font-size="11" font-weight="700" text-anchor="middle">Paroi présente, sans chloroplastes</text>
        </svg>
        <div class="om-tp-figure-caption">Figure 3 : Caractéristiques morphologiques et structurales des trois types de cellules eucaryotes étudiées en TP.</div>
      </div>
    `;
  }

  function getFullCellCourseHTML() {
    return `
      <div class="om-tp-content-box">
        <h3>Résumé Détaillé : Travaux Pratiques de Biologie Cellulaire</h3>
        <p><strong>Faculté des Sciences Appliquées de Nador — Année Universitaire 2026 / 2027</strong><br/>
        Réalisé par : <strong>Omar Benhmed, Biologiste</strong> | Date : <strong>09/11/2026</strong><br/>
        TP 1 : Initiation au Microscope Optique &amp; TP 2 : Observation des Différents Types de Cellules.</p>

        <h4>TP 1 : Initiation à l’Utilisation du Microscope Optique</h4>
        <h4>1. Définition, But et Principe de Fonctionnement</h4>
        <p><strong>But du TP :</strong> Comprendre le fonctionnement du microscope optique, maîtriser les techniques de préparation des échantillons, développer des compétences d’observation scientifique et appliquer les notions théoriques à la pratique.</p>
        <p><strong>Définition :</strong> Le microscope optique est un instrument d’optique permettant d’observer des structures biologiques invisibles à l’œil nu grâce à un système de lentilles offrant un grossissement compris généralement entre <strong>40× et 1000×</strong>.</p>
        <p><strong>Principe de fonctionnement (trajet de la lumière) :</strong></p>
        <ol>
          <li><strong>Source de lumière :</strong> Une ampoule située dans le pied émet un faisceau de lumière blanche visible.</li>
          <li><strong>Condenseur et diaphragme :</strong> Situés sous la platine, ils concentrent la lumière en un cône lumineux sur l’échantillon et régulent son intensité.</li>
          <li><strong>Objectif :</strong> Lentille située près de l’échantillon (4×, 10×, 40×, 100×) qui collecte la lumière transmise et produit une première image agrandie.</li>
          <li><strong>Oculaire :</strong> Lentille supérieure (généralement 10×) où l’observateur place son œil, assurant un second niveau d’agrandissement.</li>
          <li><strong>Observation :</strong> Directement à l’œil nu à travers l’oculaire ou via une caméra numérique connectée.</li>
        </ol>

        <h4>2. Anatomie du Microscope Optique (Partie Optique et Partie Mécanique)</h4>
        <p>Le microscope optique se compose de deux ensembles complémentaires : la partie optique (qui produit et éclaire l’image) et la partie mécanique ou statif (qui soutient et permet les réglages).</p>
        ${getFigure1MicroscopeSVG()}

        <div class="om-tp-table-wrap">
          <table class="om-tp-table">
            <thead>
              <tr><th>Ensemble</th><th>Élément</th><th>Rôle et Caractéristiques</th></tr>
            </thead>
            <tbody>
              <tr>
                <td rowspan="4"><strong>Partie Optique</strong></td>
                <td><strong>Système d’éclairage</strong></td>
                <td>Lampe intégrée au pied émettant une lumière blanche dont l’intensité est réglable via une molette selon l’épaisseur de la préparation.</td>
              </tr>
              <tr>
                <td><strong>Condenseur &amp; Diaphragme</strong></td>
                <td>Concentre le faisceau lumineux sur l’objet. On distingue le diaphragme d’ouverture et le diaphragme de champ qui contrôlent la quantité de lumière.</td>
              </tr>
              <tr>
                <td><strong>Objectifs</strong></td>
                <td>Lentilles agrandissant l’image. Deux types : objectifs à sec (lentille dans l’air : 4×, 10×, 40×) et objectif à immersion (trempé dans l’huile : 100×).</td>
              </tr>
              <tr>
                <td><strong>Oculaires</strong></td>
                <td>Lentilles supérieures (10×) où se place l’œil pour observer l’image agrandie par l’objectif.</td>
              </tr>
              <tr>
                <td rowspan="5"><strong>Partie Mécanique (Statif)</strong></td>
                <td><strong>Pied &amp; Potence</strong></td>
                <td>Le pied assure la stabilité ; la potence rigide relie le pied au tube optique et porte les vis de réglage.</td>
              </tr>
              <tr>
                <td><strong>Tube optique &amp; Tourelle</strong></td>
                <td>Le tube porte l’oculaire en haut et la tourelle (revolver) en bas, permettant de changer d’objectif par rotation.</td>
              </tr>
              <tr>
                <td><strong>Platine, Chariot &amp; Valets</strong></td>
                <td>La platine percée en son centre reçoit la lame ; les valets (pinces) fixent la lame et le chariot mobile la déplace grâce à une double molette.</td>
              </tr>
              <tr>
                <td><strong>Vis macrométrique</strong></td>
                <td>Déplace verticalement la platine pour effectuer une mise au point grossière de la netteté.</td>
              </tr>
              <tr>
                <td><strong>Vis micrométrique</strong></td>
                <td>Permet le réglage fin et précis de la netteté de l’image.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h4>3. Mode d’Emploi et Précautions d’Utilisation</h4>
        <p><strong>Règle de sécurité fondamentale :</strong> Le microscope est un instrument fragile. Pour le transporter, il faut impérativement le tenir à deux mains : une main sous le pied et l’autre sur la potence.</p>
        <ol>
          <li><strong>Préparation :</strong> Brancher le microscope, nettoyer délicatement l’oculaire et les objectifs avec du papier à lentille spécial, puis allumer la lampe.</li>
          <li><strong>Installation de la lame :</strong> Baisser la platine au maximum avec la vis macrométrique. Ouvrir les valets, poser la lame au centre de la platine et refermer les valets.</li>
          <li><strong>Mise au point initiale :</strong> Placer le plus petit objectif (4×) dans l’axe optique à l’aide de la tourelle. En regardant dans l’oculaire, remonter lentement la platine avec la vis macrométrique jusqu’à l’apparition de l’image.</li>
          <li><strong>Affinage et changement de grossissement :</strong> Parfaire la netteté avec la vis micrométrique. Pour observer plus en détail, tourner la tourelle vers un objectif supérieur (10× puis 40×) et ajuster uniquement avec la vis micrométrique.</li>
          <li><strong>Fin d’observation et rangement :</strong> Dessiner l’observation, nettoyer les lentilles au papier optique, replacer le plus petit objectif (4×), éteindre et débrancher l’appareil.</li>
        </ol>

        <h4>4. Notions Théoriques Fondamentales et Manipulation (TP 1)</h4>
        <p><strong>1. Grossissement total (G<sub>total</sub>) :</strong> Produit du grossissement de l’objectif par celui de l’oculaire.</p>
        <div class="om-tp-formula">G<sub>total</sub> = G<sub>objectif</sub> × G<sub>oculaire</sub></div>
        <p><em>Exemples :</em> Avec un oculaire 10× et un objectif 40× → G<sub>total</sub> = 400×. Avec l’objectif 100× → G<sub>total</sub> = 1000×.</p>

        <p><strong>2. Champ microscopique (Diamètre d’observation) :</strong> Surface circulaire visible à travers l’oculaire, exprimée en millimètres (mm). Il est inversement proportionnel au grossissement.</p>
        <div class="om-tp-formula">Diamètre du champ (mm) = Indice de champ de l’oculaire / G<sub>objectif</sub></div>
        <p><em>Exemple :</em> Pour un oculaire d’indice de champ 16 mm et un objectif 4× → Diamètre = 16 / 4 = 4 mm.</p>

        <p><strong>3. Pouvoir séparateur (Résolution) :</strong> Distance minimale permettant de distinguer deux points voisins comme deux entités séparées. En microscopie optique, la résolution maximale est de <strong>0,2 µm</strong> (en dessous de ce seuil, deux points apparaissent confondus en un seul).</p>

        <div class="om-tp-table-wrap">
          <table class="om-tp-table">
            <thead>
              <tr><th>Type de Grossissement</th><th>Oculaire</th><th>Objectif</th><th>Grossissement Total</th><th>Diamètre du Champ (mm)</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Faible grossissement</strong></td><td>10×</td><td>4×</td><td>40×</td><td>n (ex. : 4 mm si indice = 16)</td></tr>
              <tr><td><strong>Moyen grossissement</strong></td><td>10×</td><td>10×</td><td>100×</td><td>(40 / 100) × n = 0,4 × n</td></tr>
              <tr><td><strong>Fort grossissement</strong></td><td>10×</td><td>40×</td><td>400×</td><td>(40 / 400) × n = 0,1 × n</td></tr>
            </tbody>
          </table>
        </div>

        <h4>TP 2 : Observation des Différents Types de Cellules</h4>
        <h4>1. Généralités : Procaryotes vs Eucaryotes</h4>
        <p>La cytologie est l’étude microscopique de la morphologie, de la physiologie et des fonctions de la cellule vivante. La cellule est l’unité structurale, fonctionnelle et reproductrice de tout être vivant (à l’exception des virus). Elle est délimitée par une membrane plasmique renfermant le cytoplasme et le matériel génétique.</p>
        ${getFigure2ProkEukSVG()}

        <div class="om-tp-table-wrap">
          <table class="om-tp-table">
            <thead>
              <tr><th>Critères</th><th>Cellules Procaryotes (« Noyau primitif »)</th><th>Cellules Eucaryotes (« Noyau vrai »)</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Organismes</strong></td><td>Eubactéries, Archéobactéries</td><td>Protistes, Champignons, Plantes, Animaux</td></tr>
              <tr><td><strong>Organisation &amp; Taille</strong></td><td>Généralement unicellulaires ; petite taille (1 à 10 µm)</td><td>Unicellulaires ou pluricellulaires ; grande taille (10 à 100 µm)</td></tr>
              <tr><td><strong>Information génétique</strong></td><td>Nucléoïde bactérien (ADN circulaire libre dans le hyaloplasme) + plasmides</td><td>Noyau entouré d’une enveloppe nucléaire (ADN + protéines = chromatine) + ADN mitochondrial (et chloroplastique)</td></tr>
              <tr><td><strong>Cytoplasme &amp; Organites</strong></td><td>Absence de compartiments intracellulaires et de cytosquelette développé</td><td>Présence de compartiments endomembranaires (RE, Golgi, mitochondries...) et d’un cytosquelette</td></tr>
              <tr><td><strong>Synthèse protéique</strong></td><td>Ribosomes et polysomes</td><td>Ribosomes et polysomes</td></tr>
              <tr><td><strong>Gestion de l’énergie</strong></td><td>Au niveau de la membrane plasmique</td><td>Au niveau des mitochondries (et chloroplastes)</td></tr>
              <tr><td><strong>Division cellulaire</strong></td><td>Scissiparité</td><td>Mitose (et méiose)</td></tr>
            </tbody>
          </table>
        </div>

        <h4>2. Comparaison des Cellules Eucaryotes : Végétale, Animale et Fongique</h4>
        ${getFigure3ThreeEukSVG()}

        <div class="om-tp-table-wrap">
          <table class="om-tp-table">
            <thead>
              <tr><th>Constituants / Aspects</th><th>Cellule Animale</th><th>Cellule Végétale</th><th>Cellule de Champignon</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Forme générale</strong></td><td>Irrégulière et arrondie</td><td>Fixe et rectangulaire / polygonale</td><td>Ovoïde (avec cicatrice de bourgeonnement)</td></tr>
              <tr><td><strong>Paroi cellulaire</strong></td><td><strong>Absente (Non)</strong></td><td><strong>Présente</strong> (en cellulose)</td><td><strong>Présente</strong> (paroi fongique)</td></tr>
              <tr><td><strong>Membrane plasmique</strong></td><td>Oui (avec cholestérol)</td><td>Oui (sans cholestérol)</td><td>Oui</td></tr>
              <tr><td><strong>Noyau &amp; Cytoplasme</strong></td><td>Présents (noyau central)</td><td>Présents (noyau refoulé en périphérie)</td><td>Présents (noyau + réticulum + Golgi)</td></tr>
              <tr><td><strong>Vacuoles</strong></td><td>Une ou plusieurs, petites</td><td>Une seule, grande et centrale</td><td>Une ou plusieurs vacuoles moyennes</td></tr>
              <tr><td><strong>Chloroplastes</strong></td><td>Non</td><td>Oui (photosynthèse)</td><td>Non</td></tr>
              <tr><td><strong>Structures spécifiques</strong></td><td>Centrioles présents</td><td>Plasmodesmes et Glyoxysomes</td><td>Bourgeonnement (levures)</td></tr>
              <tr><td><strong>Réserve énergétique &amp; Nutrition</strong></td><td>Glycogène — Hétérotrophe</td><td>Amidon — Autotrophe</td><td>Glycogène — Hétérotrophe</td></tr>
            </tbody>
          </table>
        </div>

        <h4>3. Synthèse des Manipulations Expérimentales (TP 2)</h4>
        <div class="om-tp-table-wrap">
          <table class="om-tp-table">
            <thead>
              <tr><th>Échantillon observé</th><th>Type de cellule</th><th>Colorant utilisé</th><th>Protocole et Structures observables</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. Épiderme d’oignon</strong></td>
                <td>Eucaryote végétale</td>
                <td><strong>Rouge neutre</strong> (3 min dans verre de montre)</td>
                <td>Prélever un fin fragment d’épiderme, colorer au rouge neutre, monter entre lame et lamelle sans bulles d’air. <em>Observation (400×) :</em> cellules allongées jointives, paroi épaisse, membrane plasmique, cytoplasme et noyau.</td>
              </tr>
              <tr>
                <td><strong>2. Épithélium buccal</strong></td>
                <td>Eucaryote animale</td>
                <td><strong>Bleu de méthylène</strong> (+ goutte d’eau distillée)</td>
                <td>Rincer la bouche, racler doucement la face interne de la joue avec un coton-tige, frotter sur la lame, ajouter eau et bleu de méthylène. <em>Observation (400×) :</em> cellules isolées irrégulières, membrane fine, noyau bleu foncé, cytoplasme avec granulations.</td>
              </tr>
              <tr>
                <td><strong>3. Levure de boulanger (<em>Saccharomyces cerevisiae</em>)</strong></td>
                <td>Eucaryote fongique (Champignon)</td>
                <td><strong>Bleu de méthylène</strong></td>
                <td>Délayer un peu de levure dans l’eau (10–15 min en boîte de Pétri), déposer une goutte sur lame + colorant. <em>Observation (100× puis 400×) :</em> cellules ovoïdes montrant membrane, cytoplasme, noyau et figures de bourgeonnement.</td>
              </tr>
              <tr>
                <td><strong>4. Bactéries lactiques (Yaourt nature)</strong></td>
                <td>Procaryote (Bactéries)</td>
                <td><strong>Bleu de méthylène</strong> (repos 3 min)</td>
                <td>Prélever une goutte de yaourt au scalpel, étaler sur lame, ajouter le bleu de méthylène, couvrir d’une lamelle. <em>Observation (fort grossissement) :</em> deux morphologies distinctes : streptocoques (sphériques en chapelet) et bacilles (en bâtonnet).</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h4>4. Méthodologie du Dessin d’Observation Scientifique &amp; Synthèse Globale</h4>
        <p><strong>Règles d’un dessin d’observation réussi :</strong></p>
        <ul>
          <li>Tracer au crayon la forme générale au centre de la feuille en respectant strictement les proportions observées.</li>
          <li>Représenter fidèlement les détails d’une zone représentative (sans surcharger toute la page).</li>
          <li>Placer les légendes à droite sur une même ligne verticale imaginaire, reliées par des traits horizontaux tirés à la règle qui ne se croisent jamais.</li>
          <li>Inscrire en bas un titre précis et souligné accompagné du grossissement total (ex. : <em>Grossissement : 400×</em>).</li>
        </ul>

        <p><strong>Tableau récapitulatif final (Comparaison des 4 types cellulaires du TP 2) :</strong></p>
        <div class="om-tp-table-wrap">
          <table class="om-tp-table">
            <thead>
              <tr><th>Types de Cellules</th><th>Noyau</th><th>Cytoplasme</th><th>Membrane plasmique</th><th>Paroi &amp; Vacuole</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Cellule végétale</strong></td><td>Oui (enveloppe nucléaire)</td><td>Oui (avec chloroplastes)</td><td>Oui (sans cholestérol)</td><td><strong>Paroi :</strong> Oui (cellulose)<br/><strong>Vacuole :</strong> Oui (1 grande)</td></tr>
              <tr><td><strong>Cellule animale</strong></td><td>Oui (enveloppe nucléaire)</td><td>Oui (avec centrioles)</td><td>Oui (avec cholestérol)</td><td><strong>Paroi :</strong> Non<br/><strong>Vacuole :</strong> Oui (petites)</td></tr>
              <tr><td><strong>Cellule de champignon</strong></td><td>Oui (enveloppe nucléaire)</td><td>Oui (avec organites)</td><td>Oui</td><td><strong>Paroi :</strong> Oui<br/><strong>Vacuole :</strong> Oui</td></tr>
              <tr><td><strong>Cellule bactérienne</strong></td><td>Non (Nucléoïde libre)</td><td>Oui (sans organites)</td><td>Oui</td><td><strong>Paroi :</strong> Oui (+ capsule)<br/><strong>Vacuole :</strong> Non</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function getThermoCoursHTML() {
    return `
      <div class="om-tp-content-box">
        <h3>Cours &amp; Protocole — Calorimétrie (TP Thermodynamique)</h3>
        <p><strong>Réalisé par :</strong> Biologiste Omar Benahmed | <strong>Chaleur massique de l’eau :</strong> c<sub>e</sub> = 4,18 J·g<sup>−1</sup>·°C<sup>−1</sup>.</p>

        <h4>1. Matériel expérimental</h4>
        <ul>
          <li>Calorimètre muni de son couvercle et de son agitateur</li>
          <li>Balance de précision</li>
          <li>Thermomètre numérique</li>
          <li>Béchers</li>
          <li>Source de chauffage (chauffe-ballon)</li>
        </ul>

        <h4>2. Protocole expérimental (6 étapes)</h4>
        <ol>
          <li>Mesurer une masse m<sub>1</sub> = 250 g d’eau froide à l’aide d’un bécher et de la balance, puis la verser dans le calorimètre.</li>
          <li>Placer le thermomètre, agiter pendant 10 s, puis mesurer et noter la température initiale T<sub>1</sub>.</li>
          <li>Dans un bécher séparé, chauffer une masse m<sub>2</sub> = 150 g d’eau avec le chauffe-ballon jusqu’à 60–70 °C.</li>
          <li>Mesurer précisément la température T<sub>2</sub> de l’eau chaude juste avant le mélange.</li>
          <li>Verser rapidement l’eau chaude dans le calorimètre contenant l’eau froide et fermer le couvercle.</li>
          <li>Agiter pendant 10 s pour atteindre l’équilibre thermique, puis relever la température d’équilibre T<sub>éq</sub>.</li>
        </ol>

        <h4>3. Bilan thermique &amp; capacité calorifique C</h4>
        <div class="om-tp-formula">Q₁ = m₁ · c_e · (T_éq - T₁)</div>
        <div class="om-tp-formula">Q_cal = C · (T_éq - T₁)</div>
        <div class="om-tp-formula">Q₂ = m₂ · c_e · (T_éq - T₂)</div>
        <div class="om-tp-formula">Q₁ + Q_cal + Q₂ = 0  ⇒  C = m₂·c_e·(T₂ - T_éq)/(T_éq - T₁) - m₁·c_e</div>
      </div>
    `;
  }

  function getThermoExercicesHTML() {
    return `
      <div class="om-tp-content-box">
        <h3>Exercices &amp; Applications — Calorimétrie</h3>
        <div class="om-tp-table-wrap">
          <table class="om-tp-table">
            <thead>
              <tr><th>Application</th><th>Données types</th><th>Relation à appliquer</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Exercice 1 : Chaleur reçue par l’eau froide</strong></td>
                <td>m<sub>1</sub> = 250 g, T<sub>1</sub> = 20,0 °C, T<sub>éq</sub> = 34,2 °C, c<sub>e</sub> = 4,18 J·g<sup>−1</sup>·°C<sup>−1</sup></td>
                <td>Q<sub>1</sub> = m<sub>1</sub> · c<sub>e</sub> · (T<sub>éq</sub> − T<sub>1</sub>)</td>
              </tr>
              <tr>
                <td><strong>Exercice 2 : Chaleur cédée par l’eau chaude</strong></td>
                <td>m<sub>2</sub> = 150 g, T<sub>2</sub> = 65,0 °C, T<sub>éq</sub> = 34,2 °C</td>
                <td>Q<sub>2</sub> = m<sub>2</sub> · c<sub>e</sub> · (T<sub>éq</sub> − T<sub>2</sub>) &lt; 0</td>
              </tr>
              <tr>
                <td><strong>Exercice 3 : Capacité calorifique du calorimètre</strong></td>
                <td>Système adiabatique : Q<sub>1</sub> + Q<sub>cal</sub> + Q<sub>2</sub> = 0</td>
                <td>C = Q<sub>cal</sub> / (T<sub>éq</sub> − T<sub>1</sub>)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function attachSmartImageFallbacks(container) {
    const imgs = container.querySelectorAll("img[data-candidates]");
    imgs.forEach((img) => {
      const list = JSON.parse(img.getAttribute("data-candidates") || "[]");
      let idx = 0;

      const tryNext = () => {
        idx += 1;
        if (idx < list.length) {
          img.src = list[idx];
        } else {
          img.style.display = "none";
          const parent = img.parentElement;
          if (parent && !parent.querySelector(".om-tp-missing-badge")) {
            const badge = document.createElement("div");
            badge.className = "om-tp-missing-badge";
            badge.innerHTML = `⚠️ Image introuvable. Vérifiez qu'elle existe dans <code>images/</code> sous l'un de ces noms :<br/><code>${list.join("</code> ou <code>")}</code>`;
            const info = parent.querySelector(".om-tp-photo-info");
            if (info) info.prepend(badge);
          }
        }
      };

      img.addEventListener("error", tryNext);
      if (img.complete && img.naturalWidth === 0) {
        tryNext();
      }
    });
  }

  function resolveSimulationIframe(container, candidates) {
    const iframe = container.querySelector("#om-tp-sim-frame");
    const linkEl = container.querySelector("#om-tp-sim-ext-link");
    const statusEl = container.querySelector("#om-tp-sim-status");
    if (!iframe) return;

    let idx = 0;
    const setCandidate = (i) => {
      const candidate = candidates[i] || candidates[0];
      iframe.src = candidate;
      if (linkEl) linkEl.href = candidate;
      if (statusEl) statusEl.textContent = `Fichier : ${candidate}`;
    };

    iframe.addEventListener("load", () => {
      try {
        const doc = iframe.contentDocument || iframe.contentWindow?.document;
        if (
          doc &&
          (!doc.body ||
            doc.body.innerHTML.trim().length < 50 ||
            /404|not found|cannot get/i.test(doc.body.textContent || ""))
        ) {
          if (idx + 1 < candidates.length) {
            idx += 1;
            setCandidate(idx);
          }
        }
      } catch (_) {}
    });

    iframe.addEventListener("error", () => {
      if (idx + 1 < candidates.length) {
        idx += 1;
        setCandidate(idx);
      }
    });

    setCandidate(0);
  }

  function getCellSectionContentHTML(sec) {
    if (!sec) return "";
    if (sec === "cours") return getFullCellCourseHTML();
    if (sec === "video") {
      return `
        <div class="om-tp-content-box">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">
            <h3 style="margin:0;">Vidéo explicative — Technique d’observation cellulaire</h3>
            <a href="${TP_CELL_VIDEO_SRC}" target="_blank" rel="noopener" style="color:#7dd3fc;font-weight:700;text-decoration:none;">
              Ouvrir la vidéo ↗
            </a>
          </div>
          <video class="om-tp-video" controls preload="metadata">
            <source src="${TP_CELL_VIDEO_SRC}" type="video/mp4" />
            Votre navigateur ne prend pas en charge la lecture vidéo HTML5.
          </video>
        </div>
      `;
    }
    if (sec === "photos") {
      const groupsHTML = OBSERVATION_GROUPS.map((grp) => {
        const cardsHTML = grp.items
          .map(
            (p) => `
              <article class="om-tp-photo-card">
                <img src="${p.candidates[0]}" data-candidates='${JSON.stringify(p.candidates)}' alt="${p.title}" loading="eager" />
                <div class="om-tp-photo-info">
                  <div class="om-tp-photo-title">${p.title}</div>
                  <div class="om-tp-photo-file">${p.file}</div>
                  <p class="om-tp-photo-cap">${p.caption}</p>
                </div>
              </article>
            `
          )
          .join("");

        return `
          <section class="om-tp-group-block">
            <h4 class="om-tp-group-title">${grp.groupTitle}</h4>
            <p class="om-tp-group-sub">${grp.groupSubtitle}</p>
            <div class="om-tp-photos-grid">${cardsHTML}</div>
          </section>
        `;
      }).join("");

      return `
        <div class="om-tp-content-box">
          <h3>Photos d’observation microscopique &amp; Définitions</h3>
          ${groupsHTML}
        </div>
      `;
    }
    if (sec === "simulation") {
      return `
        <div class="om-tp-content-box">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <h3 style="margin:0;">Simulation interactive — Microscopie Photonique</h3>
              <div id="om-tp-sim-status" style="font-size:0.78rem;color:#94a3b8;margin-top:2px;"></div>
            </div>
            <a id="om-tp-sim-ext-link" href="${CELL_SIM_CANDIDATES[0]}" target="_blank" rel="noopener" style="color:#7dd3fc;font-weight:700;text-decoration:none;">
              Ouvrir en plein écran ↗
            </a>
          </div>
          <iframe id="om-tp-sim-frame" class="om-tp-iframe" title="Simulateur de Microscopie Photonique"></iframe>
        </div>
      `;
    }
    return "";
  }

  function getThermoSectionContentHTML(sec) {
    if (!sec) return "";
    if (sec === "cours") return getThermoCoursHTML();
    if (sec === "exercices") return getThermoExercicesHTML();
    if (sec === "video") {
      return `
        <div class="om-tp-content-box">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">
            <h3 style="margin:0;">Vidéo explicative — Calorimétrie &amp; Thermodynamique</h3>
            <a href="${TP_THERMO_VIDEO_SRC}" target="_blank" rel="noopener" style="color:#7dd3fc;font-weight:700;text-decoration:none;">
              Ouvrir la vidéo ↗
            </a>
          </div>
          <video class="om-tp-video" controls preload="metadata">
            <source src="${TP_THERMO_VIDEO_SRC}" type="video/mp4" />
            Votre navigateur ne prend pas en charge la lecture vidéo HTML5.
          </video>
        </div>
      `;
    }
    if (sec === "simulation") {
      return `
        <div class="om-tp-content-box">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <h3 style="margin:0;">Simulation interactive — Manipulation de Calorimétrie</h3>
              <div id="om-tp-sim-status" style="font-size:0.78rem;color:#94a3b8;margin-top:2px;"></div>
            </div>
            <a id="om-tp-sim-ext-link" href="${THERMO_SIM_CANDIDATES[0]}" target="_blank" rel="noopener" style="color:#7dd3fc;font-weight:700;text-decoration:none;">
              Ouvrir en plein écran ↗
            </a>
          </div>
          <iframe id="om-tp-sim-frame" class="om-tp-iframe" title="Simulateur de Calorimétrie — TP Thermodynamique"></iframe>
        </div>
      `;
    }
    return "";
  }

  function getTPSectionContentHTML(tpKey, sec) {
    if (tpKey === TP_CELL_KEY) return getCellSectionContentHTML(sec);
    if (tpKey === TP_THERMO_KEY) return getThermoSectionContentHTML(sec);
    return "";
  }

  function afterSectionRendered(box, tpKey, sec) {
    if (!box || !sec) return;
    if (tpKey === TP_CELL_KEY && sec === "photos") {
      attachSmartImageFallbacks(box);
    } else if (tpKey === TP_CELL_KEY && sec === "simulation") {
      resolveSimulationIframe(box, CELL_SIM_CANDIDATES);
    } else if (tpKey === TP_THERMO_KEY && sec === "simulation") {
      resolveSimulationIframe(box, THERMO_SIM_CANDIDATES);
    }
  }

  function getSubcardsHTML(tpKey) {
    if (tpKey === TP_CELL_KEY) {
      return `
        <button type="button" class="om-tp-subcard ${activeTPSec === "cours" ? "active" : ""}" data-tp-sec="cours">
          <div class="om-tp-subnum">SECTION 01</div>
          <div class="om-tp-subname">Cours</div>
          <div class="om-tp-subdesc">Résumé complet TP1 &amp; TP2, schémas, tableaux et formules.</div>
          <div class="om-tp-subcta">Ouvrir le cours →</div>
        </button>

        <button type="button" class="om-tp-subcard ${activeTPSec === "video" ? "active" : ""}" data-tp-sec="video">
          <div class="om-tp-subnum">SECTION 02</div>
          <div class="om-tp-subname">Vidéo explicative</div>
          <div class="om-tp-subdesc">Lecture de la vidéo explicative (<code>videos/cell.mp4</code>).</div>
          <div class="om-tp-subcta">Ouvrir la vidéo →</div>
        </button>

        <button type="button" class="om-tp-subcard ${activeTPSec === "photos" ? "active" : ""}" data-tp-sec="photos">
          <div class="om-tp-subnum">SECTION 03</div>
          <div class="om-tp-subname">Photos d’observation</div>
          <div class="om-tp-subdesc">Observations classées (oignon, buccal, champignon, bactéries lactiques).</div>
          <div class="om-tp-subcta">Voir les photos →</div>
        </button>

        <button type="button" class="om-tp-subcard ${activeTPSec === "simulation" ? "active" : ""}" data-tp-sec="simulation">
          <div class="om-tp-subnum">SECTION 04</div>
          <div class="om-tp-subname">Simulation</div>
          <div class="om-tp-subdesc">Simulateur interactif de microscopie photonique.</div>
          <div class="om-tp-subcta">Lancer la simulation →</div>
        </button>
      `;
    }

    return `
      <button type="button" class="om-tp-subcard ${activeTPSec === "cours" ? "active" : ""}" data-tp-sec="cours">
        <div class="om-tp-subnum">SOUS-BRANCHE 01</div>
        <div class="om-tp-subname">Cours &amp; Protocole</div>
        <div class="om-tp-subdesc">Matériel, protocole en 6 étapes et relations du bilan thermique.</div>
        <div class="om-tp-subcta">Ouvrir le cours →</div>
      </button>

      <button type="button" class="om-tp-subcard ${activeTPSec === "simulation" ? "active" : ""}" data-tp-sec="simulation">
        <div class="om-tp-subnum">SOUS-BRANCHE 02</div>
        <div class="om-tp-subname">Simulation</div>
        <div class="om-tp-subdesc">Simulateur interactif de calorimétrie et calcul automatique de C.</div>
        <div class="om-tp-subcta">Lancer la simulation →</div>
      </button>

      <button type="button" class="om-tp-subcard ${activeTPSec === "exercices" ? "active" : ""}" data-tp-sec="exercices">
        <div class="om-tp-subnum">SOUS-BRANCHE 03</div>
        <div class="om-tp-subname">Exercices &amp; Examens</div>
        <div class="om-tp-subdesc">Applications numériques sur Q₁, Q₂, Q_cal et la capacité C.</div>
        <div class="om-tp-subcta">Voir les exercices →</div>
      </button>

      <button type="button" class="om-tp-subcard ${activeTPSec === "video" ? "active" : ""}" data-tp-sec="video">
        <div class="om-tp-subnum">SOUS-BRANCHE 04</div>
        <div class="om-tp-subname">Vidéo explicative</div>
        <div class="om-tp-subdesc">Capsule vidéo explicative sur la manipulation calorimétrique.</div>
        <div class="om-tp-subcta">Ouvrir la vidéo →</div>
      </button>
    `;
  }

  function renderTPDetailPanel() {
    if (!activeTPKey) return;
    injectTPStyles();
    updateSelectedCardState();

    const explorer = document.getElementById("explorateur");
    if (!explorer) return;

    explorer.classList.remove("hidden");
    explorer.style.display = "";

    const container =
      explorer.querySelector(".explorer-container") ||
      explorer.querySelector(".explorer-workspace") ||
      explorer;

    Array.from(container.children).forEach((child) => {
      if (child.id !== "om-tp-detail-panel") {
        if (!("tpOrigDisplay" in child.dataset)) {
          child.dataset.tpOrigDisplay = child.style.display || "";
        }
        child.style.display = "none";
      }
    });

    let panel = document.getElementById("om-tp-detail-panel");
    if (!panel) {
      panel = document.createElement("div");
      panel.id = "om-tp-detail-panel";
      panel.className = "om-tp-panel";
      container.appendChild(panel);
    }

    const isThermo = activeTPKey === TP_THERMO_KEY;
    const title = isThermo ? TP_THERMO_TITLE : TP_CELL_TITLE;
    const badge = isThermo ? "TRAVAUX PRATIQUES • THERMODYNAMIQUE" : "TRAVAUX PRATIQUES • BIOLOGIE CELLULAIRE";

    panel.style.display = "block";
    panel.innerHTML = `
      <div class="om-tp-panel-top">
        <div>
          <div style="font-size:0.78rem;color:#2dd4bf;font-weight:800;letter-spacing:0.06em;">${badge}</div>
          <h2 style="margin:2px 0 0;font-size:1.38rem;color:#fff;">${title}</h2>
        </div>
        <button type="button" class="om-tp-back-btn" id="om-tp-close-btn">← Retour aux TP</button>
      </div>

      <p style="margin:0 0 16px;color:#cbd5e1;">Choisissez la section souhaitée :</p>

      <div class="om-tp-subgrid">
        ${getSubcardsHTML(activeTPKey)}
      </div>

      <div id="om-tp-sub-content">${getTPSectionContentHTML(activeTPKey, activeTPSec)}</div>
    `;

    const box = panel.querySelector("#om-tp-sub-content");
    if (activeTPSec) {
      afterSectionRendered(box, activeTPKey, activeTPSec);
    }

    panel.querySelector("#om-tp-close-btn").addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      closeTPDetail();
    });

    panel.querySelectorAll("[data-tp-sec]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        activeTPSec = btn.getAttribute("data-tp-sec");
        panel.querySelectorAll("[data-tp-sec]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const contentBox = panel.querySelector("#om-tp-sub-content");
        if (contentBox) {
          contentBox.innerHTML = getTPSectionContentHTML(activeTPKey, activeTPSec);
          afterSectionRendered(contentBox, activeTPKey, activeTPSec);
          contentBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    });

    explorer.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function openTPDetail(tpKey) {
    activeTPKey = tpKey;
    activeTPSec = null;
    renderTPDetailPanel();
  }

  function attachCardImageFallback(img, candidates) {
    if (!Array.isArray(candidates) || candidates.length <= 1) return;
    let idx = 0;
    const tryNext = () => {
      idx += 1;
      if (idx < candidates.length) {
        img.src = candidates[idx];
      }
    };
    img.addEventListener("error", tryNext);
  }

  function createTPCard({ key, title, desc, imgSrc, imgCandidates, ctaText }) {
    const card = document.createElement("button");
    card.type = "button";
    card.id = "tp-card-" + key;
    card.dataset.tpKey = key;
    card.className = "om-tp-card";
    card.innerHTML = `
      <img src="${imgSrc}" alt="${title}" loading="eager" />
      <div class="om-tp-card-body">
        <div>
          <h3 class="om-tp-card-title">${title}</h3>
          <p class="om-tp-card-desc">${desc}</p>
        </div>
        <div class="om-tp-card-cta">${ctaText}</div>
      </div>
    `;

    const imgEl = card.querySelector("img");
    if (imgEl && imgCandidates) {
      attachCardImageFallback(imgEl, imgCandidates);
    }

    card.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      openTPDetail(key);
    });

    return card;
  }

  function renderTPCardsInsideGrid(tpGrid) {
    if (!tpGrid) return;

    const placeholder = document.getElementById("tp-placeholder");
    if (placeholder) placeholder.remove();

    if (!document.getElementById("tp-card-" + TP_CELL_KEY)) {
      tpGrid.appendChild(
        createTPCard({
          key: TP_CELL_KEY,
          title: TP_CELL_TITLE,
          desc: TP_CELL_DESC,
          imgSrc: TP_CELL_IMG,
          imgCandidates: null,
          ctaText: "Ouvrir le TP (4 sections) →"
        })
      );
    }

    if (!document.getElementById("tp-card-" + TP_THERMO_KEY)) {
      tpGrid.appendChild(
        createTPCard({
          key: TP_THERMO_KEY,
          title: TP_THERMO_TITLE,
          desc: TP_THERMO_DESC,
          imgSrc: TP_THERMO_IMG_CANDIDATES[0],
          imgCandidates: TP_THERMO_IMG_CANDIDATES,
          ctaText: "Ouvrir le TP Thermodynamique (4 branches) →"
        })
      );
    }

    updateSelectedCardState();
  }

  function ensureTPSectionBelowCadre() {
    const wrapped = wrapBranchesInCadre();
    if (!wrapped) return;

    const { cadre } = wrapped;
    let tpSection = document.getElementById("travaux-pratiques-section");

    if (!tpSection) {
      tpSection = document.createElement("div");
      tpSection.id = "travaux-pratiques-section";
      tpSection.className = "om-tp-section";
      tpSection.innerHTML = `
        <div class="om-tp-header">
          <h2>Les Travaux Pratiques</h2>
          <p class="om-tp-subtitle">Sélectionnez un TP pour accéder aux cours, vidéos, observations et simulations</p>
        </div>
        <div class="om-tp-cadre">
          <div class="om-tp-grid" id="tp-grid"></div>
        </div>
      `;
      cadre.insertAdjacentElement("afterend", tpSection);
    } else if (tpSection.previousElementSibling !== cadre) {
      cadre.insertAdjacentElement("afterend", tpSection);
    }

    const tpGrid = document.getElementById("tp-grid");
    renderTPCardsInsideGrid(tpGrid);
  }

  document.addEventListener("click", (e) => {
    const branchCard = e.target.closest("#branches-grid > *");
    if (!branchCard || !activeTPKey) return;

    activeTPKey = null;
    activeTPSec = null;
    updateSelectedCardState();

    const panel = document.getElementById("om-tp-detail-panel");
    if (panel) {
      panel.innerHTML = "";
      panel.style.display = "none";
    }
    restoreOnlyHiddenByTP();
  });

  function init() {
    injectTPStyles();
    addHeroTPButton();
    ensureTPSectionBelowCadre();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(init, 250));
  } else {
    setTimeout(init, 250);
  }

  const observer = new MutationObserver(() => {
    addHeroTPButton();
    if (document.getElementById("branches-grid")) {
      wrapBranchesInCadre();
      ensureTPSectionBelowCadre();
    }
    if (activeTPKey) {
      const panel = document.getElementById("om-tp-detail-panel");
      if (!panel || panel.style.display === "none") {
        renderTPDetailPanel();
      }
    }
  });

  if (document.body) {
    observer.observe(document.body, { childList: true, subtree: true });
  }
})();