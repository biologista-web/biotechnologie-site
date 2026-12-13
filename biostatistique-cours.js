/**
 * ============================================================================
 * BIOSTATISTIQUE DESCRIPTIVE & ANALYTIQUE — COURS COMPLET & EXERCICES CORRIGÉS
 * Auteur : Omar Benahmed Biologiste
 * Intégration : Carte "Biostatistique" + Vidéo (videos/biostat.mp4) + SVG du cours
 * ============================================================================
 */

(function () {
  "use strict";

  const PALETTE = {
    bond: "#e2e8f0",
    teal: "#2dd4bf",
    blue: "#38bdf8",
    red: "#f87171",
    amber: "#fbbf24",
    purple: "#a78bfa",
    green: "#4ade80",
    text: "#f8fafc",
    muted: "#94a3b8"
  };

  const BIOSTAT_IMG = "images/biostat.jpg";
  const BIOSTAT_VIDEO = "videos/biostat.mp4";
  const BRANCH_TITLE = "Biostatistique";
  const BRANCH_SUBTITLE =
    "Cours complet, formules fondamentales, exercices corrigés d'examen (SMC / SVI) & astuces : vocabulaire, tableaux et graphiques, position, dispersion, contingence et régression linéaire (MCO).";

  const AXES_DATA = [
    {
      id: "bs-axe-1",
      target: "bs-part-1",
      shortTitle: "Axe 1 : Vocabulaire, Caractères & Graphiques",
      fullTitle: "Axe 1 : Parties 1 & 2 — Notions de Base, Tableaux & Graphiques",
      summary:
        "Population (Ω), échantillon (N), individu, caractères qualitatifs (nominal/ordinal) et quantitatifs (discret/continu), TD1 corrigé, fréquences (fi, Fi), formule de Sturges, effectifs rectifiés n'i et histogramme."
    },
    {
      id: "bs-axe-2",
      target: "bs-part-3",
      shortTitle: "Axe 2 : Position, Dispersion & Forme",
      fullTitle: "Axe 2 : Parties 3 & 4 — Paramètres de Position, Dispersion, Quantiles & Forme",
      summary:
        "Mode (Mo), Moyenne arithmétique (X̄), Médiane (Me / Q2), étendue (E), quartiles (Q1, Q2, Q3), écart interquartile (IQ), Koenig-Huygens (Var, σ), coefficient de variation (CV), Box-Plot et asymétrie (Yule AY, Pearson P1, Fisher g1)."
    },
    {
      id: "bs-axe-3",
      target: "bs-part-5",
      shortTitle: "Axe 3 : Contingence & Régression MCO",
      fullTitle: "Axe 3 : Parties 5 & 6 — Statistique Bivariée, Indépendance & Régression MCO",
      summary:
        "Tableaux de contingence (nij, fij), distributions marginales (ni•, n•j) et conditionnelles (X̄j), test d'indépendance, point moyen G(X̄, Ȳ), covariance, droite MCO (Y = aX + b), corrélation de Pearson (r) et prévision."
    }
  ];

  // الرسومات التوضيحية (SVG) المستخرجة من الملف القديم ومرتبة حسب تسلسل أجزاء الملف الجديد
  function svgArbreCaracteres() {
    return `
      <div class="bs-figure-card">
        <svg viewBox="0 0 760 185" class="bs-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Arbre décisionnel de classification des caractères">
          <rect x="290" y="10" width="180" height="36" rx="8" fill="#0369a1" stroke="${PALETTE.blue}" stroke-width="1.8"/>
          <text x="380" y="33" text-anchor="middle" fill="#ffffff" font-weight="800" font-size="12.5">Caractère Statistique X</text>

          <line x1="330" y1="46" x2="190" y2="74" stroke="${PALETTE.teal}" stroke-width="2"/>
          <line x1="430" y1="46" x2="570" y2="74" stroke="${PALETTE.amber}" stroke-width="2"/>

          <rect x="90" y="74" width="200" height="34" rx="8" fill="#0f2942" stroke="${PALETTE.teal}" stroke-width="1.6"/>
          <text x="190" y="95" text-anchor="middle" fill="${PALETTE.teal}" font-weight="800" font-size="11.5">Qualitatif (Catégories)</text>

          <rect x="470" y="74" width="200" height="34" rx="8" fill="#291d0e" stroke="${PALETTE.amber}" stroke-width="1.6"/>
          <text x="570" y="95" text-anchor="middle" fill="${PALETTE.amber}" font-weight="800" font-size="11.5">Quantitatif (Nombres)</text>

          <line x1="145" y1="108" x2="95" y2="128" stroke="${PALETTE.teal}" stroke-width="1.6"/>
          <line x1="235" y1="108" x2="285" y2="128" stroke="${PALETTE.teal}" stroke-width="1.6"/>
          <line x1="525" y1="108" x2="475" y2="128" stroke="${PALETTE.amber}" stroke-width="1.6"/>
          <line x1="615" y1="108" x2="665" y2="128" stroke="${PALETTE.amber}" stroke-width="1.6"/>

          <rect x="15" y="128" width="160" height="48" rx="7" fill="rgba(30,41,59,0.85)" stroke="${PALETTE.teal}"/>
          <text x="95" y="146" text-anchor="middle" fill="#ffffff" font-weight="800" font-size="11">Nominal</text>
          <text x="95" y="160" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Sans ordre logique</text>
          <text x="95" y="172" text-anchor="middle" fill="${PALETTE.teal}" font-size="9">Ex: Sexe, Groupe sanguin</text>

          <rect x="205" y="128" width="160" height="48" rx="7" fill="rgba(30,41,59,0.85)" stroke="${PALETTE.teal}"/>
          <text x="285" y="146" text-anchor="middle" fill="#ffffff" font-weight="800" font-size="11">Ordinal</text>
          <text x="285" y="160" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Ordre / hiérarchie</text>
          <text x="285" y="172" text-anchor="middle" fill="${PALETTE.teal}" font-size="9">Ex: Stress, Satisfaction</text>

          <rect x="395" y="128" width="160" height="48" rx="7" fill="rgba(30,41,59,0.85)" stroke="${PALETTE.amber}"/>
          <text x="475" y="146" text-anchor="middle" fill="#ffffff" font-weight="800" font-size="11">Discret</text>
          <text x="475" y="160" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Valeurs entières (0, 1, 2...)</text>
          <text x="475" y="172" text-anchor="middle" fill="${PALETTE.amber}" font-size="9">Ex: Nb d'enfants, Incidents</text>

          <rect x="585" y="128" width="160" height="48" rx="7" fill="rgba(30,41,59,0.85)" stroke="${PALETTE.amber}"/>
          <text x="665" y="146" text-anchor="middle" fill="#ffffff" font-weight="800" font-size="11">Continu</text>
          <text x="665" y="160" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Intervalle réel [ai, ai+1[</text>
          <text x="665" y="172" text-anchor="middle" fill="${PALETTE.amber}" font-size="9">Ex: Taille, Poids, Surface</text>
        </svg>
        <div class="bs-fig-caption">SCHÉMA (PARTIE 1) : Classification des caractères statistiques (Qualitatif / Quantitatif).</div>
      </div>
    `;
  }

  function svgHistogrammeEtCumulative() {
    return `
      <div class="bs-figure-card">
        <svg viewBox="0 0 760 190" class="bs-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Histogramme des effectifs rectifiés et courbe cumulative croissante">
          <text x="185" y="20" text-anchor="middle" fill="${PALETTE.purple}" font-weight="800" font-size="11.5">Histogramme des Effectifs Rectifiés (n'i)</text>
          <line x1="45" y1="150" x2="345" y2="150" stroke="${PALETTE.bond}" stroke-width="2"/>
          <line x1="45" y1="30" x2="45" y2="150" stroke="${PALETTE.bond}" stroke-width="2"/>
          <text x="32" y="38" fill="${PALETTE.text}" font-size="10" font-weight="700">n'i</text>

          <rect x="60" y="95" width="75" height="55" fill="rgba(167,139,250,0.28)" stroke="${PALETTE.purple}" stroke-width="1.8"/>
          <text x="97" y="88" text-anchor="middle" fill="#ddd6fe" font-size="10" font-weight="800">100</text>

          <rect x="135" y="84" width="50" height="66" fill="rgba(167,139,250,0.45)" stroke="${PALETTE.purple}" stroke-width="1.8"/>
          <text x="160" y="77" text-anchor="middle" fill="#ddd6fe" font-size="10" font-weight="800">120</text>

          <rect x="185" y="51" width="50" height="99" fill="rgba(139,92,246,0.72)" stroke="${PALETTE.purple}" stroke-width="1.8"/>
          <text x="210" y="44" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="800">180</text>

          <rect x="235" y="113" width="75" height="37" fill="rgba(167,139,250,0.22)" stroke="${PALETTE.purple}" stroke-width="1.8"/>
          <text x="272" y="106" text-anchor="middle" fill="#ddd6fe" font-size="10" font-weight="800">66,7</text>

          <g fill="#cbd5e1" font-size="9.5" text-anchor="middle">
            <text x="60" y="165">2000</text>
            <text x="135" y="165">2600</text>
            <text x="185" y="165">3000</text>
            <text x="235" y="165">3400</text>
            <text x="310" y="165">4000 DH</text>
          </g>

          <line x1="380" y1="15" x2="380" y2="175" stroke="#475569" stroke-dasharray="4,4"/>

          <text x="570" y="20" text-anchor="middle" fill="${PALETTE.teal}" font-weight="800" font-size="11.5">Courbe Cumulative Croissante (ai+1, Fi)</text>
          <line x1="420" y1="150" x2="730" y2="150" stroke="${PALETTE.bond}" stroke-width="2"/>
          <line x1="420" y1="30" x2="420" y2="150" stroke="${PALETTE.bond}" stroke-width="2"/>
          <text x="407" y="38" fill="${PALETTE.text}" font-size="10" font-weight="700">Fi</text>

          <polyline points="435,150 510,120 560,96 610,60 685,40" fill="none" stroke="${PALETTE.teal}" stroke-width="2.6"/>
          <circle cx="435" cy="150" r="3.5" fill="${PALETTE.teal}"/>
          <circle cx="510" cy="120" r="4" fill="${PALETTE.teal}"/>
          <text x="502" y="112" text-anchor="middle" fill="#99f6e4" font-size="9.5" font-weight="700">0,273</text>
          <circle cx="560" cy="96" r="4" fill="${PALETTE.teal}"/>
          <text x="550" y="88" text-anchor="middle" fill="#99f6e4" font-size="9.5" font-weight="700">0,491</text>
          <circle cx="610" cy="60" r="4" fill="${PALETTE.teal}"/>
          <text x="600" y="52" text-anchor="middle" fill="#99f6e4" font-size="9.5" font-weight="700">0,818</text>
          <circle cx="685" cy="40" r="4" fill="${PALETTE.teal}"/>
          <text x="685" y="32" text-anchor="middle" fill="#99f6e4" font-size="9.5" font-weight="700">1,000</text>

          <g fill="#cbd5e1" font-size="9.5" text-anchor="middle">
            <text x="435" y="165">2000</text>
            <text x="510" y="165">2600</text>
            <text x="560" y="165">3000</text>
            <text x="610" y="165">3400</text>
            <text x="685" y="165">4000</text>
          </g>
        </svg>
        <div class="bs-fig-caption">SCHÉMA (PARTIE 2) : Histogramme des effectifs rectifiés (n'i) et courbe cumulative croissante (ai+1, Fi).</div>
      </div>
    `;
  }

  function svgBoxplotEtAsymetrie() {
    return `
      <div class="bs-figure-card">
        <svg viewBox="0 0 760 155" class="bs-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Boîte à moustaches et asymétrie de Yule">
          <text x="190" y="20" text-anchor="middle" fill="${PALETTE.blue}" font-weight="800" font-size="11.5">Boîte à Moustaches (Box-Plot) &amp; Pivots</text>
          <line x1="45" y1="74" x2="120" y2="74" stroke="${PALETTE.blue}" stroke-width="2"/>
          <line x1="45" y1="62" x2="45" y2="86" stroke="${PALETTE.blue}" stroke-width="2.5"/>
          <text x="45" y="102" text-anchor="middle" fill="#cbd5e1" font-size="9.5">xg</text>

          <rect x="120" y="52" width="145" height="44" rx="4" fill="rgba(56,189,248,0.2)" stroke="${PALETTE.blue}" stroke-width="2"/>
          <line x1="185" y1="52" x2="185" y2="96" stroke="${PALETTE.amber}" stroke-width="2.6"/>

          <line x1="265" y1="74" x2="340" y2="74" stroke="${PALETTE.blue}" stroke-width="2"/>
          <line x1="340" y1="62" x2="340" y2="86" stroke="${PALETTE.blue}" stroke-width="2.5"/>
          <text x="340" y="102" text-anchor="middle" fill="#cbd5e1" font-size="9.5">xd</text>

          <text x="120" y="114" text-anchor="middle" fill="${PALETTE.blue}" font-weight="700" font-size="10">Q1</text>
          <text x="185" y="114" text-anchor="middle" fill="${PALETTE.amber}" font-weight="800" font-size="10">Me</text>
          <text x="265" y="114" text-anchor="middle" fill="${PALETTE.blue}" font-weight="700" font-size="10">Q3</text>
          <text x="190" y="138" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Pivots : pg = Q1 − 1,5·IQ  |  pd = Q3 + 1,5·IQ</text>

          <line x1="380" y1="15" x2="380" y2="145" stroke="#475569" stroke-dasharray="4,4"/>

          <text x="570" y="20" text-anchor="middle" fill="${PALETTE.teal}" font-weight="800" font-size="11.5">Forme des Distributions (Asymétrie de Yule AY)</text>

          <path d="M405,105 Q455,102 475,45 Q490,95 505,105" fill="rgba(248,113,113,0.18)" stroke="${PALETTE.red}" stroke-width="2"/>
          <text x="455" y="124" text-anchor="middle" fill="${PALETTE.red}" font-weight="700" font-size="9.5">AY &lt; 0 (Gauche)</text>

          <path d="M525,105 Q555,95 570,42 Q585,95 615,105" fill="rgba(45,212,191,0.22)" stroke="${PALETTE.teal}" stroke-width="2"/>
          <text x="570" y="124" text-anchor="middle" fill="${PALETTE.teal}" font-weight="700" font-size="9.5">AY = 0 (Sym.)</text>

          <path d="M635,105 Q650,95 665,45 Q685,102 735,105" fill="rgba(251,191,36,0.18)" stroke="${PALETTE.amber}" stroke-width="2"/>
          <text x="685" y="124" text-anchor="middle" fill="${PALETTE.amber}" font-weight="700" font-size="9.5">AY &gt; 0 (Droite)</text>
        </svg>
        <div class="bs-fig-caption">SCHÉMA (PARTIE 4) : Boîte à moustaches (Box-Plot) et asymétrie de distribution (AY).</div>
      </div>
    `;
  }

  function svgRegressionMCO() {
    return `
      <div class="bs-figure-card">
        <svg viewBox="0 0 760 175" class="bs-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Nuage de points, point moyen G et droite MCO">
          <line x1="70" y1="145" x2="430" y2="145" stroke="${PALETTE.bond}" stroke-width="2"/>
          <line x1="70" y1="22" x2="70" y2="145" stroke="${PALETTE.bond}" stroke-width="2"/>
          <text x="438" y="148" fill="${PALETTE.text}" font-weight="700" font-size="11">X</text>
          <text x="56" y="28" fill="${PALETTE.text}" font-weight="700" font-size="11">Y</text>

          <line x1="95" y1="132" x2="405" y2="34" stroke="${PALETTE.teal}" stroke-width="2.6"/>
          <text x="345" y="34" fill="${PALETTE.teal}" font-weight="800" font-size="11">Y = aX + b</text>

          <circle cx="115" cy="122" r="4" fill="${PALETTE.blue}"/>
          <circle cx="155" cy="116" r="4" fill="${PALETTE.blue}"/>
          <circle cx="205" cy="92" r="4" fill="${PALETTE.blue}"/>
          <circle cx="290" cy="74" r="4" fill="${PALETTE.blue}"/>
          <circle cx="340" cy="50" r="4" fill="${PALETTE.blue}"/>
          <circle cx="385" cy="42" r="4" fill="${PALETTE.blue}"/>

          <line x1="250" y1="83" x2="250" y2="145" stroke="${PALETTE.amber}" stroke-dasharray="4,3" stroke-width="1.5"/>
          <line x1="70" y1="83" x2="250" y2="83" stroke="${PALETTE.amber}" stroke-dasharray="4,3" stroke-width="1.5"/>
          <circle cx="250" cy="83" r="6" fill="${PALETTE.amber}" stroke="#0f172a" stroke-width="1.5"/>
          <text x="260" y="98" fill="${PALETTE.amber}" font-weight="800" font-size="11">G(X̄, Ȳ)</text>
          <text x="250" y="160" text-anchor="middle" fill="${PALETTE.amber}" font-size="10" font-weight="700">X̄</text>
          <text x="56" y="86" text-anchor="middle" fill="${PALETTE.amber}" font-size="10" font-weight="700">Ȳ</text>

          <rect x="465" y="24" width="275" height="126" rx="10" fill="rgba(30,41,59,0.75)" stroke="${PALETTE.blue}" stroke-width="1.5"/>
          <text x="602" y="45" text-anchor="middle" fill="${PALETTE.blue}" font-weight="800" font-size="11">Formules Clés MCO</text>
          <text x="480" y="67" fill="${PALETTE.text}" font-size="10">• a = Cov(X, Y) / Var(X)</text>
          <text x="480" y="86" fill="${PALETTE.text}" font-size="10">• b = Ȳ − a·X̄  (passe par G)</text>
          <text x="480" y="105" fill="${PALETTE.text}" font-size="10">• r = Cov(X, Y) / (σX · σY) ∈ [−1, 1]</text>
          <text x="480" y="124" fill="${PALETTE.green}" font-weight="700" font-size="10">• Prévision légitime si |r| ≥ 0,95</text>
          <text x="480" y="140" fill="#cbd5e1" font-size="9.5">• Produit des deux pentes : a × a' = r²</text>
        </svg>
        <div class="bs-fig-caption">SCHÉMA (PARTIE 6) : Ajustement linéaire MCO, point moyen G(X̄, Ȳ) et droite Y = aX + b.</div>
      </div>
    `;
  }

  // Contenu complet fidèle au nouveau fichier PDF (Biostatistique - Omar Benahmed) + schémas ordonnés
  function buildFullBiostatChaptersHTML() {
    return `
      <div class="bs-chapters-wrap" id="bs-all-chapters">
        <div class="bs-box">
          <h4>PLAN GLOBAL DU COURS DE BIOSTATISTIQUE</h4>
          <ol>
            <li><strong>Partie 1 :</strong> Vocabulaire et Notions de Base (Population, Échantillon, Classification des Caractères)</li>
            <li><strong>Partie 2 :</strong> Tableaux Statistiques &amp; Représentations Graphiques (Effectifs rectifiés, Sturges, Histogramme)</li>
            <li><strong>Partie 3 :</strong> Paramètres de Position / Tendance Centrale (Mode, Moyenne Arithmétique, Médiane)</li>
            <li><strong>Partie 4 :</strong> Paramètres de Dispersion, Quantiles &amp; Forme (Quartiles, Variance, Écart-type, CV, Yule)</li>
            <li><strong>Partie 5 :</strong> Statistique Descriptive Bivariée (Tableaux de contingence, Distributions marginales &amp; Indépendance)</li>
            <li><strong>Partie 6 :</strong> Ajustement Linéaire &amp; Régression par Moindres Carrés Ordinaires (MCO, Covariance, Corrélation)</li>
          </ol>
        </div>

        <section class="bs-section" id="bs-part-1">
          <h3>PARTIE 1 : Vocabulaire et Notions de Base</h3>
          <h4>1. Définitions Fondamentales du Cours</h4>
          <ul>
            <li><strong>Population (Ω) :</strong> L'ensemble d'éléments de même nature sur lesquels porte l'étude statistique. Le nombre total d'individus qui la composent est l'effectif total, noté <code>N</code>.</li>
            <li><strong>Échantillon :</strong> Un sous-ensemble représentatif prélevé de la population globale <code>Ω</code>.</li>
            <li><strong>Individu (ou Unité statistique) :</strong> Chaque élément unique composant la population (ex. un patient, un étudiant, une entreprise, une cellule).</li>
            <li><strong>Caractère (ou Variable statistique X) :</strong> La propriété ou la caractéristique spécifique observée ou mesurée chez les individus de la population.</li>
            <li><strong>Modalités :</strong> Les différentes valeurs ou situations possibles que peut prendre un caractère. <em>Règle essentielle :</em> Un caractère présente plusieurs modalités, mais un individu n'admet qu'une et une seule modalité.</li>
          </ul>

          <h4>2. Classification des Caractères (La Clé du Cours)</h4>
          ${svgArbreCaracteres()}
          <div class="bs-grid-2">
            <div class="bs-box">
              <h4>Caractère Qualitatif</h4>
              <p>Les modalités ne sont pas mesurables par des nombres.</p>
              <ul>
                <li><strong>Nominal (Pas d'ordre naturel) :</strong> Les modalités ne peuvent pas être ordonnées logiquement (ex. Groupe sanguin : A, B, AB, O ; Sexe : Masculin, Féminin ; Profession).</li>
                <li><strong>Ordinal (Ordre hiérarchique) :</strong> Les modalités suivent un ordre ou un classement naturel (ex. Niveau de satisfaction : Faible, Moyen, Excellent ; Niveau de stress).</li>
              </ul>
            </div>
            <div class="bs-box">
              <h4>Caractère Quantitatif</h4>
              <p>Les modalités sont des nombres (mesurables).</p>
              <ul>
                <li><strong>Discret (Valeurs entières / dénombrables) :</strong> L'ensemble des valeurs est fini ou dénombrable, sans valeurs intermédiaires possibles (ex. Nombre d'enfants par ménage : 0, 1, 2, 3 ; Nombre d'effets indésirables : 0, 1, 2).</li>
                <li><strong>Continu (Valeurs réelles dans un intervalle) :</strong> La variable peut prendre toutes les valeurs réelles d'un intervalle (ex. Taille en cm, Poids en kg, Surface en <code>m²</code>, Temps de traitement).</li>
              </ul>
            </div>
          </div>

          <div class="bs-box">
            <h4>3. Exercice Corrigé Détaillé (Type Examen &amp; TD1)</h4>
            <p><strong>Énoncé (Adapté du TD1 Biostatistique et des examens universitaires) :</strong> Un médecin biologiste réalise une étude sur l'état de santé de <code>88</code> employés d'une grande entreprise. Chaque employé remplit le questionnaire médical suivant : (1) Identifiant / Nom ; (2) Sexe (<code>1</code> pour masculin, <code>0</code> pour féminin) ; (3) Nombre d'incidents cardiaques antérieurs (<code>0, 1, 2, 3...</code>) ; (4) Niveau de stress ressenti (Faible, Moyen, Élevé) ; (5) Taille des colonies bactériennes isolées en mm (<code>[0, 2[, [2, 4[</code>, etc.).</p>
            <p><strong>Questions :</strong> (1) Déterminer la population, la taille de l'échantillon et l'unité statistique. (2) Pour chacune des questions (2 à 5), préciser le caractère étudié ainsi que sa nature exacte.</p>
            <ol>
              <li><strong>Identification des structures de l'étude :</strong>
                <ul>
                  <li><strong>Population (Ω) :</strong> Les employés de la grande entreprise.</li>
                  <li><strong>Échantillon :</strong> Le groupe des <code>N = 88</code> employés tirés au sort et interrogés.</li>
                  <li><strong>Unité statistique (Individu) :</strong> Un employé de l'entreprise.</li>
                </ul>
              </li>
              <li><strong>Classification des caractères et natures :</strong>
                <ul>
                  <li><strong>Question 2 (Sexe) :</strong> Caractère : Le sexe de l'employé | Nature : <strong>Qualitatif Nominal</strong>. <em>Explication :</em> Même avec le codage 1 et 0, les modalités restent des catégories non numériques sans ordre hiérarchique.</li>
                  <li><strong>Question 3 (Incidents cardiaques) :</strong> Caractère : Le nombre d'incidents cardiaques antérieurs | Nature : <strong>Quantitatif Discret</strong>. <em>Explication :</em> Valeurs entières isolées (0, 1, 2, ...) dénombrables.</li>
                  <li><strong>Question 4 (Niveau de stress) :</strong> Caractère : Le niveau de stress ressenti | Nature : <strong>Qualitatif Ordinal</strong>. <em>Explication :</em> Catégories non numériques possédant une hiérarchie logique : Faible &lt; Moyen &lt; Élevé.</li>
                  <li><strong>Question 5 (Taille des colonies) :</strong> Caractère : La taille des colonies bactériennes (en mm) | Nature : <strong>Quantitatif Continu</strong>. <em>Explication :</em> Mesure pouvant prendre toute valeur réelle dans un intervalle <code>[aᵢ, aᵢ₊₁[</code>.</li>
                </ul>
              </li>
            </ol>
          </div>

          <div class="bs-tip-box">
            <h4>4. Pièges &amp; Astuces d'Examen (Partie 1)</h4>
            <ul>
              <li><strong>Le piège des nombres « Factices » (Codage) :</strong> Sexe (1/0) ou Numéro de zone (1, 2, 3). Demandez-vous toujours : <em>« Faire la moyenne de ces chiffres a-t-il un sens physique ? »</em> Si non → <strong>Qualitatif Nominal</strong>.</li>
              <li><strong>Confusion Caractère vs Nature :</strong> Caractère = ce que l'on observe (ex. « La surface ») ; Nature = la catégorie théorique (ex. « Quantitatif continu »).</li>
              <li><strong>Variable discrète traitée comme continue :</strong> Lorsqu'une variable discrète prend un très grand nombre de valeurs différentes (ex. nombre de salariés : 24, 30, 58, 99...), on la regroupe en classes d'intervalles et on la traite comme continue.</li>
              <li><strong>Question récurrente (90% des sujets SVI / SMC) :</strong> Déterminer la population, la taille de l'échantillon, l'individu, le caractère étudié et sa nature.</li>
            </ul>
          </div>
        </section>

        <section class="bs-section" id="bs-part-2">
          <h3>PARTIE 2 : Tableaux Statistiques &amp; Représentations Graphiques</h3>
          <h4>1. Résumé Détaillé du Cours</h4>
          <ul>
            <li><strong>Effectifs et Fréquences :</strong>
              <ul>
                <li>Effectif partiel (<code>nᵢ</code>) : Nombre d'individus présentant la modalité <code>xᵢ</code>, avec <code>∑ nᵢ = N</code>.</li>
                <li>Fréquence relative (<code>fᵢ</code>) : <code>fᵢ = nᵢ / N</code> (ou en % : <code>100 × nᵢ / N</code>) avec <code>∑ fᵢ = 1</code> (ou 100%).</li>
                <li>Fréquence cumulée croissante (<code>Fᵢ</code>) : <code>Fᵢ = f₁ + f₂ + ... + fᵢ</code>.</li>
              </ul>
            </li>
            <li><strong>Groupement en Classes (Variables Continues) :</strong> Classe <code>cᵢ = [aᵢ, aᵢ₊₁[</code> ; Centre de classe : <code>mᵢ = (aᵢ + aᵢ₊₁) / 2</code> ; Amplitude : <code>eᵢ = aᵢ₊₁ − aᵢ</code>.</li>
            <li><strong>Formule de Sturges (Nombre de classes k) :</strong> <code>k = 1 + 3,3 · log₁₀(N)</code>.</li>
            <li><strong>Représentations Graphiques Adaptées :</strong>
              <ul>
                <li><strong>Caractère Qualitatif :</strong> Diagramme en bâtons / barres ou diagramme en secteurs (angle <code>θᵢ = 360° × fᵢ</code>).</li>
                <li><strong>Caractère Quantitatif Discret :</strong> Diagramme en bâtons et courbe en escalier pour la fonction de répartition.</li>
                <li><strong>Caractère Quantitatif Continu :</strong> Histogramme (rectangles contigus d'aire proportionnelle à l'effectif), Polygone des effectifs (ligne joignant les milieux des sommets des rectangles) et Courbe cumulative croissante reliant les points <code>(aᵢ₊₁, Fᵢ)</code>.</li>
              </ul>
            </li>
          </ul>

          <h4>2. Exercice Corrigé Détaillé (Amplitudes inégales &amp; Histogramme)</h4>
          <p><strong>Énoncé (Inspiré des examens de la Faculté Pluridisciplinaire de Nador - SMC / SVI) :</strong> Une étude porte sur le revenu mensuel (en DH) de <code>N = 550</code> ménages : (1) Préciser caractère et nature. (2) Déterminer <code>e</code>, <code>m</code>, <code>f</code> et <code>F</code>. (3) Calculer les effectifs rectifiés <code>n'</code> (amplitude de référence <code>a = 400</code>). (4) Donner les coordonnées des points pour tracer la courbe cumulative croissante.</p>
          <p><strong>1. Caractère et Nature :</strong> Le revenu mensuel des ménages (en DH) — <strong>Quantitatif continu</strong>.</p>
          <div class="bs-table-wrap">
            <table class="bs-table">
              <thead>
                <tr>
                  <th>Classe [aᵢ, aᵢ₊₁[</th>
                  <th>Effectif nᵢ</th>
                  <th>Amplitude eᵢ</th>
                  <th>Centre mᵢ</th>
                  <th>Fréquence fᵢ = nᵢ / 550</th>
                  <th>Fréq. cumulée Fᵢ</th>
                  <th>Effectif rectifié n'ᵢ = (400 · nᵢ) / eᵢ</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>[2000, 2600[</strong></td>
                  <td>150</td>
                  <td>600</td>
                  <td>2300</td>
                  <td>0,273 (27,3%)</td>
                  <td>0,273</td>
                  <td>(400 × 150) / 600 = <strong>100</strong></td>
                </tr>
                <tr>
                  <td><strong>[2600, 3000[</strong></td>
                  <td>120</td>
                  <td>400</td>
                  <td>2800</td>
                  <td>0,218 (21,8%)</td>
                  <td>0,491</td>
                  <td>(400 × 120) / 400 = <strong>120</strong></td>
                </tr>
                <tr>
                  <td><strong>[3000, 3400[</strong></td>
                  <td>180</td>
                  <td>400</td>
                  <td>3200</td>
                  <td>0,327 (32,7%)</td>
                  <td>0,818</td>
                  <td>(400 × 180) / 400 = <strong>180</strong></td>
                </tr>
                <tr>
                  <td><strong>[3400, 4000[</strong></td>
                  <td>100</td>
                  <td>600</td>
                  <td>3700</td>
                  <td>0,182 (18,2%)</td>
                  <td>1,000</td>
                  <td>(400 × 100) / 600 = <strong>66,67</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p><strong>Coordonnées pour la Courbe Cumulative Croissante <code>(aᵢ₊₁, Fᵢ)</code> :</strong> Origine <code>(2000 ; 0)</code>, Point 1 <code>(2600 ; 0,273)</code>, Point 2 <code>(3000 ; 0,491)</code>, Point 3 <code>(3400 ; 0,818)</code>, Point 4 <code>(4000 ; 1,000)</code>.</p>
          ${svgHistogrammeEtCumulative()}

          <div class="bs-tip-box">
            <h4>3. Pièges &amp; Astuces d'Examen (Partie 2)</h4>
            <ul>
              <li><strong>Piège des amplitudes inégales (QCM SMC 2023) :</strong> On utilise obligatoirement les effectifs rectifiés <code>n'ᵢ = (a · nᵢ) / eᵢ</code> en hauteur afin que l'aire de chaque rectangle reste proportionnelle à l'effectif.</li>
              <li><strong>Piège de la courbe cumulative croissante :</strong> En abscisse, utiliser la borne supérieure <code>aᵢ₊₁</code> (et jamais le centre de classe <code>mᵢ</code>, réservé au polygone des effectifs).</li>
              <li><strong>Exemple Sturges (Examen SMC 2023, N = 200) :</strong> <code>k = 1 + 3,3 · log₁₀(200) = 8,593 → 9 classes</code>.</li>
            </ul>
          </div>
        </section>

        <section class="bs-section" id="bs-part-3">
          <h3>PARTIE 3 : Paramètres de Position (Tendance Centrale)</h3>
          <h4>1. Résumé Détaillé du Cours</h4>
          <ul>
            <li><strong>Le Mode (Mo) :</strong> Modalité ou valeur ayant l'effectif le plus élevé. Pour une variable continue à amplitudes égales, après repérage de la classe modale <code>[aᵢ₋₁, aᵢ[</code> :<br/>
            <code>Mo = aᵢ₋₁ + (aᵢ − aᵢ₋₁) · [ (nᵢ − nᵢ₋₁) / ((nᵢ − nᵢ₋₁) + (nᵢ − nᵢ₊₁)) ]</code></li>
            <li><strong>La Moyenne Arithmétique (X̄ ou μ) :</strong> <code>X̄ = (1 / N) ∑ nᵢ xᵢ = ∑ fᵢ xᵢ</code> (avec <code>xᵢ = mᵢ</code> pour une variable continue).<br/>
            <em>Propriétés :</em> <code>∑ nᵢ(xᵢ − X̄) = 0</code> ; si <code>Y = aX + b</code> alors <code>Ȳ = aX̄ + b</code> ; moyenne globale : <code>X̄ = (N₁X̄₁ + N₂X̄₂) / (N₁ + N₂)</code>. Sensible aux valeurs extrêmes.</li>
            <li><strong>La Médiane (Me ou Q₂) :</strong> Valeur partageant la population ordonnée en deux parties égales (50% / 50%).
              <ul>
                <li><em>Variable discrète :</em> Si N impair, rang <code>(N + 1) / 2</code> ; si N pair, moyenne des rangs <code>N / 2</code> et <code>(N / 2) + 1</code>.</li>
                <li><em>Variable continue :</em> Repérer la première classe où <code>Nᵢ ≥ N / 2</code>, puis interpoler linéairement :<br/>
                <code>Me = aᵢ₋₁ + (aᵢ − aᵢ₋₁) · [ ((N / 2) − Nᵢ₋₁) / (Nᵢ − Nᵢ₋₁) ]</code></li>
              </ul>
            </li>
          </ul>

          <div class="bs-box">
            <h4>2. Exercice Corrigé Détaillé (Type Examen complet)</h4>
            <p><strong>Énoncé (Inspiré des examens SMC / SVI - Nador) :</strong> Taille des colonies bactériennes (en mm) sur <code>N = 100</code> boîtes de Pétri. Calculer <code>Mo</code>, <code>X̄</code> et <code>Me</code> (par interpolation linéaire).</p>
            <div class="bs-table-wrap">
              <table class="bs-table">
                <thead>
                  <tr>
                    <th>Classe [aᵢ₋₁, aᵢ[</th>
                    <th>Effectif nᵢ</th>
                    <th>Centre mᵢ</th>
                    <th>Produit nᵢ · mᵢ</th>
                    <th>Effectif cumulé Nᵢ</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td><strong>[0, 2[</strong></td><td>15</td><td>1</td><td>15</td><td>15</td></tr>
                  <tr><td><strong>[2, 4[</strong></td><td>35</td><td>3</td><td>105</td><td>50</td></tr>
                  <tr><td><strong>[4, 6[</strong></td><td>30</td><td>5</td><td>150</td><td>80</td></tr>
                  <tr><td><strong>[6, 8[</strong></td><td>12</td><td>7</td><td>84</td><td>92</td></tr>
                  <tr><td><strong>[8, 10[</strong></td><td>8</td><td>9</td><td>72</td><td>100</td></tr>
                  <tr><td><strong>Total</strong></td><td><strong>100</strong></td><td>—</td><td><strong>426</strong></td><td>—</td></tr>
                </tbody>
              </table>
            </div>
            <ul>
              <li><strong>Mode (Mo) :</strong> Classe modale <code>[2, 4[</code> (<code>nᵢ = 35, nᵢ₋₁ = 15, nᵢ₊₁ = 30</code>) : <code>Mo = 2 + 2 × (20 / (20 + 5)) = 2 + 2 × (20 / 25) = 3,60 mm</code>.</li>
              <li><strong>Moyenne (X̄) :</strong> <code>X̄ = 426 / 100 = 4,26 mm</code>.</li>
              <li><strong>Médiane (Me) :</strong> Rang <code>N / 2 = 50 ⇒</code> sommet exact de la classe <code>[2, 4[</code> (<code>N₂ = 50</code>) : <code>Me = 2 + (4 − 2) × ((50 − 15) / (50 − 15)) = 4,00 mm</code>. <em>Interprétation :</em> 50% des colonies ont une taille <code>≤ 4,00 mm</code> et 50% <code>≥ 4,00 mm</code>.</li>
            </ul>
          </div>

          <div class="bs-tip-box">
            <h4>3. Pièges &amp; Astuces d'Examen (Partie 3)</h4>
            <ul>
              <li><strong>Démonstration de cours (Examen SMC 2024) :</strong> <code>(1 / N) ∑ nᵢ(xᵢ − X̄) = (1 / N)(∑ nᵢxᵢ − X̄ ∑ nᵢ) = X̄ − X̄ = 0</code>.</li>
              <li><strong>Recherche d'une borne inconnue β (Examen SVI 2025) :</strong> Si <code>Me = 1920</code> dans <code>[1600, β[</code>, poser <code>(1920 − 1600) / (β − 1600) = ((N / 2) − Nᵢ₋₁) / (Nᵢ − Nᵢ₋₁)</code> et isoler <code>β</code>.</li>
            </ul>
          </div>
        </section>

        <section class="bs-section" id="bs-part-4">
          <h3>PARTIE 4 : Paramètres de Dispersion, Quantiles &amp; Forme</h3>
          <h4>1. Résumé Détaillé du Cours</h4>
          <ul>
            <li><strong>Étendue (E) :</strong> <code>E = xₘₐₓ − xₘᵢₙ</code> (ou <code>aₘₐₓ − aₘᵢₙ</code> en continu).</li>
            <li><strong>Quartiles et Écart Interquartile :</strong> <code>Q₁</code> (rang <code>N / 4</code>, 25%), <code>Q₂ = Me</code> (rang <code>N / 2</code>, 50%), <code>Q₃</code> (rang <code>3N / 4</code>, 75%).<br/>
            <code>Qₐ = aᵢ₋₁ + (aᵢ − aᵢ₋₁) · [ ((aN / 4) − Nᵢ₋₁) / (Nᵢ − Nᵢ₋₁) ]</code> | <code>IQ = Q₃ − Q₁</code> (étalement des 50% centraux).</li>
            <li><strong>Variance (Var(X)) et Écart-type (σₓ) — Théorème de Koenig-Huygens :</strong> <code>Var(X) = [ (1 / N) ∑ nᵢ xᵢ² ] − X̄²</code> | <code>σₓ = √Var(X) ≥ 0</code>.<br/>
            <em>Transformation linéaire :</em> Si <code>Y = aX + b</code>, alors <code>Var(Y) = a² Var(X)</code> et <code>σ(Y) = |a| σ(X)</code>.</li>
            <li><strong>Coefficient de Variation de Pearson (CV) :</strong> <code>CV = (σ / X̄) × 100%</code> (sans unité ; plus CV est faible, plus la série est homogène).</li>
            <li><strong>Boîte à Moustaches (Box-Plot) :</strong> Pivots <code>p₉ = Q₁ − 1,5 · IQ</code> et <code>pₔ = Q₃ + 1,5 · IQ</code>. Valeurs adjacentes <code>x₉</code> (<code>min ≥ p₉</code>) et <code>xₔ</code> (<code>max ≤ pₔ</code>).</li>
            <li><strong>Caractéristiques de Forme (Asymétrie) :</strong> <code>Aᵧ (Yule) = (Q₃ + Q₁ − 2 Me) / (Q₃ − Q₁) ∈ [−1, 1]</code> | <code>P₁ (Pearson) = (X̄ − Mo) / σ</code> | <code>g₁ (Fisher) = μ₃ / σ³</code>.<br/>
            <code>Aᵧ = 0 ⇒</code> symétrique ; <code>Aᵧ &gt; 0 ⇒</code> étalée à droite (asymétrie positive) ; <code>Aᵧ &lt; 0 ⇒</code> étalée à gauche.</li>
          </ul>
          ${svgBoxplotEtAsymetrie()}

          <div class="bs-box">
            <h4>2. Exercice Corrigé Détaillé (Type Examen complet)</h4>
            <p><strong>Énoncé (Inspiré des examens SMC / SVI - Nador) :</strong> Surface (en <code>m²</code>) de <code>N = 100</code> locaux d'entreprises. Calculer <code>E</code>, <code>Q₁</code>, <code>Me</code>, <code>Q₃</code>, <code>IQ</code>, <code>X̄</code>, <code>Var(X)</code>, <code>σₓ</code>, <code>CV</code> et <code>Aᵧ</code>.</p>
            <div class="bs-table-wrap">
              <table class="bs-table">
                <thead>
                  <tr>
                    <th>Classe [aᵢ₋₁, aᵢ[</th>
                    <th>nᵢ</th>
                    <th>mᵢ</th>
                    <th>nᵢ · mᵢ</th>
                    <th>nᵢ · mᵢ²</th>
                    <th>Nᵢ</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td><strong>[20, 40[</strong></td><td>10</td><td>30</td><td>300</td><td>9 000</td><td>10</td></tr>
                  <tr><td><strong>[40, 60[</strong></td><td>40</td><td>50</td><td>2000</td><td>100 000</td><td>50</td></tr>
                  <tr><td><strong>[60, 80[</strong></td><td>30</td><td>70</td><td>2100</td><td>147 000</td><td>80</td></tr>
                  <tr><td><strong>[80, 100[</strong></td><td>20</td><td>90</td><td>1800</td><td>162 000</td><td>100</td></tr>
                  <tr><td><strong>Total</strong></td><td><strong>100</strong></td><td>—</td><td><strong>6200</strong></td><td><strong>418 000</strong></td><td>—</td></tr>
                </tbody>
              </table>
            </div>
            <ul>
              <li><strong>Étendue :</strong> <code>E = 100 − 20 = 80 m²</code>.</li>
              <li><strong>Quartiles &amp; IQ :</strong> <code>Q₁</code> (rang 25, classe <code>[40, 60[</code>) = <code>40 + 20 × (25 − 10) / (50 − 10) = 47,5 m²</code> ; <code>Me = Q₂</code> (rang 50, limite supérieure de <code>[40, 60[</code> car <code>N₂ = 50</code>) = <code>60 m²</code> ; <code>Q₃</code> (rang 75, classe <code>[60, 80[</code>) = <code>60 + 20 × (75 − 50) / (80 − 50) = 76,67 m²</code> ; <code>IQ = 76,67 − 47,5 = 29,17 m²</code>.</li>
              <li><strong>Moyenne, Variance, Écart-type &amp; CV :</strong> <code>X̄ = 6200 / 100 = 62 m²</code> ; <code>Var(X) = (418 000 / 100) − 62² = 4180 − 3844 = 336 m⁴ ⇒ σₓ = √336 ≈ 18,33 m²</code> ; <code>CV = (18,33 / 62) × 100% ≈ 29,56%</code> (<code>&lt; 30% ⇒</code> série relativement homogène).</li>
              <li><strong>Asymétrie de Yule (Aᵧ) :</strong> <code>Aᵧ = (76,67 + 47,5 − 2 × 60) / 29,17 = +4,17 / 29,17 ≈ +0,14</code> (<code>&gt; 0 ⇒</code> distribution légèrement étalée vers la droite).</li>
            </ul>
          </div>

          <div class="bs-tip-box">
            <h4>3. Pièges &amp; Astuces d'Examen (Partie 4)</h4>
            <ul>
              <li><strong>Signe de l'écart-type (QCM SMC 2024) :</strong> Un écart-type n'est <strong>JAMAIS négatif</strong> (<code>σ ≥ 0</code>).</li>
              <li><strong>Limite de la variance (QCM SMC 2022) :</strong> Elle s'exprime en unité au carré (<code>m⁴, DH²...</code>), rendant l'interprétation directe impossible sans passer par <code>σ</code> ou <code>CV</code>.</li>
            </ul>
          </div>
        </section>

        <section class="bs-section" id="bs-part-5">
          <h3>PARTIE 5 : Statistique Descriptive Bivariée (Tableaux de Contingence)</h3>
          <h4>1. Résumé Détaillé du Cours</h4>
          <ul>
            <li><strong>Tableau de Contingence :</strong> Effectif conjoint <code>nᵢⱼ</code>, fréquence conjointe <code>fᵢⱼ = nᵢⱼ / N</code> (<code>∑∑ fᵢⱼ = 1</code>).</li>
            <li><strong>Distributions Marginales :</strong> <code>nᵢ• = ∑ⱼ nᵢⱼ</code> (somme ligne i) et <code>n•ⱼ = ∑ᵢ nᵢⱼ</code> (somme colonne j).</li>
            <li><strong>Distributions &amp; Moyennes Conditionnelles :</strong> <code>fᵢ|ⱼ = nᵢⱼ / n•ⱼ</code> | <code>X̄ⱼ (moyenne de X sachant Y = yⱼ) = (1 / n•ⱼ) ∑ᵢ nᵢⱼ xᵢ</code>.</li>
            <li><strong>Test d'Indépendance Statistique :</strong> <code>X</code> et <code>Y</code> sont indépendants si et seulement si pour toutes les cases <code>(i, j)</code> : <code>nᵢⱼ = (nᵢ• · n•ⱼ) / N</code> (ou <code>fᵢⱼ = fᵢ• · f•ⱼ</code>).</li>
          </ul>

          <h4>2. Exercice Corrigé Détaillé (Examen SMC 2023 &amp; SVI 2025 Rattrapage)</h4>
          <p><strong>Énoncé :</strong> On observe <code>X =</code> Salaire mensuel (DH) et <code>Y =</code> Ancienneté (ans) sur un échantillon d'employés. (1) Reconstituer les distributions marginales et <code>N</code>. (2) Calculer le pourcentage d'employés avec <code>Y &lt; 24</code> ans ET <code>X &lt; 40 000</code> DH. (3) Calculer le salaire moyen conditionné par <code>Y ∈ [16, 24[</code> (<code>X̄ⱼ₌₃</code>). (4) Tester l'indépendance entre <code>X</code> et <code>Y</code>.</p>
          <div class="bs-table-wrap">
            <table class="bs-table">
              <thead>
                <tr>
                  <th>Salaire X \ Ancienneté Y</th>
                  <th>[0, 8[ (mᵧ₁ = 4)</th>
                  <th>[8, 16[ (mᵧ₂ = 12)</th>
                  <th>[16, 24[ (mᵧ₃ = 20)</th>
                  <th>[24, 32[ (mᵧ₄ = 28)</th>
                  <th>Marginale X (nᵢ•)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>[20000, 30000[ (mₓ₁ = 25000)</strong></td>
                  <td>5</td>
                  <td>6</td>
                  <td>1</td>
                  <td>0</td>
                  <td><strong>12</strong></td>
                </tr>
                <tr>
                  <td><strong>[30000, 40000[ (mₓ₂ = 35000)</strong></td>
                  <td>2</td>
                  <td>4</td>
                  <td>3</td>
                  <td>3</td>
                  <td><strong>12</strong></td>
                </tr>
                <tr>
                  <td><strong>[40000, 50000[ (mₓ₃ = 45000)</strong></td>
                  <td>0</td>
                  <td>2</td>
                  <td>4</td>
                  <td>10</td>
                  <td><strong>16</strong></td>
                </tr>
                <tr>
                  <td><strong>Marginale Y (n•ⱼ)</strong></td>
                  <td><strong>7</strong></td>
                  <td><strong>12</strong></td>
                  <td><strong>8</strong></td>
                  <td><strong>13</strong></td>
                  <td><strong>N = 40</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
          <ol>
            <li><strong>Effectif total :</strong> <code>N = 12 + 12 + 16 = 40</code>.</li>
            <li><strong>Pourcentage (Y &lt; 24 et X &lt; 40 000) :</strong> Somme des 6 cases supérieures gauches <code>= 5 + 6 + 1 + 2 + 4 + 3 = 21</code> employés <code>⇒ P = (21 / 40) × 100% = 52,50%</code>.</li>
            <li><strong>Moyenne conditionnelle X̄ⱼ₌₃ (colonne Y ∈ [16, 24[, n•₃ = 8) :</strong><br/>
            <code>X̄ⱼ₌₃ = ((1 × 25 000) + (3 × 35 000) + (4 × 45 000)) / 8 = 310 000 / 8 = 38 750 DH</code>.</li>
            <li><strong>Test d'indépendance :</strong> Pour la case <code>(1,1)</code>, <code>n₁₁ = 5</code> alors que <code>n₁₁ᵗʰᵉᵒ = (12 × 7) / 40 = 2,10</code>. Comme <code>5 ≠ 2,10</code>, <strong>X et Y sont statistiquement dépendantes</strong>.</li>
          </ol>

          <div class="bs-tip-box">
            <h4>3. Pièges &amp; Astuces d'Examen (Partie 5)</h4>
            <ul>
              <li><strong>Piège du dénominateur :</strong> Pour une moyenne conditionnelle <code>X̄ⱼ</code> toujours diviser par l'effectif marginal <code>n•ⱼ</code> (et jamais par <code>N</code>).</li>
              <li><strong>Preuve rapide de dépendance :</strong> Il suffit d'une seule case où <code>nᵢⱼ ≠ (nᵢ• · n•ⱼ) / N</code> pour conclure immédiatement que <code>X</code> et <code>Y</code> sont dépendantes.</li>
            </ul>
          </div>
        </section>

        <section class="bs-section" id="bs-part-6">
          <h3>PARTIE 6 : Ajustement Linéaire &amp; Régression par Moindres Carrés Ordinaires (MCO)</h3>
          <h4>1. Résumé Détaillé du Cours</h4>
          <ul>
            <li><strong>Point Moyen (Centre de gravité G) :</strong> <code>G(X̄, Ȳ)</code> appartient toujours à la droite de régression.</li>
            <li><strong>Covariance (Cov(X, Y)) — Théorème de Koenig-Huygens :</strong> <code>Cov(X, Y) = [ (1 / N) ∑ xᵢ yᵢ ] − X̄ · Ȳ</code> | <em>Propriété :</em> <code>Cov(aX, aY) = a² Cov(X, Y)</code>.</li>
            <li><strong>Droite de Régression de Y en X par MCO (Y = aX + b) :</strong> <code>a = Cov(X, Y) / Var(X)</code> et <code>b = Ȳ − aX̄ ⇒ Y − Ȳ = (Cov(X, Y) / Var(X))(X − X̄)</code>.</li>
            <li><strong>Coefficient de Corrélation Linéaire de Pearson (r) :</strong> <code>r = Cov(X, Y) / (σₓ · σᵧ) = Cov(X, Y) / √(Var(X) · Var(Y)) ∈ [−1, 1]</code>.<br/>
            Si <code>|r| ≥ 0,95</code> (ou <code>r² ≥ 0,90</code>), l'ajustement linéaire est très bon et légitime pour effectuer des prévisions <code>Y(X₀) = aX₀ + b</code>.</li>
          </ul>
          ${svgRegressionMCO()}

          <div class="bs-box">
            <h4>2. Exercice Corrigé Détaillé (Examen Biostatistique SVI S3 Normal 2025)</h4>
            <p><strong>Énoncé :</strong> Une biologiste étudie la quantité d'auxine <code>Y (µg)</code> produite par des plantes selon l'intensité lumineuse <code>X</code> sur <code>N = 6</code> groupes.<br/>
            <strong>Données :</strong> <code>∑ xᵢ = 28,6</code> ; <code>∑ yᵢ = 14,2</code> ; <code>∑ xᵢ² = 145,02</code> ; <code>∑ yᵢ² = 35,82</code> ; <code>∑ xᵢyᵢ = 72,07</code>.<br/>
            <strong>Questions :</strong> (1) Calculer <code>Var(X)</code>, <code>Var(Y)</code> et <code>Cov(X, Y)</code>. (2) Équation de la droite de régression de <code>Y</code> en <code>X</code>. (3) Calculer <code>r</code> et commenter. (4) Prévoir <code>Y</code> pour <code>X₀ = 4,6</code>.</p>
            <ol>
              <li><strong>Moyennes, Variances et Covariance :</strong>
                <ul>
                  <li><code>X̄ = 28,6 / 6 ≈ 4,77</code> | <code>Ȳ = 14,2 / 6 ≈ 2,37</code>.</li>
                  <li><code>Var(X) = (145,02 / 6) − (4,7667)² = 24,1700 − 22,7211 = 1,45</code>.</li>
                  <li><code>Var(Y) = (35,82 / 6) − (2,3667)² = 5,9700 − 5,6011 = 0,37</code>.</li>
                  <li><code>Cov(X, Y) = (72,07 / 6) − (4,7667 × 2,3667) = 12,0117 − 11,2813 = 0,73</code>.</li>
                </ul>
              </li>
              <li><strong>Équation MCO (Y = aX + b) :</strong> <code>a = 0,7304 / 1,4489 ≈ 0,50</code> | <code>b = 2,3667 − (0,504 × 4,7667) ≈ −0,04</code>. Droite de régression : <code>Y = 0,50X − 0,04</code>.</li>
              <li><strong>Coefficient de Corrélation (r) :</strong> <code>r = 0,7304 / √(1,4489 × 0,3689) = 0,7304 / 0,7311 ≈ 0,999 → 1,00</code>.<br/>
              <em>Interprétation :</em> <code>r ≈ 1,00</code> (très proche de 1). L'ajustement linéaire est parfait et légitime : l'auxine augmente linéairement avec l'intensité lumineuse.</li>
              <li><strong>Prévision pour X₀ = 4,6 :</strong> <code>Y(4,6) = 0,504 × 4,6 − 0,036 = 2,28 µg</code>.</li>
            </ol>
          </div>

          <div class="bs-tip-box">
            <h4>3. Pièges &amp; Astuces d'Examen (Partie 6)</h4>
            <ul>
              <li><strong>Piège de la réciproque (QCM SMC 2024) :</strong> Indépendance <code>⇒ Cov(X, Y) = 0</code>, mais <code>Cov(X, Y) = 0</code> n'implique <strong>PAS</strong> l'indépendance (liaison non linéaire possible).</li>
              <li><strong>Démonstration de cours (Examen SMC 2024) :</strong> <code>Cov(aX, aY) = (1 / N) ∑ (a xᵢ)(a yᵢ) − (a X̄)(a Ȳ) = a² [ (1 / N) ∑ xᵢ yᵢ − X̄ Ȳ ] = a² Cov(X, Y)</code>.</li>
              <li><strong>Vérification rapide :</strong> Le produit des deux pentes de régression (Y en X et X en Y) vaut <code>a × a' = r²</code>.</li>
            </ul>
          </div>
        </section>
      </div>
    `;
  }

  function buildBiostatDetailHTML() {
    const axisButtons = AXES_DATA.map((ax, idx) => `
      <button type="button" class="bs-axe-tab ${idx === 0 ? "active" : ""}" data-axe-id="${ax.id}">
        ${ax.shortTitle}
      </button>
    `).join("");

    const firstAxe = AXES_DATA[0];

    return `
      <div class="bs-detail-page" id="bs-biostat-detail-view">
        <button type="button" class="bs-back-btn" id="bs-back-to-disciplines">← Retour aux sous-branches Biostatistique</button>

        <div class="bs-detail-header">
          <h2>${BRANCH_TITLE}</h2>
          <p>${BRANCH_SUBTITLE}</p>
        </div>

        <div class="bs-top-split">
          <div class="bs-media-box">
            <div class="bs-media-label">Vidéo — ${BRANCH_TITLE} (videos/biostat.mp4)</div>
            <div class="bs-media-frame">
              <video
                class="bs-media-video"
                src="${BIOSTAT_VIDEO}"
                controls
                playsinline
                preload="metadata"
                poster="${BIOSTAT_IMG}"
              >
                Votre navigateur ne supporte pas la lecture de vidéos HTML5.
              </video>
            </div>
          </div>

          <div class="bs-axes-box">
            <div class="bs-axes-kicker">BIOSTATISTIQUE • AXES PRINCIPAUX</div>
            <h3>Les axes de Biostatistique</h3>
            <div class="bs-axes-list">
              ${axisButtons}
            </div>
            <div class="bs-axe-card" id="bs-active-axe-card">
              <div class="bs-axe-card-title" id="bs-active-axe-title">${firstAxe.fullTitle}</div>
              <p class="bs-axe-card-desc" id="bs-active-axe-desc">${firstAxe.summary}</p>
              <button type="button" class="bs-jump-axe-btn" id="bs-jump-to-axe" data-target="${firstAxe.target}">
                Aller à la section du cours ↓
              </button>
            </div>
          </div>
        </div>

        <div class="bs-resume-banner" id="bs-toggle-resume" role="button" tabindex="0">
          <span>Cours complet : Parties 1 à 6 (Caractères, Graphiques, Position, Dispersion, Contingence &amp; Régression MCO)</span>
          <span class="bs-resume-toggle-icon" id="bs-resume-icon">▼</span>
        </div>

        <div class="bs-resume-content" id="bs-resume-content">
          ${buildFullBiostatChaptersHTML()}
        </div>
      </div>
    `;
  }

  function injectBiostatStyles() {
    if (document.getElementById("bs-biostat-styles")) return;
    const style = document.createElement("style");
    style.id = "bs-biostat-styles";
    style.textContent = `
      .bs-branch-card {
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
      .bs-branch-card:hover {
        transform: translateY(-3px);
        border-color: #38bdf8;
        box-shadow: 0 12px 28px rgba(56, 189, 248, 0.25);
      }
      .bs-card-thumb {
        width: 100%;
        height: 155px;
        object-fit: cover;
        display: block;
        border-bottom: 1px solid rgba(56, 189, 248, 0.25);
      }
      .bs-branch-body {
        padding: 16px 18px 18px;
      }
      .bs-branch-title {
        margin: 0 0 8px;
        color: #ffffff;
        font-size: 1.05rem;
        font-weight: 800;
      }
      .bs-branch-desc {
        margin: 0;
        color: #cbd5e1;
        font-size: 0.86rem;
        line-height: 1.48;
      }

      .bs-detail-page {
        width: 100%;
        color: #e2e8f0;
        line-height: 1.68;
      }
      .bs-back-btn {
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
      .bs-back-btn:hover {
        border-color: #38bdf8;
        color: #ffffff;
      }
      .bs-detail-header h2 {
        margin: 0 0 6px;
        font-size: 1.55rem;
        color: #ffffff;
        font-weight: 800;
      }
      .bs-detail-header p {
        margin: 0 0 18px;
        color: #94a3b8;
        font-size: 0.95rem;
      }
      .bs-top-split {
        display: grid;
        grid-template-columns: minmax(0, 1.35fr) minmax(300px, 1fr);
        gap: 18px;
        align-items: stretch;
        margin-bottom: 18px;
      }
      @media (max-width: 880px) {
        .bs-top-split {
          grid-template-columns: 1fr;
        }
      }
      .bs-media-box {
        background: rgba(15, 23, 42, 0.85);
        border: 1px solid rgba(56, 189, 248, 0.25);
        border-radius: 14px;
        padding: 14px 16px;
        display: flex;
        flex-direction: column;
      }
      .bs-media-label {
        font-size: 0.86rem;
        font-weight: 700;
        color: #7dd3fc;
        margin-bottom: 10px;
      }
      .bs-media-frame {
        flex: 1;
        min-height: 240px;
        background: #060d1a;
        border-radius: 10px;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .bs-media-video {
        width: 100%;
        height: 100%;
        min-height: 240px;
        max-height: 360px;
        object-fit: cover;
        display: block;
        background: #060d1a;
      }
      .bs-axes-box {
        background: rgba(15, 29, 44, 0.92);
        border: 1px solid rgba(56, 189, 248, 0.28);
        border-radius: 14px;
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .bs-axes-kicker {
        font-size: 0.72rem;
        font-weight: 800;
        letter-spacing: 0.08em;
        color: #38bdf8;
        text-transform: uppercase;
      }
      .bs-axes-box h3 {
        margin: 0 0 4px;
        font-size: 1.12rem;
        color: #ffffff;
        font-weight: 800;
      }
      .bs-axes-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .bs-axe-tab {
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
      .bs-axe-tab:hover,
      .bs-axe-tab.active {
        background: #0284c7;
        border-color: #38bdf8;
        color: #ffffff;
      }
      .bs-axe-card {
        background: rgba(30, 41, 59, 0.55);
        border: 1px solid rgba(56, 189, 248, 0.25);
        border-radius: 10px;
        padding: 12px 14px;
        margin-top: 4px;
      }
      .bs-axe-card-title {
        font-size: 0.94rem;
        font-weight: 800;
        color: #7dd3fc;
        margin-bottom: 6px;
      }
      .bs-axe-card-desc {
        margin: 0 0 10px;
        font-size: 0.85rem;
        color: #cbd5e1;
        line-height: 1.5;
      }
      .bs-jump-axe-btn {
        background: rgba(56, 189, 248, 0.18);
        color: #ffffff;
        border: 1px solid #38bdf8;
        border-radius: 7px;
        padding: 6px 12px;
        font-size: 0.82rem;
        font-weight: 700;
        cursor: pointer;
      }
      .bs-jump-axe-btn:hover {
        background: #0284c7;
      }
      .bs-resume-banner {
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
      .bs-resume-banner:hover {
        border-color: #38bdf8;
      }
      .bs-resume-toggle-icon {
        color: #38bdf8;
        font-size: 0.9rem;
      }
      .bs-resume-content {
        display: block;
      }
      .bs-resume-content.collapsed {
        display: none;
      }

      .bs-section {
        background: rgba(15, 23, 42, 0.78);
        border: 1px solid rgba(148, 163, 184, 0.16);
        border-radius: 14px;
        padding: 22px 24px;
        margin-bottom: 20px;
        scroll-margin-top: 90px;
        transition: border-color 0.3s ease, box-shadow 0.3s ease;
      }
      .bs-section.bs-flash {
        border-color: #38bdf8;
        box-shadow: 0 0 0 2px rgba(56, 189, 248, 0.35);
      }
      .bs-section h3 {
        margin: 0 0 14px;
        color: #38bdf8;
        font-size: 1.24rem;
        border-bottom: 1px solid rgba(56, 189, 248, 0.25);
        padding-bottom: 8px;
      }
      .bs-section h4 {
        margin: 16px 0 8px;
        color: #f8fafc;
        font-size: 1.03rem;
      }
      .bs-section ul, .bs-section ol {
        padding-left: 20px;
        margin: 8px 0 12px;
      }
      .bs-section li {
        margin-bottom: 6px;
      }
      .bs-section code {
        background: rgba(56, 189, 248, 0.14);
        color: #7dd3fc;
        padding: 2px 6px;
        border-radius: 5px;
        font-family: "Fira Code", monospace;
        font-size: 0.9em;
      }
      .bs-grid-2 {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(275px, 1fr));
        gap: 14px;
        margin: 12px 0;
      }
      .bs-box {
        background: rgba(30, 41, 59, 0.58);
        border: 1px solid rgba(148, 163, 184, 0.15);
        border-radius: 10px;
        padding: 14px 16px;
        margin-bottom: 12px;
      }
      .bs-tip-box {
        background: rgba(217, 119, 6, 0.12);
        border: 1px solid rgba(251, 191, 36, 0.32);
        border-radius: 10px;
        padding: 14px 16px;
        margin-top: 12px;
      }
      .bs-tip-box h4 {
        color: #fbbf24;
        margin-top: 0;
      }
      .bs-figure-card {
        background: rgba(15, 23, 42, 0.9);
        border: 1px solid rgba(56, 189, 248, 0.25);
        border-radius: 12px;
        padding: 12px;
        margin: 14px 0;
        text-align: center;
      }
      .bs-svg {
        width: 100%;
        max-width: 760px;
        height: auto;
      }
      .bs-fig-caption {
        margin-top: 8px;
        font-size: 0.82rem;
        color: #94a3b8;
        font-style: italic;
      }
      .bs-table-wrap {
        width: 100%;
        overflow-x: auto;
        margin: 14px 0;
        border-radius: 12px;
        border: 1px solid rgba(56, 189, 248, 0.25);
      }
      .bs-table {
        width: 100%;
        border-collapse: collapse;
        min-width: 640px;
        background: rgba(15, 23, 42, 0.88);
      }
      .bs-table thead th {
        background: #0369a1;
        color: #ffffff;
        font-weight: 700;
        text-align: left;
        padding: 11px 14px;
        font-size: 0.9rem;
        border-bottom: 2px solid #38bdf8;
      }
      .bs-table tbody tr {
        border-bottom: 1px solid rgba(148, 163, 184, 0.16);
      }
      .bs-table tbody tr:nth-child(even) {
        background: rgba(30, 41, 59, 0.42);
      }
      .bs-table tbody td {
        padding: 11px 14px;
        vertical-align: top;
        font-size: 0.9rem;
      }
    `;
    document.head.appendChild(style);
  }

  function findDisciplinesGridAndLastCard() {
    const cellCard = document.getElementById("bc-complete-course-card");
    if (cellCard && cellCard.parentElement) {
      return { grid: cellCard.parentElement, anchorCard: cellCard };
    }

    const headings = Array.from(document.querySelectorAll("h1, h2, h3, h4, h5, a, button, div, span, p"));
    const titleEl = headings.find(el => {
      if (el.children.length > 0) return false;
      const t = el.textContent && el.textContent.trim();
      return t === "biologie cellulaire cours complete" || t === "Géologie";
    });
    if (!titleEl) return { grid: null, anchorCard: null };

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

  function ensureBiostatBranchCard() {
    if (document.getElementById("bs-biostat-branch-card")) return;
    const { grid, anchorCard } = findDisciplinesGridAndLastCard();
    if (!grid) return;

    const card = document.createElement("div");
    card.id = "bs-biostat-branch-card";
    card.className = "bs-branch-card";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.innerHTML = `
      <img src="${BIOSTAT_IMG}" alt="${BRANCH_TITLE}" class="bs-card-thumb" onerror="this.style.display='none'"/>
      <div class="bs-branch-body">
        <h3 class="bs-branch-title">${BRANCH_TITLE}</h3>
        <p class="bs-branch-desc">${BRANCH_SUBTITLE}</p>
      </div>
    `;

    const triggerOpen = (e) => {
      e.preventDefault();
      e.stopPropagation();
      openBiostatistiqueSubbranchHub();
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

  function buildBiostatSubbranchHubHTML() {
    const subbranches = [
      {
        id: "bs-open-course",
        badge: "COURS COMPLET • PARTIES 1 À 6",
        title: "Cours",
        description: "Retrouvez le cours actuel de Biostatistique, ses formules, tableaux, graphiques et astuces.",
        link: "Ouvrir le cours →"
      },
      {
        id: "bs-open-td",
        badge: "TRAVAUX DIRIGÉS",
        title: "TD",
        description: "Cette section est dédiée aux travaux dirigés et exercices d'application de Biostatistique.",
        link: "Ouvrir les TD →"
      },
      {
        id: "bs-open-exams",
        badge: "EXAMENS & ANNALES",
        title: "Examens",
        description: "Cette section regroupera les examens et annales corrigées de Biostatistique (SMC / SVI).",
        link: "Ouvrir les examens →"
      },
      {
        id: "bs-open-quiz",
        badge: "QUIZ",
        title: "Quiz",
        description: "Cette section est dédiée aux quiz de Biostatistique.",
        link: "Ouvrir le quiz →"
      }
    ];

    return `
      <div class="tm-detail-page">
        <div class="tm-nav-row">
          <button type="button" class="tm-back-btn" id="bs-subbranches-back-to-disciplines">← Retour aux branches</button>
        </div>
        <div class="tm-detail-header">
          <h2>Biostatistique</h2>
          <p>Choisissez une sous-branche pour accéder au cours, aux TD, aux examens ou au quiz.</p>
        </div>
        <div class="tm-subbranch-grid">
          ${subbranches.map(item => `
            <div class="tm-subcard tm-resource-card" id="${item.id}" role="button" tabindex="0">
              <div class="tm-subcard-body">
                <span class="tm-badge tm-badge-thermo">${item.badge}</span>
                <h3>${item.title}</h3>
                <p>${item.description}</p>
                <span class="tm-enter-link">${item.link}</span>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  function buildBiostatResourceHTML(section) {
    const content = {
      td: {
        title: "TD de Biostatistique",
        description: "Cette section est dédiée aux travaux dirigés de Biostatistique.",
        message: "Les travaux dirigés et exercices d’application de Biostatistique seront regroupés ici.",
        document: "td_examens_100_exercices_biostatistique_etapes.html"
      },
      exams: {
        title: "Examens et annales de Biostatistique",
        description: "Cette section est dédiée aux examens et annales corrigées SMC / SVI de Biostatistique.",
        message: "Les sujets d’examens et annales corrigées SMC / SVI de Biostatistique seront regroupés ici."
      },
      quiz: {
        title: "Quiz de Biostatistique",
        description: "Cette section est dédiée aux quiz de Biostatistique.",
        message: "Les quiz interactifs de Biostatistique seront regroupés ici."
      }
    }[section];

    return `
      <div class="tm-course-view">
        <div class="tm-nav-row">
          <button type="button" class="tm-back-btn" id="bs-resource-back-to-subbranches">← Retour aux sous-branches</button>
          <button type="button" class="tm-back-btn" id="bs-resource-back-to-disciplines">✕ Retour aux branches</button>
        </div>
        <div class="tm-detail-header">
          <h2>${content.title}</h2>
          <p>${content.description}</p>
        </div>
        <section class="tm-box tm-resource-placeholder">
          <h3>${content.title}</h3>
          <p>${content.message}</p>
          ${section === "td" ? `
            <div class="tm-td-embed">
              <a class="tm-enter-link tm-td-embed-link" href="${content.document}" target="_blank" rel="noopener">
                Ouvrir les TD dans un nouvel onglet ↗
              </a>
              <iframe
                class="tm-td-iframe"
                src="${content.document}"
                title="TD et examens de Biostatistique — 100 exercices interactifs"
                loading="lazy"
                allow="fullscreen"
                allowfullscreen
              ></iframe>
            </div>
          ` : ""}
        </section>
      </div>
    `;
  }

  function restoreBiostatMainPage(subbranchView, parent) {
    subbranchView.style.display = "none";
    const detailView = document.getElementById("bs-biostat-detail-view");
    if (detailView) detailView.style.display = "none";

    Array.from(parent.children).forEach(child => {
      if (child !== subbranchView && child.id !== "bs-biostat-detail-view" && child.dataset.bsPrevDisplay) {
        child.style.display = child.dataset.bsPrevDisplay === "__EMPTY__" ? "" : child.dataset.bsPrevDisplay;
      }
    });
  }

  function renderBiostatResource(subbranchView, parent, section) {
    subbranchView.innerHTML = buildBiostatResourceHTML(section);

    const backToSubbranchesBtn = subbranchView.querySelector("#bs-resource-back-to-subbranches");
    if (backToSubbranchesBtn) {
      backToSubbranchesBtn.addEventListener("click", () => {
        renderBiostatSubbranchHub(subbranchView, parent);
      });
    }

    const backToDisciplinesBtn = subbranchView.querySelector("#bs-resource-back-to-disciplines");
    if (backToDisciplinesBtn) {
      backToDisciplinesBtn.addEventListener("click", () => {
        restoreBiostatMainPage(subbranchView, parent);
      });
    }

    subbranchView.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderBiostatSubbranchHub(subbranchView, parent) {
    subbranchView.innerHTML = buildBiostatSubbranchHubHTML();

    const backBtn = subbranchView.querySelector("#bs-subbranches-back-to-disciplines");
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        restoreBiostatMainPage(subbranchView, parent);
      });
    }

    const subbranches = [
      { id: "bs-open-course", open: () => {
        subbranchView.style.display = "none";
        openBiostatistiqueCourse(true);
      } },
      { id: "bs-open-td", open: () => renderBiostatResource(subbranchView, parent, "td") },
      { id: "bs-open-exams", open: () => renderBiostatResource(subbranchView, parent, "exams") },
      { id: "bs-open-quiz", open: () => renderBiostatResource(subbranchView, parent, "quiz") }
    ];

    subbranches.forEach(item => {
      const card = subbranchView.querySelector("#" + item.id);
      if (!card) return;
      const open = event => {
        event.preventDefault();
        event.stopPropagation();
        item.open();
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") open(event);
      });
    });

    subbranchView.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function openBiostatistiqueSubbranchHub() {
    const { grid } = findDisciplinesGridAndLastCard();
    const parent = (grid && grid.parentElement) || document.querySelector("main") || document.body;
    if (!parent) return;

    let subbranchView = document.getElementById("bs-biostat-subbranch-view");
    if (!subbranchView) {
      subbranchView = document.createElement("div");
      subbranchView.id = "bs-biostat-subbranch-view";
      parent.appendChild(subbranchView);
    }

    Array.from(parent.children).forEach(child => {
      if (child !== subbranchView && child.id !== "bs-biostat-detail-view") {
        if (!child.dataset.bsPrevDisplay) {
          child.dataset.bsPrevDisplay = child.style.display || "__EMPTY__";
        }
        child.style.display = "none";
      }
    });
    const detailView = document.getElementById("bs-biostat-detail-view");
    if (detailView) detailView.style.display = "none";

    subbranchView.style.display = "block";
    renderBiostatSubbranchHub(subbranchView, parent);
  }

  function openBiostatistiqueFourCardsHub() {
    const expEl = document.getElementById("explorateur");
    if (expEl) expEl.classList.remove("hidden");

    const titleEl = document.getElementById("exp-title");
    const branchLabel = typeof BRANCH_TITLE !== "undefined" ? BRANCH_TITLE : "Biostatistique";
    if (titleEl) titleEl.innerText = branchLabel;

    let hub = document.getElementById("bs-four-cards-hub");
    if (!hub) {
      hub = document.createElement("div");
      hub.id = "bs-four-cards-hub";
      hub.style.cssText = "max-width:1140px;margin:24px auto 32px;text-align:center;color:#f8fafc;";
      if (titleEl && titleEl.parentElement) {
        titleEl.parentElement.insertAdjacentElement("afterend", hub);
      } else if (expEl) {
        expEl.prepend(hub);
      } else {
        document.body.appendChild(hub);
      }
    }

    let sectionView = document.getElementById("bs-four-cards-section-view");
    if (!sectionView) {
      sectionView = document.createElement("div");
      sectionView.id = "bs-four-cards-section-view";
      sectionView.style.cssText = "display:none;max-width:1140px;margin:20px auto 32px;padding:24px;border-radius:16px;background:rgba(15,23,42,0.9);border:1px solid rgba(96,165,250,0.3);color:#f8fafc;text-align:left;";
      hub.insertAdjacentElement("afterend", sectionView);
    }

    const collectCourseNodes = () => {
      const descEl = document.getElementById("exp-desc");
      const vidEl = document.getElementById("video-area");
      const axesEl = document.getElementById("axes-list");
      const detailTitleEl = document.getElementById("detail-title");
      const summaryEl = document.getElementById("axe-summary-section");
      const extraNodes = Array.from(
        document.querySelectorAll('[id*="biostat"], [class*="biostat"], [id*="bs-"], [class*="bs-"], .explorer-content, .explorer-grid, .course-layout')
      );

      return [
        descEl,
        vidEl,
        axesEl,
        detailTitleEl,
        summaryEl,
        vidEl && vidEl.parentElement,
        axesEl && axesEl.parentElement,
        detailTitleEl && detailTitleEl.parentElement,
        ...extraNodes
      ].filter((el, i, arr) => {
        if (!el || el === expEl || el === hub || el === sectionView) return false;
        if (arr.indexOf(el) !== i) return false;
        if (el.id === "bs-biostat-branch-card" || el.closest("#bs-biostat-branch-card")) return false;
        if (hub.contains(el) || sectionView.contains(el)) return false;
        if (titleEl && (el === titleEl || el.contains(titleEl))) return false;
        return true;
      });
    };

    const setCourseContentVisible = (show) => {
      const nodes = collectCourseNodes();
      nodes.forEach((el) => {
        el.style.display = show ? "" : "none";
      });
      if (summaryEl) {
        summaryEl.style.display = show ? "block" : "none";
      }
    };

    const refreshCourseData = () => {
      if (typeof window.openBiostatistiqueCourse === "function") {
        window.openBiostatistiqueCourse();
      }
      if (typeof window.syncBiostatistique === "function") {
        window.syncBiostatistique();
      }
    };

    hub.style.display = "block";
    sectionView.style.display = "none";
    setCourseContentVisible(false);

    hub.innerHTML = `
      <div style="font-size:1.5rem;font-weight:700;margin-bottom:8px;">${branchLabel}</div>
      <div style="color:#cbd5e1;margin-bottom:24px;">Choisissez la section souhaitée :</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px;">
        <div class="bs-hub-card" data-sec="cours" style="cursor:pointer;padding:26px 20px;border-radius:16px;background:linear-gradient(180deg,rgba(30,58,138,0.48),rgba(15,23,42,0.9));border:1px solid rgba(96,165,250,0.35);">
          <div style="font-size:11px;letter-spacing:1.5px;color:#60a5fa;font-weight:700;margin-bottom:10px;">SECTION 01</div>
          <div style="font-size:1.3rem;font-weight:700;margin-bottom:10px;">Cours</div>
          <div style="font-size:0.9rem;color:#cbd5e1;line-height:1.5;margin-bottom:16px;">Cours complets, axes et résumés de biostatistique.</div>
          <div style="font-size:0.9rem;color:#93c5fd;font-weight:600;">Ouvrir le cours →</div>
        </div>

        <div class="bs-hub-card" data-sec="td" style="cursor:pointer;padding:26px 20px;border-radius:16px;background:linear-gradient(180deg,rgba(30,58,138,0.48),rgba(15,23,42,0.9));border:1px solid rgba(96,165,250,0.35);">
          <div style="font-size:11px;letter-spacing:1.5px;color:#60a5fa;font-weight:700;margin-bottom:10px;">SECTION 02</div>
          <div style="font-size:1.3rem;font-weight:700;margin-bottom:10px;">Travaux Dirigés</div>
          <div style="font-size:0.9rem;color:#cbd5e1;line-height:1.5;margin-bottom:16px;">Séries de travaux dirigés et exercices d'application.</div>
          <div style="font-size:0.9rem;color:#93c5fd;font-weight:600;">Ouvrir les TD →</div>
        </div>

        <div class="bs-hub-card" data-sec="examens" style="cursor:pointer;padding:26px 20px;border-radius:16px;background:linear-gradient(180deg,rgba(30,58,138,0.48),rgba(15,23,42,0.9));border:1px solid rgba(96,165,250,0.35);">
          <div style="font-size:11px;letter-spacing:1.5px;color:#60a5fa;font-weight:700;margin-bottom:10px;">SECTION 03</div>
          <div style="font-size:1.3rem;font-weight:700;margin-bottom:10px;">Examens</div>
          <div style="font-size:0.9rem;color:#cbd5e1;line-height:1.5;margin-bottom:16px;">Examens et corrigés pour préparer l'évaluation.</div>
          <div style="font-size:0.9rem;color:#93c5fd;font-weight:600;">Ouvrir les examens →</div>
        </div>

        <div class="bs-hub-card" data-sec="quiz" style="cursor:pointer;padding:26px 20px;border-radius:16px;background:linear-gradient(180deg,rgba(30,58,138,0.48),rgba(15,23,42,0.9));border:1px solid rgba(96,165,250,0.35);">
          <div style="font-size:11px;letter-spacing:1.5px;color:#60a5fa;font-weight:700;margin-bottom:10px;">SECTION 04</div>
          <div style="font-size:1.3rem;font-weight:700;margin-bottom:10px;">Quiz</div>
          <div style="font-size:0.9rem;color:#cbd5e1;line-height:1.5;margin-bottom:16px;">Quiz interactifs pour tester vos connaissances.</div>
          <div style="font-size:0.9rem;color:#93c5fd;font-weight:600;">Ouvrir le quiz →</div>
        </div>
      </div>
    `;

    const renderSection = (sec) => {
      hub.style.display = "none";

      if (sec === "cours") {
        sectionView.style.display = "none";
        setCourseContentVisible(true);
        refreshCourseData();
        setTimeout(() => {
          setCourseContentVisible(true);
        }, 50);
        return;
      }

      setCourseContentVisible(false);
      sectionView.style.display = "block";

      const infoMap = {
        td: {
          title: "Travaux Dirigés — Biostatistique",
          desc: "Séries de travaux dirigés et exercices d'application de biostatistique."
        },
        examens: {
          title: "Examens — Biostatistique",
          desc: "Sujets d'examens et corrigés de biostatistique."
        },
        quiz: {
          title: "Quiz — Biostatistique",
          desc: "Quiz interactifs pour tester vos connaissances en biostatistique."
        }
      };

      const item = infoMap[sec] || { title: "Biostatistique", desc: "" };
      sectionView.innerHTML = `
        <button type="button" id="bs-back-to-hub" style="cursor:pointer;margin-bottom:18px;padding:8px 14px;border-radius:10px;border:1px solid rgba(148,163,184,0.35);background:rgba(30,41,59,0.9);color:#f8fafc;">← Retour aux sections (Cours / TD / Examens / Quiz)</button>
        <h3 style="margin:0 0 10px;">${item.title}</h3>
        <p style="margin:0;color:#cbd5e1;line-height:1.6;">${item.desc}</p>
      `;

      document.getElementById("bs-back-to-hub")?.addEventListener("click", () => {
        openBiostatistiqueFourCardsHub();
      });
    };

    hub.querySelectorAll(".bs-hub-card").forEach((card) => {
      card.addEventListener("click", () => {
        renderSection(card.getAttribute("data-sec"));
      });
    });

    setTimeout(() => {
      if (hub && hub.style.display !== "none") {
        setCourseContentVisible(false);
      }
    }, 50);
  }
  function setActiveBiostatAxe(axeId) {
    const axe = AXES_DATA.find(a => a.id === axeId) || AXES_DATA[0];
    document.querySelectorAll(".bs-axe-tab").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-axe-id") === axe.id);
    });
    const titleEl = document.getElementById("bs-active-axe-title");
    const descEl = document.getElementById("bs-active-axe-desc");
    const jumpBtn = document.getElementById("bs-jump-to-axe");
    if (titleEl) titleEl.textContent = axe.fullTitle;
    if (descEl) descEl.textContent = axe.summary;
    if (jumpBtn) jumpBtn.setAttribute("data-target", axe.target);
  }

  function scrollToBiostatSection(targetId) {
    const resumeContent = document.getElementById("bs-resume-content");
    const resumeIcon = document.getElementById("bs-resume-icon");
    if (resumeContent && resumeContent.classList.contains("collapsed")) {
      resumeContent.classList.remove("collapsed");
      if (resumeIcon) resumeIcon.textContent = "▼";
    }
    const sec = document.getElementById(targetId);
    if (sec) {
      sec.scrollIntoView({ behavior: "smooth", block: "start" });
      sec.classList.remove("bs-flash");
      void sec.offsetWidth;
      sec.classList.add("bs-flash");
      setTimeout(() => sec.classList.remove("bs-flash"), 1800);
    }
  }

  function openBiostatistiqueCourse(returnToSubbranches) {
    const { grid } = findDisciplinesGridAndLastCard();
    const parent = (grid && grid.parentElement) || document.querySelector("main") || document.body;
    if (!parent) return;

    Array.from(parent.children).forEach(child => {
      if (child.id !== "bs-biostat-detail-view") {
        if (!child.dataset.bsPrevDisplay) {
          child.dataset.bsPrevDisplay = child.style.display || "__EMPTY__";
        }
        child.style.display = "none";
      }
    });

    let detailView = document.getElementById("bs-biostat-detail-view");
    if (!detailView) {
      detailView = document.createElement("div");
      detailView.innerHTML = buildBiostatDetailHTML();
      detailView = detailView.firstElementChild;
      parent.appendChild(detailView);
    } else {
      detailView.style.display = "block";
    }
    detailView.dataset.bsReturnToSubbranches = returnToSubbranches ? "true" : "false";

    const backBtn = document.getElementById("bs-back-to-disciplines");
    if (backBtn && !backBtn.dataset.bsBound) {
      backBtn.dataset.bsBound = "true";
      backBtn.addEventListener("click", () => {
        const vid = detailView.querySelector("video.bs-media-video");
        if (vid && !vid.paused) vid.pause();
        detailView.style.display = "none";
        if (detailView.dataset.bsReturnToSubbranches === "true") {
          detailView.dataset.bsReturnToSubbranches = "false";
          const subbranchView = document.getElementById("bs-biostat-subbranch-view");
          Array.from(parent.children).forEach(child => {
            if (child === subbranchView) {
              child.style.display = "block";
            } else if (child.id !== "bs-biostat-detail-view") {
              child.style.display = "none";
            }
          });
          return;
        }
        Array.from(parent.children).forEach(child => {
          if (child.id !== "bs-biostat-detail-view" && child.dataset.bsPrevDisplay) {
            child.style.display = child.dataset.bsPrevDisplay === "__EMPTY__" ? "" : child.dataset.bsPrevDisplay;
          }
        });
      });
    }

    document.querySelectorAll(".bs-axe-tab").forEach(tab => {
      if (tab.dataset.bsBound) return;
      tab.dataset.bsBound = "true";
      tab.addEventListener("click", () => {
        setActiveBiostatAxe(tab.getAttribute("data-axe-id"));
      });
    });

    const jumpBtn = document.getElementById("bs-jump-to-axe");
    if (jumpBtn && !jumpBtn.dataset.bsBound) {
      jumpBtn.dataset.bsBound = "true";
      jumpBtn.addEventListener("click", () => {
        scrollToBiostatSection(jumpBtn.getAttribute("data-target"));
      });
    }

    const resumeBanner = document.getElementById("bs-toggle-resume");
    if (resumeBanner && !resumeBanner.dataset.bsBound) {
      resumeBanner.dataset.bsBound = "true";
      const toggleFn = () => {
        const content = document.getElementById("bs-resume-content");
        const icon = document.getElementById("bs-resume-icon");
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

    detailView.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function syncBiostatistique() {
    injectBiostatStyles();
    ensureBiostatBranchCard();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", syncBiostatistique);
  } else {
    syncBiostatistique();
  }

  const bsObserver = new MutationObserver(() => {
    syncBiostatistique();
  });
  bsObserver.observe(document.body, { childList: true, subtree: true });

  window.openBiostatistiqueCourse = openBiostatistiqueCourse;
})();
