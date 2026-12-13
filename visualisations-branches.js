(function () {
  "use strict";

  const branches = [
    {
      name: "Biologie cellulaire",
      source: "Cours, TD, examens, quiz et TP de biologie cellulaire",
      video: "videos/cell.mp4",
      concepts: [
        ["Microscopie et résolution", "Trajet optique, formation de l'image et limite de résolution au microscope.", "microscope"],
        ["Procaryotes et eucaryotes", "Comparez l'organisation cellulaire, le noyau et les compartiments.", "cell"],
        ["Membrane plasmique et transports", "Suivez la diffusion, l'osmose et le transport actif à travers la bicouche.", "membrane"],
        ["Hyaloplasme et cytosquelette", "Visualisez le cytosol, les filaments et le transport intracellulaire.", "cell"],
        ["Noyau, chromatine et expression génétique", "Explorez la compaction de l'ADN, la transcription et la traduction.", "dna"],
        ["Mitochondrie et respiration cellulaire", "Suivez le transfert d'électrons, le gradient de protons et la synthèse d'ATP.", "organelle"],
        ["Réticulum endoplasmique, Golgi et lysosomes", "Parcourez la voie de synthèse, maturation et tri des protéines.", "pathway"],
        ["Cycle cellulaire, mitose et méiose", "Observez les étapes de division et la distribution des chromosomes.", "mitosis"]
      ]
    },
    {
      name: "Microbiologie",
      source: "Cours complet, TD et quiz de microbiologie",
      video: "videos/microbiologie.mp4",
      concepts: [
        ["Monde microbien et diversité", "Situez bactéries, archées, levures et virus parmi les microorganismes.", "microbe"],
        ["Cellule procaryote et coloration de Gram", "Visualisez l'enveloppe Gram positive et Gram négative et la décoloration.", "gram"],
        ["Nutrition bactérienne", "Suivez l'entrée des nutriments et les besoins en carbone et énergie.", "bacteria"],
        ["Croissance bactérienne et temps de génération", "Lisez les phases de latence, croissance, stationnaire et déclin.", "growth"],
        ["Respiration et fermentation", "Comparez les voies métaboliques et leur production d'énergie.", "pathway"],
        ["Génétique bactérienne et transferts horizontaux", "Explorez mutation, conjugaison, transformation et transduction.", "dna"],
        ["Virologie : cycles lytique et lysogénique", "Suivez l'attachement, l'entrée, la réplication et la libération virale.", "virus"]
      ]
    },
    {
      name: "Écologie",
      source: "Cours, axes et simulations écologiques",
      video: "videos/eco.mp4",
      concepts: [
        ["Écosystème, biotope et biocénose", "Reliez les facteurs abiotiques aux communautés vivantes.", "ecosystem"],
        ["Interactions et niche écologique", "Comparez compétition, prédation, parasitisme et mutualisme.", "interactions"],
        ["Flux d'énergie et réseaux trophiques", "Suivez le transfert d'énergie des producteurs aux consommateurs.", "trophic"],
        ["Dynamique des populations", "Visualisez croissance exponentielle, limitation et capacité de charge.", "population"],
        ["Cycles du carbone, de l'azote et de l'eau", "Suivez la circulation de la matière entre réservoirs et organismes.", "cycle"]
      ]
    },
    {
      name: "Atomistique et liaison chimique",
      source: "Cours et TD d'atomistique, quiz et examens",
      concepts: [
        ["Structure de l'atome et isotopes", "Repérez noyau, électrons, numéros atomique et de masse.", "atom"],
        ["Modèle de Bohr et transitions électroniques", "L'électron absorbe ou émet un photon lors d'un changement de niveau.", "transition"],
        ["Orbitales et configuration électronique", "Explorez le remplissage des couches et sous-couches électroniques.", "orbitals"],
        ["Modèle quantique et nombres quantiques", "Visualisez les régions de probabilité associées aux orbitales atomiques.", "orbitals"],
        ["Tableau périodique et périodicité", "Parcourez les tendances de rayon atomique et d'électronégativité.", "distribution"],
        ["Liaison ionique et transfert électronique", "Suivez le transfert d'électron puis l'attraction entre ions.", "ionic"],
        ["Liaison covalente et géométrie moléculaire", "Visualisez le partage électronique et l'orientation des liaisons.", "molecule"],
        ["Théorie des orbitales moléculaires", "Comparez orbitales liantes et antiliantes et leurs effets sur la liaison.", "orbitals"],
        ["Polarité et interactions intermoléculaires", "Comparez les dipôles et les attractions entre molécules.", "molecule"]
      ]
    },
    {
      name: "Thermodynamique",
      source: "Cours en quatre parties, TD de 100 exercices, examen et TP calorimétrie",
      concepts: [
        ["Température, équilibre et thermométrie", "Suivez l'échange thermique jusqu'à l'équilibre entre deux corps.", "thermal"],
        ["Calorimétrie et capacité calorifique", "Visualisez le mélange de corps chauds et froids dans un calorimètre.", "calorimetry"],
        ["Gaz parfait et transformations", "Observez les particules et les variations de pression, volume et température.", "gas"],
        ["Premier principe : travail et énergie interne", "Suivez les transferts de chaleur et de travail d'un système.", "energy"],
        ["Détentes de Joule et lois de Joule", "Comparez les états avant et après détente d'un gaz.", "gas"],
        ["Second principe, entropie et cycle de Carnot", "Parcourez les quatre transformations d'un moteur thermique idéal.", "carnot"]
      ]
    },
    {
      name: "Mécanique classique",
      source: "Cours en deux parties, TD de 100 exercices et examens de mécanique",
      concepts: [
        ["Repères cartésiens, polaires et cylindriques", "Comparez les bases et les composantes d'un mouvement.", "coordinates"],
        ["Cinématique et mouvement circulaire", "Suivez position, vitesse et accélération sur une trajectoire circulaire.", "motion"],
        ["Lois de Newton et principe fondamental", "Visualisez les forces appliquées et leur effet sur le mouvement.", "forces"],
        ["Travail, puissance et énergie mécanique", "Suivez les conversions entre énergie cinétique et potentielle.", "energy"],
        ["Pendule conique", "Explorez la trajectoire circulaire et les forces du pendule.", "pendulum"]
      ]
    },
    {
      name: "Techniques d'analyse",
      source: "Cours, TD, TP et simulateurs de techniques d'analyse",
      concepts: [
        ["Spectrophotométrie et loi de Beer-Lambert", "Reliez absorbance, concentration et intensité lumineuse transmise.", "spectrum"],
        ["Chromatographie et facteur de rétention", "Observez la séparation des constituants selon leurs affinités.", "chromatography"],
        ["Électrophorèse", "Suivez la migration des molécules chargées dans un gel.", "electrophoresis"],
        ["Préparation, dilution et dosage", "Visualisez une dilution et la conservation de la quantité de matière.", "dilution"],
        ["HPLC : injection et séparation", "Suivez l'échantillon à travers la colonne et les pics du chromatogramme.", "chromatography"]
      ]
    },
    {
      name: "Biochimie",
      source: "Cours et modules de biochimie, glucides, quiz et TD",
      concepts: [
        ["Glucides : oses, osides et cyclisation", "Visualisez la cyclisation d'un ose et les formes alpha et bêta.", "sugar"],
        ["Lipides et bicouche membranaire", "Observez l'assemblage amphiphile et les domaines membranaires.", "membrane"],
        ["Protéines et structures", "Suivez le repliement d'une chaîne polypeptidique en structures supérieures.", "protein"],
        ["Enzymologie et cinétique de Michaelis-Menten", "Observez la formation du complexe enzyme-substrat et la saturation.", "enzyme"],
        ["Glycolyse, Krebs et phosphorylation oxydative", "Parcourez les grandes étapes du métabolisme énergétique.", "pathway"],
        ["ADN, ARN et complémentarité", "Visualisez les bases complémentaires et la transcription.", "dna"]
      ]
    },
    {
      name: "Chimie organique",
      source: "Branche de chimie organique du portail",
      concepts: [
        ["Fonctions organiques et réactivité", "Repérez les groupes fonctionnels et leurs sites réactifs.", "molecule"],
        ["Isomérie et stéréochimie", "Comparez des représentations spatiales et la configuration des centres chiraux.", "stereo"],
        ["Effets inductifs et mésomères", "Visualisez la redistribution électronique dans une molécule.", "electrons"],
        ["Substitution et élimination", "Suivez les étapes d'un mécanisme de substitution ou d'élimination.", "reaction"],
        ["Addition et transformations des alcènes", "Observez l'approche des réactifs et la formation des produits.", "reaction"]
      ]
    },
    {
      name: "Géologie interne et externe",
      source: "Cours, axes et simulations géologiques",
      concepts: [
        ["Structure interne du globe et ondes sismiques", "Explorez les enveloppes terrestres et la propagation des ondes.", "earth"],
        ["Tectonique des plaques", "Comparez divergence, convergence, subduction et coulissage.", "tectonics"],
        ["Cycle des roches", "Suivez les transformations magmatiques, sédimentaires et métamorphiques.", "rock"],
        ["Érosion, sédimentation et stratigraphie", "Observez le transport, le dépôt et la succession des couches.", "strata"],
        ["Datation relative et radiochronologie", "Visualisez superposition des strates et décroissance radioactive.", "decay"]
      ]
    },
    {
      name: "Biostatistique",
      source: "Cours, TD/examens de 100 exercices corrigés et quiz",
      concepts: [
        ["Population, échantillon et variables", "Distinguez individus, échantillon et types de variables statistiques.", "statistics"],
        ["Séries, fréquences et représentations", "Construisez une distribution et lisez ses fréquences.", "distribution"],
        ["Moyenne, médiane, variance et écart-type", "Comparez les indicateurs de position et de dispersion.", "statistics"],
        ["Probabilités et loi binomiale", "Visualisez les événements et les probabilités d'une expérience répétée.", "probability"],
        ["Loi normale et intervalle de confiance", "Explorez la distribution normale et la zone de confiance.", "normal"],
        ["Tableaux de contingence et association", "Comparez deux variables qualitatives dans un tableau croisé.", "distribution"],
        ["Corrélation et régression linéaire", "Explorez la relation entre deux séries et la droite d'ajustement.", "statistics"],
        ["Tests statistiques et interprétation", "Comparez un résultat observé à une hypothèse statistique.", "hypothesis"]
      ]
    },
    {
      name: "Informatique pour la biologie",
      source: "Cours, TD Python, examens et quiz de bio-informatique",
      concepts: [
        ["Algorithmes et séquences d'instructions", "Suivez l'exécution pas à pas d'un traitement biologique.", "algorithm"],
        ["Bases de données biologiques", "Parcourez une recherche et l'organisation d'entrées de séquences.", "database"],
        ["Analyse et alignement de séquences", "Comparez deux séquences et repérez les correspondances.", "alignment"],
        ["Traitement des données biologiques avec Python", "Visualisez l'import, le traitement et la représentation d'une série de données.", "data"]
      ]
    },
    {
      name: "Travaux pratiques — Microscopie cellulaire",
      source: "TP 1 et TP 2 : microscope optique, cellules végétales, animales, fongiques et bactériennes",
      concepts: [
        ["Anatomie et trajet lumineux du microscope", "Suivez les cinq étapes du trajet de la lumière dans l'instrument.", "microscope"],
        ["Grossissement, champ et résolution", "Comparez les échelles et le pouvoir de résolution optique.", "resolution"],
        ["Préparation d'une lame et observation cellulaire", "Explorez l'échantillon, la mise au point et l'image observée.", "cell"],
        ["Cellules d'oignon, épithélium, levure et bactéries", "Comparez les formes et structures observables des quatre préparations.", "microbe"],
        ["Dessin d'observation", "Repérez le champ, les proportions et les règles de légendage scientifique.", "microscope"]
      ]
    },
    {
      name: "Travaux pratiques — Calorimétrie",
      source: "TP Thermodynamique : méthode des mélanges et capacité calorifique",
      concepts: [
        ["Calorimètre et méthode des mélanges", "Observez l'échange d'énergie entre l'eau chaude, froide et le calorimètre.", "calorimetry"],
        ["Équilibre thermique", "Suivez l'évolution des températures vers une température commune.", "thermal"],
        ["Effet Joule et puissance dissipée", "Visualisez l'échauffement par dissipation électrique.", "joule"]
      ]
    }
  ];

  const grid = document.getElementById("viz-grid");
  const filters = document.getElementById("viz-filters");
  const search = document.getElementById("viz-search-input");
  const status = document.getElementById("viz-results-status");
  const empty = document.getElementById("viz-empty");
  let selectedBranch = "all";
  let searchTerm = "";
  let cardSequence = 0;
  let activeStop = null;

  function normalize(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLocaleLowerCase("fr")
      .trim();
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function getConcepts() {
    return branches.flatMap((branch) => branch.concepts.map((concept, index) => ({
      branch: branch.name,
      source: branch.source,
      title: concept[0],
      description: concept[1],
      scene: concept[2],
      video: concept[3] || (index === 0 ? branch.video || "" : "")
    })));
  }

  const concepts = getConcepts();

  function makeFilters() {
    const buttons = [
      { id: "all", label: "Toutes les branches" },
      ...branches.map((branch, index) => ({ id: String(index), label: branch.name }))
    ];
    filters.innerHTML = buttons.map((button) => `
      <button class="viz-filter" type="button" data-branch="${button.id}" aria-pressed="${button.id === "all"}">
        ${escapeHtml(button.label)}
      </button>
    `).join("");
    filters.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-branch]");
      if (!button) return;
      selectedBranch = button.dataset.branch;
      filters.querySelectorAll(".viz-filter").forEach((item) => {
        item.setAttribute("aria-pressed", String(item === button));
      });
      renderCards();
    });
  }

  function visibleConcepts() {
    return concepts.filter((concept) => {
      const branchIndex = branches.findIndex((branch) => branch.name === concept.branch);
      const branchMatches = selectedBranch === "all" || String(branchIndex) === selectedBranch;
      const haystack = normalize(`${concept.branch} ${concept.title} ${concept.description} ${concept.source}`);
      return branchMatches && (!searchTerm || haystack.includes(searchTerm));
    });
  }

  function cardMarkup(concept) {
    const id = `viz-${++cardSequence}`;
    const video = concept.video ? `
      <video class="viz-video" controls preload="none" playsinline aria-label="Vidéo liée à ${escapeHtml(concept.branch)}">
        <source src="${escapeHtml(concept.video)}" type="video/mp4">
        Votre navigateur ne peut pas lire cette vidéo.
      </video>
    ` : "";
    return `
      <article class="viz-card" data-scene="${escapeHtml(concept.scene)}">
        <header class="viz-card-head">
          <span class="viz-branch-label">${escapeHtml(concept.branch)}</span>
          <h3>${escapeHtml(concept.title)}</h3>
          <p class="viz-card-description">${escapeHtml(concept.description)}</p>
        </header>
        <div class="viz-canvas-wrap">
          <canvas id="${id}" width="640" height="360" role="img" aria-label="Animation : ${escapeHtml(concept.title)}"></canvas>
          <span class="viz-canvas-caption">Simulation pédagogique animée</span>
        </div>
        ${video}
        <div class="viz-card-controls" role="group" aria-label="Contrôles de simulation">
          <button class="viz-control" type="button" data-action="play">▶ Lecture</button>
          <button class="viz-control" type="button" data-action="pause">⏸ Pause</button>
          <button class="viz-control" type="button" data-action="replay">↻ Rejouer</button>
        </div>
        <p class="viz-card-source">Contenus associés : ${escapeHtml(concept.source)}</p>
      </article>
    `;
  }

  function renderCards() {
    if (activeStop) {
      activeStop();
      activeStop = null;
    }
    const visible = visibleConcepts();
    cardSequence = 0;
    grid.innerHTML = visible.map(cardMarkup).join("");
    status.textContent = `${visible.length} thème${visible.length === 1 ? "" : "s"} affiché${visible.length === 1 ? "" : "s"} sur ${concepts.length} simulations.`;
    empty.hidden = visible.length > 0;
    grid.hidden = visible.length === 0;
    grid.querySelectorAll(".viz-card").forEach(initializeSimulation);
  }

  function circle(ctx, x, y, radius, color, label) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    if (label) {
      ctx.fillStyle = "#e2e8f0";
      ctx.font = "12px Roboto, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(label, x, y + 4);
    }
  }

  function line(ctx, x1, y1, x2, y2, color, width) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = width || 2;
    ctx.stroke();
  }

  function drawScene(ctx, type, time, width, height) {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#07101f";
    ctx.fillRect(0, 0, width, height);
    const midX = width / 2;
    const midY = height / 2;
    const drift = time * 0.7;
    const cyan = "#22d3ee";
    const teal = "#2dd4bf";
    const pink = "#f472b6";
    const amber = "#fbbf24";
    const green = "#4ade80";
    ctx.lineCap = "round";

    switch (type) {
      case "cell":
      case "organelle":
      case "mitosis": {
        ctx.beginPath();
        ctx.ellipse(midX, midY, 170, 82, 0, 0, Math.PI * 2);
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 5;
        ctx.stroke();
        circle(ctx, midX - 28, midY, 29, "rgba(99,102,241,.75)", "Noyau");
        circle(ctx, midX + 75, midY - 28, 17, "rgba(248,113,113,.75)", "RE");
        circle(ctx, midX + 83, midY + 36, 15, "rgba(250,204,21,.7)", "ATP");
        for (let i = 0; i < 9; i++) {
          const angle = drift + i * Math.PI * 2 / 9;
          circle(ctx, midX + Math.cos(angle) * 128, midY + Math.sin(angle) * 48, 4, cyan);
        }
        if (type === "mitosis") {
          line(ctx, midX - 15, midY - 22, midX - 5, midY + 22, amber, 4);
          line(ctx, midX + 3, midY - 22, midX + 13, midY + 22, amber, 4);
          line(ctx, midX - 70, midY, midX + 70, midY, "rgba(248,250,252,.4)", 1);
        }
        break;
      }
      case "ecosystem":
      case "interactions": {
        const nodes = [
          [midX - 115, midY, "Producteur"], [midX, midY - 55, "Herbivore"],
          [midX + 115, midY, "Prédateur"], [midX, midY + 68, "Décomposeur"]
        ];
        nodes.forEach((node, i) => {
          const next = nodes[(i + 1) % nodes.length];
          line(ctx, node[0], node[1], next[0], next[1], "rgba(45,212,191,.48)", 2);
          circle(ctx, node[0], node[1], 23, [green, amber, pink, teal][i], String(i + 1));
          ctx.fillStyle = "#cbd5e1";
          ctx.font = "11px Roboto, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(node[2], node[0], node[1] + 39);
        });
        if (type === "interactions") {
          circle(ctx, midX - 24, midY, 8, cyan);
          circle(ctx, midX + 24, midY, 8, pink);
          line(ctx, midX - 15, midY, midX + 15, midY, amber, 3);
        }
        break;
      }
      case "membrane":
      case "osmosis": {
        for (let row = 0; row < 2; row++) {
          for (let i = 0; i < 13; i++) {
            const x = 70 + i * 42;
            const y = midY + (row ? 20 : -20);
            circle(ctx, x, y, 7, row ? "#60a5fa" : teal);
            line(ctx, x, y + (row ? -5 : 5), x + 3, y + (row ? -18 : 18), "#64748b", 3);
          }
        }
        for (let i = 0; i < 7; i++) {
          const x = 92 + ((i * 93 + drift * 35) % (width - 150));
          const y = i % 2 ? midY - 65 : midY + 65;
          circle(ctx, x, y, 5, i % 2 ? amber : cyan, i % 2 ? "Na⁺" : "H₂O");
          line(ctx, x, y + 8, x, y + (i % 2 ? 32 : -32), "rgba(34,211,238,.5)", 1);
        }
        break;
      }
      case "microbe":
      case "bacteria":
      case "gram": {
        ctx.save();
        ctx.translate(midX, midY);
        ctx.rotate(Math.sin(drift) * 0.12);
        ctx.beginPath();
        ctx.ellipse(0, 0, 100, 46, 0, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(45,212,191,.18)";
        ctx.fill();
        ctx.strokeStyle = type === "gram" ? "#a78bfa" : teal;
        ctx.lineWidth = 5;
        ctx.stroke();
        for (let i = 0; i < 6; i++) circle(ctx, -55 + i * 22, Math.sin(drift + i) * 15, 5, i % 2 ? amber : cyan);
        line(ctx, 95, 0, 135, Math.sin(drift) * 22, cyan, 3);
        ctx.restore();
        break;
      }
      case "virus": {
        circle(ctx, midX, midY, 48, "rgba(244,114,182,.24)");
        ctx.beginPath();
        ctx.arc(midX, midY, 48, 0, Math.PI * 2);
        ctx.strokeStyle = pink;
        ctx.lineWidth = 4;
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
          const angle = i * Math.PI / 6;
          line(ctx, midX + Math.cos(angle) * 47, midY + Math.sin(angle) * 47, midX + Math.cos(angle) * 67, midY + Math.sin(angle) * 67, pink, 3);
        }
        line(ctx, midX - 10, midY - 5, midX + 10, midY + 5, amber, 3);
        line(ctx, midX - 10, midY + 5, midX + 10, midY - 5, amber, 3);
        for (let i = 0; i < 4; i++) {
          const x = 70 + ((i * 147 + drift * 35) % (width - 140));
          circle(ctx, x, 35 + (i % 2) * 26, 5, cyan);
        }
        break;
      }
      case "dna": {
        ctx.beginPath();
        for (let i = 0; i <= 80; i++) {
          const x = 70 + i * (width - 140) / 80;
          const y = midY + Math.sin(i * 0.22 + drift) * 55;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = cyan;
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.beginPath();
        for (let i = 0; i <= 80; i++) {
          const x = 70 + i * (width - 140) / 80;
          const y = midY - Math.sin(i * 0.22 + drift) * 55;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = pink;
        ctx.lineWidth = 3;
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
          const x = 75 + i * (width - 150) / 8;
          const offset = Math.sin(i * 1.75 + drift) * 52;
          line(ctx, x, midY + offset, x, midY - offset, "rgba(251,191,36,.65)", 2);
          circle(ctx, x, midY + offset, 3, cyan);
          circle(ctx, x, midY - offset, 3, pink);
        }
        break;
      }
      case "atom":
      case "orbitals":
      case "ionic":
      case "transition":
      case "electrons": {
        circle(ctx, midX, midY, 23, "rgba(251,191,36,.85)", "p⁺");
        for (let i = 0; i < 3; i++) {
          const angle = drift + i * Math.PI / 3;
          ctx.beginPath();
          ctx.ellipse(midX, midY, 72 + i * 27, 24 + i * 11, angle, 0, Math.PI * 2);
          ctx.strokeStyle = ["#22d3ee", "#a78bfa", "#34d399"][i];
          ctx.lineWidth = 1.5;
          ctx.stroke();
          circle(ctx, midX + Math.cos(drift * (i % 2 ? -1 : 1) + i) * (72 + i * 27), midY + Math.sin(drift * (i % 2 ? -1 : 1) + i) * (24 + i * 11), 6, cyan, "e⁻");
        }
        break;
      }
      case "molecule":
      case "stereo":
      case "sugar":
      case "protein": {
        const points = [
          [midX - 95, midY + 10], [midX - 45, midY - 35], [midX + 10, midY + 5],
          [midX + 62, midY - 40], [midX + 112, midY + 8], [midX + 8, midY + 60]
        ];
        for (let i = 0; i < points.length - 1; i++) line(ctx, points[i][0], points[i][1], points[i + 1][0], points[i + 1][1], "#94a3b8", 4);
        line(ctx, points[2][0], points[2][1], points[5][0], points[5][1], "#94a3b8", 4);
        points.forEach((point, index) => circle(ctx, point[0], point[1], 17, [cyan, pink, amber, green, "#a78bfa", teal][index], ["C", "O", "C", "N", "O", "C"][index]));
        if (type === "protein") {
          ctx.beginPath();
          for (let i = 0; i < 100; i++) {
            const x = 60 + i * (width - 120) / 99;
            const y = midY + Math.sin(i * 0.19 + drift) * (25 + 12 * Math.sin(i * 0.045));
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = "rgba(244,114,182,.55)";
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        break;
      }
      case "growth":
      case "population":
      case "distribution":
      case "statistics":
      case "probability":
      case "normal":
      case "hypothesis":
      case "data": {
        line(ctx, 55, height - 35, width - 25, height - 35, "#64748b", 1);
        line(ctx, 55, height - 35, 55, 20, "#64748b", 1);
        ctx.beginPath();
        for (let i = 0; i <= 100; i++) {
          const x = 58 + i * (width - 90) / 100;
          let value;
          if (type === "normal" || type === "distribution") value = Math.exp(-Math.pow((i - 50) / 19, 2) / 2);
          else if (type === "statistics" || type === "hypothesis") value = 0.45 + 0.12 * Math.sin(i * 0.27 + drift) + 0.07 * Math.cos(i * 0.13);
          else value = 1 / (1 + Math.exp(-(i - 50 + 10 * Math.sin(drift)) / 9));
          const y = height - 38 - value * (height - 75);
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = cyan;
        ctx.lineWidth = 3;
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
          const x = 75 + i * 42;
          const y = height - 45 - ((i * 37 + 19) % 120);
          circle(ctx, x, y, 3, i % 2 ? pink : amber);
        }
        break;
      }
      case "cycle":
      case "carnot":
      case "energy":
      case "metabolism":
      case "trophic":
      case "pathway":
      case "algorithm":
      case "database": {
        const labels = type === "carnot"
          ? ["Isotherme", "Adiabatique", "Isotherme", "Adiabatique"]
          : type === "trophic" ? ["Soleil", "Producteur", "Consommateur", "Décomposeur"]
            : type === "metabolism" || type === "pathway" ? ["Substrat", "Intermédiaire", "Énergie", "Produit"]
              : ["Étape 1", "Étape 2", "Étape 3", "Étape 4"];
        const radius = 74;
        for (let i = 0; i < 4; i++) {
          const angle = drift * 0.35 + i * Math.PI / 2 - Math.PI / 2;
          const x = midX + Math.cos(angle) * radius;
          const y = midY + Math.sin(angle) * radius;
          circle(ctx, x, y, 24, [cyan, teal, amber, pink][i], String(i + 1));
          ctx.fillStyle = "#cbd5e1";
          ctx.font = "11px Roboto, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(labels[i], x, y + 39);
          const nextAngle = drift * 0.35 + (i + 1) * Math.PI / 2 - Math.PI / 2;
          line(ctx, x, y, midX + Math.cos(nextAngle) * (radius - 28), midY + Math.sin(nextAngle) * (radius - 28), "rgba(148,163,184,.65)", 2);
        }
        break;
      }
      case "thermal":
      case "gas":
      case "calorimetry":
      case "joule": {
        ctx.strokeStyle = "rgba(56,189,248,.65)";
        ctx.lineWidth = 2;
        ctx.strokeRect(midX - 150, midY - 75, 300, 150);
        for (let i = 0; i < 20; i++) {
          const x = midX - 138 + ((i * 73 + Math.cos(drift + i) * 23) % 276);
          const y = midY - 62 + ((i * 47 + Math.sin(drift * 1.3 + i) * 20) % 124);
          circle(ctx, x, y, 4 + (i % 3), i % 2 ? cyan : pink);
        }
        line(ctx, midX - 130, midY + 93, midX + 130, midY + 93, "rgba(251,191,36,.7)", 3);
        ctx.fillStyle = "#cbd5e1";
        ctx.font = "12px Roboto, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(type === "calorimetry" ? "Q échangée → équilibre thermique" : "Agitation moléculaire", midX, 22);
        break;
      }
      case "motion":
      case "coordinates":
      case "forces":
      case "pendulum": {
        line(ctx, 60, midY + 65, width - 40, midY + 65, "#64748b", 1);
        if (type === "pendulum") {
          const angle = 0.7 * Math.sin(drift);
          const x = midX + Math.sin(angle) * 95;
          const y = midY - 15 + Math.cos(angle) * 95;
          line(ctx, midX, midY - 15, x, y, "#cbd5e1", 3);
          circle(ctx, midX, midY - 15, 5, "#e2e8f0");
          circle(ctx, x, y, 18, amber);
          line(ctx, x, y, x, y - 45, pink, 2);
        } else {
          const x = 80 + ((drift * 45) % (width - 160));
          const y = midY + 35 * Math.sin((x / width) * Math.PI * 2);
          circle(ctx, x, y, 13, cyan);
          line(ctx, x, y, x + 42, y - 28, pink, 3);
          line(ctx, x, y, x, y + 42, amber, 3);
        }
        break;
      }
      case "tectonics":
      case "earth":
      case "rock":
      case "strata":
      case "decay": {
        for (let i = 0; i < 5; i++) {
          const y = midY - 75 + i * 34;
          line(ctx, 50, y, width - 50, y + (type === "tectonics" ? Math.sin(drift + i) * 16 : 0), ["#fbbf24", "#f97316", "#a78bfa", "#64748b", "#22d3ee"][i], 17);
        }
        if (type === "tectonics") {
          line(ctx, midX - 12, 35, midX - 40 + Math.sin(drift) * 12, 100, pink, 4);
          line(ctx, midX + 12, 35, midX + 40 + Math.sin(drift) * 12, 100, pink, 4);
        } else if (type === "earth") {
          circle(ctx, midX, midY, 34, "#f97316", "Noyau");
        } else {
          for (let i = 0; i < 7; i++) circle(ctx, 90 + i * 72, midY - 55 + ((drift * 15 + i * 29) % 120), 4, cyan);
        }
        break;
      }
      case "chromatography":
      case "electrophoresis":
      case "dilution": {
        line(ctx, 70, 35, 70, height - 30, "#94a3b8", 2);
        line(ctx, 70, height - 30, width - 60, height - 30, "#94a3b8", 2);
        line(ctx, 75, midY + 40, width - 65, midY + 40, "rgba(148,163,184,.5)", 1);
        for (let i = 0; i < 8; i++) {
          const x = 90 + i * 61;
          const y = 55 + ((i * 39 + drift * (i % 2 ? 12 : 22)) % (height - 115));
          circle(ctx, x, y, 6, [cyan, pink, amber, green][i % 4]);
        }
        break;
      }
      case "enzyme":
      case "reaction":
      case "ionic":
      case "interactions": {
        ctx.beginPath();
        ctx.arc(midX - 25, midY, 58, 0.2, Math.PI * 1.8);
        ctx.strokeStyle = teal;
        ctx.lineWidth = 18;
        ctx.stroke();
        const progress = (Math.sin(drift) + 1) / 2;
        const x = 70 + progress * (width - 140);
        circle(ctx, x, midY, 13, amber, type === "enzyme" ? "S" : "+");
        if (type === "reaction") {
          circle(ctx, x + 32, midY - 17, 9, cyan);
          circle(ctx, x + 32, midY + 17, 9, pink);
        }
        break;
      }
      case "spectrum":
      case "resolution":
      case "microscope": {
        if (type === "microscope") {
          line(ctx, midX - 70, 45, midX - 10, 105, "#cbd5e1", 15);
          line(ctx, midX - 10, 105, midX + 5, 175, "#94a3b8", 10);
          line(ctx, midX - 100, 176, midX + 80, 176, cyan, 5);
          line(ctx, midX + 5, 175, midX + 85, 205, "#94a3b8", 9);
          line(ctx, midX + 85, 205, midX + 105, 205, "#94a3b8", 9);
          circle(ctx, midX - 18, 102, 9, amber);
          line(ctx, midX - 18, 115, midX + 10, 170, "rgba(251,191,36,.55)", 2);
          line(ctx, midX - 18, 115, midX - 5, 170, "rgba(251,191,36,.55)", 2);
        } else {
          for (let i = 0; i < 7; i++) {
            const x = 95 + i * 68;
            const pulse = (Math.sin(drift * 1.6 + i) + 1) * 0.5;
            line(ctx, x, 45, x, 205, ["#ef4444", "#f97316", "#facc15", "#4ade80", "#22d3ee", "#3b82f6", "#a855f7"][i], 2 + pulse * 8);
          }
          line(ctx, 65, 208, width - 55, 208, "#64748b", 1);
        }
        break;
      }
      case "alignment":
      case "sequence":
      default: {
        for (let i = 0; i < 8; i++) {
          const x = 55 + i * (width - 110) / 7;
          const y = midY + Math.sin(drift + i * 0.8) * 45;
          if (i) {
            const px = 55 + (i - 1) * (width - 110) / 7;
            const py = midY + Math.sin(drift + (i - 1) * 0.8) * 45;
            line(ctx, px, py, x, y, "rgba(56,189,248,.55)", 2);
          }
          circle(ctx, x, y, 11, [cyan, teal, amber, pink][i % 4], type === "alignment" || type === "sequence" ? ["A", "T", "G", "C"][i % 4] : "");
        }
        break;
      }
    }

    ctx.fillStyle = "rgba(148,163,184,.82)";
    ctx.font = "11px Roboto, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(`t = ${time.toFixed(1)} s`, 12, height - 10);
  }

  function initializeSimulation(card) {
    const canvas = card.querySelector("canvas");
    const context = canvas && canvas.getContext("2d");
    if (!canvas || !context) return;
    const type = card.dataset.scene;
    let time = 0;
    let animationFrame = 0;
    let previousStamp = 0;
    let playing = false;

    function paint(stamp) {
      if (!playing) return;
      if (previousStamp) time += Math.min((stamp - previousStamp) / 1000, 0.05);
      previousStamp = stamp;
      drawScene(context, type, time, canvas.width, canvas.height);
      animationFrame = window.requestAnimationFrame(paint);
    }

    function stop() {
      playing = false;
      previousStamp = 0;
      window.cancelAnimationFrame(animationFrame);
    }

    drawScene(context, type, time, canvas.width, canvas.height);
    card.querySelectorAll("[data-action]").forEach((button) => {
      button.addEventListener("click", () => {
        if (button.dataset.action === "play") {
          if (!playing) {
            if (activeStop && activeStop !== stop) activeStop();
            activeStop = stop;
            playing = true;
            previousStamp = 0;
            animationFrame = window.requestAnimationFrame(paint);
          }
        } else if (button.dataset.action === "pause") {
          stop();
          if (activeStop === stop) activeStop = null;
        } else {
          stop();
          time = 0;
          previousStamp = 0;
          drawScene(context, type, time, canvas.width, canvas.height);
          activeStop = stop;
          playing = true;
          animationFrame = window.requestAnimationFrame(paint);
        }
      });
    });

    const video = card.querySelector("video");
    if (video) {
      video.addEventListener("error", () => {
        video.hidden = true;
      }, { once: true });
    }
  }

  window.addEventListener("pagehide", () => {
    if (activeStop) activeStop();
  }, { once: true });

  document.getElementById("viz-branch-count").textContent = `${branches.length} branches`;
  document.getElementById("viz-concept-count").textContent = `${concepts.length} simulations`;
  search.addEventListener("input", () => {
    searchTerm = normalize(search.value);
    renderCards();
  });
  makeFilters();
  renderCards();
}());
