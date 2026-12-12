(function () {
  "use strict";

  const BRANCH_KEY = "informatique-biologie";
  const BRANCH_TITLE = "Informatique pour la biologie";
  const BRANCH_DESC =
    "Algorithmique, bases de données biologiques, analyse de séquences et initiation à la bio-informatique.";
  const BRANCH_IMG = "images/bioinfo.jpg";
  const TD_SIMULATOR_SRC = "simulateur-td-python-s3.html";

  let isBranchActive = false;
  let selectedSection = null; // "cours" | "td" | "examens" | "quiz" | null

  function injectBioInfoStyles() {
    if (document.getElementById("bioinfo-branch-styles")) return;
    const style = document.createElement("style");
    style.id = "bioinfo-branch-styles";
    style.textContent = `
      .bioinfo-sections-panel {
        margin-top: 18px;
        background: rgba(15, 23, 42, 0.94);
        border: 1px solid rgba(45, 212, 191, 0.32);
        border-radius: 16px;
        padding: 22px;
        color: #e2e8f0;
      }
      .bioinfo-sections-header {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        margin-bottom: 18px;
        padding-bottom: 12px;
        border-bottom: 1px solid rgba(148, 163, 184, 0.16);
      }
      .bioinfo-back-btn {
        background: rgba(30, 41, 59, 0.95);
        color: #5eead4;
        border: 1px solid rgba(45, 212, 191, 0.4);
        border-radius: 10px;
        padding: 8px 14px;
        font-size: 0.86rem;
        font-weight: 700;
        cursor: pointer;
      }
      .bioinfo-back-btn:hover {
        background: rgba(20, 184, 166, 0.22);
      }
      .bioinfo-cards-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 14px;
      }
      .bioinfo-sec-card {
        background: linear-gradient(155deg, rgba(29, 78, 216, 0.35), rgba(15, 23, 42, 0.95));
        border: 1px solid rgba(96, 165, 250, 0.32);
        border-radius: 14px;
        padding: 18px;
        text-align: left;
        color: #f8fafc;
        cursor: pointer;
        transition: transform 0.18s ease, border-color 0.18s ease;
      }
      .bioinfo-sec-card:hover,
      .bioinfo-sec-card.active {
        transform: translateY(-3px);
        border-color: #2dd4bf;
      }
      .bioinfo-sec-num {
        font-size: 0.72rem;
        font-weight: 800;
        letter-spacing: 0.08em;
        color: #5eead4;
        margin-bottom: 6px;
      }
      .bioinfo-sec-title {
        font-size: 1.12rem;
        font-weight: 800;
        margin: 0 0 6px;
      }
      .bioinfo-sec-desc {
        font-size: 0.86rem;
        color: #cbd5e1;
        margin: 0 0 12px;
        line-height: 1.45;
      }
      .bioinfo-sec-cta {
        font-size: 0.84rem;
        font-weight: 700;
        color: #7dd3fc;
      }
      .bioinfo-slot-box {
        margin-top: 18px;
        background: rgba(15, 23, 42, 0.78);
        border: 1px dashed rgba(45, 212, 191, 0.35);
        border-radius: 12px;
        padding: 16px;
        color: #cbd5e1;
      }
      .bioinfo-td-frame-wrap {
        margin-top: 18px;
        border: 1px solid rgba(56, 189, 248, 0.35);
        border-radius: 14px;
        overflow: hidden;
        background: #0b1120;
      }
      .bioinfo-td-frame-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 10px 14px;
        background: #111827;
        border-bottom: 1px solid rgba(148, 163, 184, 0.18);
        font-size: 0.85rem;
      }
      .bioinfo-td-frame {
        width: 100%;
        height: 860px;
        border: none;
        display: block;
        background: #0b1120;
      }
    `;
    document.head.appendChild(style);
  }

  function addBranchCardToGrid() {
    const grid = document.getElementById("branches-grid");
    if (!grid || grid.children.length === 0) return;
    if (document.getElementById("branch-card-" + BRANCH_KEY)) return;

    const sample = grid.firstElementChild;
    const card = sample.cloneNode(true);
    card.id = "branch-card-" + BRANCH_KEY;
    card.dataset.branch = BRANCH_KEY;
    card.setAttribute("data-branch", BRANCH_KEY);

    const img = card.querySelector("img");
    if (img) {
      img.src = BRANCH_IMG;
      img.alt = BRANCH_TITLE;
    }

    const heading = card.querySelector("h1, h2, h3, h4, .card-title, .branch-title");
    if (heading) heading.textContent = BRANCH_TITLE;

    const paragraphs = card.querySelectorAll("p, .card-desc, .branch-desc");
    if (paragraphs.length > 0) {
      paragraphs[paragraphs.length - 1].textContent = BRANCH_DESC;
    }

    const cleanCard = card.cloneNode(true);
    cleanCard.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      openBioInfoExplorer();
    });

    grid.appendChild(cleanCard);
  }

  function getSlotHTML(sec) {
    if (!sec) return "";

    if (sec === "td") {
      return `
        <div class="bioinfo-td-frame-wrap" id="bioinfo-slot-td">
          <div class="bioinfo-td-frame-bar">
            <span><strong style="color:#34d399;">Simulateur TD Python (TD1 à TD5)</strong> — Biologie S3</span>
            <a href="${TD_SIMULATOR_SRC}" target="_blank" rel="noopener" style="color:#7dd3fc;font-weight:700;text-decoration:none;">
              Ouvrir en plein écran ↗
            </a>
          </div>
          <iframe src="${TD_SIMULATOR_SRC}" class="bioinfo-td-frame" title="Simulateur TD Python S3" loading="lazy"></iframe>
        </div>
      `;
    }

    const labels = {
      cours: "Cours",
      examens: "Examens",
      quiz: "Quiz"
    };

    return `
      <div class="bioinfo-slot-box" id="bioinfo-slot-${sec}">
        <strong style="color:#5eead4;">${labels[sec] || sec}</strong> — En attente du contenu que vous souhaitez ajouter.
      </div>
    `;
  }

  function restoreOnlyHiddenByBioInfo() {
    const explorer = document.getElementById("explorateur");
    if (!explorer) return;

    const container =
      explorer.querySelector(".explorer-container") ||
      explorer.querySelector(".explorer-workspace") ||
      explorer;

    if (!container) return;

    Array.from(container.children).forEach((child) => {
      if (child.id !== "bioinfo-branch-panel" && "bioinfoOrigDisplay" in child.dataset) {
        child.style.display = child.dataset.bioinfoOrigDisplay;
        delete child.dataset.bioinfoOrigDisplay;
      }
    });
  }

  function hideBioInfoPanelOnly() {
    isBranchActive = false;
    selectedSection = null;
    const panel = document.getElementById("bioinfo-branch-panel");
    if (panel) {
      panel.innerHTML = "";
      panel.style.display = "none";
    }
    restoreOnlyHiddenByBioInfo();
  }

  function renderBioInfoPanel() {
    injectBioInfoStyles();
    const explorer = document.getElementById("explorateur");
    if (!explorer) return;

    explorer.classList.remove("hidden");
    explorer.style.display = "";

    const container =
      explorer.querySelector(".explorer-container") ||
      explorer.querySelector(".explorer-workspace") ||
      explorer;

    Array.from(container.children).forEach((child) => {
      if (child.id !== "bioinfo-branch-panel") {
        if (!("bioinfoOrigDisplay" in child.dataset)) {
          child.dataset.bioinfoOrigDisplay = child.style.display || "";
        }
        child.style.display = "none";
      }
    });

    let panel = document.getElementById("bioinfo-branch-panel");
    if (!panel) {
      panel = document.createElement("div");
      panel.id = "bioinfo-branch-panel";
      panel.className = "bioinfo-sections-panel";
      container.appendChild(panel);
    }

    panel.style.display = "block";
    panel.innerHTML = `
      <div class="bioinfo-sections-header">
        <div>
          <div style="font-size:0.78rem;color:#2dd4bf;font-weight:800;letter-spacing:0.06em;">BRANCHE SCIENTIFIQUE</div>
          <h2 style="margin:2px 0 0;font-size:1.45rem;color:#fff;">${BRANCH_TITLE}</h2>
        </div>
        <button type="button" class="bioinfo-back-btn" id="bioinfo-close-btn">← Retour aux branches</button>
      </div>

      <p style="margin:0 0 16px;color:#cbd5e1;">Choisissez la section souhaitée :</p>

      <div class="bioinfo-cards-grid">
        <button type="button" class="bioinfo-sec-card ${selectedSection === "cours" ? "active" : ""}" data-bioinfo-sec="cours">
          <div class="bioinfo-sec-num">SECTION 01</div>
          <div class="bioinfo-sec-title">Cours</div>
          <div class="bioinfo-sec-desc">Espace réservé aux cours d'informatique pour la biologie.</div>
          <div class="bioinfo-sec-cta">Ouvrir le cours →</div>
        </button>

        <button type="button" class="bioinfo-sec-card ${selectedSection === "td" ? "active" : ""}" data-bioinfo-sec="td">
          <div class="bioinfo-sec-num">SECTION 02</div>
          <div class="bioinfo-sec-title">Travaux Dirigés</div>
          <div class="bioinfo-sec-desc">Simulateur TD Python (TD1 à TD5) — 50 exercices interactifs.</div>
          <div class="bioinfo-sec-cta">Ouvrir les TD →</div>
        </button>

        <button type="button" class="bioinfo-sec-card ${selectedSection === "examens" ? "active" : ""}" data-bioinfo-sec="examens">
          <div class="bioinfo-sec-num">SECTION 03</div>
          <div class="bioinfo-sec-title">Examens</div>
          <div class="bioinfo-sec-desc">Espace réservé aux examens et corrigés.</div>
          <div class="bioinfo-sec-cta">Ouvrir les examens →</div>
        </button>

        <button type="button" class="bioinfo-sec-card ${selectedSection === "quiz" ? "active" : ""}" data-bioinfo-sec="quiz">
          <div class="bioinfo-sec-num">SECTION 04</div>
          <div class="bioinfo-sec-title">Quiz</div>
          <div class="bioinfo-sec-desc">Espace réservé aux quiz interactifs.</div>
          <div class="bioinfo-sec-cta">Ouvrir le quiz →</div>
        </button>
      </div>

      <div id="bioinfo-sub-content">${getSlotHTML(selectedSection)}</div>
    `;

    panel.querySelector("#bioinfo-close-btn").addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      closeBioInfoExplorer();
    });

    panel.querySelectorAll("[data-bioinfo-sec]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        selectedSection = btn.getAttribute("data-bioinfo-sec");
        panel.querySelectorAll("[data-bioinfo-sec]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const slot = panel.querySelector("#bioinfo-sub-content");
        if (slot) {
          slot.innerHTML = getSlotHTML(selectedSection);
          slot.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    });

    explorer.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function openBioInfoExplorer() {
    isBranchActive = true;
    selectedSection = null;
    renderBioInfoPanel();
  }

  function closeBioInfoExplorer() {
    hideBioInfoPanelOnly();

    const explorer = document.getElementById("explorateur");
    if (explorer) {
      explorer.classList.add("hidden");
    }

    const branchesSection =
      document.getElementById("disciplines") ||
      document.getElementById("branches-grid");
    if (branchesSection) {
      branchesSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  document.addEventListener("click", (e) => {
    const clickedCard = e.target.closest("#branches-grid > *");
    if (!clickedCard) return;

    const branchId = clickedCard.dataset.branch || clickedCard.id || "";
    if (branchId.includes(BRANCH_KEY)) return;

    if (isBranchActive) {
      hideBioInfoPanelOnly();
      const explorer = document.getElementById("explorateur");
      if (explorer) {
        explorer.style.display = "";
        explorer.classList.remove("hidden");
      }
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(addBranchCardToGrid, 200));
  } else {
    setTimeout(addBranchCardToGrid, 200);
  }

  const observer = new MutationObserver(() => {
    addBranchCardToGrid();
    if (!isBranchActive) return;
    const panel = document.getElementById("bioinfo-branch-panel");
    if (!panel || panel.style.display === "none") {
      renderBioInfoPanel();
    }
  });

  if (document.body) {
    observer.observe(document.body, { childList: true, subtree: true });
  }
})();