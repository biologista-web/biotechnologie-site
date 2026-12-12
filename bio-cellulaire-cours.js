/**
 * ============================================================================
 * BIOLOGIE CELLULAIRE (CYTOLOGIE) — COURS FONDAMENTAL COMPLET & CAHIER ILLUSTRÉ
 * Auteur : Omar Benahmed Biologiste
 * Intégration : Carte "biologie cellulaire cours complete" + Vue dédiée style Biochimie
 * ============================================================================
 */

(function () {
  "use strict";

  const PALETTE = {
    bond: "#e2e8f0",
    teal: "#2dd4bf",
    tealDark: "#0f766e",
    blue: "#38bdf8",
    red: "#f87171",
    amber: "#fbbf24",
    purple: "#a78bfa",
    text: "#f8fafc",
    muted: "#94a3b8",
    panel: "rgba(15, 23, 42, 0.88)"
  };

  const CELLULAIRE_IMG = "images/cellulaire.jpg";
  const BRANCH_TITLE = "biologie cellulaire cours complete";
  const BRANCH_SUBTITLE = "Historique, microscopie, membrane plasmique et transports, hyaloplasme, noyau et expression génétique, organites, cytosquelette, cycle cellulaire, mitose et méiose.";

  const AXES_DATA = [
    {
      id: "axe-1",
      target: "bc-ch1",
      shortTitle: "Axe 1 : Introduction & Membrane plasmique",
      fullTitle: "Axe 1 : Introduction, Microscopie & Membrane plasmique",
      summary: "Historique (Hooke, Leeuwenhoek, Schleiden, Schwann, Virchow), résolution (optique 0,2 µm vs MET 0,2 nm), Procaryotes vs Eucaryotes, mosaïque fluide (7–8 nm), lipides, cholestérol, protéines et transports (passif, actif Na+/K+-ATPase, endocytose/exocytose)."
    },
    {
      id: "axe-2",
      target: "bc-ch3-p1",
      shortTitle: "Axe 2 : Hyaloplasme, Noyau & Expression génétique",
      fullTitle: "Axe 2 : Hyaloplasme, Noyau & Flux génétique",
      summary: "Hyaloplasme / cytosol (54% volume, 85% eau, glycolyse, protéasome), enveloppe nucléaire, lamina, pores, nucléole, euchromatine/hétérochromatine, réplication semi-conservatrice, transcription (ARN polymérase, Uracile) et traduction (ribosomes 80S, AUG, codons STOP)."
    },
    {
      id: "axe-3",
      target: "bc-ch3-p3",
      shortTitle: "Axe 3 : Organites, Cytosquelette, Mitose & Méiose",
      fullTitle: "Axe 3 : Organites, Cytosquelette, Cycle cellulaire, Mitose & Méiose",
      summary: "Mitochondrie (36 ATP), RER (SRP, translocon, N-glycosylation) & REL (lipides, stéroïdes, détoxification, Ca2+), Golgi (cis/médiane/trans), lysosomes, peroxysomes, cytosquelette (7, 10, 25 nm), interphase (G1, S, G2), mitose (2n -> 2n) et méiose (2n -> n)."
    }
  ];

  function svgTimelineHistoire() {
    return `
      <div class="bc-figure-card">
        <svg viewBox="0 0 760 155" class="bc-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Frise chronologique 1665-1855">
          <line x1="55" y1="78" x2="695" y2="78" stroke="${PALETTE.teal}" stroke-width="3.5"/>
          <polygon points="710,78 692,70 692,86" fill="${PALETTE.teal}"/>

          <rect x="35" y="10" width="160" height="54" rx="8" fill="#0f2942" stroke="${PALETTE.teal}" stroke-width="1.6"/>
          <text x="115" y="27" text-anchor="middle" fill="${PALETTE.teal}" font-weight="800" font-size="11.5">1665 — R. Hooke</text>
          <text x="115" y="42" text-anchor="middle" fill="${PALETTE.text}" font-size="10.5">Observation du liège</text>
          <text x="115" y="56" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Terme « Cellule » (logettes)</text>
          <circle cx="115" cy="78" r="6" fill="${PALETTE.teal}"/>

          <rect x="205" y="92" width="165" height="54" rx="8" fill="#0f2942" stroke="${PALETTE.blue}" stroke-width="1.6"/>
          <text x="287" y="109" text-anchor="middle" fill="${PALETTE.blue}" font-weight="800" font-size="11.5">1674 — Leeuwenhoek</text>
          <text x="287" y="124" text-anchor="middle" fill="${PALETTE.text}" font-size="10.5">Lentilles ×270 • Vivantes</text>
          <text x="287" y="138" text-anchor="middle" fill="#cbd5e1" font-size="9.5">« Animalcules »</text>
          <circle cx="287" cy="78" r="6" fill="${PALETTE.blue}"/>

          <rect x="380" y="10" width="185" height="54" rx="8" fill="#0f2942" stroke="${PALETTE.teal}" stroke-width="1.6"/>
          <text x="472" y="27" text-anchor="middle" fill="${PALETTE.teal}" font-weight="800" font-size="11.5">1838–39 — Schleiden &amp; Schwann</text>
          <text x="472" y="42" text-anchor="middle" fill="${PALETTE.text}" font-size="10.5">Végétaux &amp; Animaux</text>
          <text x="472" y="56" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Unité du vivant (Postulats 1 &amp; 2)</text>
          <circle cx="472" cy="78" r="6" fill="${PALETTE.teal}"/>

          <rect x="572" y="92" width="175" height="54" rx="8" fill="#291d0e" stroke="${PALETTE.amber}" stroke-width="1.6"/>
          <text x="659" y="109" text-anchor="middle" fill="${PALETTE.amber}" font-weight="800" font-size="11.5">1855 — R. Virchow</text>
          <text x="659" y="124" text-anchor="middle" fill="${PALETTE.text}" font-weight="700" font-size="10.5">Omnis cellula e cellula</text>
          <text x="659" y="138" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Division cellulaire (Postulat 3)</text>
          <circle cx="659" cy="78" r="6" fill="${PALETTE.amber}"/>
        </svg>
        <div class="bc-fig-caption">FIGURE 1.1 : Évolution historique de la microscopie optique et fondements de la théorie cellulaire (1665–1855).</div>
      </div>
    `;
  }

  function svgEchelleResolution() {
    return `
      <div class="bc-figure-card">
        <svg viewBox="0 0 760 155" class="bc-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Échelle logarithmique de résolution">
          <line x1="50" y1="42" x2="710" y2="42" stroke="${PALETTE.bond}" stroke-width="2.5"/>
          <g fill="${PALETTE.text}" font-size="10.5" text-anchor="middle" font-weight="700">
            <line x1="65" y1="34" x2="65" y2="50" stroke="${PALETTE.bond}" stroke-width="2"/>
            <text x="65" y="22">0,1 nm</text><text x="65" y="63" font-weight="500" fill="#cbd5e1">Atome</text>

            <line x1="175" y1="34" x2="175" y2="50" stroke="${PALETTE.bond}" stroke-width="2"/>
            <text x="175" y="22">1–10 nm</text><text x="175" y="63" font-weight="500" fill="#cbd5e1">ADN / Protéines</text>

            <line x1="295" y1="34" x2="295" y2="50" stroke="${PALETTE.bond}" stroke-width="2"/>
            <text x="295" y="22">100 nm</text><text x="295" y="63" font-weight="500" fill="#cbd5e1">Virus (VIH)</text>

            <line x1="415" y1="34" x2="415" y2="50" stroke="${PALETTE.bond}" stroke-width="2"/>
            <text x="415" y="22">1 µm</text><text x="415" y="63" font-weight="500" fill="#cbd5e1">Bactérie / Mito.</text>

            <line x1="545" y1="34" x2="545" y2="50" stroke="${PALETTE.bond}" stroke-width="2"/>
            <text x="545" y="22">10–100 µm</text><text x="545" y="63" font-weight="500" fill="#cbd5e1">Cellule Eucaryote</text>

            <line x1="675" y1="34" x2="675" y2="50" stroke="${PALETTE.bond}" stroke-width="2"/>
            <text x="675" y="22">1 mm+</text><text x="675" y="63" font-weight="500" fill="#cbd5e1">Ovocyte / Tissu</text>
          </g>

          <rect x="65" y="76" width="415" height="20" rx="5" fill="#0284c7"/>
          <text x="272" y="90" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">Microscopie Électronique (MET / MEB) : 0,2 nm → 100 µm</text>

          <rect x="295" y="102" width="380" height="20" rx="5" fill="#0d9488"/>
          <text x="485" y="116" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">Microscopie Optique : 200 nm (0,2 µm) → mm</text>

          <rect x="545" y="128" width="165" height="20" rx="5" fill="#d97706"/>
          <text x="627" y="142" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">Œil nu (&gt; 0,1 mm)</text>
        </svg>
        <div class="bc-fig-caption">FIGURE 1.2 : Échelle logarithmique des dimensions biologiques et plages de résolution des techniques d'imagerie.</div>
      </div>
    `;
  }

  function svgProcaryoteVsEucaryote() {
    return `
      <div class="bc-figure-card">
        <svg viewBox="0 0 760 175" class="bc-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Procaryote vs Eucaryote">
          <text x="185" y="22" text-anchor="middle" fill="${PALETTE.amber}" font-weight="800" font-size="12.5">CELLULE PROCARYOTE (1–10 µm)</text>
          <rect x="75" y="42" width="220" height="82" rx="40" fill="rgba(217,119,6,0.12)" stroke="${PALETTE.amber}" stroke-width="3"/>
          <rect x="82" y="49" width="206" height="68" rx="34" fill="rgba(15,23,42,0.7)" stroke="${PALETTE.teal}" stroke-width="1.5"/>
          <path d="M125,83 Q145,62 165,83 T205,83" fill="none" stroke="${PALETTE.red}" stroke-width="2.2"/>
          <circle cx="230" cy="76" r="8" fill="none" stroke="${PALETTE.blue}" stroke-width="1.8"/>
          <circle cx="112" cy="68" r="2.5" fill="${PALETTE.text}"/><circle cx="222" cy="96" r="2.5" fill="${PALETTE.text}"/>
          <path d="M295,83 Q318,68 335,88" fill="none" stroke="${PALETTE.amber}" stroke-width="2.5"/>
          <text x="185" y="142" text-anchor="middle" fill="${PALETTE.red}" font-weight="700" font-size="10.5">Nucléoïde libre (sans enveloppe)</text>
          <text x="185" y="157" text-anchor="middle" fill="#cbd5e1" font-size="10">Ribosomes 70S • Plasmide • Flagelle • Scissiparité</text>

          <line x1="380" y1="15" x2="380" y2="162" stroke="#475569" stroke-dasharray="5,5" stroke-width="1.5"/>

          <text x="570" y="22" text-anchor="middle" fill="${PALETTE.teal}" font-weight="800" font-size="12.5">CELLULE EUCARYOTE (10–100 µm)</text>
          <ellipse cx="570" cy="83" rx="145" ry="44" fill="rgba(45,212,191,0.08)" stroke="${PALETTE.teal}" stroke-width="2.5"/>
          <circle cx="515" cy="83" r="22" fill="rgba(56,189,248,0.16)" stroke="${PALETTE.blue}" stroke-width="2" stroke-dasharray="4,2"/>
          <circle cx="515" cy="83" r="7" fill="${PALETTE.teal}"/>
          <path d="M537,66 Q555,66 555,76 Q537,76 537,86 Q555,86 555,96" fill="none" stroke="${PALETTE.blue}" stroke-width="2"/>
          <ellipse cx="635" cy="86" rx="22" ry="12" fill="rgba(248,113,113,0.15)" stroke="${PALETTE.red}" stroke-width="2"/>
          <path d="M620,86 L626,81 L632,91 L638,81 L644,86 L650,83" fill="none" stroke="${PALETTE.red}" stroke-width="1.5"/>
          <text x="570" y="142" text-anchor="middle" fill="${PALETTE.teal}" font-weight="700" font-size="10.5">Vrai Noyau + Nucléole + REG/Golgi + Mitochondrie</text>
          <text x="570" y="157" text-anchor="middle" fill="#cbd5e1" font-size="10">Compartiments • Ribosomes 80S • Mitose / Méiose</text>
        </svg>
        <div class="bc-fig-caption">FIGURE 1.3 : Comparaison architecturale entre cellule procaryote (1–10 µm) et cellule eucaryote (10–100 µm).</div>
      </div>
    `;
  }

  function svgMembraneMosaique() {
    let headsTop = "";
    let headsBot = "";
    for (let x = 250; x <= 710; x += 18) {
      if (x >= 375 && x <= 425) continue;
      if (x >= 490 && x <= 530) continue;
      headsTop += `<circle cx="${x}" cy="58" r="6.5" fill="${PALETTE.blue}"/>`;
      headsBot += `<circle cx="${x}" cy="108" r="6.5" fill="${PALETTE.blue}"/>`;
    }
    return `
      <div class="bc-figure-card">
        <svg viewBox="0 0 760 175" class="bc-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aspect trilamellaire et mosaïque fluide">
          <text x="115" y="22" text-anchor="middle" fill="${PALETTE.teal}" font-weight="800" font-size="12">Aspect Trilamellaire (MET)</text>
          <rect x="45" y="45" width="140" height="16" fill="#0f172a" stroke="#64748b"/>
          <rect x="45" y="61" width="140" height="44" fill="#334155"/>
          <rect x="45" y="105" width="140" height="16" fill="#0f172a" stroke="#64748b"/>
          <text x="115" y="138" text-anchor="middle" fill="${PALETTE.teal}" font-weight="700" font-size="10.5">Épaisseur : 7 à 8 nm</text>
          <text x="115" y="152" text-anchor="middle" fill="#cbd5e1" font-size="9.5">2 sombres (polaires) + 1 clair (apolaire)</text>

          <line x1="215" y1="15" x2="215" y2="162" stroke="#475569" stroke-dasharray="4,4"/>

          <text x="485" y="22" text-anchor="middle" fill="${PALETTE.teal}" font-weight="800" font-size="12">Modèle de la Mosaïque Fluide (Singer &amp; Nicolson)</text>
          <rect x="242" y="65" width="476" height="36" fill="rgba(251,191,36,0.12)"/>
          ${headsTop}
          ${headsBot}
          <rect x="318" y="68" width="8" height="22" rx="2" fill="${PALETTE.amber}"/>
          <rect x="382" y="46" width="12" height="74" rx="5" fill="${PALETTE.teal}"/>
          <rect x="404" y="46" width="12" height="74" rx="5" fill="${PALETTE.teal}"/>
          <rect x="496" y="48" width="26" height="70" rx="10" fill="#d97706"/>
          <path d="M509,48 L509,34 L519,27" fill="none" stroke="#4ade80" stroke-width="2.2"/>
          <text x="565" y="34" fill="#4ade80" font-size="10" font-weight="700">Glycocalyx</text>
          <ellipse cx="645" cy="124" rx="30" ry="9" fill="${PALETTE.purple}"/>
          <text x="485" y="154" text-anchor="middle" fill="#cbd5e1" font-size="10">Milieu extracellulaire (haut) • Cytosol (bas) • ~40% Lipides / ~60% Protéines</text>
        </svg>
        <div class="bc-fig-caption">FIGURE 2.1 : Structure trilamellaire (7–8 nm) en MET et organisation en mosaïque fluide.</div>
      </div>
    `;
  }

  function svgTransportsEtPompe() {
    return `
      <div class="bc-figure-card">
        <svg viewBox="0 0 760 165" class="bc-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pompe Na/K ATPase et transporteurs">
          <text x="210" y="22" text-anchor="middle" fill="${PALETTE.teal}" font-weight="800" font-size="12">Pompe Na⁺/K⁺-ATPase (Transport actif primaire)</text>
          <rect x="55" y="55" width="310" height="44" fill="rgba(251,191,36,0.12)" stroke="${PALETTE.blue}" stroke-width="2"/>
          <rect x="185" y="44" width="50" height="66" rx="8" fill="#0f766e" stroke="${PALETTE.teal}" stroke-width="2"/>
          <text x="210" y="81" text-anchor="middle" fill="#ffffff" font-weight="800" font-size="10.5">ATPase</text>
          <line x1="196" y1="122" x2="196" y2="34" stroke="${PALETTE.red}" stroke-width="2.5"/>
          <polygon points="196,28 191,37 201,37" fill="${PALETTE.red}"/>
          <text x="135" y="38" text-anchor="middle" fill="${PALETTE.red}" font-weight="700" font-size="10.5">3 Na⁺ sortants</text>
          <line x1="224" y1="34" x2="224" y2="122" stroke="${PALETTE.blue}" stroke-width="2.5"/>
          <polygon points="224,128 219,119 229,119" fill="${PALETTE.blue}"/>
          <text x="288" y="136" text-anchor="middle" fill="${PALETTE.blue}" font-weight="700" font-size="10.5">2 K⁺ entrants</text>
          <rect x="62" y="114" width="102" height="24" rx="5" fill="rgba(248,113,113,0.18)" stroke="${PALETTE.red}"/>
          <text x="113" y="130" text-anchor="middle" fill="#fecaca" font-weight="700" font-size="10">ATP → ADP + Pi</text>

          <line x1="395" y1="15" x2="395" y2="152" stroke="#475569" stroke-dasharray="4,4"/>

          <text x="575" y="22" text-anchor="middle" fill="${PALETTE.blue}" font-weight="800" font-size="12">Systèmes de Transporteurs</text>
          <rect x="435" y="55" width="28" height="44" rx="4" fill="#0284c7"/>
          <text x="449" y="118" text-anchor="middle" fill="${PALETTE.blue}" font-weight="800" font-size="10">UNIPORT</text>

          <rect x="545" y="55" width="32" height="44" rx="4" fill="#0d9488"/>
          <text x="561" y="45" text-anchor="middle" fill="${PALETTE.teal}" font-weight="700" font-size="10">Na⁺ + Glc</text>
          <text x="561" y="118" text-anchor="middle" fill="${PALETTE.teal}" font-weight="800" font-size="10">SYMPORT</text>

          <rect x="655" y="55" width="32" height="44" rx="4" fill="#d97706"/>
          <text x="671" y="45" text-anchor="middle" fill="${PALETTE.amber}" font-weight="700" font-size="10">Na⁺ / H⁺</text>
          <text x="671" y="118" text-anchor="middle" fill="${PALETTE.amber}" font-weight="800" font-size="10">ANTIPORT</text>
        </svg>
        <div class="bc-fig-caption">FIGURE 2.8 : Stœchiométrie de la pompe Na⁺/K⁺-ATPase (3 Na⁺ / 2 K⁺) et transporteurs uniport, symport et antiport.</div>
      </div>
    `;
  }

  function svgCytosqueletteTroisTypes() {
    return `
      <div class="bc-figure-card">
        <svg viewBox="0 0 760 140" class="bc-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Microfilament, Filament intermédiaire, Microtubule">
          <rect x="20" y="12" width="225" height="116" rx="10" fill="rgba(30,41,59,0.7)" stroke="${PALETTE.red}" stroke-width="1.5"/>
          <text x="132" y="30" text-anchor="middle" fill="${PALETTE.red}" font-weight="800" font-size="11.5">Microfilament (~7 nm)</text>
          <path d="M45,56 Q80,38 115,56 T185,56 T220,56" fill="none" stroke="${PALETTE.red}" stroke-width="3"/>
          <path d="M45,56 Q80,74 115,56 T185,56 T220,56" fill="none" stroke="#fca5a5" stroke-width="2" stroke-dasharray="4,3"/>
          <text x="132" y="92" text-anchor="middle" fill="${PALETTE.text}" font-weight="700" font-size="10.5">Actine G → Actine F (ATP)</text>
          <text x="132" y="110" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Mobilité, forme, microvillosités</text>

          <rect x="267" y="12" width="226" height="116" rx="10" fill="rgba(30,41,59,0.7)" stroke="${PALETTE.blue}" stroke-width="1.5"/>
          <text x="380" y="30" text-anchor="middle" fill="${PALETTE.blue}" font-weight="800" font-size="11.5">Filament intermédiaire (~10 nm)</text>
          <rect x="305" y="45" width="150" height="22" rx="6" fill="rgba(56,189,248,0.18)" stroke="${PALETTE.blue}" stroke-width="2"/>
          <line x1="312" y1="53" x2="448" y2="53" stroke="${PALETTE.blue}" stroke-width="1.3"/>
          <line x1="312" y1="59" x2="448" y2="59" stroke="${PALETTE.blue}" stroke-width="1.3"/>
          <text x="380" y="92" text-anchor="middle" fill="${PALETTE.text}" font-weight="700" font-size="10.5">Tétramères apolaires (sans ATP)</text>
          <text x="380" y="110" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Kératines, vimentine, lamines (résistance)</text>

          <rect x="515" y="12" width="225" height="116" rx="10" fill="rgba(30,41,59,0.7)" stroke="${PALETTE.teal}" stroke-width="1.5"/>
          <text x="627" y="30" text-anchor="middle" fill="${PALETTE.teal}" font-weight="800" font-size="11.5">Microtubule (~25 nm)</text>
          <rect x="550" y="44" width="154" height="24" rx="5" fill="rgba(45,212,191,0.18)" stroke="${PALETTE.teal}" stroke-width="2"/>
          <text x="627" y="60" text-anchor="middle" fill="${PALETTE.text}" font-weight="700" font-size="10">13 protofilaments (α/β Tubuline)</text>
          <text x="627" y="92" text-anchor="middle" fill="${PALETTE.text}" font-weight="700" font-size="10.5">Instabilité dynamique (GTP)</text>
          <text x="627" y="110" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Transport, cils/flagelles, fuseau</text>
        </svg>
        <div class="bc-fig-caption">FIGURE 3.2 : Organisation comparée des trois filaments du cytosquelette (7 nm, 10 nm, 25 nm).</div>
      </div>
    `;
  }

  function svgGeneExpression() {
    return `
      <div class="bc-figure-card">
        <svg viewBox="0 0 760 135" class="bc-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Réplication, Transcription et Traduction">
          <rect x="18" y="16" width="226" height="102" rx="10" fill="rgba(2,132,199,0.16)" stroke="${PALETTE.blue}" stroke-width="1.6"/>
          <text x="131" y="36" text-anchor="middle" fill="${PALETTE.blue}" font-weight="800" font-size="11.5">1. RÉPLICATION (Noyau, Phase S)</text>
          <text x="131" y="55" text-anchor="middle" fill="${PALETTE.text}" font-size="10">Semi-conservatrice (5' → 3')</text>
          <text x="131" y="72" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Hélicase • Primase • ADN Pol III &amp; I</text>
          <text x="131" y="89" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Brin continu + Fragments d'Okazaki + Ligase</text>

          <polygon points="252,67 266,59 266,75" fill="${PALETTE.teal}"/>

          <rect x="272" y="16" width="216" height="102" rx="10" fill="rgba(13,148,136,0.18)" stroke="${PALETTE.teal}" stroke-width="1.6"/>
          <text x="380" y="36" text-anchor="middle" fill="${PALETTE.teal}" font-weight="800" font-size="11.5">2. TRANSCRIPTION (Noyau)</text>
          <text x="380" y="55" text-anchor="middle" fill="${PALETTE.text}" font-size="10">ADN matrice (3'→5') → ARN (5'→3')</text>
          <text x="380" y="72" text-anchor="middle" fill="#cbd5e1" font-size="9.5">ARN polymérase sur promoteur</text>
          <text x="380" y="89" text-anchor="middle" fill="${PALETTE.amber}" font-weight="700" font-size="9.5">Uracile (U) remplace Thymine (T)</text>

          <polygon points="496,67 510,59 510,75" fill="${PALETTE.amber}"/>

          <rect x="516" y="16" width="226" height="102" rx="10" fill="rgba(217,119,6,0.16)" stroke="${PALETTE.amber}" stroke-width="1.6"/>
          <text x="629" y="36" text-anchor="middle" fill="${PALETTE.amber}" font-weight="800" font-size="11.5">3. TRADUCTION (Cytoplasme)</text>
          <text x="629" y="55" text-anchor="middle" fill="${PALETTE.text}" font-size="10">Ribosomes (80S) : ARNm → Protéine</text>
          <text x="629" y="72" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Initiation AUG (Met) • Sites A, P, E</text>
          <text x="629" y="89" text-anchor="middle" fill="#cbd5e1" font-size="9.5">STOP : UAA, UAG, UGA • Dissociation</text>
        </svg>
        <div class="bc-fig-caption">FIGURES 3.7 – 3.9 : Flux de l'information génétique — Réplication, Transcription nucléaire et Traduction cytoplasmique.</div>
      </div>
    `;
  }

  function buildFullChaptersHTML() {
    return `
      <div class="bc-chapters-wrap" id="bc-all-chapters">
        <section class="bc-section" id="bc-ch1">
          <h3>CHAPITRE I — Introduction à la biologie cellulaire</h3>
          <p>
            <strong>Définition :</strong> La biologie cellulaire (ou cytologie) est la science qui étudie la structure, les fonctions, les processus vitaux des cellules, et leurs interactions avec le milieu extérieur.
          </p>
          <div class="bc-box">
            <h4>Fonctions cellulaires essentielles :</h4>
            <ul>
              <li>La production de l'énergie nécessaire au métabolisme et au maintien de l'organisation cellulaire.</li>
              <li>La communication cellulaire (réception et transduction des signaux avec l'environnement).</li>
              <li>La transmission de l'information génétique au cours des divisions cellulaires.</li>
            </ul>
          </div>
          <h4>1. Historique et théorie cellulaire</h4>
          ${svgTimelineHistoire()}
          <div class="bc-box">
            <h4>Les trois postulats de la théorie cellulaire :</h4>
            <ol>
              <li>Tous les êtres vivants sont constitués d'une ou plusieurs cellules.</li>
              <li>La cellule est l'unité fondamentale de structure et d'organisation du vivant.</li>
              <li>Toute cellule se forme à partir de la division d'une cellule préexistante (<em>Omnis cellula e cellula</em>).</li>
            </ol>
          </div>
          <h4>3. Limites de résolution et techniques d'imagerie</h4>
          <p>
            <strong>Pouvoir et limite de résolution :</strong> Capacité minimale d'un instrument d'optique à séparer deux points distincts.
          </p>
          ${svgEchelleResolution()}
          <div class="bc-table-wrap">
            <table class="bc-table">
              <thead>
                <tr>
                  <th>Technique d'imagerie</th>
                  <th>Source &amp; Optique</th>
                  <th>Résolution</th>
                  <th>Applications &amp; Observations</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Microscopie optique (photonique)</strong></td>
                  <td>Lumière visible ; lentilles en verre</td>
                  <td>Environ 0,2 µm (200 nm)</td>
                  <td>Permet de visualiser la cellule, les bactéries et les gros organites (noyau, mitochondries), mais pas les virus ni les macromolécules.</td>
                </tr>
                <tr>
                  <td><strong>Microscopie électronique à transmission (MET)</strong></td>
                  <td>Faisceau d'électrons ; lentilles électromagnétiques</td>
                  <td>Environ 0,2 nm</td>
                  <td>Permet d'observer la structure fine des organites, les virus et les macromolécules en coupe mince.</td>
                </tr>
                <tr>
                  <td><strong>Microscopie électronique à balayage (MEB)</strong></td>
                  <td>Faisceau d'électrons balayant la surface</td>
                  <td>Haute résolution de surface</td>
                  <td>Permet une observation tridimensionnelle (3D) du relief et de la surface des échantillons.</td>
                </tr>
                <tr>
                  <td><strong>Microscopie à fluorescence</strong></td>
                  <td>Lumière d'excitation et fluorophores</td>
                  <td>Variable (selon optique)</td>
                  <td>Utilise des fluorophores émettant de la lumière pour localiser des molécules spécifiques dans la cellule.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h4>4. Organisation générale du vivant : Procaryotes vs Eucaryotes</h4>
          <p>Les êtres vivants se répartissent en deux grands types d'organisation cellulaire :</p>
          ${svgProcaryoteVsEucaryote()}
          <div class="bc-grid-2">
            <div class="bc-box">
              <h4>1. Cellules Procaryotes (Bactéries, Archées)</h4>
              <ul>
                <li>Structure simple, de petite taille (<code>1 à 10 µm</code>).</li>
                <li>Pas de vrai noyau (ADN sous forme de nucléoïde libre dans le cytoplasme) et absence d'organites membraneux.</li>
                <li>Ribosomes <code>70S</code> et division cellulaire par <strong>scissiparité</strong> (fission binaire).</li>
              </ul>
            </div>
            <div class="bc-box">
              <h4>2. Cellules Eucaryotes (Protistes, Champignons, Végétaux, Animaux)</h4>
              <ul>
                <li>Cellules plus grandes (<code>10 à 100 µm</code>), unicellulaires ou pluricellulaires.</li>
                <li>Présence d'un vrai noyau et d'un réseau de compartiments membraneux (mitochondries, réticulum endoplasmique, appareil de Golgi, lysosomes).</li>
                <li>Présence d'un cytosquelette (microtubules, microfilaments), de ribosomes <code>80S</code> et division par <strong>mitose</strong> ou <strong>méiose</strong>.</li>
              </ul>
            </div>
          </div>
        </section>

        <section class="bc-section" id="bc-ch2">
          <h3>CHAPITRE II — La membrane plasmique et les transports membranaires</h3>
          <h4>1. Généralités et structure trilamellaire</h4>
          <ul>
            <li><strong>Définition &amp; Épaisseur :</strong> La membrane plasmique est une structure dynamique, souple et à perméabilité sélective. Elle mesure <code>7 à 8 nm</code> d'épaisseur et forme la frontière entre le milieu intracellulaire (cytosol) et le milieu extracellulaire (liquide interstitiel).</li>
            <li><strong>Aspect en Microscopie Électronique à Transmission (MET) :</strong> L'observation en coupe mince montre une organisation trilamellaire caractérisée par deux feuillets sombres (osmiophiles) entourant un feuillet clair (osmiophobe).</li>
            <li><strong>Composition globale :</strong> La membrane est composée d'environ <strong>40% de lipides</strong> et <strong>60% de protéines</strong>.</li>
          </ul>
          ${svgMembraneMosaique()}
          <h4>2. Composition chimique détaillée des lipides membranaires</h4>
          <p><strong>A. Les Phospholipides :</strong> Molécules amphiphiles présentant deux régions aux propriétés opposées :</p>
          <ol>
            <li><strong>Une tête polaire hydrophile :</strong> Constituée d'un groupement phosphate lié à un alcool polaire (ex. choline, sérine, inositol). Elle est souvent chargée électriquement et possède une forte affinité pour l'eau.</li>
            <li><strong>Deux queues apolaires hydrophobes :</strong> Chaînes d'acides gras associées. En général, une chaîne est saturée (rectiligne) et l'autre est insaturée (présentant un coude).</li>
          </ol>
          <ul>
            <li><strong>Les Glycérophospholipides (phosphoglycérides) :</strong> Formés d'un squelette glycérol estérifié par deux acides gras et un groupement phosphate lié à un alcool. Exemples : <em>Phosphatidylcholine, phosphatidylsérine, phosphatidyléthanolamine, phosphatidylinositol</em>.</li>
            <li><strong>Les Sphingophospholipides :</strong> Formés d'un squelette sphingosine (alcool aminé à longue chaîne) lié à un acide gras et à un phosphate polaire. Exemple : <em>Sphingomyéline</em>.</li>
          </ul>
          <p><strong>B. Les Glycolipides :</strong></p>
          <ul>
            <li><strong>Structure :</strong> Lipides structuraux comportant une partie lipidique hydrophobe (le céramide = sphingosine + acide gras) insérée dans la bicouche et une partie glucidique hydrophile (mono- ou oligosaccharide).</li>
            <li><strong>Types :</strong> Glycéroglycolipides (squelette glycérol) et Sphingoglycolipides (squelette sphingosine).</li>
            <li><strong>Localisation &amp; Rôle :</strong> Situés exclusivement sur la face extracellulaire de la membrane, ils interviennent dans la reconnaissance, la communication cellulaire et la protection (<strong>glycocalyx</strong>).</li>
          </ul>
          <p><strong>C. Le Cholestérol :</strong></p>
          <ul>
            <li><strong>Structure :</strong> Molécule lipophile amphiphile comprenant un noyau stéroïde rigide, une queue hydrocarbonée hydrophobe et un groupement hydroxyle (<code>-OH</code>) hydrophile. Il représente environ <strong>25% (un quart)</strong> des lipides membranaires.</li>
            <li>
              <strong>Fonctions clés d'examen :</strong>
              <ol>
                <li><strong>Régulateur thermique de la fluidité :</strong> À température élevée, il limite la fluidité excessive ; à basse température, il empêche la rigidification/solidification.</li>
                <li><strong>Stabilisation :</strong> Rend la bicouche plus compacte et moins perméable aux petites molécules hydrosolubles.</li>
                <li><strong>Radeaux lipidiques (lipid rafts) :</strong> Participe à la formation de microdomaines membranaires riches en cholestérol et sphingolipides, impliqués dans la signalisation.</li>
              </ol>
            </li>
          </ul>
          <h4>3. Protéines et Glycoprotéines membranaires &amp; Fluidité</h4>
          <ul>
            <li><strong>A. Protéines intégrales (intrinsèques / transmembranaires) :</strong> Traversent totalement la bicouche lipidique. Possèdent un ou plusieurs segments transmembranaires sous forme d'hélices α composés d'environ 20 acides aminés apolaires (non chargés) en interaction hydrophobe avec les queues d'acides gras. Ne peuvent être extraites de la membrane que par l'utilisation de détergents.</li>
            <li>
              <strong>B. Protéines périphériques (extrinsèques) :</strong> Situées entièrement à l'extérieur de la bicouche (face cytosolique ou extracellulaire). Associées soit par des liaisons non covalentes (électrostatiques/hydrogène) avec d'autres protéines ou têtes polaires, soit par des ancrages lipidiques covalents :
              <ul>
                <li><em>Face extracellulaire :</em> Ancrage par des liaisons <strong>GPI</strong> (glyco-phosphatidyl-inositol).</li>
                <li><em>Face intracellulaire :</em> Ancrage par des acides gras (palmitate, myristate) ou des chaînes isoprénoïdes.</li>
              </ul>
            </li>
          </ul>
          <div class="bc-table-wrap">
            <table class="bc-table">
              <thead>
                <tr>
                  <th>Facteur</th>
                  <th>Mécanisme physico-chimique</th>
                  <th>Effet sur la fluidité</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Température</strong></td>
                  <td>Agitation thermique des chaînes hydrocarbonées</td>
                  <td>↑ Température → ↑ Fluidité</td>
                </tr>
                <tr>
                  <td><strong>Degré d'insaturation des acides gras</strong></td>
                  <td>Acides gras insaturés (chaînes coudées) réduisent l'empilement ; acides gras saturés (chaînes droites) s'empilent étroitement</td>
                  <td>Insaturés → ↑ Fluidité ; Saturés → ↓ Fluidité</td>
                </tr>
                <tr>
                  <td><strong>Longueur des chaînes</strong></td>
                  <td>Chaînes courtes : moins d'interactions hydrophobes de Van der Waals entre queues</td>
                  <td>Chaînes courtes → ↑ Fluidité</td>
                </tr>
                <tr>
                  <td><strong>Cholestérol</strong></td>
                  <td>Effet tampon bi-directionnel selon la température</td>
                  <td>Maintient une fluidité intermédiaire</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h4>4. Les transports membranaires</h4>
          <p><strong>A. Transport passif (Sans dépense d'énergie / ATP, selon le gradient) :</strong></p>
          <ul>
            <li><strong>Diffusion simple :</strong> Directement à travers la bicouche lipidique, sans protéine de transport. Concerne les gaz (<code>O₂</code>, <code>CO₂</code>), les molécules hydrophobes (benzène) et les petites molécules polaires non chargées (<code>H₂O</code>, éthanol). Processus non sélectif, vitesse linéaire sans saturation.</li>
            <li><strong>Diffusion facilitée :</strong> Nécessite des protéines de transport (protéines porteuses / <strong>perméases</strong> ou protéines de canal / <strong>canaux ioniques</strong>). Permet le passage de molécules polaires et chargées (glucose, acides aminés, ions). Processus spécifique et saturable (atteint une vitesse maximale <code>Vmax</code>).</li>
            <li><strong>Osmose :</strong> Déplacement passif de l'eau à travers une membrane semi-perméable d'un milieu moins concentré en solutés (<strong>hypotonique</strong> → entrée d'H₂O, turgescence / hémolyse) vers un milieu plus concentré (<strong>hypertonique</strong> → sortie d'H₂O, crénelure / plasmolyse) jusqu'à l'équilibre osmotique (milieu <strong>isotonique</strong>).</li>
          </ul>
          <p><strong>B. Transport actif (Avec dépense d'énergie, contre le gradient) :</strong></p>
          ${svgTransportsEtPompe()}
          <ul>
            <li><strong>Transport actif primaire :</strong> Utilise directement l'énergie issue de l'hydrolyse de l'ATP. Exemple phare : La pompe <code>Na⁺/K⁺-ATPase</code>, qui expulse <code>3 Na⁺</code> vers l'extérieur et fait entrer <code>2 K⁺</code> vers l'intérieur.</li>
            <li><strong>Transport actif secondaire :</strong> Utilise l'énergie d'un gradient électrochimique créé par un transport primaire (ex. cotransporteur <code>Na⁺ / Glucose</code>).</li>
            <li>
              <strong>Types de systèmes de transporteurs :</strong>
              <ul>
                <li><strong>Uniport :</strong> Transport d'une seule molécule.</li>
                <li><strong>Symport :</strong> Transport de deux molécules dans le même sens (ex. <code>Na⁺</code> et glucose).</li>
                <li><strong>Antiport :</strong> Transport de deux molécules dans des sens opposés (ex. perméase <code>Na⁺/H⁺</code>).</li>
              </ul>
            </li>
          </ul>
          <p><strong>C. Transport en vrac (Voie vésiculaire) :</strong></p>
          <ul>
            <li><strong>Endocytose :</strong> Invagination de la membrane formant des vésicules vers l'intérieur (ex. <strong>phagocytose</strong> pour ingérer des particules solides/bactéries, <strong>pinocytose</strong> pour les liquides/solutés).</li>
            <li><strong>Exocytose :</strong> Fusion de vésicules sécrétoires avec la membrane plasmique pour déverser leur contenu dans le milieu extracellulaire.</li>
          </ul>
        </section>

        <section class="bc-section" id="bc-ch3-p1">
          <h3>CHAPITRE III (PARTIE 1) — Le Hyaloplasme / Cytosol</h3>
          <h4>1. Définitions et caractéristiques générales</h4>
          <ul>
            <li><strong>Hyaloplasme :</strong> Représente le milieu intérieur de la cellule compris entre la face interne de la membrane plasmique et la face externe de l'enveloppe nucléaire. Il forme une phase liquide sous forme de gel visqueux comportant le cytosol et divers organites/structures en suspension.</li>
            <li><strong>Cytosol :</strong> Désigne la phase liquide proprement dite dans laquelle baignent les organites.</li>
            <li><strong>Composition chimique et volume :</strong> Occupe environ <strong>54%</strong> du volume cellulaire et est composé de <strong>85% d'eau</strong>. Il contient des petites molécules (ions <code>Na⁺</code>, <code>K⁺</code>, <code>Ca²⁺</code> ; gaz dissous <code>CO₂</code>, <code>O₂</code>), des molécules de taille moyenne (glucides, lipides, acides aminés, nucléotides) et des macromolécules (polysaccharides, protéines, enzymes, ARN, ribosomes libres et leurs deux sous-unités).</li>
          </ul>
          <h4>2. Organisation structurale au microscope</h4>
          ${svgCytosqueletteTroisTypes()}
          <ol>
            <li>
              <strong>Structure fibrillaire (Le Cytosquelette) :</strong> Réseau de filaments assurant le maintien et les mouvements cellulaires :
              <ul>
                <li><strong>Microfilaments (filaments d'actine) :</strong> Les plus fins (<code>~7 nm</code> de diamètre), impliqués dans la forme, la mobilité et la division cellulaire.</li>
                <li><strong>Filaments intermédiaires :</strong> Diamètre intermédiaire (<code>~10 nm</code>), apportent la résistance mécanique et la stabilité structurelle.</li>
                <li><strong>Microtubules :</strong> Les plus épais (<code>~25 nm</code> de diamètre), impliqués dans le transport intracellulaire, le positionnement des organites et la formation du fuseau mitotique.</li>
              </ul>
            </li>
            <li>
              <strong>Structure granulaire (Substances de réserve) :</strong>
              <ul>
                <li><strong>Granules lipidiques (inclusions/gouttelettes) :</strong> Stockage de réserves énergétiques sous forme de graisses.</li>
                <li><strong>Granules de glycogène :</strong> Particulièrement abondants dans les hépatocytes (cellules du foie) et les cellules musculaires.</li>
              </ul>
            </li>
            <li><strong>Structure globulaire :</strong> Globules protéiques (ex. stockage d'enzymes digestives dans le pancréas) ou lipidiques (tissus adipeux).</li>
          </ol>
          <h4>3. Fonctions et rôles majeurs du cytosol</h4>
          <ul>
            <li><strong>Carrefour et siège métabolique :</strong> Lieu où se déroulent des voies métaboliques essentielles comme la <strong>glycolyse</strong>, la synthèse de certains acides gras et la biosynthèse des protéines par les ribosomes libres.</li>
            <li><strong>Site d'initiation de la synthèse protéique :</strong> La traduction de toutes les protéines débute toujours dans le cytosol.</li>
            <li><strong>Site de dégradation des protéines (Protéolyse) :</strong> Réalisée par des complexes protéiques spécifiques appelés <strong>protéasomes</strong> (dégradation des facteurs de transcription ou des protéines régulatrices du cycle cellulaire).</li>
            <li><strong>Transduction de signaux et transport :</strong> Transmet les signaux de la membrane vers le noyau et assure la diffusion rapide des métabolites.</li>
            <li><strong>Lieu de stockage :</strong> Réserve de glycogène et d'inclusions lipidiques.</li>
          </ul>
        </section>

        <section class="bc-section" id="bc-ch3-p2">
          <h3>CHAPITRE III (PARTIE 2) — Le Noyau Cellulaire &amp; l'Information Génétique</h3>
          <h4>1. Définition et architecture du noyau</h4>
          <p>
            <strong>Définition :</strong> Le noyau est un organite délimité par une double membrane (l'enveloppe nucléaire) qui renferme la quasi-totalité de l'ADN cellulaire. Il contrôle l'expression génique, la réplication et dirige l'ensemble des activités de la cellule.
          </p>
          <ul>
            <li><strong>L'Enveloppe nucléaire :</strong> Constituée d'une membrane externe (portant des ribosomes et en continuité directe avec le réticulum endoplasmique rugueux) et d'une membrane interne. Les deux membranes sont séparées par un espace périnucléaire de <code>20 à 50 nm</code>.</li>
            <li><strong>La Lamina nucléaire :</strong> Couche protéique sous-jacente à la membrane interne (<code>10 à 20 nm</code> d'épaisseur), formée de filaments intermédiaires (<strong>lamines A, B et C</strong>). Elle confère au noyau sa forme et sa rigidité.</li>
            <li><strong>Les Pores nucléaires :</strong> Complexes protéiques formés de 8 structures (<strong>nucléoporines</strong>) traversant l'enveloppe nucléaire. Ils assurent les échanges sélectifs (importation de protéines nucléaires, exportation des ARN).</li>
            <li><strong>Le Nucléoplasme :</strong> Liquide visqueux (<code>70% à 90%</code> d'eau, <code>pH ~7</code>) qui entoure la chromatine et le nucléole. Il contient les enzymes et nucléotides nécessaires aux réactions de réplication et de transcription.</li>
            <li><strong>Le Nucléole :</strong> Structure dense non entourée de membrane située dans le noyau. C'est le lieu de la synthèse de l'ARN ribosomique (ARNr) et de l'assemblage des sous-unités ribosomiques (<code>40S</code> et <code>60S</code> → ribosome <code>80S</code> actif dans le cytoplasme).</li>
          </ul>
          <h4>2. Chromatine et Chromosomes</h4>
          <ul>
            <li><strong>Chromatine :</strong> Association d'ADN et de protéines (histones) représentant la forme décondensée du matériel génétique pendant l'interphase.</li>
            <li><strong>Euchromatine :</strong> Forme claire, diffuse et décondensée, transcriptionnellement active.</li>
            <li><strong>Hétérochromatine :</strong> Forme dense et opaque située principalement en périphérie (contre la lamina), transcriptionnellement peu active / silencieuse.</li>
            <li><strong>Chromosomes :</strong> Forme très condensée de la chromatine visible uniquement lors de la division cellulaire (mitose/méiose). Ils prennent une forme en X à deux chromatides sœurs reliées par le centromère (hiérarchie : double hélice ADN 2 nm → nucléosomes 11 nm [octamère H2A, H2B, H3, H4 + H1] → fibre de 30 nm / solénoïde → boucles de 300 nm → chromosome 1400 nm).</li>
          </ul>
          <h4>3. Les processus génétiques nucléaires (et traduction cytoplasmique)</h4>
          ${svgGeneExpression()}
          <ul>
            <li>
              <strong>A. Réplication de l'ADN (Semi-conservatrice) :</strong>
              <ol>
                <li><em>Initiation :</em> L'hélicase déroule la double hélice aux origines de réplication en rompant les liaisons hydrogène. La primase pose une amorce d'ARN.</li>
                <li><em>Élongation :</em> L'ADN polymérase III synthétise le brin continu (<code>5' → 3'</code>) et le brin retardé (discontinu) sous forme de fragments d'Okazaki. L'ADN polymérase I remplace les amorces et l'ADN ligase soude les fragments.</li>
                <li><em>Terminaison :</em> Séparation des deux molécules d'ADN filles identiques.</li>
              </ol>
            </li>
            <li><strong>B. Transcription de l'ADN en ARN :</strong> L'ARN polymérase se fixe sur le promoteur de l'ADN, ouvre la bulle de transcription et synthétise un brin d'ARN complémentaire au brin matrice dans le sens <code>5' → 3'</code> (l'<strong>Uracile</strong> remplace la Thymine).</li>
            <li>
              <strong>C. Traduction (dans le cytoplasme) :</strong> Réalisée par les ribosomes pour fabriquer des protéines à partir de l'ARNm :
              <ol>
                <li><em>Initiation :</em> Débute au codon d'initiation <strong>AUG</strong> (code pour la Méthionine) avec l'ARNt spécifique.</li>
                <li><em>Élongation :</em> Formation des liaisons peptidiques entre acides aminés (sites <strong>A, P, E</strong> du ribosome).</li>
                <li><em>Terminaison :</em> Arrivée à un codon STOP (<strong>UAA, UAG ou UGA</strong>) provoquant la libération de la protéine et la dissociation du ribosome.</li>
              </ol>
            </li>
          </ul>
        </section>

        <section class="bc-section" id="bc-ch3-p3">
          <h3>CHAPITRE III (PARTIE 3) — Les Organites Cytoplasmiques &amp; le Système Endomembranaire</h3>
          <h4>4. La Mitochondrie</h4>
          <p>
            <strong>Définition &amp; Morphologie :</strong> Organite filiforme ou granulaire (<code>0,5 à 1 µm</code> de diamètre, <code>1 à 4 µm</code> de longueur), qualifié de « centrale énergétique » de la cellule.
          </p>
          <p><strong>A. Organisation structurale (5 compartiments) :</strong></p>
          <ul>
            <li><strong>Membrane externe (5 à 7 nm) :</strong> Entoure l'organite et contient de nombreuses <strong>porines</strong> (canaux de 2 à 3 nm) permettant le passage libre de molécules de poids moléculaire <code>&lt; 10 000 Daltons</code>.</li>
            <li><strong>Espace intermembranaire (4 à 7 nm) :</strong> De composition très proche du cytosol, il accumule les protons (<code>H⁺</code>) pompés par la chaîne respiratoire et contient des facteurs pro-apoptotiques.</li>
            <li><strong>Membrane interne (4 à 6 nm) :</strong> Composée de <strong>80% de protéines</strong> et <strong>20% de lipides</strong>. Elle contient des <strong>cardiolipines</strong> (lipides particuliers assurant son imperméabilité aux ions et protons), les complexes de la chaîne respiratoire, des perméases ADP/ATP et l'<strong>ATP synthétase</strong>.</li>
            <li><strong>Crêtes mitochondriales :</strong> Replis invaginés de la membrane interne augmentant la surface de phosphorylation oxydative (très nombreuses dans le muscle cardiaque, faibles dans les fibroblastes).</li>
            <li><strong>Matrice mitochondriale :</strong> Contient des <strong>mitoribosomes (15 nm)</strong>, 1 à 7 copies d'<strong>ADN mitochondrial circulaire</strong> (non associé aux histones), des coenzymes et les enzymes du cycle de Krebs.</li>
          </ul>
          <p><strong>B. Respiration cellulaire aérobie &amp; Bilan énergétique :</strong></p>
          <ul>
            <li><strong>Glycolyse (cytosol) :</strong> Dégradation d'1 molécule de glucose en 2 pyruvates + <code>2 ATP</code> + <code>2 NADH,H⁺</code>.</li>
            <li><strong>Cycle de Krebs (matrice) :</strong> Décarboxylation et oxydation du pyruvate.</li>
            <li><strong>Chaîne respiratoire (membrane interne) :</strong> Transfert séquentiel des électrons des coenzymes réduits (<code>NADH,H⁺</code> et <code>FADH₂</code>), pompage de protons vers l'espace intermembranaire et phosphorylation de l'ADP en ATP par l'ATP synthétase.</li>
            <li><strong>Bilan énergétique global :</strong> La dégradation complète d'une molécule de glucose permet la synthèse de <strong>36 ATP</strong>.</li>
          </ul>
          <h4>5. Le Réticulum Endoplasmique (RE)</h4>
          <p>
            <strong>Définition &amp; Composition globale :</strong> Réseau complexe de canaux tubulaires et de citernes entourant le noyau. La membrane du RE contient <strong>70% de protéines</strong> et <strong>30% de lipides</strong>, présentant une asymétrie de répartition entre la face cytosolique et la face luminale.
          </p>
          <ul>
            <li>
              <strong>A. Réticulum Endoplasmique Rugueux (RER / REG) :</strong>
              <ul>
                <li><em>Organisation :</em> Sacs aplatis (citernes) tapissés de ribosomes sur la face cytosolique.</li>
                <li><em>Synthèse &amp; Translocation protéique :</em> Le peptide signal de la protéine en cours de synthèse est reconnu par la particule <strong>SRP</strong> (Signal Recognition Particle), orientant le ribosome vers le canal membranaire (<strong>translocon</strong>) du RER.</li>
                <li><em>N-Glycosylation des protéines :</em> Assemblage d'un oligosaccharide à 14 sucres (<code>2 GlcNAc + 9 mannoses + 3 glucoses</code>) sur un lipide d'ancrage, le <strong>dolichol-phosphate</strong>. L'ensemble est transféré sur un résidu d'asparagine (<strong>Asn</strong>) par l'oligosaccharyltransférase, suivi de l'élimination de 3 glucoses et 1 mannose pour le contrôle de qualité.</li>
              </ul>
            </li>
            <li>
              <strong>B. Réticulum Endoplasmique Lisse (REL) :</strong>
              <ul>
                <li><em>Organisation :</em> Réseau de petits tubules et vésicules dépourvus de ribosomes.</li>
                <li><em>Biosynthèse lipidique :</em> Synthèse des phospholipides membranaires (ex. phosphatidylcholine à partir de glycérol-3-phosphate via l'acyltransférase, la phosphatase et la choline phosphotransférase), triglycérides et cholestérol.</li>
                <li><em>Synthèse des hormones stéroïdes :</em> Produites à partir de l'hydroxylation du cholestérol (œstrogènes, testostérone, progestérone, cortisol) par les enzymes <strong>Cytochrome P450</strong>.</li>
                <li><em>Détoxification cellulaire :</em> Hydroxylation de molécules toxiques et médicaments par le Cytochrome P450 (utilisant NADPH et O₂), les rendant hydrosolubles pour être éliminées.</li>
                <li><em>Gestion du Calcium (Ca²⁺) :</em> Stockage actif des ions Ca²⁺ cytosoliques par des pompes <code>Ca²⁺-ATPases</code> (piégés par la calséquestrine) et libération rapide dans le cytosol via des canaux calciques lors d'une signalisation.</li>
              </ul>
            </li>
          </ul>
          <h4>6. L'Appareil de Golgi (AG)</h4>
          <ul>
            <li><strong>Structure &amp; Organisation :</strong> Décrit par Camillo Golgi en 1898, constitué de dictyosomes (empilements de 4 à 8 saccules aplatis parallèles) associés à des vésicules.</li>
            <li>
              <strong>Polarité fonctionnelle :</strong>
              <ul>
                <li><strong>Face cis (convexe / face de formation) :</strong> Située près du RE, elle reçoit les vésicules de transition issues du RER.</li>
                <li><strong>Zone médiane :</strong> Transit et maturation enzymatique des glycoprotéines et glycolipides.</li>
                <li><strong>Face trans (concave / face de maturation) :</strong> Réseau trans-golgien d'où s'échappent les vésicules de sécrétion, les vésicules membranaires et les lysosomes.</li>
              </ul>
            </li>
            <li><strong>Composition chimique :</strong> Membranes composées de <code>35 à 40%</code> de lipides et <code>60 à 65%</code> de protéines, extrêmement riches en glycosyltransférases, sulfotransférases et phosphotransférases.</li>
            <li><strong>Rôles majeurs :</strong> Glycosylation &amp; Sulfatation ; Tri &amp; Emballage ; Stockage temporaire (ex. insuline dans les cellules β du pancréas) ; Biosynthèse de polysaccharides (pectines et hémicelluloses de la paroi végétale).</li>
            <li><strong>Biogenèse :</strong> Renouvellement continu par maturation cisternale progressive de la face cis vers la face trans.</li>
          </ul>
          <h4>7. Les Lysosomes</h4>
          <ul>
            <li><strong>Structure &amp; Caractéristiques :</strong> Vésicules sphériques ou ovalaires (<code>0,1 à 2 µm</code>) délimitées par une membrane simple. Caractérisés par une matrice à pH très acide (<code>4,5 à 5,5</code>). Organites absents chez les cellules végétales.</li>
            <li><strong>Composition chimique :</strong> Membrane lysosomale avec pompes à protons (<code>H⁺-ATPases</code>) et glycoprotéines protectrices contre l'auto-digestion ; matrice contenant plus de <strong>60 hydrolases acides</strong> différentes (nucléases, protéases, lipases) actives exclusivement en milieu acide.</li>
            <li><strong>Rôles cellulaires :</strong> Digestion intracellulaire par <strong>hétérophagie</strong> (destruction de bactéries et pathogènes par les macrophages), <strong>autophagie</strong> (recyclage des organites vieillissants) et <strong>crinophagie</strong> (dégradation des granules de sécrétion devenus inutiles).</li>
            <li><strong>Biogenèse :</strong> Synthèse des hydrolases au RER → marquage au <strong>Mannose-6-Phosphate (M6P)</strong> dans le cis-Golgi → fixation aux récepteurs M6P du trans-Golgi → adressage vers les endosomes par des vésicules → l'acidification sépare l'enzyme du récepteur qui est recyclé.</li>
          </ul>
          <h4>8. Les Peroxysomes</h4>
          <ul>
            <li><strong>Structure &amp; Distribution :</strong> Organites sphériques (<code>0,1 à 1 µm</code>) entourés d'une seule membrane, formant un réseau canaliculaire dynamique. Très abondants dans les neurones, le foie (<code>1 000</code> par hépatocyte) et les reins.</li>
            <li><strong>Composition enzymatique :</strong> Membrane (70% de protéines non glycosylées, perméases ABC et peroxines) ; matrice contenant des <strong>oxydases</strong> (consomment O₂ et produisent <code>H₂O₂</code>) et des <strong>catalases</strong> (hémoprotéines éliminant immédiatement <code>H₂O₂</code> toxique en <code>H₂O + O₂</code>).</li>
            <li><strong>Rôles majeurs :</strong> β-oxydation des acides gras à longue chaîne ; synthèse des plasmalogènes (gaine de myéline des neurones) ; synthèse des acides biliaires à partir du cholestérol (dans le foie) ; détoxication par oxydation de 50% de l'alcool ingéré dans le foie en acétaldéhyde grâce aux catalases.</li>
          </ul>
        </section>

        <section class="bc-section" id="bc-ch4">
          <h3>CHAPITRE IV — Le Cytosquelette</h3>
          <h4>1. Définition et organisation générale</h4>
          <p>
            <strong>Définition :</strong> Réseau tridimensionnel complexe de filaments protéiques qui parcourt l'ensemble du cytoplasme, constituant l'armature et le squelette intracellulaire de la cellule eucaryote. Structure extrêmement dynamique lors de la migration, la division et les modifications de forme.
          </p>
          <ul>
            <li><strong>Trois principaux types de filaments :</strong> Microfilaments d'actine (<code>~7 nm</code>), Filaments intermédiaires (<code>~10 nm</code>), Microtubules (<code>~25 nm</code>).</li>
            <li><strong>Localisation :</strong> Cytosol (les 3 types simultanément) ; Nucléoplasme (uniquement les lamines) ; Cortex cellulaire (filaments d'actine sous-membranaires).</li>
          </ul>
          <h4>2. Les Microtubules</h4>
          <ul>
            <li><strong>A. Structure et composition chimique :</strong> Tubes creux de <code>~25 nm</code> de diamètre externe, formés de <strong>13 protofilaments</strong> cylindriques autour d'un canal central. Chaque protofilament résulte de la polymérisation en chaîne de dimères d'<strong>α-tubuline</strong> et <strong>β-tubuline</strong>.</li>
            <li><strong>B. Propriétés fondamentales :</strong> Polarité structurale (extrémité <strong>(+)</strong> à croissance rapide, extrémité <strong>(-)</strong> à croissance lente ancrée au centrosome / MTOC) et <strong>instabilité dynamique</strong> (polymérisation liée au GTP et dépolymérisation / catastrophe par perte de la coiffe GTP).</li>
            <li><strong>C. Les deux classes :</strong> Microtubules <strong>labiles</strong> (cytosoliques/interphasiques, sensibles au froid et à la <strong>colchicine</strong>) et Microtubules <strong>stables</strong> (associés aux protéines <strong>MAP</strong>, résistants au froid et aux agents dépolymérisants : axonémaux des cils/flagelles, centrioliques, fuseau mitotique).</li>
            <li><strong>D. Fonctions majeures :</strong> Maintien de l'architecture et de la forme ; rails de guidage pour le transport intracellulaire ; formation du fuseau mitotique et séparation des chromosomes (anaphase) ; croissance et guidage des axones et dendrites.</li>
          </ul>
          <h4>3. Les Microfilaments d'Actine</h4>
          <ul>
            <li><strong>A. Structure et polymérisation :</strong> Filaments fins de <code>7 nm</code> de diamètre formés d'<strong>actine G</strong> (globulaire) qui polymérise en présence d'ATP et d'ions (<code>Mg²⁺</code> ou <code>Ca²⁺</code>) en double brin hélicoïdal appelé <strong>actine F</strong>. Extrémité <strong>(+)</strong> à polymérisation rapide, extrémité <strong>(-)</strong> à dissociation préférentielle.</li>
            <li><strong>B. Protéines associées :</strong> Protéines de coiffage (<em>capping proteins</em>) ; organisation en faisceaux/réseaux (<strong>fimbrine</strong> : faisceaux parallèles serrés des microvillosités ; <strong>α-actinine</strong> : faisceaux espacés ; <strong>filamine</strong> : réseaux tridimensionnels) ; complexe contractile du sarcomère (actine F + tropomyosine + troponine).</li>
            <li><strong>C. Fonctions cellulaires clés :</strong> Support mécanique et cortex cellulaire ; formation des microvillosités ; motilité cellulaire et pseudopodes (phagocytose) ; jonctions d'adhérence et contraction musculaire avec la myosine.</li>
          </ul>
          <h4>4. Les Filaments Intermédiaires (FI)</h4>
          <ul>
            <li><strong>A. Caractéristiques et assemblage :</strong> Diamètre de <code>10 nm</code>, les plus stables et moins dynamiques, <strong>dépourvus de polarité</strong>. Assemblage : Monomères → Dimère parallèle → Tétramère antiparallèle apolaire → Protofilaments bout à bout → Enroulement de 8 protofilaments (<code>10 nm</code>).</li>
            <li><strong>C. Fonctions majeures :</strong> Résistance aux forces de traction et déformations mécaniques ; ancrage aux <strong>desmosomes</strong> et <strong>hémidesmosomes</strong> ; maintien de la forme du noyau via la lamina nucléaire.</li>
          </ul>
          <div class="bc-table-wrap">
            <table class="bc-table">
              <thead>
                <tr>
                  <th>Type / Catégorie</th>
                  <th>Protéine spécifique</th>
                  <th>Localisation &amp; Tissus</th>
                  <th>Rôle principal</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Type I (Kératines)</strong></td>
                  <td>Kératines (acides et basiques)</td>
                  <td>Cellules épithéliales, épiderme, cheveux, ongles</td>
                  <td>Protection contre les contraintes mécaniques, formation des phanères</td>
                </tr>
                <tr>
                  <td><strong>Type II (Vimentine / Desmine)</strong></td>
                  <td>Vimentine</td>
                  <td>Cellules mésenchymateuses (fibroblastes, endothélium, cellules immunitaires)</td>
                  <td>Soutien structural et soutien de la migration cellulaire</td>
                </tr>
                <tr>
                  <td><strong>Type II (Suite)</strong></td>
                  <td>Desmine</td>
                  <td>Cellules musculaires (lisses, squelettiques, cardiaques)</td>
                  <td>Maintien de l'architecture des myofibrilles et des sarcomères</td>
                </tr>
                <tr>
                  <td><strong>Type III (Neurofilaments)</strong></td>
                  <td>Neurofilaments (NFL, NFM, NFH)</td>
                  <td>Axones et dendrites des neurones</td>
                  <td>Rigidité, calibre et stabilité mécanique des axones</td>
                </tr>
                <tr>
                  <td><strong>Type IV (Lamines)</strong></td>
                  <td>Lamines A, B et C</td>
                  <td>Face interne de l'enveloppe nucléaire (lamina)</td>
                  <td>Rigidité du noyau, organisation de la chromatine ; dépolymérisation en mitose</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section class="bc-section" id="bc-ch5">
          <h3>CHAPITRE V — Le Cycle Cellulaire, la Mitose et la Méiose</h3>
          <h4>1. Définition et grandes phases du cycle cellulaire</h4>
          <p>
            <strong>Définition :</strong> Ensemble des événements moléculaires, biochimiques et morphologiques qui se déroulent dans une cellule entre sa formation (à partir d'une cellule mère) et sa division en deux cellules filles. Comprend l'<strong>Interphase</strong> (croissance, métabolisme, réplication de l'ADN) et la <strong>Phase M</strong> (division nucléaire et cytoplasmique).
          </p>
          <h4>2. Les étapes détaillées de l'Interphase</h4>
          <ul>
            <li><strong>Phase G1 (Gap 1 / Présynthèse) :</strong> Croissance cellulaire et accumulation de réserves énergétiques ; synthèse active des ARN (ARNm, ARNr, ARNt) et des protéines structurales et enzymatiques.</li>
            <li><strong>Phase S (Synthèse) :</strong> Duplication / réplication semi-conservatrice de l'ADN (le capital génétique passe de <code>Q</code> à <code>2Q</code> d'ADN), synthèse des protéines histones et duplication des centrioles / du centrosome.</li>
            <li><strong>Phase G2 (Gap 2 / Prémitotique) :</strong> Poursuite de la croissance et vérification de l'intégrité de l'ADN répliqué ; synthèse des facteurs protéiques et structures nécessaires à la mitose (tubulines, protéines de condensation).</li>
          </ul>
          <h4>3. La Mitose (Phase M)</h4>
          <p>
            <strong>Définition :</strong> Division nucléaire propre aux cellules eucaryotes répartissant équitablement les chromosomes dupliqués entre deux noyaux fils, aboutissant après cytocinèse à <strong>2 cellules filles génétiquement identiques</strong> (maintien du stock diploïde <code>2n → 2n</code>).
          </p>
          <p><code>[Prophase] → [Prométaphase] → [Métaphase] → [Anaphase] → [Télophase] (Cytocinèse)</code></p>
          <ul>
            <li><strong>Prophase :</strong> Condensation de la chromatine en chromosomes en X (2 chromatides sœurs unies par le centromère) ; éloignement des centrosomes vers les pôles opposés ; désorganisation progressive du nucléole et début du fuseau mitotique.</li>
            <li><strong>Prométaphase :</strong> Désassemblage de l'enveloppe nucléaire par phosphorylation des lamines ; assemblage des kinétochores sur les centromères ; fixation des microtubules kinétochoriens aux kinétochores et organisation des microtubules polaires et astraux.</li>
            <li><strong>Métaphase :</strong> Alignement maximal des chromosomes sur le plan médian formant la <strong>plaque équatoriale</strong> ; validation par le point de contrôle du fuseau (<em>spindle assembly checkpoint</em>).</li>
            <li><strong>Anaphase :</strong> Clivage synchrone des centromères séparant les chromatides sœurs en chromosomes indépendants à 1 chromatide ; raccourcissement des microtubules kinétochoriens et allongement des microtubules polaires.</li>
            <li><strong>Télophase :</strong> Arrivée des chromosomes aux pôles et début de leur décondensation en chromatine ; reconstitution de l'enveloppe nucléaire, réapparition des nucléoles et désassemblage du fuseau mitotique.</li>
            <li><strong>Cytocinèse (Cytodiérèse) :</strong> Division du cytoplasme par un anneau contractile d'actine et de myosine chez l'animal (ou <strong>phragmoplaste</strong> chez le végétal), séparant physiquement les 2 cellules filles.</li>
          </ul>
          <h4>4. La Méiose</h4>
          <p>
            <strong>Définition :</strong> Division cellulaire au cours de laquelle une cellule-mère diploïde (<code>2n</code>) subit deux divisions successives précédées d'une seule réplication d'ADN, aboutissant à <strong>4 cellules filles haploïdes (<code>n</code>)</strong> génétiquement différentes (formation des gamètes et brassage génétique).
          </p>
          <p><code>Cellule mère (2n, ADN répliqué) → Méiose I (Réductionnelle) → 2 Cellules (n, ADN double) → Méiose II (Équationnelle) → 4 Gamètes (n, ADN simple)</code></p>
          <ul>
            <li>
              <strong>A. Méiose I : Division Réductionnelle (passage de 2n à n) :</strong>
              <ul>
                <li><em>Prophase I (la plus longue) :</em> Condensation de la chromatine, appariement des chromosomes homologues formant des <strong>bivalents (ou tétrades)</strong>, disparition du nucléole et de l'enveloppe nucléaire, mise en place du fuseau méiotique.</li>
                <li><em>Métaphase I :</em> Alignement des bivalents sur la plaque équatoriale avec orientation aléatoire (brassage interchromosomique).</li>
                <li><em>Anaphase I :</em> Séparation des chromosomes homologues de chaque bivalent et migration des chromosomes entiers (chacun à 2 chromatides sœurs) vers les pôles opposés.</li>
                <li><em>Télophase I &amp; Cytocinèse I :</em> Reconstitution transitoire des noyaux et division du cytoplasme → 2 cellules filles haploïdes (<code>n</code>) avec chromosomes à 2 chromatides.</li>
              </ul>
            </li>
            <li>
              <strong>B. Méiose II : Division Équationnelle (maintien de n, sans réplication préalable) :</strong>
              <ul>
                <li><em>Prophase II :</em> Re-condensation des chromosomes et formation d'un nouveau fuseau dans chaque cellule fille.</li>
                <li><em>Métaphase II :</em> Alignement individuel des chromosomes par leur centromère sur la plaque équatoriale.</li>
                <li><em>Anaphase II :</em> Séparation des centromères et des chromatides sœurs vers les pôles opposés.</li>
                <li><em>Télophase II &amp; Cytocinèse II :</em> Décondensation, réapparition des enveloppes nucléaires et division cytoplasmique → 4 cellules filles haploïdes (<code>n</code>) à 1 chromatide.</li>
              </ul>
            </li>
          </ul>
          <h4>5. Tableau comparatif synthétique : Mitose vs Méiose</h4>
          <div class="bc-table-wrap">
            <table class="bc-table">
              <thead>
                <tr>
                  <th>Critères d'examen</th>
                  <th>Mitose</th>
                  <th>Méiose</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Nombre de divisions</strong></td>
                  <td>1 seule division</td>
                  <td>2 divisions successives (Méiose I et II)</td>
                </tr>
                <tr>
                  <td><strong>Réplication de l'ADN</strong></td>
                  <td>1 réplication avant la division</td>
                  <td>1 seule réplication avant la Méiose I</td>
                </tr>
                <tr>
                  <td><strong>Appariement des homologues</strong></td>
                  <td>Absent</td>
                  <td>Présent (formation de bivalents en Prophase I)</td>
                </tr>
                <tr>
                  <td><strong>Alignement en métaphase</strong></td>
                  <td>Chromosomes alignés individuellement</td>
                  <td>Bivalents en Métaphase I ; Chromosomes individuellement en Métaphase II</td>
                </tr>
                <tr>
                  <td><strong>Séparation en anaphase</strong></td>
                  <td>Séparation des chromatides sœurs</td>
                  <td>Séparation des chromosomes homologues (Anaphase I) puis des chromatides sœurs (Anaphase II)</td>
                </tr>
                <tr>
                  <td><strong>Nombre de cellules obtenues</strong></td>
                  <td>2 cellules filles</td>
                  <td>4 cellules filles</td>
                </tr>
                <tr>
                  <td><strong>Ploïdie des cellules filles</strong></td>
                  <td>Conservée (Diploïde : <code>2n → 2n</code>)</td>
                  <td>Réduite de moitié (Haploïde : <code>2n → n</code>)</td>
                </tr>
                <tr>
                  <td><strong>Patrimoine génétique</strong></td>
                  <td>Identique (clones génétiques)</td>
                  <td>Différent (variabilité &amp; brassage génétique)</td>
                </tr>
                <tr>
                  <td><strong>Rôles biologiques</strong></td>
                  <td>Croissance, régénération tissulaire, reproduction asexuée</td>
                  <td>Production des gamètes pour la reproduction sexuée</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    `;
  }

  function buildBiochimieStyleDetailHTML() {
    const axisButtons = AXES_DATA.map((ax, idx) => `
      <button type="button" class="bc-axe-tab ${idx === 0 ? "active" : ""}" data-axe-id="${ax.id}">
        ${ax.shortTitle}
      </button>
    `).join("");

    const firstAxe = AXES_DATA[0];

    return `
      <div class="bc-detail-page" id="bc-cellulaire-detail-view">
        <button type="button" class="bc-back-btn" id="bc-back-to-disciplines">✕ Retour aux branches</button>

        <div class="bc-detail-header">
          <h2>${BRANCH_TITLE}</h2>
          <p>${BRANCH_SUBTITLE}</p>
        </div>

        <div class="bc-top-split">
          <div class="bc-media-box">
            <div class="bc-media-label">Illustration — ${BRANCH_TITLE}</div>
            <div class="bc-media-frame">
              <img src="${CELLULAIRE_IMG}" alt="${BRANCH_TITLE}" class="bc-media-img" onerror="this.style.display='none'"/>
            </div>
          </div>

          <div class="bc-axes-box">
            <div class="bc-axes-kicker">BIOLOGIE CELLULAIRE • AXES PRINCIPAUX</div>
            <h3>Les axes de Biologie cellulaire</h3>
            <div class="bc-axes-list">
              ${axisButtons}
            </div>
            <div class="bc-axe-card" id="bc-active-axe-card">
              <div class="bc-axe-card-title" id="bc-active-axe-title">${firstAxe.fullTitle}</div>
              <p class="bc-axe-card-desc" id="bc-active-axe-desc">${firstAxe.summary}</p>
              <button type="button" class="bc-jump-axe-btn" id="bc-jump-to-axe" data-target="${firstAxe.target}">
                Aller à la section du cours ↓
              </button>
            </div>
          </div>
        </div>

        <div class="bc-resume-banner" id="bc-toggle-resume" role="button" tabindex="0">
          <span>Résumé complet : Chapitres I à V (Membrane, Hyaloplasme, Noyau, Organites, Cytosquelette, Mitose &amp; Méiose)</span>
          <span class="bc-resume-toggle-icon" id="bc-resume-icon">▼</span>
        </div>

        <div class="bc-resume-content" id="bc-resume-content">
          ${buildFullChaptersHTML()}
        </div>
      </div>
    `;
  }

  function injectCellStyles() {
    if (document.getElementById("bc-cellulaire-styles")) return;
    const style = document.createElement("style");
    style.id = "bc-cellulaire-styles";
    style.textContent = `
      .bc-branch-card {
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
      .bc-branch-card:hover {
        transform: translateY(-3px);
        border-color: #38bdf8;
        box-shadow: 0 12px 28px rgba(56, 189, 248, 0.25);
      }
      .bc-card-thumb {
        width: 100%;
        height: 155px;
        object-fit: cover;
        display: block;
        border-bottom: 1px solid rgba(56, 189, 248, 0.25);
      }
      .bc-branch-body {
        padding: 16px 18px 18px;
      }
      .bc-branch-title {
        margin: 0 0 8px;
        color: #ffffff;
        font-size: 1.05rem;
        font-weight: 800;
      }
      .bc-branch-desc {
        margin: 0;
        color: #cbd5e1;
        font-size: 0.86rem;
        line-height: 1.48;
      }

      .bc-detail-page {
        width: 100%;
        color: #e2e8f0;
        line-height: 1.68;
      }
      .bc-back-btn {
        background: rgba(30, 41, 59, 0.85);
        color: #e2e8f0;
        border: 1px solid rgba(148, 163, 184, 0.3);
        border-radius: 8px;
        padding: 7px 14px;
        font-size: 0.86rem;
        font-weight: 700;
        cursor: pointer;
        margin-bottom: 14px;
      }
      .bc-back-btn:hover {
        border-color: #38bdf8;
        color: #ffffff;
      }
      .bc-detail-header h2 {
        margin: 0 0 6px;
        font-size: 1.55rem;
        color: #ffffff;
        font-weight: 800;
      }
      .bc-detail-header p {
        margin: 0 0 18px;
        color: #94a3b8;
        font-size: 0.95rem;
      }
      .bc-top-split {
        display: grid;
        grid-template-columns: minmax(0, 1.35fr) minmax(300px, 1fr);
        gap: 18px;
        align-items: stretch;
        margin-bottom: 18px;
      }
      @media (max-width: 880px) {
        .bc-top-split {
          grid-template-columns: 1fr;
        }
      }
      .bc-media-box {
        background: rgba(15, 23, 42, 0.85);
        border: 1px solid rgba(56, 189, 248, 0.25);
        border-radius: 14px;
        padding: 14px 16px;
        display: flex;
        flex-direction: column;
      }
      .bc-media-label {
        font-size: 0.86rem;
        font-weight: 700;
        color: #7dd3fc;
        margin-bottom: 10px;
      }
      .bc-media-frame {
        flex: 1;
        min-height: 240px;
        background: #060d1a;
        border-radius: 10px;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .bc-media-img {
        width: 100%;
        height: 100%;
        max-height: 340px;
        object-fit: cover;
        display: block;
      }
      .bc-axes-box {
        background: rgba(15, 29, 44, 0.92);
        border: 1px solid rgba(56, 189, 248, 0.28);
        border-radius: 14px;
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .bc-axes-kicker {
        font-size: 0.72rem;
        font-weight: 800;
        letter-spacing: 0.08em;
        color: #38bdf8;
        text-transform: uppercase;
      }
      .bc-axes-box h3 {
        margin: 0 0 4px;
        font-size: 1.12rem;
        color: #ffffff;
        font-weight: 800;
      }
      .bc-axes-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .bc-axe-tab {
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
      .bc-axe-tab:hover,
      .bc-axe-tab.active {
        background: #0284c7;
        border-color: #38bdf8;
        color: #ffffff;
      }
      .bc-axe-card {
        background: rgba(30, 41, 59, 0.55);
        border: 1px solid rgba(56, 189, 248, 0.25);
        border-radius: 10px;
        padding: 12px 14px;
        margin-top: 4px;
      }
      .bc-axe-card-title {
        font-size: 0.94rem;
        font-weight: 800;
        color: #7dd3fc;
        margin-bottom: 6px;
      }
      .bc-axe-card-desc {
        margin: 0 0 10px;
        font-size: 0.85rem;
        color: #cbd5e1;
        line-height: 1.5;
      }
      .bc-jump-axe-btn {
        background: rgba(56, 189, 248, 0.18);
        color: #ffffff;
        border: 1px solid #38bdf8;
        border-radius: 7px;
        padding: 6px 12px;
        font-size: 0.82rem;
        font-weight: 700;
        cursor: pointer;
      }
      .bc-jump-axe-btn:hover {
        background: #0284c7;
      }
      .bc-resume-banner {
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
      .bc-resume-banner:hover {
        border-color: #38bdf8;
      }
      .bc-resume-toggle-icon {
        color: #38bdf8;
        font-size: 0.9rem;
      }
      .bc-resume-content {
        display: block;
      }
      .bc-resume-content.collapsed {
        display: none;
      }

      .bc-section {
        background: rgba(15, 23, 42, 0.78);
        border: 1px solid rgba(148, 163, 184, 0.16);
        border-radius: 14px;
        padding: 22px 24px;
        margin-bottom: 20px;
        scroll-margin-top: 90px;
        transition: border-color 0.3s ease, box-shadow 0.3s ease;
      }
      .bc-section.bc-flash {
        border-color: #38bdf8;
        box-shadow: 0 0 0 2px rgba(56, 189, 248, 0.35);
      }
      .bc-section h3 {
        margin: 0 0 14px;
        color: #38bdf8;
        font-size: 1.24rem;
        border-bottom: 1px solid rgba(56, 189, 248, 0.25);
        padding-bottom: 8px;
      }
      .bc-section h4 {
        margin: 16px 0 8px;
        color: #f8fafc;
        font-size: 1.03rem;
      }
      .bc-section ul, .bc-section ol {
        padding-left: 20px;
        margin: 8px 0 12px;
      }
      .bc-section li {
        margin-bottom: 6px;
      }
      .bc-section code {
        background: rgba(56, 189, 248, 0.14);
        color: #7dd3fc;
        padding: 2px 6px;
        border-radius: 5px;
        font-family: "Fira Code", monospace;
        font-size: 0.9em;
      }
      .bc-grid-2 {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(275px, 1fr));
        gap: 14px;
        margin: 12px 0;
      }
      .bc-box {
        background: rgba(30, 41, 59, 0.58);
        border: 1px solid rgba(148, 163, 184, 0.15);
        border-radius: 10px;
        padding: 14px 16px;
        margin-bottom: 12px;
      }
      .bc-figure-card {
        background: rgba(15, 23, 42, 0.9);
        border: 1px solid rgba(56, 189, 248, 0.25);
        border-radius: 12px;
        padding: 12px;
        margin: 14px 0;
        text-align: center;
      }
      .bc-svg {
        width: 100%;
        max-width: 760px;
        height: auto;
      }
      .bc-fig-caption {
        margin-top: 8px;
        font-size: 0.82rem;
        color: #94a3b8;
        font-style: italic;
      }
      .bc-table-wrap {
        width: 100%;
        overflow-x: auto;
        margin: 14px 0;
        border-radius: 12px;
        border: 1px solid rgba(56, 189, 248, 0.25);
      }
      .bc-table {
        width: 100%;
        border-collapse: collapse;
        min-width: 640px;
        background: rgba(15, 23, 42, 0.88);
      }
      .bc-table thead th {
        background: #0369a1;
        color: #ffffff;
        font-weight: 700;
        text-align: left;
        padding: 11px 14px;
        font-size: 0.9rem;
        border-bottom: 2px solid #38bdf8;
      }
      .bc-table tbody tr {
        border-bottom: 1px solid rgba(148, 163, 184, 0.16);
      }
      .bc-table tbody tr:nth-child(even) {
        background: rgba(30, 41, 59, 0.42);
      }
      .bc-table tbody td {
        padding: 11px 14px;
        vertical-align: top;
        font-size: 0.9rem;
      }
    `;
    document.head.appendChild(style);
  }

  function findGeologieCard() {
    const headings = Array.from(document.querySelectorAll("h1, h2, h3, h4, h5, a, button, div, span, p"));
    const titleEl = headings.find(el => {
      if (el.children.length > 0) return false;
      return el.textContent && el.textContent.trim() === "Géologie";
    });
    if (!titleEl) return null;

    // Walk up to find the card element whose parent is a multi-column row/grid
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

  function getDisciplinesGrid() {
    const found = findGeologieCard();
    if (found && found.grid) {
      const gStyle = window.getComputedStyle(found.grid);
      // Ensure horizontal row/grid placement instead of vertical stacking
      if (gStyle.display === "block" || gStyle.flexDirection === "column") {
        found.grid.style.display = "grid";
        found.grid.style.gridTemplateColumns = "repeat(auto-fit, minmax(260px, 1fr))";
        found.grid.style.gap = found.grid.style.gap || "20px";
        found.grid.style.alignItems = "stretch";
      } else if (gStyle.display.includes("grid")) {
        found.grid.style.alignItems = "stretch";
      }
      return found;
    }
    return { grid: null, anchorCard: null };
  }

  function ensureCompleteCourseBranchCard() {
    if (document.getElementById("bc-complete-course-card")) return;
    const { grid, anchorCard } = getDisciplinesGrid();
    if (!grid) return;

    const card = document.createElement("div");
    card.id = "bc-complete-course-card";
    card.className = "bc-branch-card";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.innerHTML = `
      <img src="${CELLULAIRE_IMG}" alt="${BRANCH_TITLE}" class="bc-card-thumb" onerror="this.style.display='none'"/>
      <div class="bc-branch-body">
        <h3 class="bc-branch-title">${BRANCH_TITLE}</h3>
        <p class="bc-branch-desc">${BRANCH_SUBTITLE}</p>
      </div>
    `;

    const triggerOpen = (e) => {
      e.preventDefault();
      e.stopPropagation();
      openBiologieCellulaireCourse();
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

  function setActiveAxe(axeId) {
    const axe = AXES_DATA.find(a => a.id === axeId) || AXES_DATA[0];
    document.querySelectorAll(".bc-axe-tab").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-axe-id") === axe.id);
    });
    const titleEl = document.getElementById("bc-active-axe-title");
    const descEl = document.getElementById("bc-active-axe-desc");
    const jumpBtn = document.getElementById("bc-jump-to-axe");
    if (titleEl) titleEl.textContent = axe.fullTitle;
    if (descEl) descEl.textContent = axe.summary;
    if (jumpBtn) jumpBtn.setAttribute("data-target", axe.target);
  }

  function scrollToCourseSection(targetId) {
    const resumeContent = document.getElementById("bc-resume-content");
    const resumeIcon = document.getElementById("bc-resume-icon");
    if (resumeContent && resumeContent.classList.contains("collapsed")) {
      resumeContent.classList.remove("collapsed");
      if (resumeIcon) resumeIcon.textContent = "▼";
    }
    const sec = document.getElementById(targetId);
    if (sec) {
      sec.scrollIntoView({ behavior: "smooth", block: "start" });
      sec.classList.remove("bc-flash");
      void sec.offsetWidth;
      sec.classList.add("bc-flash");
      setTimeout(() => sec.classList.remove("bc-flash"), 1800);
    }
  }

 function openBiologieCellulaireCourse() {
  const { grid } = getDisciplinesGrid();
  const parent = (grid && grid.parentElement) || document.querySelector("main") || document.body;
  if (!parent) return;

  Array.from(parent.children).forEach(child => {
    if (child.id !== "bc-cellulaire-detail-view") {
      if (!child.dataset.bcPrevDisplay) {
        child.dataset.bcPrevDisplay = child.style.display || "__EMPTY__";
      }
      child.style.display = "none";
    }
  });

  let detailView = document.getElementById("bc-cellulaire-detail-view");
  if (!detailView) {
    detailView = document.createElement("div");
    detailView.id = "bc-cellulaire-detail-view";
    parent.appendChild(detailView);
  }
  detailView.style.display = "block";

  const restoreDisciplinesView = () => {
    detailView.style.display = "none";
    Array.from(parent.children).forEach(child => {
      if (child.id !== "bc-cellulaire-detail-view" && child.dataset.bcPrevDisplay) {
        child.style.display = child.dataset.bcPrevDisplay === "__EMPTY__" ? "" : child.dataset.bcPrevDisplay;
      }
    });
  };

  const bindCoursInteractions = () => {
    const backBtn = document.getElementById("bc-back-to-disciplines");
    if (backBtn) {
      backBtn.textContent = "← Retour aux sections (Cours / TD / Examens / Quiz)";
      backBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();
        showHub();
      }, true);
    }

    document.querySelectorAll(".bc-axe-tab").forEach(tab => {
      if (tab.dataset.bcBound) return;
      tab.dataset.bcBound = "true";
      tab.addEventListener("click", () => {
        setActiveAxe(tab.getAttribute("data-axe-id"));
      });
    });

    const jumpBtn = document.getElementById("bc-jump-to-axe");
    if (jumpBtn && !jumpBtn.dataset.bcBound) {
      jumpBtn.dataset.bcBound = "true";
      jumpBtn.addEventListener("click", () => {
        scrollToCourseSection(jumpBtn.getAttribute("data-target"));
      });
    }

    const resumeBanner = document.getElementById("bc-toggle-resume");
    if (resumeBanner && !resumeBanner.dataset.bcBound) {
      resumeBanner.dataset.bcBound = "true";
      const toggleFn = () => {
        const content = document.getElementById("bc-resume-content");
        const icon = document.getElementById("bc-resume-icon");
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
  };

  const showCoursView = () => {
    detailView.innerHTML = buildBiochimieStyleDetailHTML();
    bindCoursInteractions();
    detailView.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const subPagesMap = {
    td: {
      title: "Travaux Dirigés (TD) — Biologie cellulaire",
      src: "td-biologie-cellulaire.html"
    },
    quiz: {
      title: "Quiz Interactif (50 Questions) — Biologie cellulaire",
      src: "quiz-biologie-cellulaire.html"
    },
    examens: {
      title: "Examens — Biologie cellulaire",
      desc: "Sujets d'examens et corrections détaillées de Biologie cellulaire à compléter ici."
    }
  };

  const showSubSection = (sec) => {
    const info = subPagesMap[sec] || { title: "Section", desc: "" };

    if (info.src) {
      detailView.innerHTML = `
        <div class="bc-detail-page" style="padding:16px;max-width:1200px;margin:0 auto;color:#f8fafc;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px;">
            <button type="button" class="bc-back-btn" id="bc-back-to-hub">← Retour aux sections (Cours / TD / Examens / Quiz)</button>
            <a href="${info.src}" target="_blank" rel="noopener" style="color:#38bdf8;font-size:0.9rem;font-weight:600;text-decoration:none;">Ouvrir en plein écran ↗</a>
          </div>
          <div style="background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid rgba(56,189,248,0.35);box-shadow:0 10px 30px rgba(0,0,0,0.35);">
            <iframe
              src="${info.src}"
              title="${info.title}"
              style="width:100%;height:82vh;min-height:680px;border:0;display:block;"
              loading="lazy">
            </iframe>
          </div>
        </div>
      `;
    } else {
      detailView.innerHTML = `
        <div class="bc-detail-page" style="padding:24px;max-width:1000px;margin:0 auto;color:#f8fafc;">
          <button type="button" class="bc-back-btn" id="bc-back-to-hub">← Retour aux sections</button>
          <div style="margin-top:24px;background:rgba(15,23,42,0.85);border:1px solid rgba(56,189,248,0.25);border-radius:16px;padding:28px;">
            <h2 style="margin-top:0;">${info.title}</h2>
            <p style="color:#cbd5e1;font-size:1rem;line-height:1.6;">${info.desc}</p>
          </div>
        </div>
      `;
    }

    const backHubBtn = document.getElementById("bc-back-to-hub");
    if (backHubBtn) {
      backHubBtn.addEventListener("click", showHub);
    }
    detailView.scrollIntoView({ behavior: "smooth", block: "start" });
  };


  const showHub = () => {
    const branchTitle = typeof BRANCH_TITLE !== "undefined" ? BRANCH_TITLE : "Biologie cellulaire";
    detailView.innerHTML = `
      <div class="bc-detail-page" style="padding:24px;max-width:1100px;margin:0 auto;color:#f8fafc;">
        <button type="button" class="bc-back-btn" id="bc-hub-back-to-disciplines">✕ Retour aux branches</button>
        <div class="bc-detail-header" style="margin:20px 0 28px;">
          <h2>${branchTitle}</h2>
          <p>Choisissez la section souhaitée :</p>
        </div>
        <div id="bc-four-cards-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:20px;">
          <div class="bc-subcard" data-section="cours" style="cursor:pointer;background:rgba(15,23,42,0.85);border:1px solid rgba(56,189,248,0.35);border-radius:16px;padding:22px;">
            <div style="font-size:12px;letter-spacing:1px;color:#38bdf8;font-weight:700;margin-bottom:8px;">SECTION 01</div>
            <h3 style="margin:0 0 10px;font-size:1.25rem;">Cours</h3>
            <p style="margin:0 0 16px;color:#cbd5e1;font-size:0.95rem;line-height:1.5;">Cours complets, chapitres, résumés et simulateurs interactifs.</p>
            <span style="color:#38bdf8;font-weight:600;">Ouvrir le cours →</span>
          </div>

          <div class="bc-subcard" data-section="td" style="cursor:pointer;background:rgba(15,23,42,0.85);border:1px solid rgba(56,189,248,0.2);border-radius:16px;padding:22px;">
            <div style="font-size:12px;letter-spacing:1px;color:#38bdf8;font-weight:700;margin-bottom:8px;">SECTION 02</div>
            <h3 style="margin:0 0 10px;font-size:1.25rem;">Travaux Dirigés</h3>
            <p style="margin:0 0 16px;color:#cbd5e1;font-size:0.95rem;line-height:1.5;">Séries de travaux dirigés et exercices d'application.</p>
            <span style="color:#38bdf8;font-weight:600;">Ouvrir les TD →</span>
          </div>

          <div class="bc-subcard" data-section="examens" style="cursor:pointer;background:rgba(15,23,42,0.85);border:1px solid rgba(56,189,248,0.2);border-radius:16px;padding:22px;">
            <div style="font-size:12px;letter-spacing:1px;color:#38bdf8;font-weight:700;margin-bottom:8px;">SECTION 03</div>
            <h3 style="margin:0 0 10px;font-size:1.25rem;">Examens</h3>
            <p style="margin:0 0 16px;color:#cbd5e1;font-size:0.95rem;line-height:1.5;">Examens et corrigés pour préparer l'évaluation.</p>
            <span style="color:#38bdf8;font-weight:600;">Ouvrir les examens →</span>
          </div>

          <div class="bc-subcard" data-section="quiz" style="cursor:pointer;background:rgba(15,23,42,0.85);border:1px solid rgba(56,189,248,0.2);border-radius:16px;padding:22px;">
            <div style="font-size:12px;letter-spacing:1px;color:#38bdf8;font-weight:700;margin-bottom:8px;">SECTION 04</div>
            <h3 style="margin:0 0 10px;font-size:1.25rem;">Quiz</h3>
            <p style="margin:0 0 16px;color:#cbd5e1;font-size:0.95rem;line-height:1.5;">Quiz interactifs pour tester vos connaissances.</p>
            <span style="color:#38bdf8;font-weight:600;">Ouvrir le quiz →</span>
          </div>
        </div>
      </div>
    `;

    const backToDisciplinesBtn = document.getElementById("bc-hub-back-to-disciplines");
    if (backToDisciplinesBtn) {
      backToDisciplinesBtn.addEventListener("click", restoreDisciplinesView);
    }

    detailView.querySelectorAll(".bc-subcard").forEach(card => {
      card.addEventListener("click", () => {
        const sec = card.getAttribute("data-section");
        if (sec === "cours") {
          showCoursView();
        } else {
          showSubSection(sec);
        }
      });
    });

    detailView.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  showHub();
}

  function syncBiologieCellulaire() {
    injectCellStyles();
    ensureCompleteCourseBranchCard();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", syncBiologieCellulaire);
  } else {
    syncBiologieCellulaire();
  }

  const bcObserver = new MutationObserver(() => {
    syncBiologieCellulaire();
  });
  bcObserver.observe(document.body, { childList: true, subtree: true });

  window.openBiologieCellulaireCourse = openBiologieCellulaireCourse;
})();
