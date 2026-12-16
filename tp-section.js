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

  const TP_EXTRACTION_KEY = "tp-technique-analyse-extraction-ccm";
  const TP_EXTRACTION_TITLE = "TP Technique d’Analyse — Extraction & CCM";
  const TP_EXTRACTION_DESC =
    "Séparer des constituants par extraction liquide-liquide, puis les identifier par chromatographie sur couche mince.";
  const TP_EXTRACTION_IMG = "images/tp-extraction-ccm.svg";
  const TP_EXTRACTION_SIM = "simulation-tp1-extraction-ccm.html";

  const TP_FOLIN_KEY = "tp-technique-analyse-folin-ciocalteu";
  const TP_FOLIN_TITLE = "TP 2 — Dosage des composés phénoliques (Folin-Ciocalteu)";
  const TP_FOLIN_DESC =
    "Courbe d’étalonnage à l’acide gallique à 765 nm, calcul de concentration et de teneur TPC (mg EAG/g MS), observations et simulation.";
  const TP_FOLIN_IMG = "images/tp-folin-ciocalteu.svg";
  const TP_FOLIN_SIM = "simulation-tp2-folin-ciocalteu.html";

  const TP_MICRO_KEY = "tp-microbiologie-tp1-tp2";
  const TP_MICRO_TITLE = "TP Microbiologie — TP1 & TP2";
  const TP_MICRO_DESC =
    "Stérilisation, asepsie, cultures, frottis, coloration de Gram et observation des microorganismes.";
  const TP_MICRO_IMG = "images/tp-microbiologie.svg";
  const TP_MICRO_VIDEO_SRC = "videos/microbiologie.mp4";
  const TP_MICRO_TD_EXAM_SRC = "simulateur_microbiologie_100_td_examen.html";
  const TP_MICRO_SIMULATIONS = [
    {
      id: "tp1",
      title: "Simulation TP1 — Techniques microbiologiques de base",
      src: "simulation_labo_microbiologie_TP1.html",
      description: "Stérilisation, poste de travail, transferts aseptiques et contamination environnementale."
    },
    {
      id: "tp2",
      title: "Simulation TP2 — Microscopie, colorations & colonies",
      src: "simulation_labo_microbiologie_TP2.html",
      description: "État frais, frottis, coloration de Gram, observation microscopique et colonies."
    }
  ];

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
  let microbiologyFigureCache = null;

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
      .om-tp-observation-illustration {
        display: grid;
        place-items: center;
        min-height: 170px;
        padding: 10px;
        background: #f1f5f9;
      }
      .om-tp-observation-illustration svg {
        display: block;
        width: 100%;
        max-width: 260px;
        height: auto;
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
      .om-tp-micro-sim-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 16px;
        margin-top: 16px;
      }
      .om-tp-micro-sim-card {
        min-width: 0;
        padding: 16px;
        border: 1px solid rgba(56, 189, 248, 0.25);
        border-radius: 12px;
        background: rgba(15, 23, 42, 0.7);
      }
      .om-tp-micro-sim-card h4 {
        margin: 0 0 8px;
        color: #7dd3fc;
      }
      .om-tp-micro-sim-card p {
        color: #cbd5e1;
        font-size: 0.86rem;
      }
      .om-tp-micro-sim-card details {
        margin-top: 14px;
      }
      .om-tp-micro-sim-card summary {
        color: #5eead4;
        font-weight: 700;
        cursor: pointer;
      }
      .om-tp-micro-sim-frame {
        width: 100%;
        height: 720px;
        max-height: 78vh;
        min-height: 520px;
        margin-top: 12px;
        border: 1px solid rgba(56, 189, 248, 0.25);
        border-radius: 10px;
        background: #f1f5f9;
      }
      @media (max-width: 768px) {
        .om-tp-micro-sim-frame {
          height: 72vh;
          max-height: none;
          min-height: 500px;
        }
      }
      .om-tp-launch-simulation {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        margin-top: 8px;
        padding: 12px 18px;
        border-radius: 10px;
        background: linear-gradient(45deg, #38bdf8, #2dd4bf);
        color: #082f49;
        font-weight: 800;
        text-decoration: none;
      }
      .om-tp-launch-simulation:hover {
        filter: brightness(1.08);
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

  function getExtractionCoursHTML() {
    return `
      <div class="om-tp-content-box">
        <h3>Cours — Extraction liquide-liquide &amp; chromatographie sur couche mince</h3>
        <p>Ces deux techniques permettent de <strong>séparer et d’analyser</strong> les constituants d’un mélange. L’extraction transfère préférentiellement une espèce vers un solvant où elle est plus soluble ; la CCM compare ensuite la migration des constituants sur un support adsorbant.</p>

        <h4>1. Principe de l’extraction liquide-liquide</h4>
        <p>On met en contact deux liquides non miscibles (souvent une phase aqueuse et une phase organique). Un composé se répartit entre les deux phases selon sa solubilité et son coefficient de partage. Après agitation douce et dégazage régulier de l’ampoule à décanter, on laisse les phases se séparer puis on les récupère séparément. La phase du bas n’est pas toujours la phase aqueuse : cela dépend de la densité des solvants.</p>
        <ul>
          <li>Choisir un solvant d’extraction non miscible avec l’eau, qui dissout bien l’espèce recherchée et ne réagit pas avec elle.</li>
          <li>Une extraction répétée avec plusieurs petites portions de solvant est souvent plus efficace qu’une extraction unique de même volume total.</li>
          <li>Identifier les phases à l’aide de leur densité ou d’un test de miscibilité avant de les séparer.</li>
        </ul>

        <h4>2. Principe de la CCM</h4>
        <p>La plaque (souvent recouverte de silice polaire) constitue la <strong>phase stationnaire</strong>. L’éluant, mélange de solvants placé au fond de la cuve, constitue la <strong>phase mobile</strong> et monte par capillarité. Les constituants se répartissent différemment entre ces deux phases : ils migrent donc à des hauteurs différentes.</p>
        <ol>
          <li>Tracer au crayon une ligne de dépôt près du bas de la plaque, puis déposer un petit point concentré et laisser sécher.</li>
          <li>Placer la plaque dans une cuve fermée, avec le niveau d’éluant sous la ligne de dépôt.</li>
          <li>Laisser l’éluant monter sans immerger les dépôts ; retirer la plaque avant que le front n’atteigne le bord.</li>
          <li>Marquer immédiatement le front du solvant au crayon, sécher et révéler les taches (UV ou réactif adapté).</li>
        </ol>
        <p>Un éluant trop peu polaire entraîne peu les composés ; un éluant trop polaire peut les faire migrer presque avec le front. On ajuste sa composition pour obtenir des taches distinctes et bien réparties.</p>

        <h4>3. Rapport frontal R<sub>f</sub></h4>
        <p>Mesurer les distances depuis la ligne de dépôt : jusqu’au centre de la tache et jusqu’au front de l’éluant.</p>
        <div class="om-tp-formula">R<sub>f</sub> = distance parcourue par le centre de la tache / distance parcourue par le front de l’éluant</div>
        <p>Le rapport est sans unité et compris entre 0 et 1. Par exemple, une tache à 3,0 cm lorsque le front a parcouru 6,0 cm donne R<sub>f</sub> = 0,50. Dans des conditions identiques, cette valeur aide à comparer des substances ; elle dépend notamment de la plaque et de la composition de l’éluant.</p>

        <h4>4. Précautions et sécurité</h4>
        <ul>
          <li>Porter blouse, lunettes et gants ; travailler sous hotte avec les solvants volatils ou inflammables, loin de toute flamme.</li>
          <li>Orienter le robinet de l’ampoule loin du visage, dégazer fréquemment et ne jamais diriger le bouchon vers quelqu’un.</li>
          <li>Ne pas toucher la silice à mains nues ; manipuler la plaque par les bords et observer sous UV uniquement avec une protection adaptée.</li>
          <li>Éliminer les solvants et les plaques usagées dans les filières prévues, et non dans l’évier.</li>
        </ul>
      </div>
    `;
  }

  function getExtractionObservationsHTML() {
    const observations = [
      {
        title: "Plaque CCM après élution",
        caption: "La ligne de dépôt reste en bas ; le front du solvant est repéré avant séchage.",
        svg: `<svg viewBox="0 0 220 150" role="img" aria-label="Plaque CCM avec trois taches séparées"><rect x="57" y="8" width="106" height="132" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/><line x1="72" y1="119" x2="148" y2="119" stroke="#64748b" stroke-width="2"/><line x1="72" y1="25" x2="148" y2="25" stroke="#94a3b8" stroke-dasharray="4 4"/><circle cx="91" cy="81" r="7" fill="#f97316"/><circle cx="111" cy="57" r="7" fill="#8b5cf6"/><circle cx="132" cy="94" r="7" fill="#0d9488"/></svg>`
      },
      {
        title: "Migration des taches",
        caption: "Des distances de migration différentes indiquent des affinités différentes pour les deux phases.",
        svg: `<svg viewBox="0 0 220 150" role="img" aria-label="Trois taches ayant migré à différentes hauteurs"><rect x="57" y="8" width="106" height="132" rx="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/><line x1="72" y1="119" x2="148" y2="119" stroke="#64748b" stroke-width="2"/><circle cx="87" cy="90" r="7" fill="#f97316"/><circle cx="110" cy="57" r="7" fill="#8b5cf6"/><circle cx="135" cy="37" r="7" fill="#0d9488"/><path d="M38 118V39m-5 8 5-8 5 8" fill="none" stroke="#0f766e" stroke-width="2"/></svg>`
      },
      {
        title: "Révélation sous UV ou à l’iode",
        caption: "Certaines taches sont invisibles à la lumière ambiante et deviennent détectables après révélation.",
        svg: `<svg viewBox="0 0 220 150" role="img" aria-label="Plaque CCM révélée sous lumière ultraviolette"><rect x="57" y="8" width="106" height="132" rx="4" fill="#21123f" stroke="#8b5cf6" stroke-width="3"/><line x1="72" y1="119" x2="148" y2="119" stroke="#c4b5fd" stroke-width="2"/><circle cx="91" cy="84" r="8" fill="#c4b5fd" opacity=".9"/><circle cx="111" cy="58" r="8" fill="#67e8f9" opacity=".9"/><circle cx="134" cy="98" r="8" fill="#f0abfc" opacity=".9"/><path d="M27 33h18m-9-9v18" stroke="#a78bfa" stroke-width="3"/></svg>`
      },
      {
        title: "Séparation des phases",
        caption: "Après décantation, les phases aqueuse et organique sont recueillies séparément.",
        svg: `<svg viewBox="0 0 220 150" role="img" aria-label="Ampoule à décanter montrant deux phases liquides"><path d="M68 14h84l-9 24-25 43v34h-16V81L77 38z" fill="#e0f2fe" fill-opacity=".4" stroke="#64748b" stroke-width="3"/><path d="M77 56h66l-8 20-17 27h-16L85 76z" fill="#38bdf8" opacity=".85"/><path d="M86 76h48l-8 13-6 10h-20l-6-10z" fill="#f59e0b" opacity=".9"/><path d="M108 115v18m-13 0h26" stroke="#64748b" stroke-width="4" stroke-linecap="round"/></svg>`
      }
    ];

    return `
      <div class="om-tp-content-box">
        <h3>Photos d’observation — Extraction &amp; CCM</h3>
        <p>Schémas d’observation : repérez les limites des phases, la ligne de dépôt, le front de l’éluant et les taches révélées.</p>
        <div class="om-tp-photos-grid">
          ${observations.map((observation) => `
            <article class="om-tp-photo-card">
              <div class="om-tp-observation-illustration">${observation.svg}</div>
              <div class="om-tp-photo-info">
                <h4 class="om-tp-photo-title">${observation.title}</h4>
                <p class="om-tp-photo-cap">${observation.caption}</p>
              </div>
            </article>
          `).join("")}
        </div>
      </div>
    `;
  }

  function getExtractionSectionContentHTML(sec) {
    if (sec === "cours") return getExtractionCoursHTML();
    if (sec === "video") {
      return `
        <div class="om-tp-content-box">
          <h3>Vidéo explicative — Extraction &amp; CCM</h3>
          <video class="om-tp-video" controls preload="none" poster="${TP_EXTRACTION_IMG}" aria-label="Lecteur de la vidéo explicative sur l’extraction et la CCM">
            Votre navigateur ne prend pas en charge la lecture vidéo HTML5.
          </video>
          <p>Lecteur prêt à accueillir la vidéo de la manipulation. Ajoutez le fichier <code>videos/extraction-ccm.mp4</code> comme source lorsque la capsule sera disponible.</p>
        </div>
      `;
    }
    if (sec === "photos") return getExtractionObservationsHTML();
    if (sec === "simulation") {
      return `
        <div class="om-tp-content-box">
          <h3>Simulation interactive — Extraction liquide-liquide &amp; CCM</h3>
          <p>Manipulez virtuellement l’ampoule à décanter et observez la migration des constituants sur la plaque chromatographique.</p>
          <a class="om-tp-launch-simulation" href="${TP_EXTRACTION_SIM}" target="_blank" rel="noopener">
            Lancer la simulation →
          </a>
        </div>
      `;
    }
    return "";
  }

  function getFolinCoursHTML() {
    return `
      <div class="om-tp-content-box">
        <h3>Cours — Dosage des composés phénoliques par Folin-Ciocalteu</h3>
        <p>La méthode de Folin-Ciocalteu est un dosage colorimétrique global. En milieu alcalin, les composés phénoliques réduisent les complexes phosphomolybdique et phosphotungstique du réactif : la coloration bleue produite est mesurée au spectrophotomètre UV-Visible à <strong>765 nm</strong>. Son intensité est comparée à une gamme étalon d’acide gallique.</p>

        <h4>1. Préparer l’étalon et les extraits</h4>
        <ol>
          <li>Préparer une solution mère d’acide gallique de concentration connue, puis réaliser les dilutions nécessaires pour obtenir un blanc et plusieurs étalons couvrant la gamme attendue (par exemple 0,10 à 1,00 mg/mL).</li>
          <li>Peser la matière sèche végétale, l’extraire selon le protocole retenu, puis ajuster l’extrait à un volume final connu <strong>V</strong>. Noter toute dilution supplémentaire appliquée à l’extrait.</li>
          <li>Étiqueter les tubes du blanc, des étalons et des échantillons. Traiter le blanc avec les mêmes réactifs que les autres tubes.</li>
        </ol>

        <h4>2. Développer la coloration et mesurer l’absorbance</h4>
        <ol>
          <li>Pipeter le même volume d’étalon ou d’extrait dans chaque tube (la simulation illustre 100 µL).</li>
          <li>Ajouter le réactif de Folin-Ciocalteu (500 µL dans la simulation), puis le carbonate de sodium pour alcaliniser le milieu.</li>
          <li>Respecter le temps d’incubation et les conditions du protocole de laboratoire, à l’obscurité si prescrit, afin que la coloration se développe de façon comparable pour tous les tubes.</li>
          <li>Faire le zéro avec le blanc, puis mesurer l’absorbance des étalons et des échantillons à <strong>765 nm</strong>. Réaliser des répétitions et calculer l’absorbance moyenne de l’échantillon.</li>
        </ol>

        <h4>3. Courbe d’étalonnage et régression</h4>
        <p>Tracer l’absorbance des étalons en fonction de leur concentration connue en acide gallique. Ajuster les points par une régression linéaire et relever la pente <strong>a</strong>, l’ordonnée à l’origine <strong>b</strong> et le coefficient de détermination <strong>R<sup>2</sup></strong>.</p>
        <div class="om-tp-formula">A<sub>765</sub> = a · C + b</div>
        <p>Un R<sup>2</sup> proche de 1 indique que les points suivent bien le modèle linéaire sur la gamme étudiée ; vérifier également que les mesures de l’échantillon se trouvent dans cette gamme. Si nécessaire, diluer l’échantillon et tenir compte du facteur de dilution.</p>

        <h4>4. Calculer C puis la teneur totale en composés phénoliques</h4>
        <p>À partir de l’absorbance moyenne mesurée, retrouver la concentration équivalente en acide gallique de l’extrait analysé :</p>
        <div class="om-tp-formula">C = (A<sub>moyenne</sub> − b) / a</div>
        <p>Calculer ensuite la teneur rapportée à la masse sèche pesée :</p>
        <div class="om-tp-formula">TPC = (C × V × F) / m</div>
        <p><strong>C</strong> est exprimée en mg EAG/mL, <strong>V</strong> en mL, <strong>F</strong> est le facteur de dilution total (sans unité) et <strong>m</strong> la masse sèche en g. La teneur TPC s’exprime alors en <strong>mg EAG/g MS</strong>. Par exemple, avec C ≈ 0,7066 mg/mL, V = 40,0 mL, F = 1 et m = 2,00 g, TPC ≈ 14,13 mg EAG/g MS.</p>

        <h4>5. Limite de spécificité et interprétation</h4>
        <p>Le réactif de Folin-Ciocalteu n’est pas spécifique des seuls polyphénols : d’autres substances réductrices présentes dans l’extrait, notamment la vitamine C et certains sucres, peuvent aussi le réduire et contribuer à l’absorbance. Le résultat est donc rapporté en <strong>équivalents acide gallique (EAG)</strong> et doit être interprété comme une estimation globale du pouvoir réducteur, et non comme une mesure spécifique de chaque composé phénolique.</p>
      </div>
    `;
  }

  function getFolinObservationsHTML() {
    const observations = [
      {
        title: "Gamme étalon d’acide gallique",
        caption: "Du blanc aux concentrations croissantes, la coloration bleue s’intensifie après réaction.",
        svg: `<svg viewBox="0 0 240 150" role="img" aria-label="Tubes étalons montrant une coloration bleue croissante"><path d="M14 119h212" stroke="#64748b" stroke-width="3"/><g stroke="#cbd5e1" stroke-width="2"><path d="M22 22h23l-3 95H25z" fill="#f8fafc"/><path d="M51 22h23l-3 95H54z" fill="#f8fafc"/><path d="M80 22h23l-3 95H83z" fill="#f8fafc"/><path d="M109 22h23l-3 95h-17z" fill="#f8fafc"/><path d="M138 22h23l-3 95h-17z" fill="#f8fafc"/><path d="M167 22h23l-3 95h-17z" fill="#f8fafc"/><path d="M196 22h23l-3 95h-17z" fill="#f8fafc"/></g><path d="M25 92h17v24H25zm29-14h17v38H54zm29-13h17v51H83zm29-13h17v64h-17zm29-12h17v76h-17zm29-11h17v87h-17zm29-8h17v95h-17z" fill="#2563eb"/><g fill="#cbd5e1" font-family="Arial,sans-serif" font-size="8" text-anchor="middle"><text x="33" y="137">Blanc</text><text x="62" y="137">E1</text><text x="91" y="137">E2</text><text x="120" y="137">E3</text><text x="149" y="137">E4</text><text x="178" y="137">E5</text><text x="207" y="137">E6</text></g></svg>`
      },
      {
        title: "Extraits de thé après réaction",
        caption: "Comparer les teintes des extraits traités dans les mêmes conditions ; la couleur seule ne remplace pas la mesure.",
        svg: `<svg viewBox="0 0 240 150" role="img" aria-label="Deux tubes d'extraits de thé colorés après réaction Folin-Ciocalteu"><path d="M31 122h178" stroke="#64748b" stroke-width="3"/><path d="M63 22h42l-5 96H68zM135 22h42l-5 96h-32z" fill="#f8fafc" fill-opacity=".2" stroke="#cbd5e1" stroke-width="3"/><path d="M69 64h30l-3 52H72z" fill="#2563eb" opacity=".9"/><path d="M141 91h30l-3 25h-24z" fill="#60a5fa" opacity=".72"/><text x="84" y="140" text-anchor="middle" fill="#cbd5e1" font-family="Arial,sans-serif" font-size="10">Thé A</text><text x="156" y="140" text-anchor="middle" fill="#cbd5e1" font-family="Arial,sans-serif" font-size="10">Thé B</text></svg>`
      },
      {
        title: "Lecture au spectrophotomètre",
        caption: "Régler la longueur d’onde à 765 nm, faire le zéro avec le blanc et relever l’absorbance.",
        svg: `<svg viewBox="0 0 240 150" role="img" aria-label="Spectrophotomètre affichant une lecture à 765 nanomètres"><rect x="35" y="38" width="170" height="85" rx="10" fill="#1e293b" stroke="#64748b" stroke-width="3"/><rect x="58" y="53" width="124" height="34" rx="5" fill="#07111f" stroke="#334155" stroke-width="2"/><text x="120" y="75" text-anchor="middle" fill="#7dd3fc" font-family="Arial,sans-serif" font-size="14" font-weight="700">765 nm · A = 0,825</text><path d="M91 38v-17h58v17" fill="#e0f2fe" fill-opacity=".15" stroke="#cbd5e1" stroke-width="3"/><path d="M96 45h48v25H96z" fill="#2563eb" opacity=".7"/><path d="M77 106h86" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/><circle cx="59" cy="105" r="5" fill="#22c55e"/></svg>`
      }
    ];

    return `
      <div class="om-tp-content-box">
        <h3>Photos d’observation — Dosage Folin-Ciocalteu</h3>
        <p>Repères visuels pour suivre l’intensité de la gamme étalon, comparer les extraits de thé et effectuer la lecture spectrophotométrique.</p>
        <div class="om-tp-photos-grid">
          ${observations.map((observation) => `
            <article class="om-tp-photo-card">
              <div class="om-tp-observation-illustration">${observation.svg}</div>
              <div class="om-tp-photo-info">
                <h4 class="om-tp-photo-title">${observation.title}</h4>
                <p class="om-tp-photo-cap">${observation.caption}</p>
              </div>
            </article>
          `).join("")}
        </div>
      </div>
    `;
  }

  function getFolinSectionContentHTML(sec) {
    if (sec === "cours") return getFolinCoursHTML();
    if (sec === "video") {
      return `
        <div class="om-tp-content-box">
          <h3>Vidéo explicative — Protocole Folin-Ciocalteu</h3>
          <video class="om-tp-video" controls preload="none" poster="${TP_FOLIN_IMG}" aria-label="Lecteur de la vidéo explicative sur le dosage Folin-Ciocalteu">
            Votre navigateur ne prend pas en charge la lecture vidéo HTML5.
          </video>
          <p>Lecteur prêt à accueillir la démonstration du protocole et des calculs. Ajoutez la capsule sous <code>videos/folin-ciocalteu.mp4</code> lorsqu’elle sera disponible.</p>
        </div>
      `;
    }
    if (sec === "photos") return getFolinObservationsHTML();
    if (sec === "simulation") {
      return `
        <div class="om-tp-content-box">
          <h3>Simulation interactive — Dosage Folin-Ciocalteu</h3>
          <p>Préparez la gamme d’acide gallique, suivez le développement de la coloration, relevez A<sub>765</sub> et calculez la concentration ainsi que la teneur TPC des extraits de thé.</p>
          <a class="om-tp-launch-simulation" href="${TP_FOLIN_SIM}" target="_blank" rel="noopener">
            Lancer la simulation →
          </a>
        </div>
      `;
    }
    return "";
  }

  function getMicrobiologyFiguresHTML() {
    return `
      <figure class="om-tp-figure-card">
        <svg viewBox="0 0 760 220" role="img" aria-label="Quatre familles de méthodes de stérilisation et de désinfection">
          <rect x="12" y="12" width="172" height="154" rx="14" fill="#dbeafe"/>
          <rect x="202" y="12" width="172" height="154" rx="14" fill="#dcfce7"/>
          <rect x="392" y="12" width="172" height="154" rx="14" fill="#fef3c7"/>
          <rect x="582" y="12" width="166" height="154" rx="14" fill="#ede9fe"/>
          <text x="98" y="42" text-anchor="middle" fill="#1e3a8a" font-size="16" font-weight="800">THERMIQUE</text>
          <path d="M66 70h64v48H66z" fill="#fff" stroke="#1e3a8a" stroke-width="3"/><path d="M74 102h48" stroke="#ef4444" stroke-width="8"/>
          <text x="98" y="145" text-anchor="middle" fill="#334155" font-size="12">Four / autoclave</text>
          <text x="288" y="42" text-anchor="middle" fill="#166534" font-size="16" font-weight="800">MÉCANIQUE</text>
          <path d="M266 70h44v42h-44zM273 78h30M273 87h30M273 96h30" fill="#fff" stroke="#15803d" stroke-width="3"/>
          <text x="288" y="145" text-anchor="middle" fill="#334155" font-size="12">Filtration</text>
          <text x="478" y="42" text-anchor="middle" fill="#92400e" font-size="16" font-weight="800">PHYSIQUE</text>
          <path d="M478 66v34m-18-17h36m-31-13 26 26m0-26-26 26" stroke="#d97706" stroke-width="4"/>
          <text x="478" y="145" text-anchor="middle" fill="#334155" font-size="12">Radiations UV</text>
          <text x="665" y="42" text-anchor="middle" fill="#5b21b6" font-size="16" font-weight="800">CHIMIQUE</text>
          <path d="M649 68h32l-4 49h-24z" fill="#fff" stroke="#6d28d9" stroke-width="3"/><path d="M654 96h22v18h-22z" fill="#a78bfa"/>
          <text x="665" y="145" text-anchor="middle" fill="#334155" font-size="12">Javel, alcool, gaz</text>
          <rect x="30" y="179" width="700" height="30" rx="8" fill="#0f172a"/>
          <text x="380" y="199" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">Désinfection : destruction partielle  •  Stérilisation : destruction totale, spores comprises</text>
        </svg>
        <figcaption class="om-tp-figure-caption">Schéma 1 — Principaux agents et distinction entre désinfection et stérilisation.</figcaption>
      </figure>

      <figure class="om-tp-figure-card">
        <svg viewBox="0 0 760 260" role="img" aria-label="Organisation du poste aseptique autour du bec Bunsen">
          <rect x="16" y="18" width="728" height="224" rx="16" fill="#eff6ff"/>
          <circle cx="380" cy="132" r="106" fill="#ccfbf1" stroke="#0f766e" stroke-width="3" stroke-dasharray="8 6"/>
          <text x="380" y="36" text-anchor="middle" fill="#0f766e" font-size="13" font-weight="800">ZONE ASEPTIQUE (ZA) · env. 10–15 cm</text>
          <rect x="54" y="84" width="170" height="95" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
          <text x="139" y="112" text-anchor="middle" fill="#1e3a8a" font-size="14" font-weight="800">À GAUCHE</text>
          <text x="139" y="136" text-anchor="middle" fill="#334155" font-size="12">Milieux et solutions stériles</text>
          <text x="139" y="156" text-anchor="middle" fill="#334155" font-size="12">Bain-marie si besoin : 45 °C</text>
          <rect x="536" y="84" width="170" height="95" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="621" y="112" text-anchor="middle" fill="#92400e" font-size="14" font-weight="800">À DROITE</text>
          <text x="621" y="136" text-anchor="middle" fill="#334155" font-size="12">Pipettes stériles</text>
          <text x="621" y="156" text-anchor="middle" fill="#334155" font-size="12">Pince en bois</text>
          <path d="M357 152h46l-7-32h-32z" fill="#334155"/><path d="M380 117c-19-27 4-43 0-58 21 21 25 39 0 58z" fill="#f97316" stroke="#c2410c" stroke-width="2"/>
          <text x="380" y="183" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">BEC BUNSEN</text>
          <text x="380" y="202" text-anchor="middle" fill="#334155" font-size="11">Allumé ~15 min avant</text>
          <rect x="294" y="218" width="172" height="19" rx="6" fill="#fee2e2" stroke="#dc2626"/>
          <text x="380" y="232" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="700">Derrière : récipient à eau de Javel</text>
        </svg>
        <figcaption class="om-tp-figure-caption">Schéma 2 — Disposition du matériel et des réactifs au poste de travail aseptique.</figcaption>
      </figure>

      <figure class="om-tp-figure-card">
        <svg viewBox="0 0 760 235" role="img" aria-label="Ensemencement par quadrants et épuisement progressif de l'inoculum">
          <rect x="15" y="12" width="730" height="210" rx="16" fill="#f8fafc"/>
          <circle cx="170" cy="116" r="82" fill="#fff" stroke="#64748b" stroke-width="4"/>
          <path d="M170 34v164M88 116h164" stroke="#94a3b8" stroke-width="2"/>
          <g fill="#f97316"><circle cx="137" cy="82" r="4"/><circle cx="151" cy="91" r="4"/><circle cx="162" cy="73" r="4"/><circle cx="143" cy="109" r="4"/><circle cx="178" cy="91" r="4"/><circle cx="196" cy="126" r="3"/><circle cx="187" cy="145" r="3"/></g>
          <g fill="#0f766e"><circle cx="211" cy="159" r="5"/><circle cx="224" cy="174" r="5"/><circle cx="203" cy="180" r="4"/></g>
          <text x="128" y="63" fill="#0f172a" font-size="12" font-weight="800">1</text><text x="203" y="63" fill="#0f172a" font-size="12" font-weight="800">2</text>
          <text x="128" y="183" fill="#0f172a" font-size="12" font-weight="800">4</text><text x="203" y="183" fill="#0f172a" font-size="12" font-weight="800">3</text>
          <path d="M285 116h90" stroke="#0f766e" stroke-width="4"/><path d="m365 105 13 11-13 11" fill="none" stroke="#0f766e" stroke-width="4"/>
          <rect x="398" y="53" width="295" height="42" rx="10" fill="#dbeafe"/>
          <text x="545" y="79" text-anchor="middle" fill="#1e3a8a" font-size="14" font-weight="800">Stries successives + flamber l’anse</text>
          <rect x="398" y="112" width="132" height="70" rx="10" fill="#fee2e2"/>
          <text x="464" y="137" text-anchor="middle" fill="#991b1b" font-size="13" font-weight="800">Début</text>
          <text x="464" y="159" text-anchor="middle" fill="#334155" font-size="12">Colonies jointives</text>
          <rect x="550" y="112" width="143" height="70" rx="10" fill="#dcfce7"/>
          <text x="621" y="137" text-anchor="middle" fill="#166534" font-size="13" font-weight="800">Dernier quadrant</text>
          <text x="621" y="159" text-anchor="middle" fill="#334155" font-size="12">Colonies isolées</text>
          <text x="545" y="204" text-anchor="middle" fill="#475569" font-size="12">Incubation : 24 h à 37 °C</text>
        </svg>
        <figcaption class="om-tp-figure-caption">Schéma 3 — L’épuisement progressif de la semence permet d’obtenir des colonies isolées.</figcaption>
      </figure>

      <figure class="om-tp-figure-card">
        <svg viewBox="0 0 760 220" role="img" aria-label="Sources de contamination recherchées dans les manipulations">
          <rect x="14" y="12" width="232" height="194" rx="14" fill="#eff6ff"/>
          <rect x="264" y="12" width="232" height="194" rx="14" fill="#fff7ed"/>
          <rect x="514" y="12" width="232" height="194" rx="14" fill="#fdf2f8"/>
          <text x="130" y="40" text-anchor="middle" fill="#1e3a8a" font-size="15" font-weight="800">AIR</text>
          <path d="M75 82c20-24 40 24 60 0s40 24 60 0" fill="none" stroke="#38bdf8" stroke-width="5"/>
          <circle cx="92" cy="119" r="7" fill="#f97316"/><circle cx="130" cy="127" r="7" fill="#f97316"/><circle cx="168" cy="116" r="7" fill="#f97316"/>
          <text x="130" y="168" text-anchor="middle" fill="#334155" font-size="11">Hors ZA : colonies variées</text>
          <text x="380" y="40" text-anchor="middle" fill="#9a3412" font-size="15" font-weight="800">EAU</text>
          <path d="M380 67c-27 36-35 47-35 62a35 35 0 0 0 70 0c0-15-8-26-35-62z" fill="#7dd3fc" stroke="#0284c7" stroke-width="3"/>
          <circle cx="369" cy="127" r="4" fill="#0f766e"/><circle cx="390" cy="142" r="4" fill="#0f766e"/>
          <text x="380" y="168" text-anchor="middle" fill="#334155" font-size="11">Robinet / rivière</text>
          <text x="630" y="40" text-anchor="middle" fill="#9d174d" font-size="15" font-weight="800">CORPS HUMAIN</text>
          <circle cx="578" cy="98" r="14" fill="#fda4af"/><path d="M566 119h26v27h-26z" fill="#fb7185"/>
          <path d="M620 93c-15-15-25 5-10 14m28-14c15-15 25 5 10 14" fill="none" stroke="#475569" stroke-width="4"/>
          <circle cx="674" cy="115" r="13" fill="#f8fafc" stroke="#94a3b8" stroke-width="3"/><path d="M665 115h18" stroke="#f43f5e" stroke-width="4"/>
          <text x="630" y="168" text-anchor="middle" fill="#334155" font-size="11">Main · cheveux · dents</text>
          <text x="380" y="198" text-anchor="middle" fill="#475569" font-size="11">Comparer les cultures après 24 h à 37 °C</text>
        </svg>
        <figcaption class="om-tp-figure-caption">Schéma 4 — Air, eau et surfaces du corps comme sources possibles de contamination.</figcaption>
      </figure>

      <figure class="om-tp-figure-card">
        <svg viewBox="0 0 760 250" role="img" aria-label="Étapes du frottis et de la coloration de Gram">
          <rect x="15" y="15" width="730" height="220" rx="16" fill="#f8fafc"/>
          <g font-family="Arial,sans-serif" text-anchor="middle">
            <rect x="30" y="48" width="158" height="130" rx="12" fill="#dbeafe"/><text x="109" y="76" fill="#1e3a8a" font-size="14" font-weight="800">1 · FROTTIS</text><path d="M70 111h78v12H70z" fill="#94a3b8"/><circle cx="90" cy="117" r="4" fill="#7c3aed"/><circle cx="113" cy="117" r="4" fill="#7c3aed"/><text x="109" y="151" fill="#334155" font-size="11">Goutte + étalement</text>
            <rect x="205" y="48" width="158" height="130" rx="12" fill="#fef3c7"/><text x="284" y="76" fill="#92400e" font-size="14" font-weight="800">2 · SÉCHAGE / FIXATION</text><path d="M261 112c-16-18 3-28 0-40 20 17 20 30 0 40z" fill="#f97316"/><path d="M245 121h78" stroke="#64748b" stroke-width="6"/><text x="284" y="151" fill="#334155" font-size="11">Air puis 2–3 passages</text>
            <rect x="380" y="48" width="158" height="130" rx="12" fill="#ede9fe"/><text x="459" y="76" fill="#5b21b6" font-size="14" font-weight="800">3 · COLORATION</text><text x="459" y="108" fill="#4338ca" font-size="12">Violet · Lugol</text><text x="459" y="129" fill="#be123c" font-size="12">Alcool · Safranine</text><text x="459" y="151" fill="#334155" font-size="11">Rinçages entre étapes</text>
            <rect x="555" y="48" width="175" height="130" rx="12" fill="#dcfce7"/><text x="642" y="76" fill="#166534" font-size="14" font-weight="800">4 · OBSERVATION</text><circle cx="609" cy="113" r="18" fill="#ddd6fe" stroke="#6d28d9" stroke-width="3"/><rect x="641" y="105" width="46" height="16" rx="8" fill="#fda4af"/><text x="642" y="151" fill="#334155" font-size="11">×40 puis ×100 + huile</text>
          </g>
          <path d="M188 111h15m-5-6 7 6-7 6m160-6h15m-5-6 7 6-7 6m160-6h15m-5-6 7 6-7 6" stroke="#0f766e" stroke-width="3" fill="none"/>
          <text x="380" y="211" text-anchor="middle" fill="#475569" font-family="Arial,sans-serif" font-size="12">Observation sans fixation possible à l’état frais ou par contact direct d’une colonie sur lame.</text>
        </svg>
        <figcaption class="om-tp-figure-caption">Schéma 4 — Du frottis à la lecture microscopique après coloration.</figcaption>
      </figure>

      <figure class="om-tp-figure-card">
        <svg viewBox="0 0 760 220" role="img" aria-label="Formes et regroupements des bactéries">
          <rect x="14" y="12" width="232" height="194" rx="14" fill="#eff6ff"/><rect x="264" y="12" width="232" height="194" rx="14" fill="#ecfdf5"/><rect x="514" y="12" width="232" height="194" rx="14" fill="#f5f3ff"/>
          <text x="130" y="40" text-anchor="middle" fill="#1e3a8a" font-size="15" font-weight="800">COQUES</text>
          <g fill="#6366f1"><circle cx="72" cy="79" r="12"/><circle cx="104" cy="79" r="12"/><circle cx="150" cy="79" r="11"/><circle cx="170" cy="79" r="11"/><circle cx="91" cy="126" r="10"/><circle cx="114" cy="126" r="10"/><circle cx="91" cy="149" r="10"/><circle cx="114" cy="149" r="10"/><circle cx="166" cy="125" r="9"/><circle cx="186" cy="125" r="9"/><circle cx="176" cy="144" r="9"/></g>
          <text x="130" y="186" text-anchor="middle" fill="#334155" font-size="11">isolées · diplo · tétrades · grappes</text>
          <text x="380" y="40" text-anchor="middle" fill="#166534" font-size="15" font-weight="800">BACILLES</text>
          <g fill="#10b981"><rect x="307" y="70" width="48" height="16" rx="8"/><rect x="362" y="70" width="48" height="16" rx="8"/><rect x="323" y="112" width="48" height="16" rx="8" transform="rotate(18 323 112)"/><rect x="370" y="130" width="48" height="16" rx="8" transform="rotate(18 370 130)"/><rect x="331" y="151" width="35" height="15" rx="7"/></g>
          <text x="380" y="186" text-anchor="middle" fill="#334155" font-size="11">diplo · strepto · cocobacilles</text>
          <text x="630" y="40" text-anchor="middle" fill="#5b21b6" font-size="15" font-weight="800">FORMES SPIRALÉES</text>
          <path d="M554 95c12-30 24 30 36 0s24 30 36 0 24 30 36 0" fill="none" stroke="#8b5cf6" stroke-width="7" stroke-linecap="round"/>
          <path d="M577 140c24-24 48-24 72 0" fill="none" stroke="#a78bfa" stroke-width="7" stroke-linecap="round"/>
          <text x="630" y="186" text-anchor="middle" fill="#334155" font-size="11">vibrions · spirilles · spirochètes</text>
        </svg>
        <figcaption class="om-tp-figure-caption">Schéma 5 — Exemples de formes bactériennes et de leurs regroupements.</figcaption>
      </figure>
    `;
  }

  function getMicrobiologyFigureHTML(index) {
    if (!microbiologyFigureCache) {
      microbiologyFigureCache =
        getMicrobiologyFiguresHTML().match(/<figure class="om-tp-figure-card">[\s\S]*?<\/figure>/g) || [];
    }
    return microbiologyFigureCache[index] || "";
  }

  function getMicrobiologyCourseHTML() {
    return `
      <div class="om-tp-content-box">
        <h3>Résumé détaillé — Travaux pratiques de microbiologie (TP1 &amp; TP2)</h3>
        <p><strong>Module :</strong> Microbiologie — Travaux pratiques | Techniques microbiologiques de base et observation des microorganismes.</p>
        <p>Cette synthèse rassemble les notions, protocoles et observations des séances TP1 (techniques microbiologiques de base) et TP2 (observation des microorganismes), avec les tableaux, questions et réponses détaillées de chaque partie.</p>

        <h4>Partie 1 — Les outils de stérilisation et de désinfection</h4>
        <p>La <strong>stérilisation</strong> correspond à la destruction totale des germes et microorganismes, tandis que la <strong>désinfection</strong> correspond à leur destruction partielle. Les moyens se répartissent selon la nature de l’agent en agents thermiques, mécaniques, physiques et chimiques.</p>
        <div class="om-tp-table-wrap"><table class="om-tp-table">
          <thead><tr><th>Type d’agent</th><th>Méthode / principe</th><th>Appareils ou substances</th><th>Applications et remarques</th></tr></thead>
          <tbody>
            <tr><td>Thermique</td><td>Chaleur sèche</td><td>Four Pasteur, bec Bunsen</td><td>Stérilisation par chaleur sèche de la verrerie et des instruments, ou flambage.</td></tr>
            <tr><td>Thermique</td><td>Chaleur humide</td><td>Autoclave, tyndallisation</td><td>Stérilisation par vapeur/chaleur humide ; ne convient pas aux substances thermolabiles.</td></tr>
            <tr><td>Mécanique</td><td>Filtration</td><td>Membrane poreuse de 0,2 à 0,45 µm (0,4 µm pour éliminer les bactéries et 0,2 µm pour les microorganismes)</td><td>Obligatoire lorsque des milieux contiennent des substances thermolabiles altérables par la chaleur et ne pouvant être autoclavées.</td></tr>
            <tr><td>Physique</td><td>Radiations UV</td><td>Lampes spéciales à propriétés germicides</td><td>Stérilisation de l’air dans les locaux de travail.</td></tr>
            <tr><td>Chimique</td><td>Substances bactériostatiques ou bactéricides</td><td>Gaz : oxyde d’éthylène, formaldéhyde, ozone. Liquides : eau de Javel, formol, alcool, antibiotiques.</td><td>Gaz utilisés surtout en industrie pour désinfecter les locaux ; eau de Javel et alcool pour petit matériel et surfaces ; antibiotiques pour la conservation ou les milieux sélectifs (inhibition de certaines espèces).</td></tr>
          </tbody>
        </table></div>
        <p><strong>À retenir :</strong> désinfection = destruction partielle ; stérilisation = destruction totale. Les substances thermolabiles nécessitent une filtration (0,2 à 0,45 µm) et ne doivent pas être autoclavées.</p>
        ${getMicrobiologyFigureHTML(0)}
        <h4>Questions et réponses — Partie 1</h4>
        <p><strong>Q1 : Quelle est la différence entre la désinfection et la stérilisation ?</strong><br/><strong>Réponse :</strong> La désinfection correspond à la destruction partielle des germes ; la stérilisation correspond à leur destruction totale.</p>
        <p><strong>Q2 : Quand utilise-t-on obligatoirement la stérilisation par filtration et quel est le diamètre des pores utilisé ?</strong><br/><strong>Réponse :</strong> La filtration est obligatoire lorsque les milieux contiennent des substances altérables par la chaleur (thermolabiles) qui ne peuvent donc pas être autoclavées. Le liquide traverse une membrane poreuse qui bloque les germes à sa surface ; les pores mesurent de 0,2 à 0,45 µm (0,4 µm pour éliminer les bactéries et 0,2 µm pour éliminer les microorganismes). La filtration est souvent couplée à un système à vide (fiole à vide stérile) ou à un filtre à micropores.</p>
        <p><strong>Q3 : Quelle différence existe-t-il entre une substance bactériostatique et une substance bactéricide, et quel rôle ont les antibiotiques ?</strong><br/><strong>Réponse :</strong> Les substances bactériostatiques empêchent le développement des germes microbiens ; les substances bactéricides les détruisent ou les tuent. Les antibiotiques servent surtout à conserver certains produits ou sont ajoutés aux milieux sélectifs pour inhiber certaines espèces.</p>

        <h4>Partie 2 — Poste de travail et règles de sécurité</h4>
        <p>Au laboratoire, on manipule dans une <strong>zone aseptique (ZA)</strong> autour du bec Bunsen, allumé environ 15 minutes avant la manipulation afin de favoriser une désinfection locale de l’air et de flamber certains instruments. Selon les schémas, la ZA est repérée autour du bec avec un rayon d’environ 10 à 15 cm.</p>
        <ul>
          <li><strong>À gauche :</strong> le matériel sur lequel on travaille — erlenmeyers, flacons, boîtes de Pétri, lames contenant les milieux de culture et les solutions stériles ; placer au besoin les récipients dans un bain-marie à 45 °C.</li>
          <li><strong>Au centre :</strong> le bec Bunsen, allumé environ 15 minutes avant la manipulation pour favoriser la désinfection locale de l’air et le flambage.</li>
          <li><strong>À droite :</strong> les instruments de travail, tels que pipettes graduées ou pipettes Pasteur stériles, ainsi qu’une pince en bois pour tenir les lames et les tubes.</li>
          <li><strong>Derrière le bec :</strong> un récipient à large ouverture contenant de l’eau de Javel pour recevoir les pipettes et matériels utilisés.</li>
        </ul>
        ${getMicrobiologyFigureHTML(1)}
        <h4>Questions et réponses — Partie 2</h4>
        <p><strong>Q1 : Pourquoi allume-t-on le bec Bunsen environ 15 minutes avant de commencer la manipulation ?</strong><br/><strong>Réponse :</strong> Il est allumé environ 15 minutes avant la manipulation pour favoriser une désinfection locale de l’air dans la zone aseptique et permettre de flamber certains instruments lors des transferts microbiologiques.</p>
        <p><strong>Q2 : À quoi servent le récipient à eau de Javel placé derrière le bec Bunsen et le bain-marie réglé à 45 °C ?</strong><br/><strong>Réponse :</strong> Le récipient à large ouverture contenant de l’eau de Javel recueille et désinfecte les instruments utilisés (comme les pipettes). Le bain-marie à 45 °C maintient, lorsque nécessaire, certains milieux ou solutions stériles dans un état adapté à la manipulation sans les dégrader.</p>

        <h4>Partie 3 — Transferts bactériens et technique des quadrants</h4>
        <p>Les transferts bactériens comprennent l’ensemencement d’un milieu liquide (transfert liquide-liquide) et l’isolement sur milieu solide, sur gélose nutritive (G.N.), par la méthode des quadrants (transfert liquide-solide ou solide-solide).</p>
        <p><strong>Transfert liquide-liquide :</strong> réaliser une suspension bactérienne ou ensemencer un milieu liquide stérile (bouillon nutritif ou BHI stérile) à l’aide d’une pipette et de tubes à hémolyse, près du bec Bunsen, puis incuber à l’étuve (incubateur).</p>
        <p><strong>Objectif de la méthode des quadrants :</strong> séparer les cellules microbiennes d’une suspension bactérienne afin d’obtenir une culture pure ou de vérifier la pureté d’une culture.</p>
        <p><strong>Principe d’épuisement de la semence :</strong> prélever les cellules à l’aide d’une anse stérile (anse de platine) et les ensemencer par des stries serrées à la surface de la gélose. Flamber l’anse entre les quadrants : le nombre de cellules déposées diminue progressivement. Les premiers quadrants présentent des colonies jointives ; les cellules restantes forment des colonies isolées dans le dernier quadrant.</p>
        <p><strong>Incubation :</strong> placer les boîtes à l’étuve pendant 24 h à 37 °C.</p>
        ${getMicrobiologyFigureHTML(2)}
        <h4>Questions et réponses — Partie 3</h4>
        <p><strong>Q1 : Quel est l’objectif de l’isolement sur milieu solide (G.N.) par la méthode des quadrants ?</strong><br/><strong>Réponse :</strong> Séparer les cellules de microorganismes d’une suspension afin d’obtenir une culture pure ou de vérifier la pureté d’une culture microbienne.</p>
        <p><strong>Q2 : En quoi consiste le principe d’épuisement de la semence ?</strong><br/><strong>Réponse :</strong> Ensemencer par stries serrées, à l’aide d’une anse stérile, les cellules prélevées dans une suspension. À la fin de la manipulation, il reste quelques cellules au bout de l’anse ; elles sont isolées dans le dernier quadrant de la gélose et donnent des colonies isolées.</p>

        <h4>Partie 4 — Microorganismes de l’environnement et sources de contamination</h4>
        <p>Une <strong>contamination</strong> est la présence de germes étrangers à ceux que l’on étudie. Même en zone aseptique autour du bec Bunsen, différentes sources existent et peuvent être mises en évidence après 24 h d’incubation à 37 °C.</p>
        <div class="om-tp-table-wrap"><table class="om-tp-table">
          <thead><tr><th>Source</th><th>Protocole expérimental</th><th>Résultats après 24 h à 37 °C</th></tr></thead>
          <tbody>
            <tr><td>Air</td><td>Laisser ouverte une boîte de gélose nutritive stérile hors de la zone d’asepsie pendant 5, 10 ou 15 min et une autre dans la ZA près du bec Bunsen pendant les mêmes durées ; incuber 24 h à 37 °C.</td><td>Hors ZA : différents types de colonies. Dans la ZA : aucune colonie.</td></tr>
            <tr><td>Eau</td><td>Ouvrir une boîte de gélose nutritive stérile dans la ZA, prélever une goutte d’eau du robinet ou de rivière et l’ensemencer par stries selon la méthode des quadrants ; incuber 24 h à 37 °C.</td><td>Mise en évidence des microorganismes présents dans l’eau non stérile.</td></tr>
            <tr><td>Main / doigt</td><td>Sur une boîte de gélose partagée en quatre quadrants, imprimer un doigt non lavé dans un quadrant, et un doigt lavé avec un antiseptique (savon, solution hydro-alcoolique ou eau de Javel) dans un autre ; incuber 24 h à 37 °C.</td><td>Main non lavée : amas de colonies. Solution hydro-alcoolique dans l’exemple illustré : aucune colonie.</td></tr>
            <tr><td>Cheveux</td><td>Dans le troisième quadrant (ou une boîte dédiée), gratter les cheveux sur le milieu de culture ; incuber 24 h à 37 °C.</td><td>Différents types de colonies autour du cheveu.</td></tr>
            <tr><td>Dents</td><td>Dans le quatrième quadrant, gratter les dents avec une tige-coton stérile ; incuber 24 h à 37 °C.</td><td>Mise en évidence de microorganismes buccaux/dentaires.</td></tr>
          </tbody>
        </table></div>
        ${getMicrobiologyFigureHTML(3)}
        <h4>Questions et réponses — Partie 4</h4>
        <p><strong>Q1 : Qu’est-ce qu’une contamination et d’où peuvent venir les contaminations étudiées en TP ?</strong><br/><strong>Réponse :</strong> Une contamination est la présence de germes étrangers à ceux que l’on étudie. Les sources du TP sont l’air, l’eau (robinet ou rivière) et le corps humain (main/doigt, cheveux et dents).</p>
        <p><strong>Q2 : Comment met-on en évidence la contamination par l’air et comment peut-on éviter les contaminations ?</strong><br/><strong>Réponse :</strong> Laisser ouvertes pendant 5, 10 ou 15 min une boîte de gélose nutritive stérile hors de la ZA et une autre dans la ZA près du bec Bunsen, puis incuber 24 h à 37 °C : la boîte exposée à l’air montre différents types de colonies, tandis que celle en zone aseptique n’en montre aucune. Pour éviter les contaminations, manipuler dans la ZA, utiliser du matériel et des milieux stériles, désinfecter/laver les mains et les surfaces et limiter l’exposition des milieux.</p>

        <h4>Partie 5 — Choix du milieu (liquide ou gélosé) et notion de colonie</h4>
        <p>Le choix dépend de l’objectif expérimental : croissance rapide et suivi de densité optique en milieu liquide, ou isolement, observation macroscopique et dénombrement en milieu gélosé.</p>
        <div class="om-tp-table-wrap"><table class="om-tp-table">
          <thead><tr><th>Milieu liquide</th><th>Milieu gélosé</th></tr></thead>
          <tbody><tr>
            <td>Obtention d’un trouble ; croissance plus rapide ; permet d’étudier la croissance de souches pures par mesure de la DO (densité optique).</td>
            <td>Obtention de colonies (masse de cellules issue de la prolifération d’une ou plusieurs cellules initiales) ; étude des aspects macroscopiques ; dénombrement et isolement.</td>
          </tr></tbody>
        </table></div>
        <p><strong>Définition d’une colonie :</strong> masse visible de microorganismes issue de la prolifération d’une ou plusieurs cellules initiales (selon la définition notée, toutes issues d’une seule cellule mère).</p>
        <h4>Questions et réponses — Partie 5</h4>
        <p><strong>Q1 : Quand choisit-on un milieu liquide plutôt qu’un milieu gélosé ?</strong><br/><strong>Réponse :</strong> Le milieu liquide sert à obtenir un trouble, favoriser une croissance plus rapide ou étudier des souches pures par mesure de la densité optique (DO). Le milieu gélosé sert à isoler, obtenir des colonies, étudier leur aspect macroscopique et effectuer un dénombrement.</p>
        <p><strong>Q2 : Comment définit-on une colonie microbienne ?</strong><br/><strong>Réponse :</strong> C’est une masse visible de microorganismes résultant de la prolifération d’une ou plusieurs cellules initiales (issues d’une seule cellule mère).</p>

        <h4>Partie 6 — Préparation du frottis, fixation et observation microscopique</h4>
        <p>Au TP2, l’observation peut se faire sans fixation (déposer une goutte de substance ou toucher une colonie avec la lame) ou à partir d’un frottis préparé depuis un milieu solide avant coloration et observation microscopique.</p>
        <ol>
          <li><strong>Réalisation du frottis :</strong> déposer une goutte d’eau sur la lame puis étaler dans cette goutte les microorganismes prélevés sur une colonie ou dans une suspension.</li>
          <li><strong>Séchage :</strong> laisser sécher la lame à l’air.</li>
          <li><strong>Fixation :</strong> faire passer la lame 2 à 3 fois à la flamme du bec Bunsen pour fixer les cellules.</li>
          <li><strong>Observation :</strong> utiliser l’objectif ×40 (grossissement total G ×400), puis l’objectif ×100 (G ×1000) avec huile à immersion.</li>
        </ol>
        <p>L’observation sans fixation est également possible : déposer une goutte de substance ou toucher directement une colonie sur la lame.</p>
        ${getMicrobiologyFigureHTML(4)}
        <h4>Questions et réponses — Partie 6</h4>
        <p><strong>Q1 : Comment effectue-t-on la fixation d’un frottis et quels grossissements microscopiques sont indiqués ?</strong><br/><strong>Réponse :</strong> Après étalement dans une goutte d’eau et séchage à l’air, fixer en faisant passer la lame 2 à 3 fois à la flamme du bec Bunsen. Observer avec l’objectif ×40 (G ×400), puis l’objectif ×100 (G ×1000) avec huile à immersion.</p>

        <h4>Partie 7 — Coloration simple et coloration de Gram</h4>
        <p>Après préparation du frottis, on distingue la coloration simple, qui utilise un seul colorant (par exemple bleu de méthylène ou fuchsine), et la coloration différentielle, dont la coloration de Gram distingue les bactéries selon leur affinité pour les colorants et leur composition chimique.</p>
        <p><strong>Protocole de Gram :</strong> recouvrir le frottis de violet de gentiane (ou violet cristallisé) pendant 1 min, égoutter, recouvrir de lugol pour le mordançage (1 min ou 30 s selon les notes), puis rincer à l’eau du robinet. Décolorer à l’alcool ou alcool-acétone environ 30 s (ou 30 à 50 s), en agitant doucement, puis rincer abondamment à l’eau. Recolorer à la fuchsine ou à la safranine pendant 30 s à 1 min, rincer, sécher au papier buvard/papier Joseph et observer.</p>
        <div class="om-tp-table-wrap"><table class="om-tp-table">
          <thead><tr><th>Critère</th><th>Bactéries Gram +</th><th>Bactéries Gram −</th></tr></thead>
          <tbody>
            <tr><td>Couleur finale</td><td>Violet</td><td>Rose ou rouge</td></tr>
            <tr><td>Paroi et résistance</td><td>Une couche homogène plus épaisse et plus résistante.</td><td>Paroi plus complexe, pauvre en peptidoglycane et moins résistante.</td></tr>
          </tbody>
        </table></div>
        ${getMicrobiologyFigureHTML(4)}
        <h4>Questions et réponses — Partie 7</h4>
        <p><strong>Q1 : Quelle est la différence entre une coloration simple et une coloration différentielle ?</strong><br/><strong>Réponse :</strong> La coloration simple utilise un seul type de colorant (par exemple le bleu de méthylène), tandis qu’une coloration différentielle, comme Gram, distingue les bactéries d’après leur affinité pour les colorants et leur composition chimique.</p>
        <p><strong>Q2 : Comment distingue-t-on les bactéries Gram + des bactéries Gram − sur le plan de la coloration et de la paroi ?</strong><br/><strong>Réponse :</strong> Les Gram + apparaissent violettes et ont une paroi formée d’une couche homogène plus épaisse et résistante. Les Gram − apparaissent roses ou rouges et ont une paroi plus complexe, pauvre en peptidoglycane et moins résistante.</p>

        <h4>Partie 8 — Formes, regroupements des bactéries et questions d’évaluation</h4>
        <p>Les bactéries se distinguent par leur forme et leur regroupement : sphériques, en bâtonnets ou en spirale. Les observations illustrées peuvent également inclure des champignons, une cyanobactérie (<em>Synechocystis</em> sp.) et la levure boulangère.</p>
        <div class="om-tp-table-wrap"><table class="om-tp-table">
          <thead><tr><th>Forme</th><th>Regroupements et catégories</th></tr></thead>
          <tbody>
            <tr><td>Sphérique</td><td>Coques (isolées), diplocoques (paires), tétrades (groupes de 4), sarcines (groupes cubiques de 8), streptocoques (chaînettes), staphylocoques (grappes).</td></tr>
            <tr><td>En bâtonnet</td><td>Diplobacilles (paires), streptobacilles (chaînettes), cocobacilles.</td></tr>
            <tr><td>En spirale</td><td>Vibrions, spirilles, spirochètes.</td></tr>
          </tbody>
        </table></div>
        ${getMicrobiologyFigureHTML(5)}
        <h4>Questions et réponses — Partie 8</h4>
        <p><strong>Q1 : Quelle est la forme de votre microorganisme ?</strong><br/><strong>Réponse :</strong> Elle est identifiée au microscope, selon l’échantillon observé, parmi les formes sphérique, en bâtonnet ou en spirale.</p>
        <p><strong>Q2 : Quel mode de groupement s’agit-il ?</strong><br/><strong>Réponse :</strong> Il correspond à l’arrangement des cellules observé au microscope : pour les formes sphériques (coques, diplocoques, tétrades, sarcines, streptocoques, staphylocoques), les formes en bâtonnet (diplobacilles, streptobacilles, cocobacilles) ou les formes en spirale (vibrions, spirilles, spirochètes).</p>
        <p><strong>Q3 : Est-ce que votre microorganisme est Gram + ou Gram − ?</strong><br/><strong>Réponse :</strong> Cela dépend du résultat observé après coloration de Gram : Gram + si les cellules restent violettes, ou Gram − si elles apparaissent roses ou rouges.</p>
      </div>
    `;
  }

  function getMicrobiologyTDExamHTML() {
    return `
      <div class="om-tp-content-box">
        <h3>Simulation TD &amp; Examen — 100 QCM de microbiologie</h3>
        <p>Entraînez-vous avec les 100 QCM de microbiologie liés aux TP1 et TP2, ou ouvrez le simulateur dans un nouvel onglet.</p>
        <div class="om-tp-micro-sim-grid">
          <article class="om-tp-micro-sim-card">
            <h4>100 QCM TD &amp; Examen</h4>
            <p>Révisez les techniques microbiologiques, les cultures, la microscopie et les colorations.</p>
            <a class="om-tp-launch-simulation" href="${TP_MICRO_TD_EXAM_SRC}" target="_blank" rel="noopener">
              Lancer les 100 QCM →
            </a>
            <details>
              <summary>Prévisualiser le simulateur dans cette page</summary>
              <iframe
                class="om-tp-micro-sim-frame"
                title="Simulateur 100 QCM TD &amp; Examen — Microbiologie"
                data-src="${TP_MICRO_TD_EXAM_SRC}"
                loading="lazy"
              ></iframe>
            </details>
          </article>
        </div>
      </div>
    `;
  }

  function getMicrobiologySimulationHTML() {
    const simulationsHTML = TP_MICRO_SIMULATIONS.map((simulation) => `
      <article class="om-tp-micro-sim-card">
        <h4>${simulation.title}</h4>
        <p>${simulation.description}</p>
        <a class="om-tp-launch-simulation" href="${simulation.src}" target="_blank" rel="noopener">
          Lancer la simulation →
        </a>
        <details>
          <summary>Prévisualiser la simulation dans cette page</summary>
          <iframe
            class="om-tp-micro-sim-frame"
            title="${simulation.title}"
            data-src="${simulation.src}"
            loading="lazy"
          ></iframe>
        </details>
      </article>
    `).join("");

    return `
      <div class="om-tp-content-box">
        <h3>Simulations — Microbiologie TP1 &amp; TP2</h3>
        <p>Choisissez une simulation à ouvrir dans un nouvel onglet ou à prévisualiser ici.</p>
        <div class="om-tp-micro-sim-grid">${simulationsHTML}</div>
      </div>
    `;
  }

  function attachMicrobiologySimulationFrames(container) {
    container.querySelectorAll(".om-tp-micro-sim-card details").forEach((details) => {
      details.addEventListener("toggle", () => {
        if (!details.open) return;
        const frame = details.querySelector(".om-tp-micro-sim-frame");
        if (frame && !frame.getAttribute("src")) {
          frame.src = frame.dataset.src;
        }
      });
    });
  }

  function getMicrobiologySectionContentHTML(sec) {
    if (sec === "cours") return getMicrobiologyCourseHTML();
    if (sec === "video") {
      return `
        <div class="om-tp-content-box">
          <h3>Vidéo explicative — Travaux pratiques de microbiologie (TP1 &amp; TP2)</h3>
          <video class="om-tp-video" controls preload="metadata" aria-label="Vidéo explicative des travaux pratiques de microbiologie">
            <source src="${TP_MICRO_VIDEO_SRC}" type="video/mp4" />
            Votre navigateur ne prend pas en charge la lecture vidéo HTML5.
          </video>
        </div>
      `;
    }
    if (sec === "td-examen") return getMicrobiologyTDExamHTML();
    if (sec === "simulation") return getMicrobiologySimulationHTML();
    return "";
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
    if (tpKey === TP_EXTRACTION_KEY) return getExtractionSectionContentHTML(sec);
    if (tpKey === TP_FOLIN_KEY) return getFolinSectionContentHTML(sec);
    if (tpKey === TP_MICRO_KEY) return getMicrobiologySectionContentHTML(sec);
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
    } else if (tpKey === TP_MICRO_KEY && (sec === "td-examen" || sec === "simulation")) {
      attachMicrobiologySimulationFrames(box);
    }
  }

  function getSubcardsHTML(tpKey) {
    if (tpKey === TP_MICRO_KEY) {
      return `
        <button type="button" class="om-tp-subcard ${activeTPSec === "cours" ? "active" : ""}" data-tp-sec="cours">
          <div class="om-tp-subnum">SECTION 01</div>
          <div class="om-tp-subname">Cours</div>
          <div class="om-tp-subdesc">Contenu complet des huit parties, tableaux, questions-réponses et schémas pédagogiques.</div>
          <div class="om-tp-subcta">Ouvrir le cours →</div>
        </button>
        <button type="button" class="om-tp-subcard ${activeTPSec === "video" ? "active" : ""}" data-tp-sec="video">
          <div class="om-tp-subnum">SECTION 02</div>
          <div class="om-tp-subname">Vidéo explicative</div>
          <div class="om-tp-subdesc">Lecture de la vidéo des travaux pratiques de microbiologie TP1 &amp; TP2.</div>
          <div class="om-tp-subcta">Ouvrir la vidéo →</div>
        </button>
        <button type="button" class="om-tp-subcard ${activeTPSec === "td-examen" ? "active" : ""}" data-tp-sec="td-examen">
          <div class="om-tp-subnum">SECTION 03</div>
          <div class="om-tp-subname">Simulation TD &amp; Examen</div>
          <div class="om-tp-subdesc">Entraînement avec 100 QCM de microbiologie pour les TD et l’examen.</div>
          <div class="om-tp-subcta">Lancer les 100 QCM →</div>
        </button>
        <button type="button" class="om-tp-subcard ${activeTPSec === "simulation" ? "active" : ""}" data-tp-sec="simulation">
          <div class="om-tp-subnum">SECTION 04</div>
          <div class="om-tp-subname">Simulation</div>
          <div class="om-tp-subdesc">Accès et prévisualisation des simulations TP1 et TP2.</div>
          <div class="om-tp-subcta">Ouvrir les simulations →</div>
        </button>
      `;
    }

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

    if (tpKey === TP_EXTRACTION_KEY) {
      return `
        <button type="button" class="om-tp-subcard ${activeTPSec === "cours" ? "active" : ""}" data-tp-sec="cours">
          <div class="om-tp-subnum">SECTION 01</div>
          <div class="om-tp-subname">Cours</div>
          <div class="om-tp-subdesc">Principes, solvants, élution, rapport frontal R<sub>f</sub> et précautions.</div>
          <div class="om-tp-subcta">Ouvrir le cours →</div>
        </button>
        <button type="button" class="om-tp-subcard ${activeTPSec === "video" ? "active" : ""}" data-tp-sec="video">
          <div class="om-tp-subnum">SECTION 02</div>
          <div class="om-tp-subname">Vidéo explicative</div>
          <div class="om-tp-subdesc">Lecteur prêt pour la capsule de démonstration de la manipulation.</div>
          <div class="om-tp-subcta">Ouvrir la vidéo →</div>
        </button>
        <button type="button" class="om-tp-subcard ${activeTPSec === "photos" ? "active" : ""}" data-tp-sec="photos">
          <div class="om-tp-subnum">SECTION 03</div>
          <div class="om-tp-subname">Photos d’observation</div>
          <div class="om-tp-subdesc">Plaque CCM, migration, révélation et séparation des phases.</div>
          <div class="om-tp-subcta">Voir les observations →</div>
        </button>
        <button type="button" class="om-tp-subcard ${activeTPSec === "simulation" ? "active" : ""}" data-tp-sec="simulation">
          <div class="om-tp-subnum">SECTION 04</div>
          <div class="om-tp-subname">Simulation</div>
          <div class="om-tp-subdesc">Simulation existante d’extraction liquide-liquide et de CCM.</div>
          <div class="om-tp-subcta">Lancer la simulation →</div>
        </button>
      `;
    }

    if (tpKey === TP_FOLIN_KEY) {
      return `
        <button type="button" class="om-tp-subcard ${activeTPSec === "cours" ? "active" : ""}" data-tp-sec="cours">
          <div class="om-tp-subnum">SECTION 01</div>
          <div class="om-tp-subname">Cours</div>
          <div class="om-tp-subdesc">Protocole, étalonnage A<sub>765</sub>, régression, calcul de C et teneur TPC.</div>
          <div class="om-tp-subcta">Ouvrir le cours →</div>
        </button>
        <button type="button" class="om-tp-subcard ${activeTPSec === "video" ? "active" : ""}" data-tp-sec="video">
          <div class="om-tp-subnum">SECTION 02</div>
          <div class="om-tp-subname">Vidéo explicative</div>
          <div class="om-tp-subdesc">Lecteur prêt pour le protocole et les calculs Folin-Ciocalteu.</div>
          <div class="om-tp-subcta">Ouvrir la vidéo →</div>
        </button>
        <button type="button" class="om-tp-subcard ${activeTPSec === "photos" ? "active" : ""}" data-tp-sec="photos">
          <div class="om-tp-subnum">SECTION 03</div>
          <div class="om-tp-subname">Photos d’observation</div>
          <div class="om-tp-subdesc">Gamme étalon, extraits de thé et lecture à 765 nm.</div>
          <div class="om-tp-subcta">Voir les observations →</div>
        </button>
        <button type="button" class="om-tp-subcard ${activeTPSec === "simulation" ? "active" : ""}" data-tp-sec="simulation">
          <div class="om-tp-subnum">SECTION 04</div>
          <div class="om-tp-subname">Simulation</div>
          <div class="om-tp-subdesc">Gamme d’acide gallique, absorbance et calcul de la teneur des extraits.</div>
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
    const isExtraction = activeTPKey === TP_EXTRACTION_KEY;
    const isMicro = activeTPKey === TP_MICRO_KEY;
    const isFolin = activeTPKey === TP_FOLIN_KEY;
    const title = isThermo
      ? TP_THERMO_TITLE
      : isExtraction
        ? TP_EXTRACTION_TITLE
        : isFolin
          ? TP_FOLIN_TITLE
          : isMicro
            ? TP_MICRO_TITLE
          : TP_CELL_TITLE;
    const badge = isThermo
      ? "TRAVAUX PRATIQUES • THERMODYNAMIQUE"
      : isExtraction
        ? "TRAVAUX PRATIQUES • TECHNIQUE D’ANALYSE"
        : isFolin
          ? "TRAVAUX PRATIQUES • TECHNIQUE D’ANALYSE"
          : isMicro
            ? "TRAVAUX PRATIQUES • MICROBIOLOGIE"
            : "TRAVAUX PRATIQUES • BIOLOGIE CELLULAIRE";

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

    if (!document.getElementById("tp-card-" + TP_EXTRACTION_KEY)) {
      tpGrid.appendChild(
        createTPCard({
          key: TP_EXTRACTION_KEY,
          title: TP_EXTRACTION_TITLE,
          desc: TP_EXTRACTION_DESC,
          imgSrc: TP_EXTRACTION_IMG,
          ctaText: "Ouvrir le TP (4 sections) →"
        })
      );
    }

    if (!document.getElementById("tp-card-" + TP_FOLIN_KEY)) {
      tpGrid.appendChild(
        createTPCard({
          key: TP_FOLIN_KEY,
          title: TP_FOLIN_TITLE,
          desc: TP_FOLIN_DESC,
          imgSrc: TP_FOLIN_IMG,
          ctaText: "Ouvrir le TP (4 sections) →"
        })
      );
    }

    if (!document.getElementById("tp-card-" + TP_MICRO_KEY)) {
      tpGrid.appendChild(
        createTPCard({
          key: TP_MICRO_KEY,
          title: TP_MICRO_TITLE,
          desc: TP_MICRO_DESC,
          imgSrc: TP_MICRO_IMG,
          ctaText: "Ouvrir le TP (4 sections) →"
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