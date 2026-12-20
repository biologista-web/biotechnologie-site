// benahmed-ai.js
// Assistant IA "Benahmed AI" conçu par Biologiste Omar Benahmed
// Répond directement à partir des "branches" de la plateforme (sans dépendre du proxy)

(function () {
  const STYLE_ID = "benahmed-ai-platform-styles";
  const MODAL_ID = "benahmedAiPlatformModal";
  const FOLLOW_UP_TERMS = new Set([
    "definition", "definir", "explique", "expliquer", "detail", "details",
    "resume", "resumer", "exemple", "exemples", "formule", "calcul",
    "methode", "developpe", "precise", "pourquoi", "comment"
  ]);
  const GENERIC_QUERY_TERMS = new Set([
    "cours", "td", "quiz", "examen", "exercices", "simulation", "branche",
    "plateforme", "contenu", "contenus", "site", "disponible", "disponibles",
    "information", "informations", "definition", "definir", "explique",
    "expliquer", "detail", "details", "resume", "resumer", "exemple",
    "exemples", "formule", "calcul", "methode", "donne", "donner"
  ]);
  let lastConversationTopic = "";
  let selectedBranch = "__auto__";
  let platformIndexPromise = null;

  const KNOWLEDGE_REFERENCES = {
    libretexts: "https://bio.libretexts.org/Bookshelves/Cell_and_Molecular_Biology/Basic_Cell_and_Molecular_Biology_(Bergtrom)",
    libretextsDna: "https://bio.libretexts.org/Bookshelves/Cell_and_Molecular_Biology/Basic_Cell_and_Molecular_Biology_(Bergtrom)/15%3A_DNA_Technologies",
    libretextsPcr: "https://bio.libretexts.org/Bookshelves/Cell_and_Molecular_Biology/Basic_Cell_and_Molecular_Biology_(Bergtrom)/15%3A_DNA_Technologies/15.05%3A_The_Polymerase_Chain_Reaction_(PCR)",
    libretextsCellCycle: "https://bio.libretexts.org/Bookshelves/Cell_and_Molecular_Biology/Basic_Cell_and_Molecular_Biology_(Bergtrom)/19%3A_Cell_Division_and_the_Cell_Cycle",
    biologyOnlineCell: "https://www.biologyonline.com/dictionary/cell",
    biologyOnlineMembrane: "https://www.biologyonline.com/dictionary/cell-membrane",
    biologyOnlineGene: "https://www.biologyonline.com/dictionary/gene",
    biologyOnlineDna: "https://www.biologyonline.com/dictionary/deoxyribonucleic-acid",
    biologyOnlineAllele: "https://www.biologyonline.com/dictionary/allele",
    biologyOnlineEnzyme: "https://www.biologyonline.com/dictionary/enzyme",
    biologyOnlineMicrobiology: "https://www.biologyonline.com/dictionary/microbiology",
    biologyOnlineVirus: "https://www.biologyonline.com/dictionary/virus",
    biologyOnlineMendel: "https://www.biologyonline.com/articles/mendel-s-laws-definitions",
    umnTextbook: "https://open.umn.edu/opentextbooks/textbooks/cell-biology-genetics-and-biochemistry-for-preclinical-students"
  };
  const LOCAL_KNOWLEDGE_BASE = [
    {
      branch: "Biologie cellulaire",
      title: "Définition de la cellule",
      tags: ["cellule", "unité fondamentale", "structure", "fonction"],
      answer: "La cellule est l’unité structurale et fonctionnelle de base du vivant, capable d’assurer les fonctions nécessaires à son fonctionnement.",
      references: [KNOWLEDGE_REFERENCES.biologyOnlineCell, KNOWLEDGE_REFERENCES.libretexts, KNOWLEDGE_REFERENCES.umnTextbook]
    },
    {
      branch: "Biologie cellulaire",
      title: "Cellules procaryotes et eucaryotes",
      tags: ["procaryote", "eucaryote", "noyau", "bactérie", "comparaison"],
      answer: "Une cellule eucaryote possède un noyau délimité par une enveloppe et des organites membranaires, tandis qu’une cellule procaryote n’a pas de noyau et porte généralement son ADN dans une région du cytoplasme.",
      references: [KNOWLEDGE_REFERENCES.biologyOnlineCell, KNOWLEDGE_REFERENCES.libretexts, KNOWLEDGE_REFERENCES.umnTextbook]
    },
    {
      branch: "Biologie cellulaire",
      title: "Rôle de la membrane plasmique",
      tags: ["membrane", "plasmique", "phospholipides", "transport", "perméabilité"],
      answer: "La membrane plasmique sépare le contenu cellulaire du milieu extérieur et contrôle sélectivement les échanges grâce à une bicouche lipidique contenant notamment des protéines.",
      references: [KNOWLEDGE_REFERENCES.biologyOnlineMembrane, KNOWLEDGE_REFERENCES.libretexts, KNOWLEDGE_REFERENCES.umnTextbook]
    },
    {
      branch: "Biologie cellulaire",
      title: "Transport passif et transport actif",
      tags: ["transport", "diffusion", "passif", "actif", "gradient", "membrane"],
      answer: "Le transport passif déplace des substances sans dépense directe d’énergie, généralement selon leur gradient, alors que le transport actif utilise de l’énergie pour déplacer certaines substances à contre-gradient.",
      references: [KNOWLEDGE_REFERENCES.biologyOnlineMembrane, KNOWLEDGE_REFERENCES.libretexts]
    },
    {
      branch: "Génétique",
      title: "Définition d’un gène",
      tags: ["gène", "adn", "information génétique", "expression"],
      answer: "Un gène est une séquence d’ADN qui contribue à la production d’un ARN fonctionnel ou, dans de nombreux cas, d’une protéine.",
      references: [KNOWLEDGE_REFERENCES.biologyOnlineGene, KNOWLEDGE_REFERENCES.biologyOnlineDna, KNOWLEDGE_REFERENCES.libretextsDna, KNOWLEDGE_REFERENCES.umnTextbook]
    },
    {
      branch: "Génétique",
      title: "Définition d’un allèle",
      tags: ["allèle", "variant", "gène", "locus", "génétique"],
      answer: "Un allèle est une version d’un même gène, située à un locus donné; des allèles différents peuvent porter des variantes de séquence.",
      references: [KNOWLEDGE_REFERENCES.biologyOnlineAllele, KNOWLEDGE_REFERENCES.umnTextbook]
    },
    {
      branch: "Génétique",
      title: "ADN et ARN : différences",
      tags: ["adn", "arn", "nucléotide", "uracile", "thymine", "comparaison"],
      answer: "L’ADN stocke l’information génétique et contient du désoxyribose avec la thymine, tandis que l’ARN contient du ribose et utilise l’uracile; les ARN remplissent plusieurs rôles, notamment dans l’expression des gènes.",
      references: [KNOWLEDGE_REFERENCES.biologyOnlineDna, KNOWLEDGE_REFERENCES.libretextsDna, KNOWLEDGE_REFERENCES.umnTextbook]
    },
    {
      branch: "Génétique",
      title: "Expression d’un gène",
      tags: ["expression", "transcription", "traduction", "arn", "protéine"],
      answer: "Pour un gène codant une protéine, l’information de l’ADN est d’abord transcrite en ARN, puis l’ARN messager est traduit par les ribosomes en une chaîne polypeptidique.",
      references: [KNOWLEDGE_REFERENCES.biologyOnlineGene, KNOWLEDGE_REFERENCES.libretextsDna, KNOWLEDGE_REFERENCES.umnTextbook]
    },
    {
      branch: "Génétique",
      title: "Lois de Mendel",
      tags: ["mendel", "ségrégation", "assortiment indépendant", "hérédité", "génétique"],
      answer: "La loi de ségrégation décrit la séparation des deux allèles d’un gène lors de la formation des gamètes; l’assortiment indépendant concerne des gènes non liés, dont les allèles se répartissent indépendamment.",
      references: [KNOWLEDGE_REFERENCES.biologyOnlineMendel, KNOWLEDGE_REFERENCES.umnTextbook]
    },
    {
      branch: "Microbiologie",
      title: "Définition de la microbiologie",
      tags: ["microbiologie", "micro-organisme", "bactérie", "champignon", "protozoaire"],
      answer: "La microbiologie étudie les micro-organismes et les agents biologiques microscopiques, ainsi que leurs activités et leurs relations avec leur environnement.",
      references: [KNOWLEDGE_REFERENCES.biologyOnlineMicrobiology, KNOWLEDGE_REFERENCES.umnTextbook]
    },
    {
      branch: "Microbiologie",
      title: "Virus et bactéries : différences",
      tags: ["virus", "bactérie", "cellule", "infection", "comparaison"],
      answer: "Une bactérie est une cellule procaryote capable de se multiplier par division, tandis qu’un virus est une entité acellulaire qui doit utiliser une cellule hôte pour produire de nouvelles particules virales.",
      references: [KNOWLEDGE_REFERENCES.biologyOnlineVirus, KNOWLEDGE_REFERENCES.biologyOnlineCell, KNOWLEDGE_REFERENCES.umnTextbook]
    },
    {
      branch: "Microbiologie",
      title: "Fermentation et respiration",
      tags: ["fermentation", "respiration", "atp", "métabolisme", "microbiologie"],
      answer: "La respiration utilise une chaîne de transport d’électrons pour produire de l’énergie, tandis que la fermentation réoxyde le NADH sans chaîne respiratoire et ne tire son ATP que de la phosphorylation au niveau du substrat.",
      references: ["Contenu de microbiologie de la plateforme", KNOWLEDGE_REFERENCES.umnTextbook]
    },
    {
      branch: "Biochimie",
      title: "Organisation de Biochimie en 5 axes",
      tags: ["biochimie", "5 axes", "cinq axes", "branches", "glucides", "acides aminés", "peptides", "protéines", "acides nucléiques"],
      answer: "La Biochimie est organisée en 5 axes : Glucides, Acides aminés, Peptides, Protéines et Acides nucléiques. Chaque axe propose les sous-sections Cours, TD, Examens et Quiz.",
      references: ["Navigation Biochimie de la plateforme"]
    },
    {
      branch: "Biochimie",
      title: "Axe de Biochimie : Glucides",
      tags: ["biochimie", "glucides", "oses", "osides", "glucose", "fructose", "glucide", "axe"],
      answer: "L’axe Glucides couvre les oses, les osides, les structures de Fischer et de Haworth, les propriétés chimiques et les exercices. Il possède des sections Cours, TD, Examens et Quiz; le cours complet et les ressources interactives préexistants sont conservés.",
      references: ["Cours de Biochimie — Glucides"]
    },
    {
      branch: "Biochimie",
      title: "Axe de Biochimie : Acides aminés",
      tags: ["biochimie", "acides aminés", "aminoacides", "pHi", "zwitterion", "fischer", "liaison peptidique", "sanger", "edman", "axe"],
      answer: "L’axe Acides aminés présente leur structure Cα, les codes à trois et une lettre, les classifications, la chiralité et les propriétés optiques, le calcul du pHi, les réactions chimiques, les liaisons peptidiques et le séquençage. Ses sections Cours, TD (10 exercices corrigés), Examens et Quiz sont dédiées.",
      references: ["Cours de Biochimie — Acides aminés"]
    },
    {
      branch: "Biochimie",
      title: "Axe de Biochimie : Peptides",
      tags: ["biochimie", "peptides", "liaison peptidique", "nomenclature", "trypsine", "chymotrypsine", "brcn", "séquençage", "axe"],
      answer: "L’axe Peptides traite la liaison peptidique, la nomenclature N-terminal vers C-terminal, les propriétés acido-basiques, l’hydrolyse, les coupures par trypsine, chymotrypsine et BrCN, ainsi que des TD, examens et quiz.",
      references: ["Cours de Biochimie — Peptides"]
    },
    {
      branch: "Biochimie",
      title: "Axe de Biochimie : Protéines",
      tags: ["biochimie", "protéines", "structure primaire", "structure secondaire", "tertiaire", "quaternaire", "repliement", "dénaturation", "purification", "dosage", "axe"],
      answer: "L’axe Protéines couvre les niveaux de structure primaire à quaternaire, le repliement, la dénaturation, la solubilité, la purification et le dosage (A280, Biuret, Bradford, Lowry), avec des cours, TD, examens et quiz.",
      references: ["Cours de Biochimie — Protéines"]
    },
    {
      branch: "Biochimie",
      title: "Axe de Biochimie : Acides nucléiques",
      tags: ["biochimie", "acides nucléiques", "adn", "arn", "nucléotides", "appariement", "absorbance", "température de fusion", "tm", "axe"],
      answer: "L’axe Acides nucléiques présente nucléosides et nucléotides, ADN et ARN, les appariements complémentaires, les liaisons phosphodiester, l’absorbance UV à 260 nm et la température de fusion Tm, avec des TD, examens et quiz.",
      references: ["Cours de Biochimie — Acides nucléiques"]
    },
    {
      branch: "Biochimie",
      title: "Définition d’une enzyme",
      tags: ["enzyme", "catalyse", "catalyseur", "réaction", "biochimie"],
      answer: "Une enzyme est un catalyseur biologique qui accélère une réaction en abaissant son énergie d’activation, sans être consommé au cours du bilan de la réaction.",
      references: [KNOWLEDGE_REFERENCES.biologyOnlineEnzyme, KNOWLEDGE_REFERENCES.libretexts, KNOWLEDGE_REFERENCES.umnTextbook]
    },
    {
      branch: "Biochimie",
      title: "Enzyme, substrat et site actif",
      tags: ["enzyme", "substrat", "site actif", "spécificité"],
      answer: "Le substrat est la molécule sur laquelle agit une enzyme; il se fixe au site actif, dont les propriétés permettent une reconnaissance et une catalyse adaptées.",
      references: [KNOWLEDGE_REFERENCES.biologyOnlineEnzyme, KNOWLEDGE_REFERENCES.libretexts, KNOWLEDGE_REFERENCES.umnTextbook]
    },
    {
      branch: "Biochimie",
      title: "Glycolyse",
      tags: ["glycolyse", "glucose", "pyruvate", "atp", "nadh"],
      answer: "La glycolyse est une voie du cytosol qui transforme une molécule de glucose en deux pyruvates et produit un bilan net de deux ATP et deux NADH.",
      references: ["Contenu de biologie cellulaire et microbiologie de la plateforme", KNOWLEDGE_REFERENCES.umnTextbook]
    },
    {
      branch: "Biochimie",
      title: "Rôle de l’ATP",
      tags: ["atp", "énergie", "adp", "phosphate", "biochimie"],
      answer: "L’ATP est une molécule qui transfère de l’énergie chimique entre des réactions cellulaires; son hydrolyse en ADP et phosphate peut être couplée à des processus nécessitant de l’énergie.",
      references: ["Contenu de microbiologie de la plateforme", KNOWLEDGE_REFERENCES.umnTextbook]
    },
    {
      branch: "Biotechnologie",
      title: "PCR : principe et usage",
      tags: ["pcr", "amplification", "adn", "amorces", "biotechnologie"],
      answer: "La PCR amplifie in vitro une région ciblée d’ADN à l’aide d’amorces et d’une ADN polymérase, en répétant des cycles de séparation des brins, d’hybridation des amorces et d’élongation.",
      references: [KNOWLEDGE_REFERENCES.libretextsPcr, KNOWLEDGE_REFERENCES.libretextsDna, KNOWLEDGE_REFERENCES.umnTextbook]
    },
    {
      branch: "Biotechnologie",
      title: "PCR et séquençage : différences",
      tags: ["pcr", "séquençage", "adn", "amplification", "comparaison"],
      answer: "La PCR augmente le nombre de copies d’une région d’ADN ciblée, tandis que le séquençage détermine l’ordre des nucléotides dans un fragment d’ADN.",
      references: [KNOWLEDGE_REFERENCES.libretextsDna, KNOWLEDGE_REFERENCES.libretextsPcr, KNOWLEDGE_REFERENCES.umnTextbook]
    },
    {
      branch: "Biotechnologie",
      title: "ADN complémentaire et bibliothèque génomique",
      tags: ["adnc", "bibliothèque", "génomique", "arn messager", "clonage"],
      answer: "Une bibliothèque d’ADN complémentaire est construite à partir des ARN exprimés dans un type cellulaire et un état donnés, tandis qu’une bibliothèque génomique représente des fragments de l’ADN génomique, y compris des régions non codantes.",
      references: [KNOWLEDGE_REFERENCES.libretextsDna, KNOWLEDGE_REFERENCES.umnTextbook]
    },
    {
      branch: "Biologie cellulaire",
      title: "Mitose et méiose : différences",
      tags: ["mitose", "méiose", "division cellulaire", "chromosome", "comparaison"],
      answer: "La mitose conserve généralement le nombre de chromosomes et produit deux cellules filles, tandis que la méiose comporte deux divisions successives et réduit de moitié le nombre de chromosomes pour former des cellules haploïdes.",
      references: [KNOWLEDGE_REFERENCES.libretextsCellCycle, "Contenu de biologie cellulaire de la plateforme", KNOWLEDGE_REFERENCES.umnTextbook]
    }
  ];

  const STOP_WORDS = new Set(
    ("a au aux avec ce ces dans de des du elle en et eux il je la le leur lui ma mais me meme mes moi mon ne nos notre nous on ou par pas pour qu que quel quelle quels quelles qui sa sans se ses son sur ta te tes toi ton tu un une vos votre vous est sont " +
      "comment pourquoi expliquer explique donne donner fais fait faire fonctionne sert trouver cherche recherche veux voudrais pouvez peut quoi qu quest cest svp stp the what how explain tell me is are a an and or to in on " +
      "ما ماذا كيف لماذا هل هو هي من في على الى عن مع هذا هذه تلك ذلك كان تكون اشرح اشرحلي اعطني اريد اريد ان ممكن")
      .split(/\s+/)
      .filter(Boolean)
  );
  const QUERY_SYNONYMS = {
    صيغة: ["formule"],
    صيغه: ["formule"],
    معادلة: ["formule", "equation"],
    معادله: ["formule", "equation"],
    قانون: ["formule", "loi"],
    التكبير: ["grossissement"],
    تكبير: ["grossissement"],
    الكلي: ["total"],
    كلي: ["total"],
    الاجمالي: ["total"],
    المجهر: ["microscope", "microscopie"],
    مجهر: ["microscope", "microscopie"],
    ميكروسكوب: ["microscope"],
    دقة: ["resolution"],
    دقه: ["resolution"],
    الخلية: ["cellule"],
    الخليه: ["cellule"],
    الخلايا: ["cellules"],
    احصاء: ["biostatistique", "statistique"],
    احصائية: ["biostatistique", "statistique"],
    احصائيه: ["biostatistique", "statistique"],
    تمارين: ["td", "exercices"],
    امتحان: ["examen"],
    امتحانات: ["examens"],
    اختبار: ["quiz", "examen"],
    محاكاة: ["simulation"],
    محاكاه: ["simulation"],
    فرع: ["branche"],
    فروع: ["branches"],
    درس: ["cours"],
    دروس: ["cours"],
    مقرر: ["cours"],
    حرارة: ["thermodynamique"],
    حراره: ["thermodynamique"],
    ميكانيك: ["mecanique"]
  };
  const RESOURCE_CACHE = new Map();
  const DOM_TEXT_SELECTOR =
    "h1,h2,h3,h4,p,li,td,th,blockquote,figcaption,summary,caption,a[href],button,[data-title],[data-content],[data-description],[data-topic],section,article,[role='region'],iframe[src],video[title],audio[title],[class*='formula'],[class*='equation'],[class*='course-content'],[class*='module-content']";
  const GLOBAL_DATA_NAME = /(branch|branche|course|cours|quiz|exam|td|simul|biolog|thermo|mecan|micro|gluc|cell|axis|data|content|lesson|module|tp|atom|analyse|analysis)/i;

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\u0600-\u06ff\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function cleanText(str) {
    return String(str || "").replace(/\s+/g, " ").trim();
  }

  function sourceKind(label) {
    const text = normalizeText(label);
    if (/\bquiz\b|\bqcm\b/.test(text)) return "Quiz";
    if (/\bexamen\b|\bexamens\b|\bannale\b/.test(text)) return "Examens";
    if (/\btd\b|travaux diriges|exercices diriges/.test(text)) return "TD";
    if (/\bsimulation\b|\bsimulateur\b/.test(text)) return "Simulation";
    if (/\btp\b|travaux pratiques/.test(text)) return "TP";
    if (/\bcours\b|\bcourse\b|lecon/.test(text)) return "Cours";
    if (/\bbranche\b|\bdiscipline\b/.test(text)) return "Branche";
    return "Section";
  }

  function makeSourceLabel(label, hint) {
    const cleanLabel = cleanText(label);
    if (!cleanLabel) return cleanText(hint) || "Contenu de la plateforme";
    if (/^(cours|td|examens?|quiz|simulation|tp|branche|section)\s*[:\-—]/i.test(cleanLabel)) {
      return cleanLabel;
    }
    return `${sourceKind(`${cleanLabel} ${hint || ""}`)} ${cleanLabel}`;
  }

  function elementText(el) {
    const chunks = [];
    if (el.textContent) chunks.push(el.textContent);
    ["data-title", "data-content", "data-description", "data-topic", "aria-label", "title"].forEach((name) => {
      const value = el.getAttribute && el.getAttribute(name);
      if (value) chunks.push(value);
    });
    return cleanText(chunks.join(" "));
  }

  function formulaElementText(el) {
    const markup = el.innerHTML
      .replace(/<sup\b[^>]*>([\s\S]*?)<\/sup>/gi, "^$1")
      .replace(/<sub\b[^>]*>([\s\S]*?)<\/sub>/gi, "_$1");
    const parsed = new DOMParser().parseFromString(markup, "text/html");
    return cleanText(parsed.body.textContent);
  }

  function getElementSource(el, baseSource) {
    const headings = [];
    const hints = [];
    let node = el;
    for (let depth = 0; node && depth < 8; depth += 1, node = node.parentElement) {
      if (node.id) hints.push(node.id);
      if (typeof node.className === "string" && node.className) hints.push(node.className);
      ["data-title", "data-course", "data-branch", "data-section", "aria-label"].forEach((name) => {
        const value = node.getAttribute && node.getAttribute(name);
        if (value) headings.push(cleanText(value));
      });

      if (node.matches && node.matches("h1,h2,h3,h4")) {
        headings.push(cleanText(node.textContent));
      } else if (
        node.matches &&
        (
          node.matches("section,article,[role='region'],[id],[data-course],[data-branch],[data-section]") ||
          /course|content|branch|module|quiz|(?:^|[-_])td(?:[-_]|$)|(?:^|[-_])tp(?:[-_]|$)/i.test(node.className || "")
        )
      ) {
        const heading = node.querySelector("h1,h2,h3,h4,[data-title]");
        if (heading) headings.push(cleanText(heading.textContent || heading.getAttribute("data-title")));
      }
    }

    const uniqueHeadings = Array.from(new Set(headings.filter(Boolean))).slice(0, 2);
    const label = uniqueHeadings.join(" — ") || baseSource || "Contenu de la plateforme";
    const baseSuffix = baseSource && !normalizeText(label).includes(normalizeText(baseSource))
      ? ` (${baseSource})`
      : "";
    const href = (el.matches && el.matches("a[href]") && el.getAttribute("href")) ||
      (el.querySelector && el.querySelector("a[href]") && el.querySelector("a[href]").getAttribute("href")) ||
      (el.matches && el.matches("iframe[src]") && el.getAttribute("src")) ||
      "";
    const id = el.id ? `#${el.id}` : "";
    return {
      source: `${makeSourceLabel(label, hints.join(" "))}${baseSuffix}`,
      href: href || id
    };
  }

  function addIndexEntry(entries, seen, text, source, href, kind, priority) {
    const clean = cleanText(text);
    if (!clean || clean.length < 18) return;
    const key = `${normalizeText(source)}|${normalizeText(clean).slice(0, 260)}`;
    if (seen.has(key)) return;
    seen.add(key);
    entries.push({
      title: clean.slice(0, 150),
      text: clean,
      source: source || "Contenu de la plateforme",
      href: href || "",
      kind: kind || "dom",
      priority: priority || 1
    });
  }

  function addChunkedEntry(entries, seen, text, source, href, kind, priority) {
    const clean = cleanText(text);
    if (clean.length <= 1100) {
      addIndexEntry(entries, seen, clean, source, href, kind, priority);
      return;
    }
    const parts = clean.match(/[^.!?؟؛]+[.!?؟؛]?/g) || [clean];
    let chunk = "";
    parts.forEach((part) => {
      const next = `${chunk} ${part}`.trim();
      if (next.length > 900 && chunk.length > 80) {
        addIndexEntry(entries, seen, chunk, source, href, kind, priority);
        chunk = part.trim();
      } else {
        chunk = next;
      }
    });
    addIndexEntry(entries, seen, chunk, source, href, kind, priority);
  }

  function extractDomEntries(root, baseSource, baseUrl, entries, seen) {
    if (!root || !root.querySelectorAll) return;
    const candidates = new Set(root.querySelectorAll(DOM_TEXT_SELECTOR));
    Array.from(root.querySelectorAll("*")).forEach((el) => {
      if (Array.from(el.attributes || []).some((attribute) => attribute.name.startsWith("data-"))) {
        candidates.add(el);
      }
    });
    Array.from(candidates).forEach((el) => {
      if (
        el.closest(`#${MODAL_ID}`) ||
        el.closest("script,style,noscript,template") ||
        el.classList.contains("bai-hero-btn")
      ) return;

      let text = elementText(el);
      if (el.matches("[class*='formula'],[class*='equation']")) {
        const formulaText = formulaElementText(el);
        const previousLabel = el.previousElementSibling && el.previousElementSibling.matches("p")
          ? elementText(el.previousElementSibling)
          : "";
        text = cleanText([previousLabel, formulaText].filter(Boolean).join(" "));
      }
      if (el.matches("section,article,[role='region']") && text.length > 2600) return;
      const context = getElementSource(el, baseSource);
      let href = context.href;
      if (href && baseUrl && !href.startsWith("#")) {
        try {
          href = new URL(href, baseUrl).href;
        } catch (error) {
          href = context.href;
        }
      }
      const source = context.source;
      const kind = el.matches("h1,h2,h3,h4") ? "heading"
        : el.matches("a[href]") ? "link"
          : el.matches("button") ? "control"
            : el.matches("iframe[src]") ? "iframe"
                : el.matches("[class*='formula'],[class*='equation']") ? "formula"
                  : "dom";
      addChunkedEntry(entries, seen, text, source, href, kind, 2);

      Array.from(el.attributes || []).forEach((attribute) => {
        if (!attribute.name.startsWith("data-") || attribute.value.length < 18) return;
        addChunkedEntry(
          entries,
          seen,
          `${attribute.name.replace(/^data-/, "")}: ${attribute.value}`,
          source,
          href,
          "data",
          2
        );
      });

      if (el.matches("iframe[src]")) {
        try {
          if (el.contentDocument && el.contentDocument.body) {
            extractDomEntries(el.contentDocument, source, el.src, entries, seen);
          }
        } catch (error) {
          addIndexEntry(entries, seen, `Document intégré non accessible depuis cette page : ${el.title || el.src}`, source, el.src, "iframe", 1);
        }
      }
    });
  }

  function extractWindowData(entries, seen) {
    const ignored = new Set([
      "window", "self", "top", "parent", "frames", "document", "location", "history",
      "navigator", "localStorage", "sessionStorage", "customElements", "performance",
      "console", "crypto", "indexedDB", "caches", "visualViewport"
    ]);
    const roots = Object.keys(window).filter((key) => GLOBAL_DATA_NAME.test(key) && !ignored.has(key));
    const visited = new WeakSet();
    let visitedCount = 0;

    function walk(value, path, depth) {
      if (visitedCount > 1600 || depth > 5 || value == null) return;
      if (typeof value === "string") {
        if (value.length >= 28) {
          addChunkedEntry(entries, seen, value, `Données JavaScript : ${path}`, "", "global", 1.5);
        }
        return;
      }
      if (typeof value !== "object" || value.nodeType || value === window) return;
      const prototype = Object.getPrototypeOf(value);
      if (!Array.isArray(value) && prototype !== Object.prototype && prototype !== null) return;
      if (visited.has(value)) return;
      visited.add(value);
      visitedCount += 1;
      Object.keys(value).slice(0, 100).forEach((key) => {
        let child;
        try {
          child = value[key];
        } catch (error) {
          return;
        }
        walk(child, `${path}.${key}`, depth + 1);
      });
    }

    roots.forEach((key) => {
      let value;
      try {
        value = window[key];
      } catch (error) {
        return;
      }
      walk(value, key, 0);
    });
  }

  function sameOriginUrl(value, baseUrl) {
    try {
      const url = new URL(value, baseUrl);
      if (url.origin !== new URL(baseUrl).origin || url.hash && !url.pathname.match(/\.(html?|js)$/i)) return "";
      url.hash = "";
      return url.href;
    } catch (error) {
      return "";
    }
  }

  function collectResourceUrls() {
    const base = document.baseURI;
    const urls = new Set();
    Array.from(document.querySelectorAll("script[src],iframe[src],a[href]")).forEach((el) => {
      const value = el.getAttribute("src") || el.getAttribute("href") || "";
      const url = sameOriginUrl(value, base);
      if (!url || /benahmed-ai\.js(?:$|\?)/i.test(url)) return;
      if (/\.(?:js|html?)$/i.test(new URL(url).pathname)) urls.add(url);
    });
    return Array.from(urls).slice(0, 50);
  }

  async function loadResource(url) {
    if (RESOURCE_CACHE.has(url)) return RESOURCE_CACHE.get(url);
    const pending = fetch(url, { credentials: "same-origin" })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.text();
      })
      .then((text) => ({ url, text }))
      .catch((error) => ({ url, text: "", error: error.message || String(error) }));
    RESOURCE_CACHE.set(url, pending);
    return pending;
  }

  function resourceFileName(url) {
    try {
      return decodeURIComponent(new URL(url).pathname.split("/").pop() || url);
    } catch (error) {
      return url;
    }
  }

  function extractScriptStrings(source, fileName, entries, seen) {
    const literals = [];
    const templatePattern = /`((?:\\.|[^`\\])*)`/gs;
    let match;
    while ((match = templatePattern.exec(source))) literals.push(match[1]);
    const quotedPattern = /(["'])((?:\\.|(?!\1)[^\r\n]){35,}?)\1/g;
    while ((match = quotedPattern.exec(source))) literals.push(match[2]);

    literals.forEach((literal) => {
      const decodedLiteral = literal
        .replace(/\$\{[^}]*\}/g, " ")
        .replace(/\\n/g, "\n")
        .replace(/\\r/g, "\n")
        .replace(/\\t/g, " ")
        .replace(/\\(["'`\\])/g, "$1");
      if (/<(?:section|article|div|p|table|h[1-4]|ul|ol)\b/i.test(decodedLiteral)) {
        const parsed = new DOMParser().parseFromString(decodedLiteral, "text/html");
        const before = entries.length;
        extractDomEntries(parsed, `Module JavaScript : ${fileName}`, "", entries, seen);
        if (entries.length > before) return;
      }

      let text = literal
        .replace(/\$\{[^}]*\}/g, " ")
        .replace(/\\n/g, " ")
        .replace(/\\r/g, " ")
        .replace(/\\t/g, " ")
        .replace(/\\(["'`\\])/g, "$1")
        .replace(/<[^>]*>/g, " ")
        .replace(/&nbsp;|&#160;/gi, " ")
        .replace(/&amp;/gi, "&")
        .replace(/&quot;/gi, '"')
        .replace(/&#39;|&apos;/gi, "'");
      text = cleanText(text);
      if (
        text.length < 35 ||
        !/[a-z\u00c0-\u024f\u0600-\u06ff]{3}/i.test(text) ||
        /\b(function|return|const|document|addEventListener|className)\b/i.test(text) ||
        /^(?:[.#]?[a-z_-]+[\s.#:[\]{}()-]*\s*[{:]|--[a-z-]+\s*:)/i.test(text)
      ) return;
      addChunkedEntry(entries, seen, text, `Module JavaScript : ${fileName}`, "", "script", 1);
    });
  }

  function referencedHtmlUrls(source, baseUrl) {
    const found = new Set();
    const pattern = /[^"'`<>\s]{1,180}\.html?(?:#[\w-]+)?/gi;
    let match;
    while ((match = pattern.exec(source))) {
      const candidate = match[0].replace(/[),;]+$/, "");
      const url = sameOriginUrl(candidate, baseUrl);
      if (url) found.add(url);
    }
    return Array.from(found);
  }

  function indexResource(resource, entries, seen) {
    const fileName = resourceFileName(resource.url);
    if (!resource.text) return;
    if (/\.html?$/i.test(new URL(resource.url).pathname)) {
      const parsed = new DOMParser().parseFromString(resource.text, "text/html");
      const title = cleanText(parsed.querySelector("title")?.textContent) || fileName;
      extractDomEntries(parsed, `${title} — ${fileName}`, resource.url, entries, seen);
    } else {
      extractScriptStrings(resource.text, fileName, entries, seen);
    }
  }

  async function indexPlatformContent() {
    if (platformIndexPromise) return platformIndexPromise;
    const entries = LOCAL_KNOWLEDGE_BASE.map((card) => ({
      title: card.title,
      text: card.answer,
      source: `${card.branch} — Base éducative locale`,
      href: "",
      kind: "curated",
      priority: 8,
      keywords: card.tags,
      references: card.references
    }));
    const seen = new Set();
    platformIndexPromise = (async () => {
      extractDomEntries(document, "", document.baseURI, entries, seen);
      extractWindowData(entries, seen);

      const initialUrls = collectResourceUrls();
      const firstPass = await Promise.all(initialUrls.map(loadResource));
      const discoveredHtml = new Set();
      firstPass.forEach((resource) => {
        indexResource(resource, entries, seen);
        if (/\.js$/i.test(new URL(resource.url).pathname) && resource.text) {
          referencedHtmlUrls(resource.text, resource.url).forEach((url) => discoveredHtml.add(url));
        }
      });

      const extraUrls = Array.from(discoveredHtml)
        .filter((url) => !initialUrls.includes(url))
        .slice(0, 30);
      const secondPass = await Promise.all(extraUrls.map(loadResource));
      secondPass.forEach((resource) => indexResource(resource, entries, seen));
      return entries;
    })().catch((error) => {
      platformIndexPromise = null;
      throw error;
    });
    return platformIndexPromise;
  }

  function queryTerms(query) {
    const normalized = normalizeText(query);
    const terms = normalized.split(" ").filter((word) =>
      word.length >= 2 && !STOP_WORDS.has(word)
    );
    const translated = terms.map((word) => {
      const root = word.replace(/^(?:وال|بال|كال|فال|لل|ال)/, "");
      const synonyms = QUERY_SYNONYMS[word] || QUERY_SYNONYMS[root];
      return synonyms ? synonyms[0] : root;
    });
    if (/التكبير الكلي|التكبير الاجمالي/.test(normalized)) translated.push("grossissement", "total");
    return Array.from(new Set(translated.filter(Boolean)));
  }

  function inferIntent(query) {
    const text = normalizeText(query);
    if (/definition|definir|qu est|designe|تعريف|ما هو|ماهي/.test(text)) return "Définition";
    if (/formule|calcul|methode|equation|regle|صيغه|صيغة|قانون|معادله|معادلة|احسب/.test(text)) return "Formule ou méthode";
    if (/compar|difference|versus|vs|قارن|الفرق/.test(text)) return "Comparaison";
    if (/ou trouver|cherche|recherche|cours|td|quiz|examen|annale|simulation|وين|اين/.test(text)) return "Recherche de contenu";
    return "Explication";
  }

  function scoreEntry(entry, terms, normalizedQuery, intent) {
    const body = normalizeText(entry.text);
    const title = normalizeText(entry.title);
    const source = normalizeText(entry.source);
    const keywords = normalizeText((entry.keywords || []).join(" "));
    let score = 0;
    let hits = 0;
    terms.forEach((term) => {
      const inTitle = title.includes(term);
      const inSource = source.includes(term);
      const inBody = body.includes(term);
      const inKeywords = keywords.includes(term);
      if (inTitle) score += 8;
      if (inSource) score += 7;
      if (inBody) score += 1.5;
      if (inKeywords) score += 4;
      if (inTitle || inSource || inBody || inKeywords) hits += 1;
    });
    if (normalizedQuery.length > 3 && (title.includes(normalizedQuery) || source.includes(normalizedQuery))) {
      score += 14;
    } else if (normalizedQuery.length > 3 && body.includes(normalizedQuery)) {
      score += 8;
    }
    if (
      intent === "Formule ou méthode" &&
      /[=≈]/.test(entry.text) &&
      /[×·*/]/.test(entry.text)
    ) {
      score += 18;
      if (
        terms.some((term) => /grossissement|resolution|diametre/.test(term)) &&
        /gtotal|grossissement|resolution|diametre/.test(body)
      ) hits += 1;
    }
    if (intent === "Formule ou méthode" && entry.kind === "formula") score += 30;
    score += entry.priority || 0;
    return { ...entry, score, coverage: terms.length ? hits / terms.length : 0 };
  }

  function getActiveBranch() {
    const explorer = document.getElementById("explorateur");
    const title = document.getElementById("exp-title");
    if (explorer && !explorer.classList.contains("hidden") && title) {
      return cleanText(title.textContent);
    }
    return "";
  }

  function getConversationQuery(prompt) {
    const promptTerms = queryTerms(prompt);
    const specificTerms = promptTerms.filter((term) => !GENERIC_QUERY_TERMS.has(term));
    const isFollowUp = promptTerms.length === 0 ||
      promptTerms.every((term) => FOLLOW_UP_TERMS.has(term) || GENERIC_QUERY_TERMS.has(term));
    if (!isFollowUp && specificTerms.length) {
      lastConversationTopic = specificTerms.join(" ");
    }
    const branchContext = selectedBranch !== "__auto__" ? selectedBranch : getActiveBranch();
    const topic = isFollowUp ? branchContext || lastConversationTopic : "";
    return {
      query: [prompt, topic].filter(Boolean).join(" "),
      topic
    };
  }

  function rankSentences(entry, terms, intent) {
    const sentences = entry.text
      .split(/(?<=[.!?؟؛])\s+|\s*[•|]\s+|\s{2,}/)
      .map(cleanText)
      .filter((sentence) => sentence.length >= 20);
    const candidates = sentences.length ? sentences : [entry.text];
    return candidates
      .map((sentence) => {
        const normalized = normalizeText(sentence);
        let score = terms.reduce((total, term) => total + (normalized.includes(term) ? 2 : 0), 0);
        const explanatoryLanguage = entry.kind === "curated" ||
          /\b(est|sont|designe|correspond|constitue|consiste|etude|etudie|science|permet|comprend|inclut|represente|definit|se compose|joue un role)\b/.test(normalized) ||
          /[:=]/.test(sentence) ||
          (intent === "Formule ou méthode" && /[=≈×÷/]/.test(sentence));
        score += explanatoryLanguage ? 4 : -4;
        if (intent === "Formule ou méthode" && /[=≈]/.test(sentence) && /[×·*/]/.test(sentence)) score += 6;
        if (intent === "Formule ou méthode" && /formule|calcul|etape|etapes|methode/.test(sentence)) score += 2;
        if (intent === "Comparaison" && /contrairement|alors que|tandis|difference|commun|compare|vs| versus/i.test(sentence)) score += 2;
        if (intent === "Définition" && /\best\b|\bdesigne\b|\bcorrespond\b|يعرف|هو عبارة/.test(normalized)) score += 2;
        return { sentence, score };
      })
      .sort((a, b) => b.score - a.score)
      .filter((item) => item.score > 0)
      .slice(0, 1)
      .map((item) => item.sentence);
  }

  function shortExcerpt(text) {
    const clean = cleanText(text);
    return clean.length > 420 ? `${clean.slice(0, 417).trim()}…` : clean;
  }

  function answerText(text) {
    const clean = cleanText(text);
    if (
      !clean ||
      /\b(?:sources?|lien)\b|information non trouvée|https?:\/\/|http\s*404|(?:^|\s)[^\s]+\.(?:html?|js|pdf)\b/i.test(clean) ||
      /^(?:cours|td|tp|quiz|examens?|section|branche)\b/i.test(clean)
    ) return "";
    return shortExcerpt(clean);
  }

  function noInformationReply(prompt) {
    return /[\u0600-\u06ff]/.test(prompt)
      ? "لا توجد معلومة دقيقة حول هذا الموضوع في المحتوى المتاح على الموقع."
      : "Je ne trouve pas d’information précise à ce sujet dans le contenu disponible du site.";
  }

  function userFacingReply(reply, prompt) {
    if (/information non trouvée|sources proches|المعلومة غير موجودة/i.test(reply.heading || "")) {
      return noInformationReply(prompt);
    }
    const text = String(reply.text || "")
      .replace(/^Réponse directe\s*:\s*/i, "")
      .replace(/^الجواب المباشر من المصدر[:：]\s*/i, "");
    return answerText(text) || noInformationReply(prompt);
  }

  async function buildSiteReply(prompt) {
    const entries = await indexPlatformContent();
    const context = getConversationQuery(prompt);
    const terms = queryTerms(context.query);
    const normalizedQuery = normalizeText(context.query);
    const intent = inferIntent(prompt);
    const activeBranch = selectedBranch !== "__auto__"
      ? selectedBranch
      : getActiveBranch();
    const normalizedBranch = normalizeText(activeBranch);
    const branchTerms = queryTerms(activeBranch);
    const matches = entries
      .map((entry) => scoreEntry(entry, terms, normalizedQuery, intent))
      .filter((entry) => entry.score > 0 && !["heading", "link", "control", "iframe"].includes(entry.kind))
      .map((entry) => {
        const source = normalizeText(entry.source);
        const body = normalizeText(entry.text);
        const branchMatches = branchTerms.filter((term) => source.includes(term) || body.includes(term));
        if (normalizedBranch && (source.includes(normalizedBranch) || body.includes(normalizedBranch))) {
          entry.score += 12;
        } else if (normalizedBranch && branchTerms.length && branchMatches.length === branchTerms.length) {
          entry.score += 9;
        }
        if (context.topic) {
          const contextHits = queryTerms(context.topic).filter((term) => source.includes(term) || body.includes(term));
          entry.score += contextHits.length * 3;
        }
        return entry;
      })
      .sort((a, b) => b.score - a.score || b.coverage - a.coverage);
    const minimumCoverage = terms.length > 2 ? 0.5 : 0.5;
    const exactMatch = matches.find((entry) => {
      const sentenceMatches = rankSentences(entry, terms, intent);
      const answer = sentenceMatches.join(" ");
      const answerTerms = normalizeText(answer);
      const subjectTerms = terms.filter((term) => !GENERIC_QUERY_TERMS.has(term));
      const queryTermsInAnswer = subjectTerms.filter((term) => answerTerms.includes(term));
      const answerIsRelevant = queryTermsInAnswer.length >= Math.min(subjectTerms.length, 2) ||
        intent === "Formule ou méthode" && entry.kind === "formula" && entry.coverage >= minimumCoverage;
      return entry.coverage >= minimumCoverage &&
        entry.score >= 5 &&
        (!subjectTerms.length || answerIsRelevant) &&
        answerText(answer || entry.text);
    });
    if (!exactMatch || !terms.length) return { text: noInformationReply(prompt) };
    const excerpt = answerText(rankSentences(exactMatch, terms, intent).join(" ") || exactMatch.text);
    return { text: excerpt || noInformationReply(prompt) };
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      .bai-hero-btn {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 13px 22px;
        border-radius: 14px;
        border: 1px solid rgba(56, 189, 248, 0.55);
        background: linear-gradient(135deg, rgba(16, 185, 129, 0.28), rgba(56, 189, 248, 0.28));
        color: #ffffff;
        font-family: inherit;
        font-size: 0.95rem;
        font-weight: 800;
        cursor: pointer;
        text-decoration: none;
        backdrop-filter: blur(12px);
        box-shadow: 0 10px 28px rgba(16, 185, 129, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.22);
        transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
        vertical-align: middle;
      }
      .bai-hero-btn:hover {
        transform: translateY(-2px) scale(1.01);
        border-color: rgba(110, 231, 183, 0.95);
        box-shadow: 0 14px 34px rgba(56, 189, 248, 0.34);
      }
      .bai-pulse-ring {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: #34d399;
        box-shadow: 0 0 12px #34d399;
        animation: baiRingPulse 1.7s infinite;
      }
      @keyframes baiRingPulse {
        0%, 100% { transform: scale(1); opacity: 1; }
        50% { transform: scale(1.4); opacity: 0.6; }
      }

      .bai-backdrop {
        position: fixed;
        inset: 0;
        z-index: 99999;
        display: none;
        align-items: center;
        justify-content: center;
        padding: 16px;
        background: rgba(2, 6, 23, 0.82);
        backdrop-filter: blur(14px);
      }
      .bai-backdrop.open {
        display: flex;
      }
      .bai-window {
        width: 100%;
        max-width: 1080px;
        height: min(90vh, 840px);
        display: flex;
        flex-direction: column;
        border-radius: 24px;
        overflow: hidden;
        background: linear-gradient(155deg, #071020 0%, #0d1930 52%, #071324 100%);
        border: 1px solid rgba(148, 163, 184, 0.24);
        box-shadow: 0 30px 90px rgba(0, 0, 0, 0.72);
        color: #f8fafc;
        font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
      }
      .bai-topbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 16px 22px;
        background: linear-gradient(90deg, rgba(16, 185, 129, 0.16), rgba(56, 189, 248, 0.16));
        border-bottom: 1px solid rgba(148, 163, 184, 0.16);
      }
      .bai-identity {
        display: flex;
        align-items: center;
        gap: 13px;
      }
      .bai-logo {
        width: 44px;
        height: 44px;
        border-radius: 15px;
        display: grid;
        place-items: center;
        font-weight: 900;
        font-size: 1.02rem;
        color: #032018;
        background: linear-gradient(135deg, #34d399, #38bdf8);
        box-shadow: 0 8px 24px rgba(52, 211, 153, 0.35);
      }
      .bai-name {
        font-size: 1.08rem;
        font-weight: 800;
        color: #ffffff;
      }
      .bai-creator {
        font-size: 0.78rem;
        color: #94a3b8;
      }
      .bai-top-controls {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .bai-status {
        padding: 5px 11px;
        border-radius: 999px;
        font-size: 0.74rem;
        font-weight: 700;
        color: #6ee7b7;
        background: rgba(16, 185, 129, 0.15);
        border: 1px solid rgba(16, 185, 129, 0.38);
      }
      .bai-btn-close {
        width: 36px;
        height: 36px;
        border-radius: 11px;
        border: 1px solid rgba(148, 163, 184, 0.25);
        background: rgba(15, 23, 42, 0.8);
        color: #f1f5f9;
        font-size: 1.05rem;
        cursor: pointer;
      }
      .bai-btn-close:hover {
        background: rgba(239, 68, 68, 0.25);
        border-color: rgba(239, 68, 68, 0.55);
      }

      .bai-main {
        flex: 1;
        min-height: 0;
        display: grid;
        grid-template-columns: 280px 1fr;
      }
      @media (max-width: 840px) {
        .bai-main {
          grid-template-columns: 1fr;
        }
        .bai-aside {
          display: none;
        }
      }
      .bai-aside {
        padding: 16px;
        border-right: 1px solid rgba(148, 163, 184, 0.15);
        background: rgba(4, 10, 20, 0.52);
        display: flex;
        flex-direction: column;
        gap: 14px;
        overflow-y: auto;
      }
      .bai-section-label {
        font-size: 0.72rem;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        font-weight: 800;
        color: #94a3b8;
      }
      .bai-topic-list {
        display: flex;
        flex-direction: column;
        gap: 7px;
      }
      .bai-topic-btn {
        text-align: left;
        padding: 10px 12px;
        border-radius: 12px;
        border: 1px solid rgba(148, 163, 184, 0.16);
        background: rgba(30, 41, 59, 0.55);
        color: #e2e8f0;
        font-size: 0.8rem;
        line-height: 1.35;
        cursor: pointer;
        transition: border-color 0.15s ease, background 0.15s ease;
      }
      .bai-topic-btn:hover {
        border-color: rgba(56, 189, 248, 0.6);
        background: rgba(30, 41, 59, 0.92);
      }
      .bai-sim-box {
        margin-top: auto;
        padding: 12px;
        border-radius: 14px;
        background: rgba(56, 189, 248, 0.08);
        border: 1px solid rgba(56, 189, 248, 0.25);
        font-size: 0.78rem;
        line-height: 1.45;
        color: #cbd5e1;
      }

      .bai-conversation {
        display: flex;
        flex-direction: column;
        min-height: 0;
      }
      .bai-stream {
        flex: 1;
        overflow-y: auto;
        padding: 20px 22px;
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      .bai-row {
        display: flex;
        gap: 12px;
        max-width: 88%;
      }
      .bai-row.user {
        align-self: flex-end;
        flex-direction: row-reverse;
      }
      .bai-bubble {
        padding: 13px 16px;
        border-radius: 17px;
        background: rgba(30, 41, 59, 0.86);
        border: 1px solid rgba(148, 163, 184, 0.18);
        color: #f8fafc;
        font-size: 0.89rem;
        line-height: 1.6;
      }
      .bai-row.user .bai-bubble {
        background: linear-gradient(135deg, rgba(16, 185, 129, 0.3), rgba(56, 189, 248, 0.3));
        border-color: rgba(52, 211, 153, 0.48);
      }
      .bai-sender {
        font-size: 0.72rem;
        font-weight: 700;
        color: #94a3b8;
        margin-bottom: 5px;
      }
      .bai-card-points {
        margin-top: 10px;
        padding: 10px 13px;
        border-radius: 12px;
        background: rgba(2, 6, 23, 0.58);
        border-left: 3px solid #38bdf8;
        font-size: 0.82rem;
        color: #cbd5e1;
      }
      .bai-card-points ul {
        margin: 6px 0 0 18px;
      }
      .bai-card-points li {
        margin-bottom: 4px;
      }
      .bai-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 8px;
      }
      .bai-tag {
        padding: 5px 10px;
        border-radius: 999px;
        font-size: 0.75rem;
        font-weight: 600;
        background: rgba(56, 189, 248, 0.15);
        border: 1px solid rgba(56, 189, 248, 0.35);
        color: #bae6fd;
      }

      .bai-footer {
        padding: 14px 20px 18px;
        border-top: 1px solid rgba(148, 163, 184, 0.16);
        background: rgba(4, 10, 20, 0.78);
      }
      .bai-staged {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 10px;
      }
      .bai-staged-item {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 6px 11px;
        border-radius: 10px;
        background: rgba(30, 41, 59, 0.92);
        border: 1px solid rgba(52, 211, 153, 0.42);
        font-size: 0.78rem;
        color: #f1f5f9;
      }
      .bai-staged-item button {
        border: none;
        background: transparent;
        color: #fca5a5;
        font-weight: 800;
        cursor: pointer;
      }
      .bai-bar {
        display: flex;
        align-items: flex-end;
        gap: 10px;
      }
      .bai-icon-btn {
        width: 42px;
        height: 42px;
        flex-shrink: 0;
        border-radius: 12px;
        border: 1px solid rgba(148, 163, 184, 0.25);
        background: rgba(30, 41, 59, 0.85);
        color: #f1f5f9;
        font-size: 1rem;
        cursor: pointer;
      }
      .bai-icon-btn:hover {
        border-color: #34d399;
      }
      .bai-input {
        flex: 1;
        min-height: 44px;
        max-height: 130px;
        resize: vertical;
        border-radius: 13px;
        border: 1px solid rgba(148, 163, 184, 0.26);
        background: rgba(15, 23, 42, 0.96);
        color: #ffffff;
        padding: 11px 14px;
        font-family: inherit;
        font-size: 0.88rem;
        outline: none;
      }
      .bai-input:focus {
        border-color: #38bdf8;
      }
      .bai-send {
        height: 44px;
        padding: 0 18px;
        border-radius: 13px;
        border: none;
        background: linear-gradient(135deg, #10b981, #38bdf8);
        color: #03151e;
        font-weight: 800;
        font-size: 0.86rem;
        cursor: pointer;
        flex-shrink: 0;
      }
      .bai-hint {
        margin-top: 8px;
        font-size: 0.74rem;
        color: #94a3b8;
        display: flex;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 6px;
      }

      .bai-window {
        background: #f8f9fc;
        border-color: #dfe3eb;
        color: #202735;
        box-shadow: 0 28px 90px rgba(13, 25, 45, 0.3);
      }
      .bai-topbar {
        background: #ffffff;
        border-bottom-color: #e7e9ef;
      }
      .bai-logo {
        color: #fff;
        background: linear-gradient(145deg, #5865d8, #4b8acb);
        box-shadow: 0 5px 16px rgba(73, 105, 204, 0.2);
      }
      .bai-name { color: #202735; }
      .bai-creator, .bai-sender, .bai-hint { color: #697386; }
      .bai-status {
        color: #2e6a51;
        background: #edf7f0;
        border-color: #d4eadb;
      }
      .bai-btn-close, .bai-icon-btn {
        color: #465064;
        background: #fff;
        border-color: #dfe3eb;
      }
      .bai-main { background: #fff; }
      .bai-aside {
        background: #f3f5f8;
        border-color: #e4e7ed;
      }
      .bai-section-label { color: #677184; }
      .bai-topic-btn {
        color: #384255;
        background: #fff;
        border-color: #e1e5ec;
        border-radius: 999px;
        font-weight: 650;
      }
      .bai-topic-btn:hover, .bai-topic-btn:focus-visible {
        color: #3448a5;
        background: #f3f5ff;
        border-color: #b7c0ef;
      }
      .bai-branch-select {
        width: 100%;
        min-width: 0;
        padding: 10px 34px 10px 12px;
        border: 1px solid #dfe3eb;
        border-radius: 12px;
        color: #354052;
        background: #fff;
        font: inherit;
        font-size: 0.82rem;
        outline: none;
      }
      .bai-branch-select:focus-visible {
        border-color: #7885db;
        box-shadow: 0 0 0 3px rgba(88, 101, 216, 0.12);
      }
      .bai-sim-box {
        color: #596477;
        background: #eef2fa;
        border-color: #e0e6f3;
      }
      .bai-stream { background: #fff; }
      .bai-bubble {
        color: #30394a;
        background: #f3f5f8;
        border-color: #e7e9ef;
        border-radius: 18px 18px 18px 5px;
      }
      .bai-row.user .bai-bubble {
        color: #28334e;
        background: #eef0ff;
        border-color: #dfe2fb;
        border-radius: 18px 18px 5px 18px;
      }
      .bai-footer {
        background: #fff;
        border-top-color: #e7e9ef;
      }
      .bai-input {
        color: #263044;
        background: #fff;
        border-color: #dfe3eb;
        border-radius: 16px;
      }
      .bai-input::placeholder { color: #8790a0; }
      .bai-send {
        color: #fff;
        background: #5865d8;
        border-radius: 999px;
      }
      .bai-send:hover { background: #4855c5; }
      .bai-staged-item {
        color: #374156;
        background: #f3f5f8;
        border-color: #dfe3eb;
        overflow-wrap: anywhere;
      }
      .bai-row, .bai-row > div:last-child, .bai-bubble { min-width: 0; }
      .bai-bubble { overflow-wrap: anywhere; word-break: normal; }
      .bai-bubble mjx-container { max-width: 100%; overflow-x: auto; }
      .bai-topic-btn:focus-visible, .bai-send:focus-visible, .bai-icon-btn:focus-visible,
      .bai-btn-close:focus-visible { outline: 3px solid rgba(88, 101, 216, 0.35); outline-offset: 2px; }

      @media (max-width: 768px) {
        .bai-backdrop {
          padding: 0;
        }
        .bai-window {
          width: 100%;
          max-width: 100%;
          height: 96vh;
          height: 96dvh;
          max-height: 96dvh;
          min-height: 0;
          border-radius: 0;
        }
        .bai-topbar {
          flex: 0 0 auto;
          gap: 6px;
          padding: 9px 10px;
        }
        .bai-identity {
          min-width: 0;
          gap: 8px;
        }
        .bai-logo {
          width: 36px;
          height: 36px;
          flex: 0 0 36px;
          border-radius: 11px;
        }
        .bai-name {
          font-size: 0.92rem;
          overflow-wrap: anywhere;
        }
        .bai-creator {
          font-size: 0.68rem;
        }
        .bai-status {
          padding: 4px 7px;
          font-size: 0.65rem;
          white-space: nowrap;
        }
        .bai-btn-close {
          flex: 0 0 34px;
          width: 34px;
          height: 34px;
        }
        .bai-main {
          display: flex;
          flex: 1 1 auto;
          flex-direction: column;
          min-width: 0;
          min-height: 0;
          overflow: hidden;
        }
        .bai-aside {
          display: flex;
          flex: 0 0 auto;
          flex-direction: row;
          align-items: center;
          gap: 8px;
          width: 100%;
          max-width: 100%;
          max-height: 94px;
          min-width: 0;
          padding: 7px 9px;
          overflow-x: auto;
          overflow-y: hidden;
          border-right: 0;
          border-bottom: 1px solid rgba(148, 163, 184, 0.15);
          -webkit-overflow-scrolling: touch;
        }
        .bai-section-label {
          flex: 0 0 auto;
          white-space: nowrap;
          font-size: 0.62rem;
        }
        .bai-branch-select {
          flex: 0 0 170px;
          width: 170px;
          padding: 7px 28px 7px 9px;
          font-size: 0.72rem;
        }
        .bai-topic-list {
          display: flex;
          flex: 0 0 auto;
          flex-direction: row;
          width: max-content;
          gap: 6px;
        }
        .bai-topic-btn {
          flex: 0 0 auto;
          max-width: 170px;
          padding: 7px 9px;
          white-space: nowrap;
          font-size: 0.72rem;
        }
        .bai-topic-btn, .bai-branch-select { max-width: 72vw; }
        .bai-sim-box {
          display: none;
        }
        .bai-conversation {
          flex: 1 1 auto;
          min-width: 0;
          min-height: 0;
          overflow: hidden;
        }
        .bai-stream {
          min-width: 0;
          padding: 10px;
          gap: 10px;
        }
        .bai-row {
          max-width: 100%;
          min-width: 0;
          gap: 7px;
        }
        .bai-bubble {
          max-width: 100%;
          min-width: 0;
          padding: 10px 12px;
          overflow-wrap: anywhere;
        }
        .bai-footer {
          flex: 0 0 auto;
          padding: 9px 10px calc(9px + env(safe-area-inset-bottom));
        }
        .bai-bar {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 7px;
        }
        .bai-input {
          order: 0;
          flex: 0 0 100%;
          width: 100%;
          min-width: 0;
          min-height: 42px;
          max-height: 96px;
          padding: 9px 11px;
          resize: vertical;
        }
        .bai-row > div:last-child { max-width: calc(100% - 42px); }
        .bai-icon-btn {
          order: 1;
          width: 38px;
          height: 38px;
          flex: 0 0 38px;
        }
        .bai-send {
          order: 2;
          height: 38px;
          margin-left: auto;
          padding: 0 16px;
        }
        .bai-hint {
          font-size: 0.67rem;
        }
      }

      @media (max-width: 420px) {
        .bai-status,
        .bai-creator {
          display: none;
        }
        .bai-topbar {
          padding: 7px 8px;
        }
        .bai-name {
          font-size: 0.84rem;
        }
        .bai-aside {
          max-height: 90px;
          padding: 5px 7px;
        }
        .bai-branch-select { flex-basis: 145px; width: 145px; }
      }
    `;
    document.head.appendChild(style);
  }

  function createModal() {
    if (document.getElementById(MODAL_ID)) return;
    const backdrop = document.createElement("div");
    backdrop.id = MODAL_ID;
    backdrop.className = "bai-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-labelledby", "baiModalTitle");

    backdrop.innerHTML = `
      <div class="bai-window" onclick="event.stopPropagation()">
        <div class="bai-topbar">
          <div class="bai-identity">
            <div class="bai-logo">BA</div>
            <div>
              <div class="bai-name" id="baiModalTitle">Benahmed AI — Assistant de la plateforme</div>
              <div class="bai-creator">Conçu par Biologiste Omar Benahmed • Réponses basées sur le contenu du site</div>
            </div>
          </div>
          <div class="bai-top-controls">
            <span class="bai-status" id="baiStatusBadge">Benahmed AI • En ligne</span>
            <button type="button" class="bai-btn-close" id="baiCloseBtn" aria-label="Fermer">✕</button>
          </div>
        </div>

        <div class="bai-main">
          <aside class="bai-aside">
            <div class="bai-section-label">Contenus de la plateforme</div>
            <label class="bai-section-label" for="baiBranchSelect">Rechercher dans</label>
            <select class="bai-branch-select" id="baiBranchSelect" aria-label="Choisir une branche ou tous les contenus">
              <option value="__auto__">Toutes les branches</option>
            </select>
            <div class="bai-topic-list">
              <button type="button" class="bai-topic-btn" data-prompt="Quelles sont toutes les branches disponibles sur la plateforme ?">
                🌿 Toutes les branches
              </button>
              <button type="button" class="bai-topic-btn" data-prompt="Quels cours et TD de biologie cellulaire sont disponibles ?">
                🧬 Cours & TD
              </button>
              <button type="button" class="bai-topic-btn" data-prompt="Quels examens, annales et quiz sont disponibles ?">
                📝 Examens & quiz
              </button>
              <button type="button" class="bai-topic-btn" data-prompt="Quelles simulations sont disponibles sur le site ?">
                ⚙️ Simulations
              </button>
            </div>

            <div class="bai-sim-box">
              <strong>Recherche dans le contenu du site :</strong><br>
              Posez une question sur les cours, exercices, examens, quiz ou simulations.
            </div>
          </aside>

          <div class="bai-conversation">
            <div class="bai-stream" id="baiStream"></div>

            <div class="bai-footer">
              <div class="bai-staged" id="baiStaged"></div>
              <input type="file" id="baiImgInput" accept="image/*" multiple hidden>
              <input type="file" id="baiFileInput" accept=".pdf,.doc,.docx,.txt,.csv,.xlsx,.ppt,.pptx" multiple hidden>

              <div class="bai-bar">
                <button type="button" class="bai-icon-btn" id="baiImgBtn" title="Joindre une image">📷</button>
                <button type="button" class="bai-icon-btn" id="baiFileBtn" title="Joindre un fichier">📎</button>
                <button type="button" class="bai-icon-btn" id="baiMicBtn" title="Question rapide">🎙️</button>
                <textarea
                  id="baiInput"
                  class="bai-input"
                  rows="1"
                  placeholder="Posez une question sur les cours, TD, examens, quiz, simulations ou branches..."
                ></textarea>
                <button type="button" class="bai-send" id="baiSendBtn">Envoyer ➤</button>
              </div>

              <div class="bai-hint">
                <span>Assistant : <strong>Benahmed AI</strong> (par Biologiste Omar Benahmed)</span>
                <span>Entrée pour envoyer • Maj + Entrée pour nouvelle ligne</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(backdrop);

    let staged = [];
    const branchSelect = document.getElementById("baiBranchSelect");
    const branchTitles = new Set();
    document.querySelectorAll(
      "#branches-grid h1, #branches-grid h2, #branches-grid h3, #branches-grid h4, [data-branch] h1, [data-branch] h2, [data-branch] h3"
    ).forEach((heading) => {
      const title = cleanText(heading.textContent);
      if (title) branchTitles.add(title);
    });
    const activeBranch = getActiveBranch();
    if (activeBranch) branchTitles.add(activeBranch);
    Array.from(branchTitles).sort((a, b) => a.localeCompare(b, "fr")).forEach((title) => {
      const option = document.createElement("option");
      option.value = title;
      option.textContent = title;
      branchSelect.appendChild(option);
    });
    branchSelect.addEventListener("change", () => {
      selectedBranch = branchSelect.value;
    });

    function escapeHtml(value) {
      return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function formatMessageText(value) {
      const atom = String.raw`(?:[A-Za-z](?:_[A-Za-z0-9]+)?|[0-9]+(?:[.,][0-9]+)?)`;
      const product = `${atom}(?:\\s*[×·*/]\\s*${atom})*`;
      const equation = `${product}\\s*(?:=|≈|≤|≥|≠)\\s*${product}`;
      const fraction = `${atom}\\s*\\/\\s*${atom}`;
      const expressionPattern = new RegExp(
        `(^|[^A-Za-z0-9_$])(${equation}|${fraction})(?=$|[^A-Za-z0-9_$])`,
        "g"
      );
      let html = "";
      let cursor = 0;
      let match;
      while ((match = expressionPattern.exec(value))) {
        html += escapeHtml(value.slice(cursor, match.index + match[1].length));
        const tex = match[2]
          .replace(/([A-Za-z])_([A-Za-z0-9]+)/g, "$1_{$2}")
          .replace(/([A-Za-z0-9{}]+)\s*\/\s*([A-Za-z0-9{}]+)/g, "\\frac{$1}{$2}")
          .replace(/[×·]/g, "\\times ");
        html += `$${tex}$`;
        cursor = match.index + match[0].length;
      }
      html += escapeHtml(value.slice(cursor));
      return html.replace(/\n/g, "<br>");
    }

    function renderStaged() {
      const box = document.getElementById("baiStaged");
      box.innerHTML = "";
      staged.forEach((item, idx) => {
        const el = document.createElement("span");
        el.className = "bai-staged-item";
        el.innerHTML = `${item.kind === "image" ? "🖼️" : "📄"} ${escapeHtml(item.name)} <button type="button" aria-label="Supprimer">×</button>`;
        el.querySelector("button").addEventListener("click", () => {
          staged.splice(idx, 1);
          renderStaged();
        });
        box.appendChild(el);
      });
    }

    function addMessage(role, text, extra = {}) {
      const stream = document.getElementById("baiStream");
      const row = document.createElement("div");
      row.className = `bai-row ${role}`;

      const badge = document.createElement("div");
      badge.className = "bai-logo";
      badge.style.width = "34px";
      badge.style.height = "34px";
      badge.style.borderRadius = "11px";
      badge.style.fontSize = "0.78rem";
      badge.style.flexShrink = "0";
      badge.textContent = role === "user" ? "ÉT" : "BA";

      const wrap = document.createElement("div");
      const sender = document.createElement("div");
      sender.className = "bai-sender";
      sender.textContent = role === "user" ? "Étudiant" : "Benahmed AI";

      const bubble = document.createElement("div");
      bubble.className = "bai-bubble";
      bubble.innerHTML = `<div>${formatMessageText(text)}</div>`;

      if (extra.attachments && extra.attachments.length > 0) {
        const tags = document.createElement("div");
        tags.className = "bai-tags";
        extra.attachments.forEach((att) => {
          const tag = document.createElement("span");
          tag.className = "bai-tag";
          tag.textContent = `${att.kind === "image" ? "🖼️ Image :" : "📎 Fichier :"} ${att.name}`;
          tags.appendChild(tag);
        });
        bubble.appendChild(tags);
      }

      if (extra.points && extra.points.length > 0) {
        const card = document.createElement("div");
        card.className = "bai-card-points";
        const lis = extra.points.map((p) => `<li>${escapeHtml(p)}</li>`).join("");
        card.innerHTML = `<strong>${escapeHtml(extra.heading || "Détails des branches")}</strong><ul>${lis}</ul>`;
        bubble.appendChild(card);
      }

      wrap.appendChild(sender);
      wrap.appendChild(bubble);
      row.appendChild(badge);
      row.appendChild(wrap);
      stream.appendChild(row);
      if (typeof window.typesetMathContent === "function") {
        window.typesetMathContent(row);
      } else if (window.MathJax && typeof window.MathJax.typesetPromise === "function") {
        window.MathJax.typesetPromise([row]).catch((error) => {
          console.error("Impossible de mettre en forme les formules de la réponse.", error);
        });
      }
      stream.scrollTop = stream.scrollHeight;
      return row;
    }

    async function handleSend() {
      const input = document.getElementById("baiInput");
      const text = input.value.trim();
      if (!text && staged.length === 0) return;

      const attachedNow = [...staged];
      const shownText = text || "Recherche dans les contenus de la plateforme.";
      addMessage("user", shownText, { attachments: attachedNow });

      input.value = "";
      input.style.height = "44px";
      staged = [];
      renderStaged();

      const pendingMessage = addMessage(
        "ai",
        "Je consulte le contenu disponible…"
      );
      try {
        const reply = await buildSiteReply(text);
        pendingMessage.remove();
        addMessage("ai", userFacingReply(reply, text));
      } catch (error) {
        console.error("La recherche dans les contenus de la plateforme a échoué.", error);
        pendingMessage.remove();
        addMessage("ai", "La recherche a rencontré un problème. Réessayez dans un instant.");
      }
    }

    addMessage(
      "ai",
      "Bonjour ! Je suis Benahmed AI, conçu par Biologiste Omar Benahmed. Posez une question sur les contenus du site."
    );

    backdrop.addEventListener("click", () => backdrop.classList.remove("open"));
    document.getElementById("baiCloseBtn").addEventListener("click", () => backdrop.classList.remove("open"));
    document.getElementById("baiSendBtn").addEventListener("click", handleSend);

    const inputEl = document.getElementById("baiInput");
    inputEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    });
    inputEl.addEventListener("input", () => {
      inputEl.style.height = "44px";
      inputEl.style.height = Math.min(inputEl.scrollHeight, 130) + "px";
    });

    document.querySelectorAll(".bai-topic-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        inputEl.value = btn.getAttribute("data-prompt") || "";
        handleSend();
      });
    });

    const imgInput = document.getElementById("baiImgInput");
    const fileInput = document.getElementById("baiFileInput");

    document.getElementById("baiImgBtn").addEventListener("click", () => imgInput.click());
    document.getElementById("baiFileBtn").addEventListener("click", () => fileInput.click());

    imgInput.addEventListener("change", () => {
      Array.from(imgInput.files || []).forEach((file) => {
        staged.push({ name: file.name, kind: "image" });
      });
      imgInput.value = "";
      renderStaged();
    });

    fileInput.addEventListener("change", () => {
      Array.from(fileInput.files || []).forEach((file) => {
        staged.push({ name: file.name, kind: "file" });
      });
      fileInput.value = "";
      renderStaged();
    });

    document.getElementById("baiMicBtn").addEventListener("click", () => {
      inputEl.value = "Quels contenus sont disponibles sur la plateforme ?";
      inputEl.focus();
    });
  }

  function createAiButton() {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "bai-hero-btn";
    btn.innerHTML = `<span class="bai-pulse-ring"></span><span>Benahmed AI</span>`;
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      createModal();
      const modal = document.getElementById(MODAL_ID);
      if (modal) modal.classList.add("open");
    });
    return btn;
  }

  function placeNextToDecouvrirLesTp() {
    const elements = Array.from(document.querySelectorAll("a, button"));
    elements.forEach((el) => {
      if (el.dataset.baiPlaced === "true") return;
      const text = (el.textContent || "").replace(/\s+/g, " ").trim().toLowerCase();
      if (text.includes("découvrir les tp")) {
        el.dataset.baiPlaced = "true";
        const aiBtn = createAiButton();
        el.insertAdjacentElement("afterend", aiBtn);
      }
    });
  }

  function init() {
    injectStyles();
    createModal();
    placeNextToDecouvrirLesTp();

    const observer = new MutationObserver(() => {
      placeNextToDecouvrirLesTp();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.openBenahmedAi = function () {
    init();
    const modal = document.getElementById(MODAL_ID);
    if (modal) modal.classList.add("open");
  };
})();