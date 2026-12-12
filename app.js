const BRANCHES = [
    {
        id: "cellulaire",
        code: "01",
        tag: "BIOLOGIE",
        name: "Biologie Cellulaire",
        bg: "images/cellulaire.jpg",
        fallbackBg: "images/bg-cell.jpg",
        summary: "Plongez au cœur de la cellule : organisation membranaire, organites, échanges, signalisation et division cellulaire.",
        points: [
            "Membrane plasmique, transport actif et passif.",
            "Mitochondries, réticulum endoplasmique, Golgi et noyau.",
            "Cycle cellulaire, mitose et méiose."
        ],
        videoUrl: "",
        youtubeId: "",
        videoNote: "Ajoutez votre vidéo sur la biologie cellulaire (ex. videos/cellulaire.mp4).",
        gallery: [
            { title: "Structure de la cellule", src: "images/cellulaire.jpg", fallback: "images/bg-cell.jpg" },
            { title: "Système vivant", src: "images/intro-human.jpg", fallback: "images/cellulaire.jpg" },
            { title: "Emblème Omar Benahmed", src: "images/omar-logo.jpg", fallback: "omar biologiste.jpg" }
        ]
    },
    {
        id: "atomistique",
        code: "02",
        tag: "CHIMIE",
        name: "Atomistique et liaison chimique",
        bg: "images/atomistique.jpg",
        fallbackBg: "images/bg-dna.jpg",
        summary: "Structure de l'atome, configurations électroniques, tableau périodique, liaisons chimiques et géométrie des molécules.",
        points: [
            "Orbitales atomiques et configuration électronique.",
            "Liaisons covalentes, ioniques et interactions.",
            "Géométrie moléculaire et polarité."
        ],
        videoUrl: "",
        youtubeId: "",
        videoNote: "Ajoutez votre vidéo sur l'atome et les liaisons chimiques.",
        gallery: [
            { title: "Atome et liaisons", src: "images/atomistique.jpg", fallback: "images/chimie-orga.jpg" },
            { title: "Molécules", src: "images/chimie-orga.jpg", fallback: "images/atomistique.jpg" },
            { title: "Emblème Omar Benahmed", src: "images/omar-logo.jpg", fallback: "omar biologiste.jpg" }
        ]
    },
    {
        id: "analyse",
        code: "03",
        tag: "LABORATOIRE",
        name: "Technique d'analyse",
        bg: "images/analyse.jpg",
        fallbackBg: "images/cellulaire.jpg",
        summary: "Méthodes d'analyse, préparation des solutions, séparation, dosage et observation scientifique.",
        points: [
            "Précision expérimentale et étalonnage.",
            "Techniques chromatographiques et spectroscopiques.",
            "Protocoles et interprétation des résultats."
        ],
        videoUrl: "",
        youtubeId: "",
        videoNote: "Ajoutez votre vidéo de travaux pratiques ou d'analyse.",
        gallery: [
            { title: "Analyse au laboratoire", src: "images/analyse.jpg", fallback: "images/cellulaire.jpg" },
            { title: "Cellule", src: "images/cellulaire.jpg", fallback: "images/bg-cell.jpg" },
            { title: "Emblème Omar Benahmed", src: "images/omar-logo.jpg", fallback: "omar biologiste.jpg" }
        ]
    },
    {
        id: "microbiologie",
        code: "04",
        tag: "BIOLOGIE",
        name: "Microbiologie",
        bg: "images/microbio.jpg",
        fallbackBg: "images/cellulaire.jpg",
        summary: "Monde microbien : bactéries, virus, métabolisme, croissance et interactions avec l'environnement et l'hôte.",
        points: [
            "Structures bactériennes et classification.",
            "Croissance microbienne et métabolisme.",
            "Applications et biosécurité."
        ],
        videoUrl: "",
        youtubeId: "",
        videoNote: "Ajoutez votre vidéo de microbiologie.",
        gallery: [
            { title: "Micro-organismes", src: "images/microbio.jpg", fallback: "images/cellulaire.jpg" },
            { title: "Cellule", src: "images/cellulaire.jpg", fallback: "images/bg-cell.jpg" },
            { title: "Emblème Omar Benahmed", src: "images/omar-logo.jpg", fallback: "omar biologiste.jpg" }
        ]
    },
    {
        id: "ecologie",
        code: "05",
        tag: "ENVIRONNEMENT",
        name: "Écologie",
        bg: "images/ecologie.jpg",
        fallbackBg: "images/geologie.jpg",
        summary: "Écosystèmes, flux d'énergie, cycles biogéochimiques et équilibres naturels.",
        points: [
            "Populations, communautés et écosystèmes.",
            "Cycles de la matière et flux d'énergie.",
            "Biodiversité et dynamique écologique."
        ],
        videoUrl: "",
        youtubeId: "",
        videoNote: "Ajoutez votre vidéo sur l'écologie.",
        gallery: [
            { title: "Écosystèmes", src: "images/ecologie.jpg", fallback: "images/geologie.jpg" },
            { title: "Planète et reliefs", src: "images/geologie.jpg", fallback: "images/intro-space.jpg" },
            { title: "Emblème Omar Benahmed", src: "images/omar-logo.jpg", fallback: "omar biologiste.jpg" }
        ]
    },
    {
        id: "biochimie",
        code: "06",
        tag: "MOLÉCULES DU VIVANT",
        name: "Biochimie",
        bg: "images/biochimie.jpg",
        fallbackBg: "images/bg-dna.jpg",
        summary: "Glucides, lipides, protéines, enzymes, acides nucléiques et métabolisme cellulaire.",
        points: [
            "Structure et fonction des biomolécules.",
            "Enzymologie et régulation.",
            "Voies métaboliques et énergie."
        ],
        videoUrl: "",
        youtubeId: "",
        videoNote: "Ajoutez votre vidéo de biochimie.",
        gallery: [
            { title: "Biochimie et ADN", src: "images/biochimie.jpg", fallback: "images/bg-dna.jpg" },
            { title: "Chimie organique", src: "images/chimie-orga.jpg", fallback: "images/atomistique.jpg" },
            { title: "Emblème Omar Benahmed", src: "images/omar-logo.jpg", fallback: "omar biologiste.jpg" }
        ]
    },
    {
        id: "chimie-organique",
        code: "07",
        tag: "CHIMIE",
        name: "Chimie Organique",
        bg: "images/chimie-orga.jpg",
        fallbackBg: "images/atomistique.jpg",
        summary: "Fonctions organiques, stéréochimie, effets électroniques et mécanismes réactionnels.",
        points: [
            "Nomenclature et isomérie / stéréochimie.",
            "Effets inductifs et mésomères.",
            "Substitutions, éliminations et additions."
        ],
        videoUrl: "",
        youtubeId: "",
        videoNote: "Ajoutez votre vidéo de chimie organique.",
        gallery: [
            { title: "Structures organiques", src: "images/chimie-orga.jpg", fallback: "images/atomistique.jpg" },
            { title: "Biochimie", src: "images/biochimie.jpg", fallback: "images/bg-dna.jpg" },
            { title: "Emblème Omar Benahmed", src: "images/omar-logo.jpg", fallback: "omar biologiste.jpg" }
        ]
    },
    {
        id: "geologie",
        code: "08",
        tag: "TERRE",
        name: "Géologie interne et externe",
        bg: "images/geologie.jpg",
        fallbackBg: "images/intro-space.jpg",
        summary: "Dynamique interne du globe et processus externes façonnant la surface terrestre.",
        points: [
            "Géologie interne : tectonique, magmatisme et séismes.",
            "Géologie externe : érosion, sédimentation et paysages.",
            "Histoire de la Terre."
        ],
        videoUrl: "",
        youtubeId: "",
        videoNote: "Ajoutez votre vidéo de géologie.",
        gallery: [
            { title: "Géologie terrestre", src: "images/geologie.jpg", fallback: "images/intro-space.jpg" },
            { title: "Cosmos", src: "images/intro-space.jpg", fallback: "images/geologie.jpg" },
            { title: "Emblème Omar Benahmed", src: "images/omar-logo.jpg", fallback: "omar biologiste.jpg" }
        ]
    }
];

const ELEMENTS = [
    { z: 1, sym: "H", name: "Hydrogène", mass: "1.008 u", sub: "Non-métal • Groupe 1, Période 1", config: "1s¹", electro: "2.20", state: "Gaz", desc: "Élément le plus léger et le plus abondant de l'univers, essentiel à l'eau, aux liaisons hydrogène et aux molécules biologiques." },
    { z: 2, sym: "He", name: "Hélium", mass: "4.0026 u", sub: "Gaz noble • Groupe 18, Période 1", config: "1s²", electro: "—", state: "Gaz", desc: "Gaz noble stable à couche externe complète." },
    { z: 6, sym: "C", name: "Carbone", mass: "12.011 u", sub: "Non-métal • Groupe 14, Période 2", config: "1s² 2s² 2p²", electro: "2.55", state: "Solide", desc: "Base des molécules organiques et du vivant." },
    { z: 7, sym: "N", name: "Azote", mass: "14.007 u", sub: "Non-métal • Groupe 15, Période 2", config: "1s² 2s² 2p³", electro: "3.04", state: "Gaz", desc: "Présent dans les acides aminés, protéines et acides nucléiques." },
    { z: 8, sym: "O", name: "Oxygène", mass: "15.999 u", sub: "Non-métal • Groupe 16, Période 2", config: "1s² 2s² 2p⁴", electro: "3.44", state: "Gaz", desc: "Essentiel à l'eau et à la respiration cellulaire." },
    { z: 9, sym: "F", name: "Fluor", mass: "18.998 u", sub: "Halogène • Groupe 17, Période 2", config: "1s² 2s² 2p⁵", electro: "3.98", state: "Gaz", desc: "Élément le plus électronégatif." },
    { z: 11, sym: "Na", name: "Sodium", mass: "22.990 u", sub: "Métal alcalin • Groupe 1, Période 3", config: "[Ne] 3s¹", electro: "0.93", state: "Solide", desc: "Important pour les échanges ioniques et l'influx nerveux." },
    { z: 12, sym: "Mg", name: "Magnésium", mass: "24.305 u", sub: "Alcalino-terreux • Groupe 2, Période 3", config: "[Ne] 3s²", electro: "1.31", state: "Solide", desc: "Au cœur de la chlorophylle et cofacteur enzymatique." },
    { z: 17, sym: "Cl", name: "Chlore", mass: "35.45 u", sub: "Halogène • Groupe 17, Période 3", config: "[Ne] 3s² 3p⁵", electro: "3.16", state: "Gaz", desc: "Halogène réactif et ion biologique majeur (Cl⁻)." }
];

const portalTransition = document.getElementById("portalTransition");
const portalLabel = document.getElementById("portalLabel");
const bgLayer = document.getElementById("bgLayer");
const topMenu = document.getElementById("topMenu");
const branchesTrack = document.getElementById("branchesTrack");
const currentBranchTitle = document.getElementById("currentBranchTitle");

const courseTag = document.getElementById("courseTag");
const courseCode = document.getElementById("courseCode");
const courseHeading = document.getElementById("courseHeading");
const courseText = document.getElementById("courseText");
const courseList = document.getElementById("courseList");
const branchNotes = document.getElementById("branchNotes");
const saveNotesBtn = document.getElementById("saveNotesBtn");
const notesFeedback = document.getElementById("notesFeedback");

const galleryMainImg = document.getElementById("galleryMainImg");
const galleryMainCaption = document.getElementById("galleryMainCaption");
const galleryThumbs = document.getElementById("galleryThumbs");

const videoNote = document.getElementById("videoNote");
const mp4Box = document.getElementById("mp4Box");
const mp4Player = document.getElementById("mp4Player");
const ytBox = document.getElementById("ytBox");
const ytPlayer = document.getElementById("ytPlayer");
const noVideoBox = document.getElementById("noVideoBox");
const noVideoText = document.getElementById("noVideoText");

const periodicPanel = document.getElementById("periodicPanel");
const ptGrid = document.getElementById("ptGrid");
const activeElZ = document.getElementById("activeElZ");
const ptSym = document.getElementById("ptSym");
const ptName = document.getElementById("ptName");
const ptSub = document.getElementById("ptSub");
const ptConfig = document.getElementById("ptConfig");
const ptElectro = document.getElementById("ptElectro");
const ptState = document.getElementById("ptState");
const ptDesc = document.getElementById("ptDesc");

const modalViewer = document.getElementById("modalViewer");
const modalImg = document.getElementById("modalImg");
const modalCaption = document.getElementById("modalCaption");
const zoomBtn = document.getElementById("zoomBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const enterCellBtn = document.getElementById("enterCellBtn");

let currentId = BRANCHES[0].id;

function playPortal(labelText) {
    if (!portalTransition) return;
    portalLabel.textContent = labelText;
    portalTransition.classList.add("active");
    setTimeout(() => {
        portalTransition.classList.remove("active");
    }, 520);
}

function applyBackground(branch) {
    bgLayer.classList.add("entering");
    const tester = new Image();
    tester.onload = () => {
        bgLayer.style.backgroundImage = `url("${branch.bg}")`;
        requestAnimationFrame(() => bgLayer.classList.remove("entering"));
    };
    tester.onerror = () => {
        bgLayer.style.backgroundImage = `url("${branch.fallbackBg}")`;
        requestAnimationFrame(() => bgLayer.classList.remove("entering"));
    };
    tester.src = branch.bg;
}

function renderGallery(branch) {
    galleryThumbs.innerHTML = "";
    branch.gallery.forEach((item, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "thumb-btn" + (idx === 0 ? " active" : "");

        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.title;
        img.onerror = () => {
            img.onerror = null;
            img.src = item.fallback;
        };

        btn.appendChild(img);
        btn.addEventListener("click", () => {
            galleryMainImg.onerror = () => {
                galleryMainImg.onerror = null;
                galleryMainImg.src = item.fallback;
            };
            galleryMainImg.src = item.src;
            galleryMainCaption.textContent = item.title;
            document.querySelectorAll(".thumb-btn").forEach((b, i) => b.classList.toggle("active", i === idx));
        });

        galleryThumbs.appendChild(btn);
    });

    if (branch.gallery[0]) {
        const first = branch.gallery[0];
        galleryMainImg.onerror = () => {
            galleryMainImg.onerror = null;
            galleryMainImg.src = first.fallback;
        };
        galleryMainImg.src = first.src;
        galleryMainCaption.textContent = first.title;
    }
}

function renderVideo(branch) {
    mp4Box.classList.add("hidden");
    ytBox.classList.add("hidden");
    noVideoBox.classList.add("hidden");
    mp4Player.pause();

    if (branch.videoUrl) {
        mp4Player.src = branch.videoUrl;
        mp4Box.classList.remove("hidden");
    } else if (branch.youtubeId) {
        ytPlayer.src = `https://www.youtube.com/embed/${branch.youtubeId}`;
        ytBox.classList.remove("hidden");
    } else {
        noVideoText.textContent = `Aucune vidéo liée pour ${branch.name}.`;
        noVideoBox.classList.remove("hidden");
    }
}
function openBranch(id, withTransition = true) {
  const branch = BRANCHES.find((b) => b.id === id) || BRANCHES[0];
  currentId = branch.id;

  if (withTransition) {
    playPortal(branch.name);
  }

  applyBackground(branch);

  currentBranchTitle.textContent = branch.name;
  courseTag.textContent = branch.tag;
  courseCode.textContent = branch.code;
  courseHeading.textContent = branch.name;
  courseText.textContent = branch.summary;
  videoNote.textContent = branch.videoNote;

  courseList.innerHTML = "";
  branch.points.forEach((p) => {
    const li = document.createElement("li");
    li.textContent = p;
    courseList.appendChild(li);
  });

  branchNotes.value = localStorage.getItem(`notes_${branch.id}`) || "";
  notesFeedback.textContent = "";

  renderGallery(branch);
  renderVideo(branch);
  periodicPanel.classList.toggle("hidden", branch.id !== "atomistique");

  const stageEl = document.getElementById("branchStage");
  let hubBox = document.getElementById("atomistique-hub-box");
  let subContentBox = document.getElementById("atomistique-sub-content");

  const courseSectionsToToggle = [
    document.getElementById("periodicPanel"),
    courseHeading && courseHeading.parentElement,
    document.querySelector(".gallery-section"),
    document.querySelector(".video-section"),
    document.querySelector(".notes-section")
  ].filter(Boolean);

  if (branch.id === "atomistique") {
    if (!hubBox && stageEl) {
      hubBox = document.createElement("div");
      hubBox.id = "atomistique-hub-box";
      hubBox.style.cssText = "margin:18px 0 22px;padding:18px;border-radius:16px;background:rgba(15,23,42,0.82);border:1px solid rgba(56,189,248,0.35);color:#f8fafc;";
      stageEl.prepend(hubBox);
    }

    if (!subContentBox && stageEl) {
      subContentBox = document.createElement("div");
      subContentBox.id = "atomistique-sub-content";
      subContentBox.style.cssText = "display:none;margin:18px 0;padding:24px;border-radius:16px;background:rgba(15,23,42,0.88);border:1px solid rgba(56,189,248,0.25);color:#f8fafc;";
      hubBox.insertAdjacentElement("afterend", subContentBox);
    }

    const renderAtomistiqueHub = (activeSec) => {
      hubBox.style.display = "block";
      hubBox.innerHTML = `
        <div style="margin-bottom:14px;">
          <div style="font-size:12px;letter-spacing:1px;color:#38bdf8;font-weight:700;">ATOMISTIQUE ET LIAISON CHIMIQUE</div>
          <h3 style="margin:4px 0 0;font-size:1.15rem;">Choisissez une section :</h3>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px;">
          <button type="button" class="atom-sec-btn" data-sec="cours" style="text-align:left;cursor:pointer;padding:14px;border-radius:12px;border:1px solid ${activeSec === "cours" ? "#38bdf8" : "rgba(148,163,184,0.25)"};background:${activeSec === "cours" ? "rgba(56,189,248,0.16)" : "rgba(30,41,59,0.75)"};color:#f8fafc;">
            <div style="font-size:11px;color:#38bdf8;font-weight:700;">01</div>
            <div style="font-weight:700;font-size:1rem;margin:2px 0;">Cours</div>
            <div style="font-size:12px;color:#cbd5e1;">Cours, résumé et tableau périodique</div>
          </button>

          <button type="button" class="atom-sec-btn" data-sec="td" style="text-align:left;cursor:pointer;padding:14px;border-radius:12px;border:1px solid ${activeSec === "td" ? "#38bdf8" : "rgba(148,163,184,0.25)"};background:${activeSec === "td" ? "rgba(56,189,248,0.16)" : "rgba(30,41,59,0.75)"};color:#f8fafc;">
            <div style="font-size:11px;color:#38bdf8;font-weight:700;">02</div>
            <div style="font-weight:700;font-size:1rem;margin:2px 0;">Travaux Dirigés</div>
            <div style="font-size:12px;color:#cbd5e1;">Exercices et séries de TD</div>
          </button>

          <button type="button" class="atom-sec-btn" data-sec="examens" style="text-align:left;cursor:pointer;padding:14px;border-radius:12px;border:1px solid ${activeSec === "examens" ? "#38bdf8" : "rgba(148,163,184,0.25)"};background:${activeSec === "examens" ? "rgba(56,189,248,0.16)" : "rgba(30,41,59,0.75)"};color:#f8fafc;">
            <div style="font-size:11px;color:#38bdf8;font-weight:700;">03</div>
            <div style="font-weight:700;font-size:1rem;margin:2px 0;">Examens</div>
            <div style="font-size:12px;color:#cbd5e1;">Sujets et corrections d'examens</div>
          </button>

          <button type="button" class="atom-sec-btn" data-sec="quiz" style="text-align:left;cursor:pointer;padding:14px;border-radius:12px;border:1px solid ${activeSec === "quiz" ? "#38bdf8" : "rgba(148,163,184,0.25)"};background:${activeSec === "quiz" ? "rgba(56,189,248,0.16)" : "rgba(30,41,59,0.75)"};color:#f8fafc;">
            <div style="font-size:11px;color:#38bdf8;font-weight:700;">04</div>
            <div style="font-weight:700;font-size:1rem;margin:2px 0;">Quiz</div>
            <div style="font-size:12px;color:#cbd5e1;">QCM et évaluation interactive</div>
          </button>
        </div>
      `;

      hubBox.querySelectorAll(".atom-sec-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const sec = btn.getAttribute("data-sec");
          if (sec === "cours") {
            subContentBox.style.display = "none";
            courseSectionsToToggle.forEach((el) => {
              el.style.display = "";
            });
            periodicPanel.classList.toggle("hidden", false);
          } else {
            courseSectionsToToggle.forEach((el) => {
              el.style.display = "none";
            });
            subContentBox.style.display = "block";
            const infoMap = {
              td: {
                title: "Travaux Dirigés — Atomistique et liaison chimique",
                desc: "Les séries de TD et exercices corrigés d'atomistique et liaison chimique seront ajoutés ici."
              },
              examens: {
                title: "Examens — Atomistique et liaison chimique",
                desc: "Les sujets d'examens et corrections d'atomistique et liaison chimique seront ajoutés ici."
              },
              quiz: {
                title: "Quiz — Atomistique et liaison chimique",
                desc: "Les quiz interactifs d'atomistique et liaison chimique seront ajoutés ici."
              }
            };
            const info = infoMap[sec] || { title: "Section", desc: "" };
            subContentBox.innerHTML = `
              <h3 style="margin-top:0;">${info.title}</h3>
              <p style="color:#cbd5e1;line-height:1.6;">${info.desc}</p>
            `;
          }
          renderAtomistiqueHub(sec);
        });
      });
    };

    // يبدأ بإظهار الفروع الأربعة فقط وإخفاء محتوى الكور حتى يضغط المستخدم على Cours
    courseSectionsToToggle.forEach((el) => {
      el.style.display = "none";
    });
    periodicPanel.classList.add("hidden");
    if (subContentBox) subContentBox.style.display = "none";
    renderAtomistiqueHub("");
  } else {
    if (hubBox) hubBox.style.display = "none";
    if (subContentBox) subContentBox.style.display = "none";
    courseSectionsToToggle.forEach((el) => {
      el.style.display = "";
    });
  }
}
function buildNavigation() {
    branchesTrack.innerHTML = "";
    topMenu.innerHTML = "";

    BRANCHES.forEach((b, idx) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "branch-chip";
        chip.dataset.id = b.id;
        chip.textContent = b.name;
        chip.addEventListener("click", () => {
            openBranch(b.id, true);
            document.getElementById("branchStage").scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
        branchesTrack.appendChild(chip);

        if (idx < 4) {
            const link = document.createElement("button");
            link.type = "button";
            link.className = "menu-link";
            link.dataset.id = b.id;
            link.textContent = b.name;
            link.addEventListener("click", () => {
                openBranch(b.id, true);
                document.getElementById("branchStage").scrollIntoView({ behavior: "smooth", block: "nearest" });
            });
            topMenu.appendChild(link);
        }
    });
}

saveNotesBtn.addEventListener("click", () => {
    localStorage.setItem(`notes_${currentId}`, branchNotes.value);
    notesFeedback.textContent = "Enregistré";
    setTimeout(() => (notesFeedback.textContent = ""), 1800);
});

zoomBtn.addEventListener("click", () => {
    modalImg.src = galleryMainImg.src;
    modalCaption.textContent = galleryMainCaption.textContent;
    modalViewer.classList.remove("hidden");
});

closeModalBtn.addEventListener("click", () => modalViewer.classList.add("hidden"));
modalViewer.addEventListener("click", (e) => {
    if (e.target === modalViewer) modalViewer.classList.add("hidden");
});

enterCellBtn.addEventListener("click", () => {
    openBranch("cellulaire", true);
    document.getElementById("branchStage").scrollIntoView({ behavior: "smooth", block: "start" });
});

buildNavigation();
renderPeriodic();
openBranch(currentId, false);