const disciplinesData = [
    {
        id: "biologie-cellulaire",
        title: "Biologie cellulaire",
        image: "images/cellulaire.jpg",
        video: "videos/bioc.mp4",
        shortDesc: "Introduction & microscopie, membrane plasmique et transports, hyaloplasme, noyau et génétique, organites & endomembranes, cytosquelette, cycle cellulaire, mitose et méiose.",
        axes: [
            {
                title: "Chapitre I : Introduction, Microscopie & Procaryotes vs Eucaryotes",
                summary: "Historique et 3 postulats de la théorie cellulaire, résolution optique/électronique/fluorescence et comparaison procaryotes vs eucaryotes.",
                sim: "cell_microscopy_prok_euk",
                content: `
                    <div class="course-block">
                        <h4>1. Historique et les 3 postulats de la théorie cellulaire</h4>
                        <p>La cytologie étudie la structure, les fonctions, les processus vitaux des cellules et leurs échanges avec l'environnement.</p>
                        <ul>
                            <li><strong>1665 — R. Hooke :</strong> observation du liège et introduction du terme « Cellule » (logettes vides).</li>
                            <li><strong>1674 — A. van Leeuwenhoek :</strong> lentilles (<code>×270</code>) et observation des premières cellules vivantes (« animalcules »).</li>
                            <li><strong>1838–1839 — Schleiden &amp; Schwann :</strong> unité cellulaire des végétaux et des animaux (postulats 1 et 2).</li>
                            <li><strong>1855 — R. Virchow :</strong> <em>« Omnis cellula e cellula »</em> — toute cellule provient de la division d'une cellule préexistante (postulat 3).</li>
                        </ul>
                    </div>

                    <div class="course-block">
                        <h4>2. Pouvoir de résolution et techniques d'imagerie</h4>
                        <p>La limite de résolution est la distance minimale séparant deux points distincts. L'œil nu perçoit au-delà de <code>0,1 mm</code>.</p>
                        <table class="course-table">
                            <thead><tr><th>Technique</th><th>Source &amp; Optique</th><th>Résolution</th><th>Applications</th></tr></thead>
                            <tbody>
                                <tr><td>Microscopie optique</td><td>Lumière visible ; lentilles en verre</td><td><code>≈ 0,2 µm (200 nm)</code></td><td>Cellules, bactéries, gros organites (noyau, mitochondries) ; pas les virus ni macromolécules.</td></tr>
                                <tr><td>MET (Transmission)</td><td>Faisceau d'électrons ; lentilles électromagnétiques</td><td><code>≈ 0,2 nm</code></td><td>Ultrastructure fine des organites, virus et macromolécules en coupe mince.</td></tr>
                                <tr><td>MEB (Balayage)</td><td>Faisceau d'électrons balayant la surface</td><td>Haute résolution de surface</td><td>Observation tridimensionnelle (3D) du relief et de la surface des échantillons.</td></tr>
                                <tr><td>Microscopie à fluorescence</td><td>Lumière d'excitation et fluorophores</td><td>Variable selon l'optique</td><td>Localisation sélective de molécules ou structures marquées par fluorophores.</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <div class="course-block">
                        <h4>3. Cellules Procaryotes vs Cellules Eucaryotes</h4>
                        <div class="formula-box">
                            <strong>Procaryotes (1 à 10 µm — Bactéries, Archées) :</strong> Pas de vrai noyau (nucléoïde libre), pas d'organites membraneux, ribosomes <code>70S</code>, plasmide, flagelle, division par <strong>scissiparité</strong>.<br><br>
                            <strong>Eucaryotes (10 à 100 µm — Protistes, Champignons, Végétaux, Animaux) :</strong> Vrai noyau avec nucléole, compartiments membraneux (RE, Golgi, mitochondries, lysosomes), cytosquelette, ribosomes <code>80S</code>, division par <strong>mitose ou méiose</strong>.
                        </div>
                    </div>
                `
            },
            {
                title: "Chapitre II : Membrane Plasmique, Lipides, Protéines, Fluidité & Transports",
                summary: "Structure trilamellaire (7–8 nm) et mosaïque fluide, phospholipides/glycolipides/cholestérol, protéines, fluidité, diffusion, osmose, transport actif et vésiculaire.",
                sim: "membrane_full_sim",
                content: `
                    <div class="course-block">
                        <h4>1. Structure trilamellaire (MET) et mosaïque fluide (Singer &amp; Nicolson)</h4>
                        <p>Frontière sélective de <code>7 à 8 nm</code> d'épaisseur composée d'environ <code>40%</code> de lipides et <code>60%</code> de protéines.</p>
                        <ul>
                            <li><strong>Aspect en MET :</strong> 2 feuillets sombres osmiophiles (têtes polaires hydrophiles) encadrant 1 feuillet clair osmiophobe (cœur hydrophobe des chaînes d'acides gras).</li>
                            <li><strong>Phospholipides amphiphiles :</strong> tête polaire hydrophile (alcool + phosphate + glycérol/sphingosine) et 2 queues apolaires (souvent 1 chaîne saturée droite + 1 chaîne insaturée à coude <em>cis</em>). Incluent glycérophospholipides (phosphatidylcholine, sérine, éthanolamine, inositol) et sphingophospholipides (sphingomyéline).</li>
                            <li><strong>Glycolipides &amp; Glycocalyx :</strong> situés à <code>100%</code> sur la face extracellulaire (céramide + ose/oligosaccharide) ; interviennent dans la reconnaissance (ex. groupes ABO), la communication et la protection.</li>
                            <li><strong>Cholestérol (~25% des lipides membranaires) :</strong> molécule amphiphile (<code>-OH</code> polaire, noyau stéroïde rigide, queue apolaire). Tampon thermique de fluidité, compactage et formation des <strong>radeaux lipidiques (lipid rafts)</strong> avec sphingolipides.</li>
                        </ul>
                    </div>

                    <div class="course-block">
                        <h4>2. Protéines membranaires et facteurs de fluidité</h4>
                        <ul>
                            <li><strong>Protéines intégrales (transmembranaires) :</strong> traversent la bicouche (hélices α d'environ 20 acides aminés apolaires) ; extractibles par détergents.</li>
                            <li><strong>Protéines périphériques :</strong> associées aux têtes/protéines (interactions non covalentes) ou ancrées par lipides (GPI côté externe ; palmitate, myristate ou chaînes isoprénoïdes côté interne).</li>
                            <li><strong>Fluidité membranaire :</strong> augmentée par ↑ température, ↑ acides gras insaturés (coude <em>cis</em>) et ↓ longueur des chaînes (moins d'interactions de Van der Waals) ; régulée par le cholestérol.</li>
                        </ul>
                    </div>

                    <div class="course-block">
                        <h4>3. Transports passifs, actifs et transport en vrac</h4>
                        <table class="course-table">
                            <thead><tr><th>Mécanisme</th><th>Énergie / Gradient</th><th>Caractéristiques &amp; Exemples</th></tr></thead>
                            <tbody>
                                <tr><td>Diffusion simple</td><td>Passif (sans ATP), selon le gradient</td><td>Directement à travers la bicouche : gaz (<code>O₂, CO₂</code>), molécules lipophiles (benzène), petites polaires non chargées (<code>H₂O, éthanol</code>). Cinétique linéaire sans saturation.</td></tr>
                                <tr><td>Diffusion facilitée</td><td>Passif (sans ATP), selon le gradient</td><td>Via <strong>perméases</strong> (changement de conformation, ex. GLUT, saturable à <code>V_max</code>) ou <strong>canaux ioniques</strong> (pores aqueux à porte, ex. <code>Na⁺, K⁺, Ca²⁺, Cl⁻</code>).</td></tr>
                                <tr><td>Osmose</td><td>Passif, mouvement de l'eau</td><td>Eau vers le milieu le plus concentré en solutés : hypotonique → turgescence/hémolyse ; isotonique → équilibre ; hypertonique → crénelure/plasmolyse.</td></tr>
                                <tr><td>Transport actif</td><td>Actif (ATP ou gradient), contre le gradient</td><td>Primaire (ATP direct, ex. pompe <code>Na⁺/K⁺-ATPase</code> : <code>3 Na⁺</code> sortants / <code>2 K⁺</code> entrants) ou secondaire (gradient ionique). Types : <strong>uniport</strong>, <strong>symport</strong> (<code>Na⁺ + glucose</code>), <strong>antiport</strong> (<code>Na⁺/H⁺</code>).</td></tr>
                                <tr><td>Transport en vrac</td><td>Actif (vésiculaire)</td><td><strong>Endocytose</strong> : phagocytose (solide/bactérie → phagosome) et pinocytose (liquide/solutés). <strong>Exocytose</strong> : fusion vésiculaire et libération externe.</td></tr>
                            </tbody>
                        </table>
                    </div>
                `
            },
            {
                title: "Chapitre III (Partie 1) : Le Hyaloplasme / Cytosol",
                summary: "Définition, composition (54% du volume cellulaire, 85% d'eau), structures fibrillaire/granulaire/globulaire et fonctions métaboliques.",
                sim: "hyaloplasme_sim",
                content: `
                    <div class="course-block">
                        <h4>1. Délimitation et composition biochimique</h4>
                        <p>Le <strong>hyaloplasme</strong> occupe l'espace entre la face interne de la membrane plasmique et la face externe de l'enveloppe nucléaire (gel visqueux incluant le <strong>cytosol</strong>, phase liquide proprement dite). Il représente environ <code>54%</code> du volume cellulaire et contient <code>85%</code> d'eau.</p>
                        <ul>
                            <li><strong>Petites molécules :</strong> ions (<code>Na⁺, K⁺, Ca²⁺</code>) et gaz dissous (<code>O₂, CO₂</code>).</li>
                            <li><strong>Molécules moyennes :</strong> glucides, lipides, acides aminés, nucléotides.</li>
                            <li><strong>Macromolécules :</strong> polysaccharides, protéines, enzymes, ARN et ribosomes libres (sous-unités).</li>
                        </ul>
                    </div>

                    <div class="course-block">
                        <h4>2. Organisation microscopique et rôles majeurs</h4>
                        <div class="formula-box">
                            <strong>Structures visibles au microscope :</strong><br>
                            • <em>Fibrillaire :</em> cytosquelette (microfilaments ~7 nm, filaments intermédiaires ~10 nm, microtubules ~25 nm).<br>
                            • <em>Granulaire :</em> gouttelettes lipidiques et granules de glycogène (abondants dans hépatocytes et cellules musculaires).<br>
                            • <em>Globulaire :</em> globules protéiques ou lipidiques.<br><br>
                            <strong>Fonctions clés :</strong> glycolyse, synthèse de certains acides gras, initiation de la traduction de toutes les protéines (ribosomes libres), protéolyse par les <strong>protéasomes</strong>, transduction de signaux et réserves.
                        </div>
                    </div>
                `
            },
            {
                title: "Chapitre III (Partie 2) : Le Noyau Cellulaire, Chromatine & Génétique",
                summary: "Enveloppe nucléaire, lamina, pores nucléaires, nucléole, chromatine/chromosomes, réplication semi-conservatrice, transcription et traduction.",
                sim: "nucleus_genetics_sim",
                content: `
                    <div class="course-block">
                        <h4>1. Architecture du noyau interphasique</h4>
                        <p>Délimité par une double membrane en continuité avec le RER, séparée par un espace périnucléaire de <code>20 à 50 nm</code>.</p>
                        <ul>
                            <li><strong>Lamina nucléaire (10–20 nm) :</strong> maillage de filaments intermédiaires (lamines A, B, C) sous la membrane interne ; assure rigidité, forme et ancrage de l'hétérochromatine.</li>
                            <li><strong>Pores nucléaires :</strong> complexes à symétrie octogonale (nucléoporines) assurant l'importation (protéines à signal NLS + importines : histones, polymérases) et l'exportation (ARNm matures, ARNt, sous-unités <code>40S</code> et <code>60S</code>).</li>
                            <li><strong>Nucléoplasme &amp; Nucléole :</strong> nucléoplasme visqueux (<code>70–90%</code> d'eau, <code>pH ≈ 7</code>) ; nucléole (sans membrane) lieu de transcription de l'ADNr (ARNr 45S par ARN pol I, plus ARNr 5S par ARN pol III) et assemblage des sous-unités <code>40S</code> et <code>60S</code>.</li>
                        </ul>
                    </div>

                    <div class="course-block">
                        <h4>2. Chromatine, compaction de l'ADN et processus génétiques</h4>
                        <ul>
                            <li><strong>Euchromatine vs Hétérochromatine :</strong> euchromatine claire et transcriptionnellement active ; hétérochromatine dense et silencieuse (souvent périphérique).</li>
                            <li><strong>Compaction :</strong> double hélice d'ADN (<code>2 nm</code>) → nucléosomes / collier de perles (<code>11 nm</code>, octamère d'histones <code>2×(H2A, H2B, H3, H4)</code> + <code>H1</code>) → fibre solénoïde (<code>30 nm</code>) / boucles (<code>300 nm</code>) → chromosome métaphasique à 2 chromatides sœurs (<code>1400 nm</code>).</li>
                            <li><strong>Réplication semi-conservatrice :</strong> hélicase (ouverture), primase (amorce ARN), ADN polymérase III (synthèse <code>5' → 3'</code> : brin continu et fragments d'Okazaki sur le brin retardé), ADN polymérase I (remplacement des amorces) et ADN ligase (soudure).</li>
                            <li><strong>Transcription &amp; Traduction :</strong> transcription <code>ADN → ARN</code> (<code>5' → 3'</code> sur matrice <code>3' → 5'</code>, <code>U</code> remplace <code>T</code>) ; traduction cytoplasmique en 3 étapes : initiation (codon <code>AUG</code>, Méthionine, site P), élongation (liaison peptidique et translocation sur sites A, P, E) et terminaison (codons STOP : <code>UAA, UAG, UGA</code>).</li>
                        </ul>
                    </div>
                `
            },
            {
                title: "Chapitre III (Partie 3) : Mitochondrie, RE, Golgi, Lysosomes & Peroxysomes",
                summary: "5 compartiments mitochondriaux et bilan de 36 ATP, RER/REL, appareil de Golgi, lysosomes (pH 4,5–5,5, M6P) et peroxysomes (oxydases et catalases).",
                sim: "organelles_endomembrane_sim",
                content: `
                    <div class="course-block">
                        <h4>1. La Mitochondrie (0,5–1 µm × 1–4 µm) et respiration aérobie</h4>
                        <ul>
                            <li><strong>5 compartiments :</strong> membrane externe (<code>5–7 nm</code>, porines de <code>2–3 nm</code>, passage <code>&lt; 10 000 Da</code>), espace intermembranaire (<code>4–7 nm</code>, accumulation de <code>H⁺</code>, facteurs pro-apoptotiques), membrane interne (<code>4–6 nm</code>, <code>80%</code> protéines / <code>20%</code> lipides, cardiolipines imperméables aux ions/<code>H⁺</code>, chaîne respiratoire, perméases ADP/ATP, ATP synthétase), crêtes mitochondriales (replis augmentant la surface de phosphorylation oxydative) et matrice (mitoribosomes <code>15 nm</code>, <code>1 à 7</code> copies d'ADN mitochondrial circulaire nu, cycle de Krebs).</li>
                            <li><strong>Bilan énergétique :</strong> glycolyse (cytosol : 1 glucose → 2 pyruvates + <code>2 ATP</code> + <code>2 NADH,H⁺</code>), cycle de Krebs (matrice), chaîne respiratoire et phosphorylation oxydative (membrane interne) → bilan global de <strong>36 ATP</strong> par molécule de glucose.</li>
                        </ul>
                    </div>

                    <div class="course-block">
                        <h4>2. Réticulum Endoplasmique (RER / REL) et Appareil de Golgi</h4>
                        <p>La membrane du RE contient <code>70%</code> de protéines et <code>30%</code> de lipides ; celle du Golgi <code>60–65%</code> de protéines et <code>35–40%</code> de lipides.</p>
                        <ul>
                            <li><strong>RER (citernes à ribosomes) :</strong> reconnaissance du peptide signal par la particule <strong>SRP</strong> → translocation via le <strong>translocon</strong> ; <strong>N-glycosylation</strong> d'un oligosaccharide à 14 sucres (<code>2 GlcNAc + 9 mannoses + 3 glucoses</code>) sur <strong>dolichol-phosphate</strong>, transfert sur résidu <strong>Asn</strong> par l'oligosaccharyltransférase et contrôle qualité (retrait de 3 glucoses et 1 mannose).</li>
                            <li><strong>REL (tubules sans ribosomes) :</strong> biosynthèse des lipides (phospholipides comme phosphatidylcholine, triglycérides, cholestérol), synthèse des hormones stéroïdes (cytochrome P450 à partir du cholestérol), détoxification (cytochrome P450, NADPH, <code>O₂</code>) et stockage/libération de <code>Ca²⁺</code> (<code>Ca²⁺-ATPases</code>, calséquestrine, canaux calciques).</li>
                            <li><strong>Appareil de Golgi :</strong> dictyosomes (<code>4 à 8</code> saccules) polarisés en <strong>face cis</strong> (réception depuis RER), <strong>zone médiane</strong> et <strong>face trans</strong> (tri/vésicules de sécrétion, membranaires, lysosomes). Rôles : glycosylation finale, sulfatation, tri/emballage, stockage temporaire (ex. insuline) et synthèse de pectines/hémicelluloses végétales ; renouvellement par maturation cisternale.</li>
                        </ul>
                    </div>

                    <div class="course-block">
                        <h4>3. Lysosomes et Peroxysomes</h4>
                        <ul>
                            <li><strong>Lysosomes (0,1–2 µm, absents chez les végétaux) :</strong> matrice à <code>pH 4,5–5,5</code> maintenue par des pompes <code>H⁺-ATPases</code> et glycoprotéines protectrices ; contient <code>&gt; 60</code> hydrolases acides (nucléases, protéases, lipases). Rôles : hétérophagie, autophagie, crinophagie. Biogenèse : RER → marquage <strong>Mannose-6-Phosphate (M6P)</strong> dans le cis-Golgi → récepteurs M6P du trans-Golgi → endosomes (dissociation par acidification et recyclage du récepteur).</li>
                            <li><strong>Peroxysomes (0,1–1 µm, très abondants dans foie/reins/neurones) :</strong> membrane à <code>70%</code> de protéines non glycosylées, perméases ABC et peroxines. Matrice avec <strong>oxydases</strong> (consomment <code>O₂</code>, produisent <code>H₂O₂</code>) et <strong>catalases</strong> (dégradent <code>H₂O₂</code> en <code>H₂O + O₂</code>). Rôles : β-oxydation des acides gras à longue chaîne, synthèse des plasmalogènes (myéline), synthèse d'acides biliaires et oxydation de <code>50%</code> de l'alcool hépatique en acétaldéhyde.</li>
                        </ul>
                    </div>
                `
            },
            {
                title: "Chapitre IV : Le Cytosquelette (Microtubules, Actine & Filaments Intermédiaires)",
                summary: "Microtubules (25 nm, 13 protofilaments, tubulines α/β, instabilité dynamique, MAP), microfilaments d'actine (7 nm, actine G/F, protéines associées) et filaments intermédiaires (10 nm, classification I–IV).",
                sim: "cytoskeleton_sim",
                content: `
                    <div class="course-block">
                        <h4>1. Les Microtubules (~25 nm)</h4>
                        <p>Cylindres creux formés de <code>13</code> protofilaments issus de la polymérisation de dimères <strong>α-tubuline / β-tubuline</strong>. Polarité : extrémité <code>(+)</code> à croissance rapide, extrémité <code>(-)</code> ancrée au centrosome (MTOC).</p>
                        <ul>
                            <li><strong>Instabilité dynamique :</strong> alternance polymérisation (tubuline-GTP) et dépolymérisation / catastrophe (perte de la coiffe GTP).</li>
                            <li><strong>Labiles vs Stables :</strong> microtubules labiles (cytosoliques/interphasiques, sensibles au froid et à la colchicine) vs microtubules stables (associés aux protéines <strong>MAP</strong>, résistants : axonèmes des cils/flagelles, centrioles/corpuscules basaux, fuseau mitotique).</li>
                        </ul>
                    </div>

                    <div class="course-block">
                        <h4>2. Les Microfilaments d'Actine (~7 nm)</h4>
                        <p>Double brin hélicoïdal d'<strong>actine F</strong> polymérisée à partir d'<strong>actine G</strong> en présence d'ATP et d'ions <code>Mg²⁺</code> ou <code>Ca²⁺</code> (extrémité <code>(+)</code> rapide, extrémité <code>(-)</code> lente).</p>
                        <ul>
                            <li><strong>Protéines associées :</strong> protéines de coiffage (capping), <strong>fimbrine</strong> (faisceaux parallèles serrés des microvillosités), <strong>α-actinine</strong> (faisceaux espacés), <strong>filamine</strong> (réseaux tridimensionnels / gels), et complexe du sarcomère (actine F + tropomyosine + troponine).</li>
                            <li><strong>Fonctions :</strong> cortex cellulaire, microvillosités, motilité / pseudopodes (phagocytose), jonctions d'adhérence et contraction avec la myosine.</li>
                        </ul>
                    </div>

                    <div class="course-block">
                        <h4>3. Les Filaments Intermédiaires (~10 nm)</h4>
                        <p>Les plus stables et résistants à la traction, sans polarité. Assemblage : monomères → dimères parallèles → tétramères antiparallèles apolaires → protofilaments → enroulement de <code>8</code> protofilaments (<code>10 nm</code>). Ancrage aux <strong>desmosomes</strong>, <strong>hémidesmosomes</strong> et <strong>lamina nucléaire</strong>.</p>
                        <table class="course-table">
                            <thead><tr><th>Type / Catégorie</th><th>Protéine spécifique</th><th>Localisation &amp; Rôle principal</th></tr></thead>
                            <tbody>
                                <tr><td>Type I (Kératines)</td><td>Kératines (acides et basiques)</td><td>Épithéliums, épiderme, cheveux, ongles : résistance mécanique et phanères.</td></tr>
                                <tr><td>Type II</td><td>Vimentine / Desmine</td><td>Vimentine : cellules mésenchymateuses (soutien/migration). Desmine : cellules musculaires (myofibrilles/sarcomères).</td></tr>
                                <tr><td>Type III</td><td>Neurofilaments (NFL, NFM, NFH)</td><td>Axones et dendrites des neurones : rigidité, calibre et stabilité axonale.</td></tr>
                                <tr><td>Type IV</td><td>Lamines A, B et C</td><td>Face interne de l'enveloppe nucléaire (lamina) : forme du noyau, chromatine, dépolymérisation en mitose.</td></tr>
                            </tbody>
                        </table>
                    </div>
                `
            },
            {
                title: "Chapitre V : Cycle Cellulaire, Mitose et Méiose",
                summary: "Interphase (G1, S, G2), mitose (prophase à télophase + cytocinèse, 2n → 2n), méiose I réductionnelle et méiose II équationnelle (2n → n) et tableau comparatif.",
                sim: "cell_cycle_mitosis_meiosis_sim",
                content: `
                    <div class="course-block">
                        <h4>1. Cycle cellulaire et Interphase (G1, S, G2)</h4>
                        <ul>
                            <li><strong>Phase G1 :</strong> croissance cellulaire, réserves énergétiques, synthèse active d'ARN (ARNm, ARNr, ARNt) et de protéines structurales/enzymatiques.</li>
                            <li><strong>Phase S :</strong> réplication semi-conservatrice de l'ADN (quantité passe de <code>Q</code> à <code>2Q</code>), synthèse des histones et duplication du centrosome / des centrioles.</li>
                            <li><strong>Phase G2 :</strong> poursuite de la croissance, contrôle de l'intégrité de l'ADN et synthèse des protéines de division (tubulines du fuseau, facteurs de condensation).</li>
                        </ul>
                    </div>

                    <div class="course-block">
                        <h4>2. La Mitose (Phase M : 2n → 2n, 2 cellules filles identiques)</h4>
                        <p><code>Prophase → Prométaphase → Métaphase → Anaphase → Télophase (+ Cytocinèse)</code></p>
                        <ul>
                            <li><strong>Prophase :</strong> condensation de la chromatine en chromosomes à 2 chromatides sœurs (centromère), migration des centrosomes, disparition progressive du nucléole et début du fuseau.</li>
                            <li><strong>Prométaphase :</strong> rupture de l'enveloppe nucléaire (phosphorylation des lamines), assemblage des kinétochores et fixation des microtubules kinétochoriens, polaires et astraux.</li>
                            <li><strong>Métaphase :</strong> alignement maximal des chromosomes sur la plaque équatoriale et contrôle par le <em>spindle assembly checkpoint</em>.</li>
                            <li><strong>Anaphase :</strong> clivage des centromères, séparation des chromatides sœurs en chromosomes à 1 chromatide, raccourcissement des microtubules kinétochoriens et écartement des pôles (microtubules polaires).</li>
                            <li><strong>Télophase &amp; Cytocinèse :</strong> décondensation des chromosomes, reformation des enveloppes nucléaires et nucléoles, désassemblage du fuseau ; cytocinèse par anneau contractile actine-myosine (animal) ou phragmoplaste (végétal).</li>
                        </ul>
                    </div>

                    <div class="course-block">
                        <h4>3. La Méiose (2n → n, 4 gamètes génétiquement différents)</h4>
                        <p>Une seule réplication d'ADN suivie de deux divisions : <strong>Méiose I réductionnelle</strong> (Prophase I avec appariement en bivalents/tétrades, Métaphase I avec alignement des bivalents et brassage interchromosomique, Anaphase I avec séparation des chromosomes homologues à 2 chromatides, Télophase I → 2 cellules <code>n</code> à 2 chromatides) puis <strong>Méiose II équationnelle</strong> (Prophase II, Métaphase II avec alignement individuel, Anaphase II avec séparation des chromatides sœurs, Télophase II → 4 gamètes <code>n</code> à 1 chromatide).</p>
                        <table class="course-table">
                            <thead><tr><th>Critère</th><th>Mitose</th><th>Méiose</th></tr></thead>
                            <tbody>
                                <tr><td>Divisions &amp; Réplication</td><td>1 division ; 1 réplication avant division</td><td>2 divisions (I et II) ; 1 seule réplication avant Méiose I</td></tr>
                                <tr><td>Appariement des homologues</td><td>Absent</td><td>Présent (bivalents en Prophase I)</td></tr>
                                <tr><td>Métaphase</td><td>Chromosomes alignés individuellement</td><td>Bivalents en Métaphase I ; chromosomes individuellement en Métaphase II</td></tr>
                                <tr><td>Anaphase</td><td>Séparation des chromatides sœurs</td><td>Homologues en Anaphase I ; chromatides sœurs en Anaphase II</td></tr>
                                <tr><td>Cellules &amp; Ploïdie</td><td>2 cellules filles diploïdes (<code>2n → 2n</code>), génétiquement identiques</td><td>4 cellules filles haploïdes (<code>2n → n</code>), génétiquement différentes</td></tr>
                                <tr><td>Rôles biologiques</td><td>Croissance, régénération tissulaire, reproduction asexuée</td><td>Formation des gamètes et brassage génétique (reproduction sexuée)</td></tr>
                            </tbody>
                        </table>
                    </div>
                `
            }
        ]
    },
    {
        id: "microbiologie",
        title: "Microbiologie",
        image: "images/microbio.jpg",
        video: "videos/microbiologie.mp4",
        shortDesc: "Micro-organismes, bactéries, virus, croissance et coloration de Gram.",
        axes: [
            {
                title: "Axe 1 : Structure bactérienne et coloration de Gram",
                summary: "Paroi à peptidoglycane (Gram+ et Gram-), membrane plasmique, capsule, flagelles et plasmides.",
                sim: "gram_stain",
                content: `
                    <h4>1. Enveloppe bactérienne &amp; principe de la coloration de Gram</h4>
                    <ul>
                        <li><strong>Bactéries Gram+ :</strong> paroi épaisse de peptidoglycane associée aux acides téichoïques et lipotéichoïques ; retiennent le complexe violet de gentiane–lugol après passage à l'alcool (violettes).</li>
                        <li><strong>Bactéries Gram- :</strong> paroi fine de peptidoglycane entourée d'une membrane externe contenant des lipopolysaccharides (LPS) et porines ; décolorées à l'alcool puis recolorées à la fuchsine/safranine (roses).</li>
                        <li><strong>Structures associées :</strong> capsule (protection/adhésion), flagelles (mobilité chimiotactique), pili et plasmides (résistance, gènes accessoires).</li>
                    </ul>
                `
            },
            {
                title: "Axe 2 : Croissance microbienne et métabolisme",
                summary: "Courbe de croissance bactérienne, temps de génération, facteurs physico-chimiques et voies métaboliques.",
                sim: "bacterial_growth",
                content: `
                    <h4>1. Cinétique de croissance &amp; physiologie métabolique</h4>
                    <ul>
                        <li><strong>Phases de croissance en batch :</strong> latence (adaptation), exponentielle (division constante $N(t) = N_0 \cdot 2^{t/g}$), stationnaire (épuisement des nutriments / accumulation de déchets) et déclin.</li>
                        <li><strong>Temps de génération ($g$) :</strong> durée nécessaire pour doubler la population bactérienne.</li>
                        <li><strong>Métabolisme &amp; facteurs :</strong> respiration aérobie/anaérobie, fermentation, température, pH, $\text{O}_2$ et pression osmotique.</li>
                    </ul>
                `
            },
            {
                title: "Axe 3 : Virologie et interactions hôte-microbe",
                summary: "Structure virale, cycles lytique et lysogénique, pathogénicité et contrôle microbien.",
                sim: "viral_cycle",
                content: `
                    <h4>1. Organisation virale, cycles infectieux &amp; contrôle</h4>
                    <ul>
                        <li><strong>Particule virale (virion) :</strong> génome (ADN ou ARN, simple ou double brin) protégé par une capside protéique, parfois entourée d'une enveloppe lipidique.</li>
                        <li><strong>Cycles :</strong> cycle lytique (réplication rapide, assemblage et lyse de la cellule hôte) vs cycle lysogénique (intégration du génome viral en prophage/provirus répliqué avec l'hôte).</li>
                        <li><strong>Interactions et contrôle :</strong> virulence, toxines, réponse immunitaire, stérilisation, antisepsie, désinfection et antibiotiques.</li>
                    </ul>
                `
            }
        ]
    },
    {
        id: "ecologie",
        title: "Écologie",
        image: "images/ecologie.jpg",
        video: "videos/eco.mp4",
        shortDesc: "Écosystèmes, biotope, biocénose, flux d'énergie et cycles biogéochimiques.",
        axes: [
            {
                title: "Axe 1 : L'écosystème (Biotope et Biocénose)",
                summary: "Facteurs abiotiques et biotiques, niches écologiques et interactions interspécifiques.",
                sim: "ecosystem_niche",
                content: `
                    <h4>1. Composantes de l'écosystème &amp; interactions écologiques</h4>
                    <ul>
                        <li><strong>Biotope et biocénose :</strong> milieu physico-chimique (température, lumière, humidité, pH, sol) et communautés d'êtres vivants (animaux, végétaux, micro-organismes).</li>
                        <li><strong>Niche écologique :</strong> rôle fonctionnel et plage de tolérance d'une espèce (fondamentale vs réalisée).</li>
                        <li><strong>Interactions :</strong> compétition ($-/-$), prédation/parasitisme ($+/-$), mutualisme ($+/+$) et commensalisme ($+/0$).</li>
                    </ul>
                `
            },
            {
                title: "Axe 2 : Flux d'énergie et réseaux trophiques",
                summary: "Producteurs primaires, consommateurs, décomposeurs, pyramides écologiques et rendement.",
                sim: "trophic_flux",
                content: `
                    <h4>1. Transfert d'énergie &amp; pyramides écologiques</h4>
                    <ul>
                        <li><strong>Flux unidirectionnel de l'énergie :</strong> captation solaire par les producteurs primaires (autotrophes), transfert vers les consommateurs primaires/secondaires et décomposeurs, avec dissipation thermique importante à chaque niveau.</li>
                        <li><strong>Rendement écologique :</strong> fraction d'énergie transférée d'un niveau trophique au niveau supérieur (souvent autour de $10\%$, limitant la longueur des chaînes).</li>
                    </ul>
                `
            },
            {
                title: "Axe 3 : Dynamique des populations et cycles biogéochimiques",
                summary: "Croissance des populations, biodiversité et cycles du carbone, de l'azote et de l'eau.",
                sim: "pop_biogeo",
                content: `
                    <h4>1. Dynamique démographique &amp; recyclage des éléments</h4>
                    <ul>
                        <li><strong>Croissance des populations :</strong> croissance exponentielle en ressources illimitées ou logistique limitée par la capacité de charge $K$ du milieu.</li>
                        <li><strong>Cycles biogéochimiques :</strong> circulation continue des éléments (carbone, azote, eau) entre réservoirs abiotiques et êtres vivants ; maintien de la biodiversité.</li>
                    </ul>
                `
            }
        ]
    },
    {
        id: "atomistique",
        title: "Atomistique et liaison chimique",
        image: "images/ato.jpg",
        video: "videos/ato.mp4",
        shortDesc: "Structure de l'atome, modèle de Bohr (émission & absorption), modèle quantique, orbitales, configuration électronique et liaison chimique.",
        axes: [
            {
                title: "Atomistique – Partie 1 : Caractéristiques de l'Atome, Isotopes et Modèles Classiques",
                summary: "Noyau, nuage électronique, nucléide A_Z X, isotopes, u.m.a, modèle de Rutherford et équilibre des forces.",
                sim: "nuclide_isotopes",
                content: `
                    <h4>1. Explications Détaillées du Cours</h4>
                    <ul>
                        <li><strong>Noyau central :</strong> L'atome contient un noyau central très dense formé de nucléons, répartis en protons (charge <code>+e = +1,602 × 10⁻¹⁹ C</code>) et neutrons (charge nulle <code>q = 0 C</code>).</li>
                        <li><strong>Nuage électronique :</strong> Des électrons de charge négative (<code>-e = -1,602 × 10⁻¹⁹ C</code>) gravitent autour du noyau.</li>
                        <li><strong>Électricité et masse :</strong> À l'état fondamental, l'atome est électriquement neutre (<code>n_protons = n_électrons = Z</code>). La masse de l'électron (<code>mₑ = 9,109 × 10⁻³¹ kg</code>) étant négligeable devant celle des nucléons (<code>mₚ ≈ mₙ ≈ 1,67 × 10⁻²⁷ kg</code>), la masse de l'atome est quasi totalement concentrée dans son noyau.</li>
                        <li><strong>Structure lacunaire :</strong> Le rayon de l'atome (<code>≈ 10⁻¹⁰ m</code>) est environ <code>10⁵</code> fois plus grand que le rayon du noyau (<code>≈ 10⁻¹⁵ m</code>), prouvant que l'atome est essentiellement constitué de vide.</li>
                        <li><strong>Nucléide ᴬ_Z X :</strong> Z est le numéro atomique (nombre de protons / d'électrons), A est le nombre de masse (nombre de nucléons <code>A = Z + N</code>), et <code>N = A - Z</code> est le nombre de neutrons.</li>
                        <li><strong>Isotopes :</strong> Atomes d'un même élément (même Z) ayant des nombres de masse A différents (nombre de neutrons N distinct).</li>
                        <li><strong>Unité de masse atomique (u.m.a) :</strong> Égale à la 1/12ème partie de la masse d'un atome de Carbone 12 (¹²C), soit <code>1 u.m.a = 1,66 × 10⁻²⁷ kg</code>. La constante d'Avogadro vaut <code>N_A = 6,023 × 10²³ mol⁻¹</code>.</li>
                        <li><strong>Modèle planétaire de Rutherford (1911) :</strong> L'électron décrit une orbite circulaire de rayon r autour du noyau sous l'action de la force d'attraction électrostatique.</li>
                        <li><strong>Insuffisance du modèle de Rutherford :</strong> Selon l'électromagnétisme classique, toute particule chargée soumise à une accélération doit rayonner continuellement de l'énergie. L'électron devrait donc ralentir et s'effondrer sur le noyau, rendant l'atome instable. De plus, ce modèle prédirait un spectre continu d'émission, ce qui contredit le spectre discontinu (de raies) observé expérimentalement.</li>
                    </ul>
                    <h4>2. Démonstrations des Relations Clés de cette Partie</h4>
                    <div class="formula-box">
                        a) Équilibre des forces (Modèle de Rutherford) :<br>
                        Force d'attraction électrostatique (Coulombienne) : Fₐ = (Z · e²) / (4π · ε₀ · r²)<br>
                        Force centrifuge liée au mouvement circulaire : F_c = (mₑ · v²) / r<br>
                        Égalisant Fₐ = F_c ⇒ mₑ · v² = (Z · e²) / (4π · ε₀ · r)<br><br>
                        Énergie cinétique : E_c = (1/2) mₑ · v² = (Z · e²) / (8π · ε₀ · r)<br>
                        Énergie potentielle (E_p = 0 à l'infini) : E_p = -(Z · e²) / (4π · ε₀ · r)<br>
                        Énergie totale : E_T = E_c + E_p = -(Z · e²) / (8π · ε₀ · r)<br><br>
                        b) Masse atomique moyenne d'un mélange d'isotopes :<br>
                        M̄ = Σ xᵢ · Mᵢ = x₁·M₁ + x₂·M₂ + ... (avec Σ xᵢ = 100% = 1)
                    </div>
                    <h4>3. Exercice d'Examen Corrigé et Détaillé</h4>
                    <div class="exam-box">
                        <strong>Énoncé (Extrait du TD 1 Exercice 1.5) :</strong> Le cuivre (Z = 29) à l'état naturel est un mélange de deux isotopes stables : ⁶³Cu (de masse M₁ = 62,9296 u.m.a) et ⁶⁵Cu (de masse M₂ = 64,9278 u.m.a). Sachant que la masse atomique apparente (moyenne) du cuivre naturel vaut M̄ = 63,546 u.m.a, déterminer les abondances relatives x₁ et x₂ des deux isotopes.<br>
                        1. <code>x₁ + x₂ = 1 ⇒ x₂ = 1 - x₁</code> et <code>M̄ = x₁·M₁ + x₂·M₂</code>.<br>
                        2. <code>M̄ = x₁·M₁ + (1 - x₁)·M₂ ⇒ M̄ - M₂ = x₁(M₁ - M₂)</code>.<br>
                        3. <code>x₁ = (M̄ - M₂) / (M₁ - M₂) = (64,9278 - 63,546) / (64,9278 - 62,9296) = 1,3818 / 1,9982 ≈ 0,6915</code> (<strong>69,15%</strong>) ; <code>x₂ = 1 - 0,6915 = 0,3085</code> (<strong>30,85%</strong>).<br>
                        4. <strong>Résultat :</strong> L'abondance naturelle de ⁶³Cu est de <strong>69,15%</strong> et celle de ⁶⁵Cu est de <strong>30,85%</strong>.<br>
                        <em>Astuces, pièges et questions récurrentes aux examens :</em><br>
                        • L'isotope dont la masse est la plus proche de M̄ est systématiquement le plus abondant (63,546 est plus proche de 63 que de 65).<br>
                        • Lors d'une ionisation (ex. ²⁰Ca²⁺ ou ¹⁹F⁻), seuls les électrons varient ; Z et N ne changent jamais.<br>
                        • Deux raisons de l'échec de Rutherford : (1) Instabilité de l'atome par rayonnement continu ; (2) Prédiction d'un spectre continu au lieu d'un spectre discontinu de raies.
                    </div>
                `
            },
            {
                title: "Atomistique – Partie 2 : Le Modèle Quantitatif de Bohr et les Spectres d'Émission et d'Absorption",
                summary: "Hydrogénoïdes, postulats de Bohr, rayon rₙ, vitesse vₙ, énergie Eₙ, spectres d'émission et d'absorption, Ritz/Rydberg et séries spectrales.",
                sim: "bohr",
                content: `
                    <h4>1. Explications Détaillées, Grandeurs Quantifiées et Spectres d'Émission / Absorption</h4>
                    <ul>
                        <li><strong>Définition d'un hydrogénoïde :</strong> Un hydrogénoïde est un ion atomique (ou atome) qui ne possède qu'un seul électron gravitant autour d'un noyau de charge +Ze. Exemples : <code>H (Z=1), He⁺ (Z=2), Li²⁺ (Z=3), Be³⁺ (Z=4)</code>.</li>
                        <li><strong>Les trois postulats de Bohr (1913) :</strong><br>
                            1. <em>Orbites stationnaires :</em> L'électron se déplace sur des orbites circulaires privilégiées sans émettre ni absorber d'énergie.<br>
                            2. <em>Quantification du moment cinétique :</em> <code>L = m · v · r = n · (h / 2π)</code> (<code>n ∈ ℕ*</code>, <code>h = 6,626 × 10⁻³⁴ J·s</code>).<br>
                            3. <em>Transitions électroniques et photons :</em> L'émission ou l'absorption d'énergie se produit uniquement lorsque l'électron saute d'un niveau d'énergie à un autre. La variation d'énergie correspond à l'absorption ou l'émission d'un photon de fréquence ν : <code>ΔE = |E_{n₂} - E_{n₁}| = h · ν = h · (c / λ)</code>.</li>
                        <li><strong>Spectres d'émission et d'absorption de l'atome d'hydrogène :</strong><br>
                            • <strong>Absorption :</strong> L'électron capte un photon d'énergie exacte <code>ΔE = E_{n_f} - E_{n_i}</code> et passe d'un niveau fondamental ou inférieur <code>n_i</code> à un niveau excité supérieur <code>n_f &gt; n_i</code> (raies sombres sur spectre continu).<br>
                            • <strong>Émission :</strong> L'électron instable sur un niveau excité se désexcite vers un niveau d'énergie plus bas <code>n_f &lt; n_i</code> en émettant un photon d'énergie <code>ΔE = E_{n_i} - E_{n_f}</code> (raies brillantes sur fond sombre).</li>
                        <li><strong>Formule de Ritz / Rydberg générale :</strong> Le nombre d'ondes <code>σ = 1 / λ</code> des radiations émises ou absorbées est calculé par la relation de Rydberg :<br>
                            <code>1 / λ = R_H · Z² · (1 / n₁² - 1 / n₂²)</code> avec <code>n₂ &gt; n₁</code> et <code>R_H ≈ 1,097 × 10⁷ m⁻¹</code> (ou <code>109 677 cm⁻¹</code>).</li>
                        <li><strong>Séries spectrales de l'atome d'hydrogène :</strong> Selon le niveau d'arrivée <code>n₁</code> de la transition, les raies se regroupent en différentes séries :<br>
                            • <strong>Lyman</strong> (<code>n₁ = 1, n₂ ≥ 2</code>) : Ultraviolet (UV).<br>
                            • <strong>Balmer</strong> (<code>n₁ = 2, n₂ ≥ 3</code>) : Visible (4 raies principales : rouge, vert, bleu, violet).<br>
                            • <strong>Paschen</strong> (<code>n₁ = 3, n₂ ≥ 4</code>) : Infrarouge proche (IR).<br>
                            • <strong>Brackett</strong> (<code>n₁ = 4, n₂ ≥ 5</code>) &amp; <strong>Pfund</strong> (<code>n₁ = 5, n₂ ≥ 6</code>) : Infrarouge (IR).</li>
                        <li><strong>Énergie d'ionisation (E.I.) :</strong> <code>E.I. = E_∞ - E₁ = +13,6 · Z² eV</code>.</li>
                    </ul>
                    <h4>2. Démonstrations des Relations Fondamentales (Hydrogène et Hydrogénoïdes)</h4>
                    <div class="formula-box">
                        a) Équilibre des forces : Fₐ = (Z · e²) / (4π · ε₀ · r²) = F_c = (mₑ · v²) / r ⇒ v² = (Z · e²) / (4π · ε₀ · mₑ · r)<br><br>
                        b) Rayon de l'orbite quantifiée (rₙ) : En introduisant L = mₑ · v · r = n · (h / 2π) ⇒ v² = (n² · h²) / (4π² · mₑ² · r²)<br>
                        rₙ = (ε₀ · h²) / (π · mₑ · e²) · (n² / Z) = a₀ · (n² / Z) avec a₀ = 0,529 Å = 0,53 Å<br><br>
                        c) Vitesse de l'électron quantifiée (vₙ) :<br>
                        vₙ = (e²) / (2 · ε₀ · h) · (Z / n) = v₀ · (Z / n) avec v₀ ≈ 2,18 × 10⁶ m/s<br><br>
                        d) Énergie totale quantifiée (Eₙ) :<br>
                        Eₙ = E_c + E_p = -(Z · e²) / (8π · ε₀ · rₙ) = -(mₑ · e⁴) / (8 · ε₀² · h²) · (Z² / n²) = -13,6 eV · (Z² / n²)<br>
                        Pour l'atome d'hydrogène (Z = 1) au niveau fondamental (n = 1) : E₁ = -13,6 eV.
                    </div>
                    <h4>3. Exercice d'Examen Corrigé et Détaillé</h4>
                    <div class="exam-box">
                        <strong>Énoncé (Extrait Examen BCG 2023/2024 &amp; TD2) :</strong> Soit l'atome d'hydrogène dans le quatrième état excité. (1) Valeur de n ? (2) Définition et calcul de E.I. depuis cet état ? (3) Transitions possibles ? (4) Transition présentant λ_min, énergie dégagée et λ_min en nm ? (5) Même transition pour ₃Li²⁺ ?<br>
                        1. État fondamental : <code>n = 1</code>. Quatrième état excité : <code>n = 4 + 1 = 5</code>.<br>
                        2. <code>E.I.(n=5) = E_∞ - E₅ = 0 - (-13,6 / 5²) = +13,6 / 25 = 0,544 eV</code>.<br>
                        3. Désexcitations possibles depuis <code>n = 5</code> : vers <code>n = 1</code> (Lyman, UV), <code>n = 2</code> (Balmer, Visible), <code>n = 3</code> (Paschen, IR) et <code>n = 4</code> (Brackett, IR).<br>
                        4. Plus petite longueur d'onde <code>λ_min</code> correspond à <code>ΔE_max</code> (transition <code>5 → 1</code>) : <code>ΔE = -0,544 - (-13,6) = 13,056 eV = 2,0916 × 10⁻¹⁸ J ⇒ λ_min = (h · c) / ΔE = 95,0 nm</code>.<br>
                        5. Pour ₃Li²⁺ (<code>Z = 3</code>) : <code>λ(Li²⁺) = λ(H) / Z² = 95,0 / 3² = 10,55 nm</code>.
                    </div>
                `
            },
            {
                title: "Atomistique – Partie 3 : Modèle Quantique et Représentation Géométrique des Orbitales",
                summary: "De Broglie, Heisenberg, Schrödinger, normalisation radiale, nombres quantiques (n, l, m, s) et orbitales s, p, d.",
                sim: "orbitals",
                content: `
                    <h4>1. Postulats Quantiques et Nombres Quantiques (n, l, m, s)</h4>
                    <ul>
                        <li><strong>Relation de Louis de Broglie (1924) :</strong> <code>λ = h / p = h / (m · v)</code> (dualité onde-corpuscule).</li>
                        <li><strong>Principe d'incertitude d'Heisenberg (1927) :</strong> <code>Δx · Δpₓ ≥ h / (2π)</code> (remplace la notion d'orbite par la probabilité de présence).</li>
                        <li><strong>Équation de Schrödinger (1926) :</strong> <code>|Ψ|²</code> représente la densité de probabilité de présence (<code>∫_{espace} |Ψ|² dV = 1</code>).</li>
                        <li><strong>Les 4 nombres quantiques :</strong><br>
                            • <em>Principal (n) :</em> <code>n ∈ {1, 2, 3, ...}</code> — niveau d'énergie et couche (K, L, M...).<br>
                            • <em>Secondaire / azimutal (l) :</em> <code>0 ≤ l ≤ n - 1</code> — forme géométrique (<code>l=0 → s</code>, <code>l=1 → p</code>, <code>l=2 → d</code>, <code>l=3 → f</code>).<br>
                            • <em>Magnétique (m) :</em> <code>-l ≤ m ≤ +l</code> (soit <code>2l + 1</code> cases quantiques) — orientation spatiale.<br>
                            • <em>Spin (s) :</em> <code>s = +1/2 (↑)</code> ou <code>s = -1/2 (↓)</code> — rotation propre de l'électron.</li>
                    </ul>
                    <h4>2. Représentation Géométrique des Orbitales Atomiques (O.A. : s, p, d)</h4>
                    <table class="course-table">
                        <thead><tr><th>Sous-couche</th><th>Nombres Quantiques</th><th>Représentation Spatiale (Lobes &amp; Signes de Ψ)</th></tr></thead>
                        <tbody>
                            <tr><td>Orbitale s</td><td>l = 0, m = 0 (1 case)</td><td>Symétrie sphérique centrée sur le noyau (probabilité de présence &gt; 90% isotrope).</td></tr>
                            <tr><td>Orbitales p (pₓ, pᵧ, p_z)</td><td>l = 1, m ∈ {-1, 0, +1} (3 cases)</td><td>Forme bilobée (haltères) : deux lobes de signes opposés séparés par 1 plan nodal passant par le noyau.</td></tr>
                            <tr><td>Orbitales d</td><td>l = 2, m ∈ {-2,-1,0,+1,+2} (5 cases)</td><td>dₓᵧ, dᵧ_z, dₓ_z entre les axes ; dₓ²₋ᵧ² sur les axes ; d_z² bilobée avec anneau central.</td></tr>
                        </tbody>
                    </table>
                    <h4>3. Démonstrations et Exercices Corrigés (Partie 3)</h4>
                    <div class="exam-box">
                        • <strong>Condition de Bohr par de Broglie :</strong> <code>2π·r = n·λ = n·(h / mₑ·v) ⇒ mₑ·v·r = n·(h / 2π)</code>.<br>
                        • <strong>Normalisation radiale Ψ(r) = C · e^(-r/a₀) :</strong> Avec <code>dV = 4π·r² dr</code> et <code>∫₀^∞ r² e^(-2r/a₀) dr = a₀³/4</code>, <code>4π·C²·(a₀³/4) = 1 ⇒ C = 1 / √(π · a₀³)</code>.<br>
                        • <strong>Exercice 1 (Heisenberg, TD 3) :</strong> Électron à <code>v = 50 000 km/s = 5×10⁷ m/s</code>, <code>Δv/v = 1% ⇒ Δv = 5×10⁵ m/s</code>, <code>Δpₓ = 4,655×10⁻²⁵ kg·m/s ⇒ Δx ≥ h/(2π·Δpₓ) = 2,26 Å</code>.<br>
                        • <strong>Exercice 2 (Nombres quantiques) :</strong> (2, 2, 1, +1/2) Impossible (<code>l ≤ n-1</code>) ; (3, 1, -1, -1/2) Possible (3p) ; (1, 1, 0, +1/2) Impossible ; (4, 2, -2, +1/2) Possible (4d).
                    </div>
                `
            },
            {
                title: "Atomistique – Partie 4 : Configuration Électronique, Classification Périodique et Slater",
                summary: "Pauli, Hund, Klechkowski, anomalies (Cr, Cu), règles de Slater Z*, exercice du Zinc (30Zn) et pièges d'examen.",
                sim: "config_pt",
                content: `
                    <h4>1. Règles de Remplissage, Anomalies et Modèle de Slater</h4>
                    <ul>
                        <li><strong>Principe d'exclusion de Pauli :</strong> Maximum 2 électrons par case quantique avec des spins opposés (↑↓).</li>
                        <li><strong>Règle de Hund :</strong> Dans une sous-couche dégénérée, on place d'abord 1 électron par case avec des spins parallèles avant d'apparier.</li>
                        <li><strong>Règle de Klechkowski :</strong> Remplissage par ordre croissant de <code>(n + l)</code> : <code>1s → 2s → 2p → 3s → 3p → 4s → 3d → 4p → 5s → 4d → 5p...</code></li>
                        <li><strong>Anomalies de remplissage :</strong> ₂₄Cr : <code>[Ar] 4s¹ 3d⁵</code> et ₂₉Cu : <code>[Ar] 4s¹ 3d¹⁰</code> (stabilité accrue des sous-couches d⁵ et d¹⁰).</li>
                        <li><strong>Modèle de Slater :</strong> <code>Z* = Z - Σ σᵢ</code> selon les groupes (1s) (2s,2p) (3s,3p) (3d) (4s,4p)... Même groupe : <code>σ = 0,35</code> (<code>0,31</code> pour 1s) ; couche (n-1) : <code>0,85</code> pour (ns,np) et <code>1,00</code> pour (nd,nf) ; couches ≤ n-2 : <code>1,00</code>.</li>
                    </ul>
                    <h4>2. Exercice Corrigé : Cas du Zinc (₃₀Zn) &amp; Synthèse Atomistique</h4>
                    <div class="exam-box">
                        Configuration de ₃₀Zn : <code>[Ar] 3d¹⁰ 4s²</code> (Période 4, Bloc d, Groupe 12 / IIB). L'ion Zn²⁺ vaut <code>[Ar] 3d¹⁰</code> (les électrons 4s partent en premier car <code>Z*(4s) = 4,35 &lt; Z*(3d) = 8,85</code>). Rayon proportionnel à <code>(n*)² / Z*</code> : pour 3d (<code>9/8,85 = 1,02</code>) &lt; pour 4s (<code>3,7²/4,35 = 3,15</code>), donc 4s est plus grande et externe.<br>
                        <em>Pièges mortels &amp; Questions d'examen :</em><br>
                        • Ionisation bloc d : Toujours arracher ns avant (n-1)d (ex. ₂₆Fe²⁺ : <code>[Ar] 3d⁶</code>).<br>
                        • Exception <code>E.I.(₇N) &gt; E.I.(₈O)</code> : ₇N possède une sous-couche 2p³ à moitié remplie (très stable selon Hund).<br>
                        • Magnétisme : Paramagnétique = au moins 1 électron célibataire ; Diamagnétique = tous les électrons appariés.
                    </div>
                `
            },
            {
                title: "Liaison Chimique – Partie 1 : Théorie de Lewis, Charges Formelles et Hypervalence",
                summary: "Types de liaisons, règle de l'octet, charge formelle (CF), hypervalence (PCl₅, SO₄²⁻) et limite de l'azote (NCl₅).",
                sim: "lewis_fc",
                content: `
                    <h4>1. Types de Liaisons, Règle de l'Octet et Hypervalence</h4>
                    <ul>
                        <li><strong>Liaisons intramoléculaires fortes (200 à 1500 kJ/mol) :</strong><br>
                            • <em>Covalente apolaire</em> (<code>Δχ &lt; 0,4</code>)<br>
                            • <em>Covalente polaire</em> (<code>0,4 ≤ Δχ ≤ 1,7</code>, charges partielles <code>δ⁺ / δ⁻</code>)<br>
                            • <em>Covalente dative / coordination</em> (donneur de doublet → accepteur à case vide)<br>
                            • <em>Ionique</em> (<code>Δχ &gt; 1,7</code>)</li>
                        <li><strong>Charge Formelle (CF) :</strong> <code>CFᵢ = N_e valence (isolé) - N_e non-liants - (1/2) N_e liants</code> (avec <code>Σ CFᵢ = Q_globale</code>). La structure la plus stable minimise les charges formelles.</li>
                        <li><strong>Hypervalence &amp; Promotion de valence (à partir de la 3ème période : P, S, Cl) :</strong> Grâce aux orbitales vacantes 3d, un atome peut dépasser 8 électrons :</li>
                        <li><strong>PCl₅ vs PCl₃ :</strong> ₁₅P (<code>3s² 3p³ 3d⁰</code>) forme PCl₃ (3 liaisons + 1 doublet libre). Par promotion <code>3s → 3d</code> (<code>3s¹ 3p³ 3d¹</code>, 5 e⁻ célibataires), il forme PCl₅ (10 e⁻). En revanche, ₇N (<code>n = 2</code>) n'a pas d'orbitales 2d : NCl₅ n'existe pas.</li>
                        <li><strong>Ion sulfate SO₄²⁻ :</strong> La structure hypervalente à 2 doubles liaisons <code>S=O</code> et 2 simples <code>S-O⁻</code> annule la charge formelle sur le soufre (<code>CF(S) = 0</code> au lieu de +2).</li>
                    </ul>
                `
            },
            {
                title: "Liaison Chimique – Partie 2 : Géométrie Moléculaire 3D selon la Théorie VSEPR (Gillespie)",
                summary: "Notation AXₘEₙ, hiérarchie des répulsions, angles de valence (CH₄, NH₃, H₂O) et géométries AX₂ à AX₆.",
                sim: "vsepr_3d",
                content: `
                    <h4>1. Tableau Complet VSEPR (AXₘEₙ) avec Représentations 3D des Liaisons</h4>
                    <p>La géométrie 3D minimise les répulsions électrostatiques selon la hiérarchie : <code>Répulsion(E-E) &gt; Répulsion(E-X) &gt; Répulsion(X-X)</code> (un doublet libre E occupe plus d'espace et referme l'angle de valence : <code>CH₄ 109,5° &gt; NH₃ 107° &gt; H₂O 104,5°</code>).</p>
                    <table class="course-table">
                        <thead><tr><th>Type AXₘEₙ</th><th>Géométrie Réelle &amp; Angles</th><th>Représentation 3D (Cram / Perspective)</th><th>Exemples</th></tr></thead>
                        <tbody>
                            <tr><td>AX₂E₀ (p = 2)</td><td>Linéaire — Angle : 180°</td><td>X — A — X (180°)</td><td>BeCl₂, CO₂, HCN</td></tr>
                            <tr><td>AX₃E₀ (p = 3)</td><td>Triangulaire plane — Angle : 120°</td><td>Plan trigonal (120°)</td><td>BF₃, CO₃²⁻, NO₃⁻</td></tr>
                            <tr><td>AX₂E₁ (p = 3)</td><td>Coudée (en V) — Angle : &lt; 120°</td><td>Coudée avec 1 doublet libre E</td><td>SO₂, SnCl₂, NO₂⁻</td></tr>
                            <tr><td>AX₄E₀ (p = 4)</td><td>Tétraèdre régulier — Angle : 109,5°</td><td>Tétraèdre 3D (109,5°)</td><td>CH₄, NH₄⁺, SO₄²⁻</td></tr>
                            <tr><td>AX₃E₁ (p = 4)</td><td>Pyramide trigonale — Angle : &lt; 109,5°</td><td>Pyramide base triangulaire (NH₃ ~107°)</td><td>NH₃, H₃O⁺, PCl₃</td></tr>
                            <tr><td>AX₂E₂ (p = 4)</td><td>Coudée (en V) — Angle : &lt; 109,5° (H₂O 104,5°)</td><td>Coudée avec 2 doublets libres E</td><td>H₂O, H₂S, SCl₂</td></tr>
                            <tr><td>AX₅E₀ (p = 5)</td><td>Bipyramide trigonale — Angles : 90° (axial) &amp; 120° (équatorial)</td><td>Bipyramide trigonale (E va en équatorial : AX₄E₁ bascule, AX₃E₂ en T, AX₂E₃ linéaire)</td><td>PCl₅, PF₅ (Dérivés : SF₄, ClF₃, XeF₂)</td></tr>
                            <tr><td>AX₆E₀ (p = 6)</td><td>Octaèdre régulier — Angle : 90°</td><td>Octaèdre régulier (AX₅E₁ pyramide base carrée, AX₄E₂ carré plan)</td><td>SF₆, PF₆⁻ (Dérivés : IF₅, XeF₄)</td></tr>
                        </tbody>
                    </table>
                `
            },
            {
                title: "Liaison Chimique – Partie 3 : Hybridation des Orbitales Atomiques (sp, sp², sp³) & Liaisons σ / π",
                summary: "Correspondance VSEPR/hybridation, recouvrements axiaux (σ) et latéraux (π) et exercice corrigé de l'acrylonitrile.",
                sim: "hybrid_sigma_pi",
                content: `
                    <h4>1. Représentation Visuelle de l'Hybridation et des Recouvrements σ et π</h4>
                    <p>Correspondance directe avec VSEPR (<code>p = m + n</code>) : <code>p = 2 ⇒ sp (180°)</code> | <code>p = 3 ⇒ sp² (120°)</code> | <code>p = 4 ⇒ sp³ (109,5°)</code> | <code>p = 5 ⇒ sp³d</code> | <code>p = 6 ⇒ sp³d²</code>.</p>
                    <table class="course-table">
                        <thead><tr><th>Type &amp; Composition</th><th>Schéma des Orbitales Hybrides et Pures</th><th>Structure des Liaisons (σ et π)</th></tr></thead>
                        <tbody>
                            <tr><td>Hybridation sp³ : 1 OA s + 3 OA p ⇒ 4 hybrides sp³ (25% s, 75% p)</td><td>4 lobes sp³ tétraédriques (109,5°)</td><td>Méthane (CH₄) : 4 recouvrements axiaux sp³(C) – 1s(H) = 4 liaisons σ. Libre rotation autour des liaisons σ.</td></tr>
                            <tr><td>Hybridation sp² : 1 OA s + 2 OA p ⇒ 3 hybrides sp² + 1 OA p_z pure (120°)</td><td>3 hybrides sp² (120°) + 1 OA p_z pure</td><td>Éthylène (H₂C=CH₂) : Double liaison = 1 σ + 1 π. La liaison π (recouvrement latéral p_z – p_z) bloque la rotation (isomérie Z/E).</td></tr>
                            <tr><td>Hybridation sp : 1 OA s + 1 OA p ⇒ 2 hybrides sp + 2 OA p pures (180°)</td><td>2 hybrides sp (180°) + 2 OA p pures (recouvrement latéral π)</td><td>Acétylène (H–C≡C–H) : Triple liaison = 1 σ + 2 π. Géométrie linéaire (180°).</td></tr>
                        </tbody>
                    </table>
                    <h4>2. Exercice Corrigé : Acrylonitrile (H₂C₁=C₂H–C₃≡N₄:)</h4>
                    <div class="exam-box">
                        • <strong>Hybridations :</strong> <code>C₁ (m=3, n=0 ⇒ p=3 ⇒ sp², 120°)</code> ; <code>C₂ (p=3 ⇒ sp², 120°)</code> ; <code>C₃ (m=2, n=0 ⇒ p=2 ⇒ sp, 180°)</code> ; <code>N₄ (m=1, n=1 ⇒ p=2 ⇒ sp, le doublet libre occupe une hybride sp)</code>.<br>
                        • <strong>Décompte des liaisons :</strong> <strong>6 liaisons σ</strong> (recouvrements axiaux) et <strong>3 liaisons π</strong> (1 π dans C₁=C₂ + 2 π dans C₃≡N₄).
                    </div>
                `
            },
            {
                title: "Liaison Chimique – Partie 4 : Théorie des Orbitales Moléculaires (Méthode LCAO)",
                summary: "Combinaison linéaire LCAO (σ, σ*, π, π*), indice de liaison nₗ, diagrammes Z≤7 vs Z>7 et stabilité de O₂, O₂⁺ et O₂⁻.",
                sim: "mo_lcao",
                content: `
                    <h4>1. Recouvrements LCAO (σ, σ*, π, π*) et Diagrammes Énergétiques (Z ≤ 7 vs Z &gt; 7)</h4>
                    <ul>
                        <li><strong>Combinaison linéaire LCAO :</strong> N OA → N OM : <code>Ψ_L = a(Ψ_A + Ψ_B)</code> (liante stabilisante, <code>a = 1 / √(2(1 + S))</code>) ; <code>Ψ_AL = a*(Ψ_A - Ψ_B)</code> (anti-liante déstabilisante avec plan nodal, <code>a* = 1 / √(2(1 - S))</code>).</li>
                        <li><strong>Indice de liaison :</strong> <code>nₗ = (1/2)(n - n*)</code>.</li>
                        <li><strong>Diagramme AVEC interactions s–p (Z ≤ 7 + B₂, C₂, N₂) :</strong> ex. N₂ (10 e⁻ val.) : <code>nₗ = (8 - 2)/2 = 3</code> (triple liaison, diamagnétique).</li>
                        <li><strong>Diagramme SANS interactions s–p (Z &gt; 7 : O₂, F₂) :</strong> ex. O₂ (12 e⁻ val.) : <code>nₗ = (8 - 4)/2 = 2</code> (2 e⁻ célibataires en π* ⇒ <strong>PARAMAGNÉTIQUE</strong>).</li>
                    </ul>
                    <h4>2. Exercice Corrigé : Stabilité des Espèces O₂, O₂⁺ et O₂⁻</h4>
                    <div class="exam-box">
                        • <strong>O₂ (12 e⁻ de valence) :</strong> <code>σ_{2s}² σ*_{2s}² σ_{2pz}² (π_{2px}² = π_{2py}²) (π*_{2px}¹ = π*_{2py}¹) ⇒ nₗ = (8 - 4)/2 = 2</code> (paramagnétique).<br>
                        • <strong>O₂⁺ (11 e⁻) :</strong> Retrait d'un e⁻ anti-liant π* <code>⇒ nₗ = (8 - 3)/2 = 2,5</code> (plus stable, liaison plus courte).<br>
                        • <strong>O₂⁻ (13 e⁻) :</strong> Ajout d'un e⁻ anti-liant π* <code>⇒ nₗ = (8 - 5)/2 = 1,5</code> (moins stable, liaison plus longue).<br>
                        • <strong>Classements :</strong> Stabilité croissante : <code>O₂⁻ &lt; O₂ &lt; O₂⁺</code> | Longueur de liaison croissante : <code>d(O₂⁺) &lt; d(O₂) &lt; d(O₂⁻)</code>.
                    </div>
                `
            }
        ]
    },
    {
        id: "techniques-analyse",
        title: "Techniques d’analyse",
        image: "images/analyse.jpg",
        video: "videos/analyse.mp4",
        shortDesc: "Spectrophotométrie, chromatographie, électrophorèse et méthodes d'analyse.",
        axes: [
            {
                title: "Axe 1 : Spectrophotométrie et méthodes optiques",
                summary: "Absorption moléculaire, loi de Beer-Lambert (A = ε·l·c), courbes d'étalonnage et dosage.",
                sim: "beer_lambert",
                content: `
                    <h4>1. Loi de Beer-Lambert &amp; dosage spectrophotométrique</h4>
                    <ul>
                        <li><strong>Absorbance ($A$) et transmittance ($T$) :</strong> $T = I/I_0$ et $A = -\log_{10}(T) = \varepsilon \cdot l \cdot c$.</li>
                        <li><strong>Paramètres :</strong> $\varepsilon$ coefficient d'extinction molaire ($\text{L}\cdot\text{mol}^{-1}\cdot\text{cm}^{-1}$) à $\lambda_{\max}$, $l$ trajet optique ($\text{cm}$), $c$ concentration molaire ($\text{mol}\cdot\text{L}^{-1}$).</li>
                        <li><strong>Domaine de linéarité :</strong> respecté en solutions diluées homogènes sans interaction parasite.</li>
                    </ul>
                `
            },
            {
                title: "Axe 2 : Techniques séparatives (Chromatographie & Électrophorèse)",
                summary: "Séparation selon la polarité, la taille ou la charge (CCM, CPG, HPLC, électrophorèse).",
                sim: "chromatography_sim",
                content: `
                    <h4>1. Séparation des mélanges selon leurs propriétés physico-chimiques</h4>
                    <ul>
                        <li><strong>Chromatographie (CCM, CPG, HPLC) :</strong> partage entre phase mobile et phase stationnaire selon l'affinité/polarité ($R_f = d_{\text{soluté}} / d_{\text{front}}$ en CCM).</li>
                        <li><strong>Électrophorèse :</strong> migration de molécules chargées (acides aminés, protéines, ADN) sous l'action d'un champ électrique selon charge/masse ou taille (gel d'agarose/polyacrylamide).</li>
                    </ul>
                `
            },
            {
                title: "Axe 3 : Préparation d'échantillons et fiabilité des mesures",
                summary: "Extraction, dilutions, précision, exactitude et lecture des résultats expérimentaux.",
                sim: "dilution_precision",
                content: `
                    <h4>1. Préparation des solutions &amp; qualité analytique</h4>
                    <ul>
                        <li><strong>Dilution :</strong> conservation de la quantité de matière $C_i \cdot V_i = C_f \cdot V_f$, facteur de dilution $F = C_i / C_f = V_f / V_i$.</li>
                        <li><strong>Précision et exactitude :</strong> reproductibilité des mesures répétées (dispersion) vs proximité de la valeur vraie (absence d'erreur systématique).</li>
                    </ul>
                `
            }
        ]
    },
    {
        id: "biochimie",
        title: "Biochimie",
        image: "images/biochimie.jpg",
        video: "videos/bchimie.mp4",
        shortDesc: "Glucides, lipides, protéines, enzymologie et métabolisme énergétique.",
        axes: [
            {
                title: "Axe 1 : Glucides et lipides",
                summary: "Oses, osides, polysaccharides, acides gras, triglycérides, phospholipides et rôle structural/énergétique.",
                sim: "biomolecules_gl",
                content: `
                    <h4>1. Glucides &amp; Lipides : structures et fonctions</h4>
                    <ul>
                        <li><strong>Glucides :</strong> oses (aldoses/cétoses, ex. glucose, fructose), liaisons osidiques, disaccharides (maltose, saccharose, lactose) et polysaccharides (amidon, glycogène, cellulose).</li>
                        <li><strong>Lipides :</strong> acides gras (saturés ou insaturés cis/trans), triglycérides (réserve énergétique), phospholipides (membranes) et cholestérol/stéroïdes.</li>
                    </ul>
                `
            },
            {
                title: "Axe 2 : Protéines et acides nucléiques",
                summary: "Acides aminés, liaison peptidique, structures (primaire à quaternaire), ADN et ARN.",
                sim: "proteins_nucleic",
                content: `
                    <h4>1. Macromolécules informationnelles et fonctionnelles</h4>
                    <ul>
                        <li><strong>Protéines :</strong> polymères d'acides aminés reliés par liaison peptidique plane et rigide ; structures primaire (séquence), secondaire ($\alpha$, $\beta$), tertiaire et quaternaire.</li>
                        <li><strong>Acides nucléiques :</strong> nucléotides (base azotée + pentose + phosphate) ; ADN double brin antiparallèle complémentaire ($\text{A}=\text{T}$, $\text{G}\equiv\text{C}$) vs ARN simple brin (avec uracile $\text{U}$).</li>
                    </ul>
                `
            },
            {
                title: "Axe 3 : Enzymologie et grands axes du métabolisme",
                summary: "Site actif, cinétique de Michaelis-Menten, inhibition enzymatique, glycolyse et cycle de Krebs.",
                sim: "michaelis_menten",
                content: `
                    <h4>1. Catalyse enzymatique &amp; voies métaboliques centrales</h4>
                    <ul>
                        <li><strong>Équation de Michaelis-Menten :</strong> $v_0 = \frac{V_{\max} \cdot [S]}{K_m + [S]}$, où $K_m$ est la constante de Michaelis ($[S]$ pour $v_0 = V_{\max}/2$).</li>
                        <li><strong>Métabolisme énergétique :</strong> glycolyse cytosolique (glucose $\rightarrow$ 2 pyruvates + ATP + NADH), cycle de Krebs mitochondrial et phosphorylation oxydative.</li>
                    </ul>
                `
            }
        ]
    },
    {
        id: "geologie",
        title: "Géologie",
        image: "images/geologie.jpg",
        video: "videos/geo.mp4",
        shortDesc: "Structure interne du globe, tectonique des plaques, pétrologie et stratigraphie.",
        axes: [
            {
                title: "Axe 1 : Structure interne de la Terre et tectonique des plaques",
                summary: "Croûte, manteau, noyau, ondes sismiques, lithosphère, asthénosphère et limites de plaques.",
                sim: "tectonics_earth",
                content: `
                    <h4>1. Enveloppes internes du globe &amp; dynamique lithosphérique</h4>
                    <ul>
                        <li><strong>Structure interne :</strong> croûte (continentale ou océanique), manteau (supérieur/inférieur, séparés par le Moho), noyau externe liquide et noyau interne solide.</li>
                        <li><strong>Tectonique des plaques :</strong> plaques lithosphériques rigides mobiles sur l'asthénosphère ductile ; frontières divergentes (dorsales), convergentes (subduction/collision) et transformantes.</li>
                    </ul>
                `
            },
            {
                title: "Axe 2 : Pétrologie (Roches magmatiques, sédimentaires et métamorphiques)",
                summary: "Formation, minéralogie, altération, sédimentation et métamorphisme.",
                sim: "rock_cycle",
                content: `
                    <h4>1. Le cycle des roches &amp; leurs environnements de formation</h4>
                    <ul>
                        <li><strong>Roches magmatiques :</strong> cristallisation d'un magma (plutonique/intrusive à refroidissement lent, grenue ; volcanique/extrusive à refroidissement rapide, microlitique/vitreuse).</li>
                        <li><strong>Roches sédimentaires :</strong> altération, transport, dépôt, compaction et diagenèse (détritiques, chimiques/évaporitiques, biogènes).</li>
                        <li><strong>Roches métamorphiques :</strong> transformation à l'état solide sous l'effet de la pression et/ou de la température (schistes, gneiss, marbres).</li>
                    </ul>
                `
            },
            {
                title: "Axe 3 : Géodynamique externe, stratigraphie et temps géologique",
                summary: "Érosion, bassins sédimentaires, principes de stratigraphie et datation.",
                sim: "stratigraphy_dating",
                content: `
                    <h4>1. Lecture des terrains &amp; chronologie géologique</h4>
                    <ul>
                        <li><strong>Principes stratigraphiques :</strong> superposition (strates plus récentes au-dessus), continuité, horizontalité originelle, recoupement et identité paléontologique.</li>
                        <li><strong>Datation :</strong> datation relative (fossiles stratigraphiques, discontinuités) et datation absolue par radiochronologie ($N(t) = N_0 e^{-\lambda t}$, période $T_{1/2} = \ln(2)/\lambda$).</li>
                    </ul>
                `
            }
        ]
    }
];

function bioAminoBadgeClass(aa) {
    if (aa.name === "Proline") return "bio-badge-rose";
    if (/acide/i.test(aa.family)) return "bio-badge-red";
    if (/basique/i.test(aa.family)) return "bio-badge-blue";
    if (/aromatique/i.test(aa.family)) return "bio-badge-violet";
    if (/soufr/i.test(aa.family)) return "bio-badge-amber";
    if (/hydroxyl|amide/i.test(aa.family) || /polaire/i.test(aa.polarity)) return "bio-badge-teal";
    return "bio-badge-green";
}

function bioAminoStructureSvg(aa) {
    const isProline = aa.name === "Proline";
    const sideLabel = isProline
        ? "R = cycle pyrrolidine relié à N"
        : `R = ${aa.side}`;
    const aminoGroup = isProline
        ? `<path d="M150 61 125 40 102 56 111 82 136 91 150 70" fill="none" stroke="#fbbf24" stroke-width="2.5"/><text x="125" y="42" fill="#5eead4" text-anchor="middle" font-size="12" font-weight="700">N</text>`
        : `<path d="M123 61H75" stroke="#93c5fd" stroke-width="2.5"/><text x="68" y="66" fill="#5eead4" text-anchor="end" font-size="14" font-weight="700">H₂N</text>`;
    const sideChain = isProline
        ? ""
        : `<path d="M150 66V88" stroke="#93c5fd" stroke-width="2.5"/><text x="150" y="105" fill="#fbbf24" text-anchor="middle" font-size="14" font-weight="700">R</text>`;
    return `<svg class="bio-aa-structure-svg" viewBox="0 0 300 142" role="img" aria-label="Squelette C alpha et chaîne latérale de ${aa.name}" xmlns="http://www.w3.org/2000/svg"><title>${aa.name} : squelette Cα et chaîne latérale</title><g stroke="#93c5fd" stroke-width="2.5"><path d="M150 57V31M177 61H218"/></g>${aminoGroup}<circle cx="150" cy="61" r="25" fill="#172554" stroke="#38bdf8" stroke-width="2.5"/><text x="150" y="66" fill="#f8fafc" text-anchor="middle" font-size="14" font-weight="700">Cα</text><text x="150" y="24" fill="#e2e8f0" text-anchor="middle" font-size="13">H</text><text x="225" y="66" fill="#fca5a5" font-size="14" font-weight="700">COOH</text>${sideChain}<text x="150" y="133" fill="#cbd5e1" text-anchor="middle" font-size="12">${sideLabel}</text></svg>`;
}

function bioAminoFamilyDiagramSvg(family) {
    const isProline = family.id === "proline";
    const aminoGroup = isProline
        ? `<path d="M130 53 99 32 73 48 82 77 110 82 130 53" fill="none" stroke="#fbbf24" stroke-width="2.5"/><text x="99" y="34" fill="#5eead4" text-anchor="middle" font-size="12" font-weight="700">N</text>`
        : `<path d="M108 53H58" stroke="#93c5fd" stroke-width="2.5"/><text x="54" y="58" fill="#5eead4" text-anchor="end" font-size="12" font-weight="700">H₂N</text>`;
    const sideGroup = isProline
        ? ""
        : `<path d="M130 78V91" stroke="#fbbf24" stroke-width="2.5"/><text x="130" y="106" fill="#fbbf24" text-anchor="middle" font-size="12" font-weight="700">R</text>`;
    const featureMark = {
        aliphatiques: `<path d="M130 112V120M130 120 114 132M130 120 146 132" fill="none" stroke="#4ade80" stroke-width="2.5"/><circle cx="112" cy="135" r="8" fill="rgba(34,197,94,.2)" stroke="#4ade80"/><circle cx="148" cy="135" r="8" fill="rgba(34,197,94,.2)" stroke="#4ade80"/><text x="130" y="139" fill="#bbf7d0" text-anchor="middle" font-size="9">CH₃</text>`,
        hydroxyles: `<rect x="108" y="116" width="44" height="22" rx="10" fill="rgba(13,148,136,.2)" stroke="#5eead4"/><text x="130" y="131" fill="#99f6e4" text-anchor="middle" font-size="12" font-weight="700">OH</text>`,
        soufres: `<circle cx="130" cy="127" r="13" fill="rgba(180,83,9,.2)" stroke="#fbbf24"/><text x="130" y="132" fill="#fde68a" text-anchor="middle" font-size="12" font-weight="700">S</text>`,
        acides: `<rect x="98" y="116" width="64" height="22" rx="8" fill="rgba(185,28,28,.2)" stroke="#fca5a5"/><text x="130" y="131" fill="#fecaca" text-anchor="middle" font-size="10">COO⁻</text>`,
        basiques: `<rect x="98" y="116" width="64" height="22" rx="8" fill="rgba(109,40,217,.2)" stroke="#c4b5fd"/><text x="130" y="131" fill="#ddd6fe" text-anchor="middle" font-size="10">NH₃⁺</text>`,
        amides: `<rect x="96" y="116" width="68" height="22" rx="8" fill="rgba(37,99,235,.2)" stroke="#93c5fd"/><text x="130" y="131" fill="#bfdbfe" text-anchor="middle" font-size="9">CONH₂</text>`,
        aromatiques: `<path d="M130 111 144 119 144 135 130 143 116 135 116 119Z" fill="rgba(109,40,217,.16)" stroke="#c4b5fd" stroke-width="2"/><text x="130" y="131" fill="#ddd6fe" text-anchor="middle" font-size="10">Ar</text>`
    }[family.id];
    const prolineFrame = isProline
        ? `<path d="M8 12H252V138H8Z" fill="rgba(2,6,23,.55)" stroke="rgba(96,165,250,.32)"/>`
        : `<rect x="8" y="12" width="244" height="126" rx="12" fill="rgba(2,6,23,.55)" stroke="rgba(96,165,250,.32)"/>`;
    const alphaCenter = isProline ? { x: 130, y: 53 } : { x: 130, y: 53 };
    const backbone = `<g stroke="#93c5fd" stroke-width="2.5"><path d="M130 34V27M152 53H181"/></g>`;
    const labels = `<text x="130" y="23" fill="#e2e8f0" text-anchor="middle" font-size="12">H</text>`;
    return `<figure class="bio-aa-family-figure"><svg viewBox="0 0 260 150" role="img" aria-label="Schéma du squelette C alpha et du groupement latéral de la famille ${family.title}" xmlns="http://www.w3.org/2000/svg"><title>${family.title} : squelette Cα et groupement latéral</title>${prolineFrame}${backbone}${aminoGroup}<circle cx="${alphaCenter.x}" cy="${alphaCenter.y}" r="22" fill="#172554" stroke="#38bdf8" stroke-width="2.5"/><text x="${alphaCenter.x}" y="${alphaCenter.y + 5}" fill="#f8fafc" text-anchor="middle" font-size="12" font-weight="700">Cα</text>${labels}<text x="183" y="58" fill="#fca5a5" font-size="12" font-weight="700">COOH</text>${sideGroup}${featureMark || ""}</svg></figure>`;
}

const BIOCHIMIE_AMINO_ACIDS = [
    { name: "Alanine", code3: "Ala", code1: "A", side: "CH₃", family: "Aliphatique", polarity: "Apolaire", nutrition: "Non essentielle", fate: "Glucogène" },
    { name: "Arginine", code3: "Arg", code1: "R", side: "(CH₂)₃–NH–C(=NH)–NH₂", family: "Basique", polarity: "Polaire, chargée +", nutrition: "Conditionnellement essentielle", fate: "Glucogène" },
    { name: "Asparagine", code3: "Asn", code1: "N", side: "CH₂–CONH₂", family: "Amide", polarity: "Polaire neutre", nutrition: "Non essentielle", fate: "Glucogène" },
    { name: "Aspartate", code3: "Asp", code1: "D", side: "CH₂–COOH", family: "Acide", polarity: "Polaire, chargée −", nutrition: "Non essentielle", fate: "Glucogène" },
    { name: "Cystéine", code3: "Cys", code1: "C", side: "CH₂–SH", family: "Soufré", polarity: "Polaire neutre", nutrition: "Conditionnellement essentielle", fate: "Glucogène" },
    { name: "Glutamine", code3: "Gln", code1: "Q", side: "CH₂–CH₂–CONH₂", family: "Amide", polarity: "Polaire neutre", nutrition: "Conditionnellement essentielle", fate: "Glucogène" },
    { name: "Glutamate", code3: "Glu", code1: "E", side: "CH₂–CH₂–COOH", family: "Acide", polarity: "Polaire, chargée −", nutrition: "Non essentielle", fate: "Glucogène" },
    { name: "Glycine", code3: "Gly", code1: "G", side: "H", family: "Aliphatique", polarity: "Apolaire (achirale)", nutrition: "Non essentielle", fate: "Glucogène" },
    { name: "Histidine", code3: "His", code1: "H", side: "CH₂–imidazole", family: "Basique, aromatique", polarity: "Polaire, charge variable", nutrition: "Essentielle", fate: "Glucogène" },
    { name: "Isoleucine", code3: "Ile", code1: "I", side: "CH(CH₃)–CH₂–CH₃", family: "Aliphatique ramifié (BCAA)", polarity: "Hydrophobe", nutrition: "Essentielle", fate: "Glucogène et cétogène" },
    { name: "Leucine", code3: "Leu", code1: "L", side: "CH₂–CH(CH₃)₂", family: "Aliphatique ramifié (BCAA)", polarity: "Hydrophobe", nutrition: "Essentielle", fate: "Cétogène" },
    { name: "Lysine", code3: "Lys", code1: "K", side: "(CH₂)₄–NH₂", family: "Basique", polarity: "Polaire, chargée +", nutrition: "Essentielle", fate: "Cétogène" },
    { name: "Méthionine", code3: "Met", code1: "M", side: "CH₂–CH₂–S–CH₃", family: "Soufré (thioéther)", polarity: "Hydrophobe", nutrition: "Essentielle", fate: "Glucogène" },
    { name: "Phénylalanine", code3: "Phe", code1: "F", side: "CH₂–C₆H₅", family: "Aromatique", polarity: "Hydrophobe", nutrition: "Essentielle", fate: "Glucogène et cétogène" },
    { name: "Proline", code3: "Pro", code1: "P", side: "-(CH₂)₃- (cycle avec N)", family: "Cyclique, α-iminé", polarity: "Apolaire", nutrition: "Non essentielle", fate: "Glucogène" },
    { name: "Sérine", code3: "Ser", code1: "S", side: "CH₂–OH", family: "Hydroxylé", polarity: "Polaire neutre", nutrition: "Non essentielle", fate: "Glucogène" },
    { name: "Thréonine", code3: "Thr", code1: "T", side: "CH(OH)–CH₃", family: "Hydroxylé", polarity: "Polaire neutre", nutrition: "Essentielle", fate: "Glucogène et cétogène" },
    { name: "Tryptophane", code3: "Trp", code1: "W", side: "CH₂–indole", family: "Aromatique", polarity: "Hydrophobe", nutrition: "Essentielle", fate: "Glucogène et cétogène" },
    { name: "Tyrosine", code3: "Tyr", code1: "Y", side: "CH₂–C₆H₄–OH", family: "Aromatique (phénol)", polarity: "Polaire aromatique", nutrition: "Conditionnellement essentielle", fate: "Glucogène et cétogène" },
    { name: "Valine", code3: "Val", code1: "V", side: "CH(CH₃)₂", family: "Aliphatique ramifié (BCAA)", polarity: "Hydrophobe", nutrition: "Essentielle", fate: "Glucogène" }
];

const BIOCHIMIE_AMINO_EXERCISES = [
    { title: "Exercice 1 — Chiralité, stéréochimie et séries D/L", statement: "Parmi Glycine, Alanine et Thréonine : repérer les carbones asymétriques, donner le nombre de stéréoisomères et rappeler le critère de Fischer pour la série L.", correction: "La glycine (R = H) n’a aucun C* et n’a pas de stéréoisomère. L’alanine possède un C* : 2 énantiomères (L et D). La thréonine en possède deux : 4 stéréoisomères (L-Thr, D-Thr, L-allo-Thr, D-allo-Thr). En Fischer, la série L place –NH₂ à gauche." },
    { title: "Exercice 2 — Classification des chaînes latérales", statement: "Classer Leucine, Sérine, Cystéine, Glutamate, Lysine et Phénylalanine par nature chimique et polarité.", correction: "Leucine : aliphatique ramifiée, apolaire; Sérine : hydroxylée, polaire non ionisable; Cystéine : soufrée (thiol), polaire; Glutamate : dicarboxylique, acide et chargé négativement; Lysine : basique et chargée positivement; Phénylalanine : aromatique et hydrophobe." },
    { title: "Exercice 3 — pHi de la valine", statement: "Pour la valine, pKa = 2,32 et pK₂ (NH₃⁺) = 9,62. Calculer le pHi et donner la charge à pH 1, 5,97 et 11.", correction: "pHi = (2,32 + 9,62)/2 = 5,97. La valine passe de Val⁺ à pH 1, au zwitterion Val⁰ à pH 5,97, puis à Val⁻ à pH 11." },
    { title: "Exercice 4 — pHi de l’acide aspartique", statement: "Pour l’aspartate, pKa = 2,09, pKr = 3,86 et pK₂ = 9,82. Calculer le pHi et justifier le choix des pK.", correction: "Les formes sont A⁺ → A⁰ → A⁻ → A²⁻. La forme neutre est encadrée par pKa et pKr : pHi = (2,09 + 3,86)/2 = 2,98." },
    { title: "Exercice 5 — pHi de la lysine", statement: "Pour la lysine, pKa = 2,18, pK₂ = 8,95 et pKr = 10,79. Décrire les formes ioniques et calculer le pHi.", correction: "A²⁺ → A⁺ → A⁰ → A⁻. La forme neutre est encadrée par pK₂ et pKr : pHi = (8,95 + 10,79)/2 = 9,87." },
    { title: "Exercice 6 — Électrophorèse et échange d’anions", statement: "À pH 5, comparer Glu (pHi 3,22) et His (pHi 7,59) : préciser leur charge, leur migration et leur comportement sur une résine échangeuse d’anions.", correction: "Glu : pH > pHi, charge nette négative, migration vers l’anode (+); retenu par la résine échangeuse d’anions chargée + et élué ensuite. His : pH < pHi, charge positive, migration vers la cathode (−); non retenue et éluée en premier." },
    { title: "Exercice 7 — Échange de cations", statement: "Un mélange contient Asp (pHi 2,98), Gly (5,97), Cys (6,25) et Lys (9,87). Choisir le pH de dépôt et l’ordre d’élution avec un gradient de pH croissant.", correction: "Déposer à pH inférieur au plus petit pHi (par exemple 2,0), afin que tous soient cationiques. L’ordre d’élution selon les pHi croissants est Asp, Gly, Cys, puis Lys." },
    { title: "Exercice 8 — Courbe de titrage", statement: "Les deux plateaux de demi-neutralisation se trouvent à pH 2,34 et 9,60. Les identifier et calculer le pHi de l’acide aminé neutre.", correction: "Le premier plateau correspond à pKa (α–COOH), le second à pK₂ (α–NH₃⁺); le point d’inflexion central correspond à A⁰. pHi = (2,34 + 9,60)/2 = 5,97." },
    { title: "Exercice 9 — Réactions d’identification", statement: "Associer : Sanger (FDNB), Edman (PITC), ninhydrine et Biuret aux observations : Cu²⁺ bleu-violet; proline jaune; DNP-AA jaune à 360 nm; PTH-AA récurrent.", correction: "Sanger → DNP-AA jaune à 360 nm; Edman → PTH-AA et séquençage N-terminal récurrent; ninhydrine → violet pour amines primaires et jaune-orangé pour la proline; Biuret → complexe bleu-violet avec Cu²⁺ en milieu alcalin." },
    { title: "Exercice 10 — Séquençage de Glu–Met–Ser–Lys", statement: "Indiquer les fragments du BrCN et de la trypsine, puis la migration à pH 7 si pHi(Glu–Met) = 3,27 et pHi(Ser–Lys) = 9,97.", correction: "BrCN coupe après Met : Glu–Met et Ser–Lys. La trypsine n’agit pas, Lys étant déjà en C-terminal. À pH 7, Glu–Met est négatif (pH > pHi) et migre vers l’anode; Ser–Lys est positif (pH < pHi) et migre vers la cathode." }
];

const BIOCHIMIE_AXES = [
    {
        id: "glucides", name: "Glucides", summary: "Cours complet existant sur les oses, les osides, leurs structures, leurs propriétés et les exercices.",
        course: `<section class="bio-lesson-section"><h3>Biochimie structurale : les glucides</h3><p>Le cours détaillé des glucides déjà présent sur le site est conservé à l’identique dans son module dédié.</p><div class="bio-glucides-slot" id="bio-glucides-course-slot"></div></section><section class="bio-lesson-section"><h3>Compléments transversaux préexistants</h3><h4>Glucides et lipides : structures et fonctions</h4><ul><li><strong>Glucides :</strong> oses (aldoses/cétoses, par exemple glucose et fructose), liaisons osidiques, disaccharides (maltose, saccharose, lactose) et polysaccharides (amidon, glycogène, cellulose).</li><li><strong>Lipides :</strong> acides gras saturés ou insaturés cis/trans, triglycérides de réserve, phospholipides membranaires et cholestérol/stéroïdes.</li></ul><h4>Enzymologie et métabolisme énergétique</h4><p>Une enzyme possède un site actif et sa cinétique peut suivre $v_0 = \\frac{V_{\\max}[S]}{K_m + [S]}$. La glycolyse transforme le glucose en deux pyruvates avec production d’ATP et de NADH; le pyruvate alimente ensuite le cycle de Krebs et la phosphorylation oxydative.</p></section>`,
        td: null,
        exams: `<h3>Examens — Biochimie : glucides</h3><p>Sujets d’examens et corrigés de biochimie.</p><details class="bio-exam-item"><summary>Sujet d’entraînement : oses et osides</summary><ol><li>Classer glucose, fructose et ribose selon la fonction et le nombre de carbones.</li><li>Comparer maltose, lactose et saccharose selon leur liaison et leur pouvoir réducteur.</li><li>Décrire la cyclisation du glucose et différencier les anomères α et β.</li></ol><p><strong>Éléments de correction :</strong> glucose = aldohexose; fructose = cétohexose; ribose = aldopentose. Maltose et lactose sont réducteurs; le saccharose ne l’est pas, car ses deux carbones anomériques participent à la liaison. α/β diffèrent par la configuration du carbone anomérique.</p></details>`,
        quiz: [
            { question: "Le glucose est principalement classé comme :", choices: ["Aldohexose", "Cétohexose", "Aldopentose"], answer: 0 },
            { question: "Lequel de ces osides est non réducteur ?", choices: ["Maltose", "Lactose", "Saccharose"], answer: 2 },
            { question: "La cellulose est constituée principalement de :", choices: ["Glucose avec liaisons β(1→4)", "Fructose avec liaisons α(1→2)", "Ribose avec liaisons β(1→5)"], answer: 0 }
        ]
    },
    {
        id: "acides-amines", name: "Acides aminés", summary: "Les cinq étapes du cours complet : structure et nomenclature, classification, propriétés, pHi, réactions et séquençage.",
        course: `
            <header class="bio-aa-hero"><span class="bio-aa-kicker">OMAR BENAHMED BIOLOGISTE • COURS COMPLET</span><h3>Les 20 acides aminés protéinogènes</h3><p>Structures, codes, classifications, propriétés physiques et optiques, pHi, liaison peptidique et séquençage.</p></header>
            <section class="bio-lesson-section bio-aa-overview tex2jax_ignore" id="bio-aa-overview"><h3>Répertoire illustré — les 20 acides aminés</h3><p>Chaque schéma montre le squelette commun centré sur Cα et la chaîne latérale R propre à l’acide aminé.</p>
                <div class="bio-table-responsive"><table class="bio-aa-table"><thead><tr><th scope="col">Acide aminé</th><th scope="col">Codes 3 / 1 lettres</th><th scope="col">Squelette Cα et chaîne latérale R</th><th scope="col">Famille et polarité</th><th scope="col">Nutrition / devenir</th></tr></thead><tbody>${BIOCHIMIE_AMINO_ACIDS.map((aa) => {
                    const badgeClass = bioAminoBadgeClass(aa);
                    return `<tr><th scope="row">${aa.name}</th><td data-label="Codes 3 / 1 lettres"><span class="bio-code-badge ${badgeClass}">${aa.code3}</span><span class="bio-code-badge bio-code-single ${badgeClass}">${aa.code1}</span></td><td data-label="Structure Cα / chaîne R" class="bio-aa-structure-cell">${bioAminoStructureSvg(aa)}<span class="bio-aa-side-formula">R = ${aa.side}</span></td><td data-label="Famille et polarité"><span class="bio-aa-badge ${badgeClass}">${aa.family}</span><br><span class="bio-aa-muted">${aa.polarity}</span></td><td data-label="Nutrition / devenir">${aa.nutrition}<br><span class="bio-aa-muted">${aa.fate}</span></td></tr>`;
                }).join("")}</tbody></table></div>
            </section>
            <section class="bio-lesson-section" id="bio-aa-step-1"><h3>Étape 1 — Définition, structure générale, nomenclature et exemples</h3>
                <p>Les acides aminés sont les motifs structuraux de base des protéines. Le carbone α (Cα) porte une fonction carboxyle, une fonction amine (secondaire et cyclique pour la proline), un hydrogène et une chaîne latérale R qui distingue chaque molécule.</p>
                <figure class="bio-svg-card"><svg viewBox="0 0 520 190" role="img" aria-labelledby="aa-ca-title" xmlns="http://www.w3.org/2000/svg"><title id="aa-ca-title">Structure générale centrée sur le carbone alpha</title><g stroke="#93c5fd" stroke-width="3"><path d="M260 95 260 40M260 95 130 95M260 95 390 95M260 95 260 150"/></g><circle cx="260" cy="95" r="31" fill="#172554" stroke="#38bdf8" stroke-width="3"/><text x="260" y="101" fill="#f8fafc" text-anchor="middle" font-size="18" font-weight="700">Cα</text><text x="260" y="28" fill="#e2e8f0" text-anchor="middle" font-size="17">H</text><text x="115" y="101" fill="#5eead4" text-anchor="end" font-size="17" font-weight="700">H₂N</text><text x="405" y="101" fill="#fca5a5" font-size="17" font-weight="700">COOH</text><text x="260" y="176" fill="#fbbf24" text-anchor="middle" font-size="18" font-weight="700">R</text></svg><figcaption>Structure commune : la chaîne R varie d’un acide aminé à l’autre.</figcaption></figure>
                <h4>Numérotation officielle des carbones : exemple de la lysine (Lys, K)</h4>
                <figure class="bio-svg-card"><svg viewBox="0 0 620 150" role="img" aria-labelledby="aa-lys-title" xmlns="http://www.w3.org/2000/svg"><title id="aa-lys-title">Numérotation C1 à C6 de la lysine et lettres grecques</title><g stroke="#60a5fa" stroke-width="3"><path d="M70 78H150M150 78H230M230 78H310M310 78H390M390 78H470M470 78H550"/></g><g fill="#e2e8f0" text-anchor="middle" font-size="15" font-weight="700"><text x="70" y="53">COOH</text><text x="150" y="104">CH(NH₂)</text><text x="230" y="104">CH₂</text><text x="310" y="104">CH₂</text><text x="390" y="104">CH₂</text><text x="470" y="104">CH₂</text><text x="550" y="53" fill="#5eead4">NH₂ ε</text></g><g fill="#fbbf24" text-anchor="middle" font-size="12"><text x="70" y="130">C1</text><text x="150" y="130">C2 · α</text><text x="230" y="130">C3 · β</text><text x="310" y="130">C4 · γ</text><text x="390" y="130">C5 · δ</text><text x="470" y="130">C6 · ε</text></g></svg><figcaption>La numérotation commence au carbone carboxylique : C1, Cα=C2, puis β=C3, γ=C4, δ=C5 et ε=C6. La chaîne de Lys porte quatre –CH₂– avant l’amine ε terminale.</figcaption></figure>
                <p>Environ 500 acides aminés sont répertoriés dans le vivant, mais 20 sont directement codés et incorporés lors de la traduction. Les autres peuvent résulter de modifications post-traductionnelles (hydroxyproline, hydroxylysine) ou être des intermédiaires métaboliques (ornithine, citrulline, homocystéine, S-adénosylméthionine). La sélénocystéine (Sec, U) est un acide aminé spécial codé dans certains contextes.</p>
            </section>
            <section class="bio-lesson-section" id="bio-aa-step-2"><h3>Étape 2 — Classification détaillée des 20 acides aminés</h3><p>La classification considère la structure de R, la polarité et la charge, le devenir catabolique et l’origine alimentaire.</p>
                <div class="bio-aa-family-grid tex2jax_ignore">${[
                    { id: "aliphatiques", title: "Aliphatiques / BCAA", badgeClass: "bio-badge-blue", members: [{ name: "Gly", side: "H" }, { name: "Ala", side: "CH₃" }, { name: "Val", side: "CH(CH₃)₂" }, { name: "Leu", side: "CH₂–CH(CH₃)₂" }, { name: "Ile", side: "CH(CH₃)–CH₂–CH₃" }], description: "Glycine est le plus petit résidu et ne possède pas de carbone asymétrique. Valine, leucine et isoleucine sont les BCAA; le document les cite en complémentation sportive et les associe à la réduction de la fatigue centrale, à l’épargne du glycogène et à la stimulation de la synthèse protéique musculaire." },
                    { id: "hydroxyles", title: "Hydroxylés", badgeClass: "bio-badge-teal", members: [{ name: "Ser", side: "CH₂–OH" }, { name: "Thr", side: "CH(OH)–CH₃" }, { name: "Tyr", side: "CH₂–C₆H₄–OH" }], description: "Sérine et thréonine portent une fonction alcool et sont polaires. La tyrosine porte un phénol et appartient aussi aux aromatiques. La thréonine possède deux carbones asymétriques." },
                    { id: "soufres", title: "Soufrés", badgeClass: "bio-badge-amber", members: [{ name: "Cys", side: "CH₂–SH" }, { name: "Met", side: "CH₂–CH₂–S–CH₃" }], description: "La cystéine porte un thiol, dont l’oxydation de deux groupes forme un pont disulfure S–S. La méthionine contient un thioéther." },
                    { id: "acides", title: "Acides / dicarboxyliques", badgeClass: "bio-badge-red", members: [{ name: "Asp", side: "CH₂–COO⁻" }, { name: "Glu", side: "CH₂–CH₂–COO⁻" }], description: "Aspartate et glutamate possèdent une fonction carboxylate supplémentaire et portent une charge négative au pH physiologique." },
                    { id: "basiques", title: "Basiques / dibasiques", badgeClass: "bio-badge-violet", members: [{ name: "Lys", side: "(CH₂)₄–NH₃⁺" }, { name: "Arg", side: "(CH₂)₃–guanidinium" }, { name: "His", side: "CH₂–imidazole" }], description: "La lysine possède une amine ε, l’arginine un groupement guanidinium et l’histidine un noyau imidazole. Leurs chaînes latérales peuvent être chargées positivement." },
                    { id: "amides", title: "À fonction amide", badgeClass: "bio-badge-blue", members: [{ name: "Asn", side: "CH₂–CONH₂" }, { name: "Gln", side: "CH₂–CH₂–CONH₂" }], description: "Asparagine et glutamine sont les dérivés amidés de l’aspartate et du glutamate, respectivement." },
                    { id: "aromatiques", title: "Aromatiques", badgeClass: "bio-badge-violet", members: [{ name: "Phe", side: "CH₂–C₆H₅" }, { name: "Tyr", side: "CH₂–C₆H₄–OH" }, { name: "Trp", side: "CH₂–indole" }], description: "Les noyaux de phénylalanine, tyrosine et tryptophane absorbent dans l’UV. Tyr et Trp contribuent fortement à l’absorbance à 280 nm." },
                    { id: "proline", title: "α-iminé atypique", badgeClass: "bio-badge-amber", members: [{ name: "Pro", side: "cycle pyrrolidine relié à N" }], description: "La proline est une amine secondaire intégrée à un cycle pyrrolidine rigide, qui impose une contrainte à la conformation spatiale." }
                ].map((family) => `<article class="bio-aa-family-card"><div class="bio-aa-family-heading"><span class="bio-aa-badge ${family.badgeClass}">${family.title}</span></div>${bioAminoFamilyDiagramSvg(family)}<ul class="bio-aa-family-formulas">${family.members.map((member) => `<li><strong>${member.name}</strong><span>R = ${member.side}</span></li>`).join("")}</ul><p>${family.description}</p></article>`).join("")}</div>
                <aside class="bio-aa-polarity tex2jax_ignore" aria-label="Résumé de polarité, de devenir catabolique et d'acides aminés essentiels"><h4>Polarité, devenir et origine alimentaire</h4><div class="bio-aa-polarity-grid">
                    <article class="bio-aa-polarity-item"><h5>Polarité et charge</h5><p><strong>Hydrophobes / apolaires :</strong> Ala, Val, Leu, Ile, Met, Phe, Trp et Pro.</p><p><strong>Polaires neutres :</strong> Ser, Thr, Asn, Gln et Cys.</p><p><strong>Acides :</strong> Asp et Glu. <strong>Basiques :</strong> Arg, Lys et His; leur charge varie avec le pH.</p></article>
                    <article class="bio-aa-polarity-item"><h5>Devenir catabolique</h5><p><strong>Cétogènes :</strong> Leu et Lys.</p><p><strong>Glucogènes et cétogènes :</strong> Ile, Phe, Thr, Trp et Tyr.</p><p>Les autres sont principalement glucogènes.</p></article>
                    <article class="bio-aa-polarity-item"><h5>Acides aminés essentiels</h5><p>Chez l’adulte : His, Ile, Leu, Lys, Met, Phe, Thr, Trp et Val.</p></article>
                </div></aside>
            </section>
            <section class="bio-lesson-section" id="bio-aa-step-3"><h3>Étape 3 — Propriétés physiques, optiques et stéréochimie</h3><h4>Solubilité et absorption UV</h4><p>La majorité des acides aminés est soluble dans l’eau et les solvants polaires, et peu soluble dans les solvants apolaires. Les petites chaînes favorisent généralement la solubilité (la glycine est un exemple de petit résidu très soluble); les fonctions –OH, –NH₂ et –COOH peuvent former des liaisons hydrogène. Les acides aminés sont incolores dans le visible et absorbent dans l’UV lointain (&lt;230 nm). Phe absorbe vers 260 nm; Tyr et Trp vers 280 nm, utile pour le dosage des protéines; le tryptophane est fluorescent.</p><h4>Chiralité et projections de Fischer D/L</h4><p>Un carbone asymétrique C* porte quatre substituants différents. La glycine (R=H) est achirale; les 19 autres acides aminés standard ont au moins un C*. Dans la projection de Fischer, la série L place –NH₂ à gauche et correspond aux acides aminés des protéines naturelles; la série D place –NH₂ à droite et se rencontre notamment dans les parois bactériennes et certains peptides antibiotiques.</p>
                <figure class="bio-svg-card"><svg viewBox="0 0 620 230" role="img" aria-labelledby="aa-fischer-title" xmlns="http://www.w3.org/2000/svg"><title id="aa-fischer-title">Projections de Fischer des séries L et D</title><g stroke="#93c5fd" stroke-width="3"><path d="M150 70V165M110 115H190M430 70V165M390 115H470"/></g><g fill="#e2e8f0" text-anchor="middle" font-size="17" font-weight="700"><text x="150" y="52">COOH</text><text x="150" y="190">R</text><text x="430" y="52">COOH</text><text x="430" y="190">R</text></g><text x="102" y="121" fill="#5eead4" text-anchor="end" font-size="16" font-weight="700">NH₂</text><text x="198" y="121" fill="#fbbf24" font-size="16">H</text><text x="382" y="121" fill="#fbbf24" text-anchor="end" font-size="16">H</text><text x="478" y="121" fill="#5eead4" font-size="16" font-weight="700">NH₂</text><text x="150" y="220" fill="#5eead4" text-anchor="middle" font-size="15" font-weight="700">Série L</text><text x="430" y="220" fill="#60a5fa" text-anchor="middle" font-size="15" font-weight="700">Série D</text></svg><figcaption>Les formes L et D sont des énantiomères en miroir. La lettre D/L ne prédit pas le signe du pouvoir rotatoire.</figcaption></figure>
                <p>Le nombre de stéréoisomères théoriques est 2ⁿ pour n centres chiraux : alanine (n=1) donne 2 énantiomères; thréonine et isoleucine (n=2) peuvent donner 4 formes (deux paires d’énantiomères et des épimères, dont les formes allo-). Le pouvoir rotatoire dévie la lumière polarisée : dextrogyre (+) vers la droite, lévogyre (−) vers la gauche. Un mélange racémique 50/50 a une rotation nette nulle; D/L et (+)/(−) sont indépendants.</p>
            </section>
            <section class="bio-lesson-section" id="bio-aa-step-4"><h3>Étape 4 — Propriétés ioniques, caractère amphotère et pH isoélectrique</h3><p>Les acides aminés sont des ampholytes. En milieu acide, l’amine est protonée (–NH₃⁺); en milieu alcalin, le carboxyle est déprotoné (–COO⁻). À un pH intermédiaire prédomine le zwitterion A⁰, de charge nette nulle. Les pK décrivent les demi-dissociations des groupes α-carboxyle (pKa), α-amine (noté pKb dans le document; pK₂/pKa de –NH₃⁺ dans les conventions usuelles) et, si elle est ionisable, de R (pKᵣ).</p><ul><li>pH &lt; pHi : charge nette positive, migration vers la cathode (−).</li><li>pH &gt; pHi : charge nette négative, migration vers l’anode (+).</li><li>pH = pHi : charge nette nulle, pas de migration nette.</li></ul><p>Plages indicatives : acides aminés neutres 4,8–6,3; acides 2,7–3,2; basiques 7,8–10,8. Le pHi est la moyenne des deux pK qui encadrent la forme neutre.</p>
                <figure class="bio-svg-card"><svg viewBox="0 0 620 310" role="img" aria-labelledby="aa-titration-title" xmlns="http://www.w3.org/2000/svg"><title id="aa-titration-title">Courbe de titrage de la glycine avec pKa, pHi et pK2</title><g stroke="#64748b" stroke-width="2"><path d="M75 250H555M75 250V35"/></g><path d="M90 225C145 220 165 205 185 170S220 130 260 125 300 120 330 90 370 55 410 50 475 45 535 42" fill="none" stroke="#38bdf8" stroke-width="5"/><g stroke="#5eead4" stroke-dasharray="6 6" stroke-width="2"><path d="M190 250V166"/><path d="M335 250V92"/><path d="M75 168H190"/><path d="M75 90H335"/></g><g fill="#e2e8f0" font-size="14"><text x="28" y="45">pH</text><text x="365" y="285">Équivalents de OH⁻ ajoutés</text><text x="150" y="154">pKa = 2,4</text><text x="285" y="78">pHi = 6,0</text><text x="365" y="40">pK₂ = 9,6</text><text x="100" y="208">A⁺</text><text x="275" y="145">A⁰</text><text x="455" y="75">A⁻</text><text x="65" y="270">0</text><text x="175" y="270">0,5</text><text x="325" y="270">1</text><text x="455" y="270">1,5</text></g><circle cx="260" cy="125" r="6" fill="#fbbf24"/></svg><figcaption>Glycine : les deux plateaux marquent pKa et pK₂; le point central correspond au pHi.</figcaption></figure>
                <ul><li><strong>Glycine :</strong> pKa=2,4; pK₂=9,6; pHi=(2,4+9,6)/2=6,0; états A⁺ → A⁰ → A⁻.</li><li><strong>Acide glutamique :</strong> pKa=2,19; pKᵣ=4,25; pK₂=9,67; pHi=(2,19+4,25)/2=3,22.</li><li><strong>Histidine :</strong> pKa=1,82; pKᵣ=6,00; pK₂=9,17; pHi=(6,00+9,17)/2=7,59.</li></ul>
            </section>
            <section class="bio-lesson-section" id="bio-aa-step-5"><h3>Étape 5 — Propriétés chimiques, liaison peptidique et séquençage</h3><h4>Réactions des fonctions</h4><ul><li><strong>–COOH :</strong> estérification (esters volatils en chromatographie gazeuse et synthèse peptidique), décarboxylation (CO₂ perdu, formation d’amines biologiques) et amidification.</li><li><strong>–NH₂ :</strong> bases de Schiff avec aldéhydes (sauf proline), N-acylation, Sanger (FDNB → DNP-AA jaune à 360 nm; dégradation utilisée pour établir la structure primaire de l’insuline en 1953), Edman (PITC → PTH-AA, retrait récurrent du N-terminal sans détruire le peptide), dansylation (DNS-Cl fluorescent), ninhydrine (violet pour amines primaires; jaune/orange pour proline).</li><li><strong>Chaînes R :</strong> Ser, Thr et Tyr peuvent être phosphorylées/sulfatées; deux thiols de Cys peuvent s’oxyder en pont disulfure S–S.</li></ul><h4>Condensation et géométrie de la liaison peptidique</h4><p>L’α–COOH d’un acide aminé se condense avec l’α–NH₂ du suivant en libérant H₂O. La mésomérie donne à la liaison C–N un caractère de double liaison partielle : elle est plane, rigide et ne tourne pas librement. Six atomes sont coplanaires. Le test du Biuret utilise Cu²⁺ en milieu alcalin et donne une coloration bleue/violette pour les peptides d’au moins quatre résidus.</p>
                <figure class="bio-svg-card"><svg viewBox="0 0 720 210" role="img" aria-labelledby="aa-peptide-title" xmlns="http://www.w3.org/2000/svg"><title id="aa-peptide-title">Formation de la liaison peptidique et six atomes coplanaires</title><g fill="#e2e8f0" text-anchor="middle" font-size="16" font-weight="700"><text x="130" y="100">H₂N–CH(R₁)–C(=O)–</text><text x="360" y="100">+</text><text x="590" y="100">–NH–CH(R₂)–COOH</text></g><rect x="290" y="74" width="145" height="44" rx="8" fill="rgba(13,148,136,.18)" stroke="#2dd4bf" stroke-width="2"/><text x="362" y="102" fill="#99f6e4" text-anchor="middle" font-size="15" font-weight="700">C(=O)–NH</text><text x="362" y="150" fill="#fbbf24" text-anchor="middle" font-size="14">− H₂O</text><text x="360" y="190" fill="#5eead4" text-anchor="middle" font-size="14">…Cα – C(=O) – N(H) – Cα…  •  liaison plane, rigide, à caractère de double liaison partielle</text></svg><figcaption>Condensation de deux acides aminés : l’amide formée est la liaison peptidique.</figcaption></figure>
                <h4>Coupures et détermination de séquence</h4><ul><li><strong>Hydrolyse acide totale :</strong> HCl 6 M, 110 °C, 24 h; détruit Trp et convertit Asn/Gln en Asp/Glu + NH₃.</li><li><strong>Bromure de cyanogène (BrCN) :</strong> coupe du côté C-terminal de Met.</li><li><strong>Trypsine :</strong> coupe après Lys ou Arg, sauf si le résidu suivant est Pro.</li><li><strong>Chymotrypsine :</strong> coupe après Phe, Trp ou Tyr, sauf si le résidu suivant est Pro.</li></ul><p><strong>Exemple :</strong> la trypsine donne Trp–Val, Gly–Arg et Phe–Ala–Lys; la chymotrypsine donne Ala–Lys–Trp, Gly–Arg–Phe et Val. Séquence : Nt–Gly–Arg–Phe–Ala–Lys–Trp–Val–Ct.</p>
            </section>`,
        td: `<h3>Travaux dirigés — 10 exercices corrigés sur les acides aminés</h3><p>Chaque exercice reprend l’énoncé et son corrigé; dépliez la correction après avoir tenté le calcul.</p>${BIOCHIMIE_AMINO_EXERCISES.map((exercise) => `<details class="bio-exam-item"><summary>${exercise.title}</summary><p><strong>Énoncé :</strong> ${exercise.statement}</p><p><strong>Corrigé :</strong> ${exercise.correction}</p></details>`).join("")}`,
        exams: `<h3>Examens — Acides aminés</h3><p>Sujets de révision répartis par compétences; les corrigés sont accessibles après chaque sujet.</p><details class="bio-exam-item"><summary>Sujet 1 — Classification, stéréochimie et pHi</summary><ol><li>Associer codes à trois et une lettre pour Gly, Asp, Glu, Trp, Lys et His.</li><li>Comparer les chaînes R de Cys, Met, Asp, Lys et Phe.</li><li>Calculer le pHi de Glu (2,19; 4,25; 9,67) et Lys (2,18; 8,95; 10,79).</li><li>Donner la charge d’un acide aminé à pH inférieur et supérieur à son pHi.</li></ol><p><strong>Corrigé :</strong> Glu pHi=(2,19+4,25)/2=3,22; Lys pHi=(8,95+10,79)/2=9,87. En dessous du pHi la charge nette est positive; au-dessus elle est négative. Cys est thiol, Met thioéther, Asp acide, Lys basique et Phe aromatique hydrophobe.</p></details><details class="bio-exam-item"><summary>Sujet 2 — Réactions, peptides et séquençage</summary><ol><li>Expliquer la réaction du Biuret et la liaison peptidique.</li><li>Indiquer les spécificités de BrCN, trypsine et chymotrypsine.</li><li>Déduire la séquence à partir de fragments complémentaires.</li></ol><p><strong>Corrigé :</strong> la liaison résulte d’une condensation COOH/NH₂ avec perte d’eau; elle est plane et rigide. BrCN coupe après Met; trypsine après Lys/Arg sauf avant Pro; chymotrypsine après Phe/Trp/Tyr sauf avant Pro.</p></details>`,
        quiz: [
            { question: "Quel code à une lettre représente le tryptophane ?", choices: ["T", "W", "Y"], answer: 1 },
            { question: "À pH inférieur au pHi, la charge nette d’un acide aminé est généralement :", choices: ["Positive", "Nulle", "Négative"], answer: 0 },
            { question: "La trypsine coupe préférentiellement après :", choices: ["Phe et Tyr", "Lys et Arg", "Met uniquement"], answer: 1 },
            { question: "La glycine est achirale car :", choices: ["Elle porte deux hydrogènes sur Cα", "Elle possède un cycle", "Elle est chargée en permanence"], answer: 0 },
            { question: "Le BrCN coupe du côté C-terminal de :", choices: ["Lysine", "Méthionine", "Glycine"], answer: 1 }
        ]
    },
    {
        id: "peptides", name: "Peptides", summary: "Liaison peptidique, nomenclature des séquences, ionisation, hydrolyse et coupures spécifiques.",
        course: `<section class="bio-lesson-section"><h3>Liaison peptidique et nomenclature</h3><p>Un peptide est une chaîne d’acides aminés reliés par des liaisons amide. La convention écrit la séquence du N-terminal libre vers le C-terminal libre. Les résidus se nomment avec le suffixe « -yl », sauf le dernier : Gly–Ala–Ser se lit glycyl-alanyl-sérine. Une chaîne courte est appelée oligopeptide; les chaînes longues constituent des polypeptides.</p><h4>Planarité, conformation et interactions</h4><p>La liaison C–N peptidique a un caractère partiel de double liaison et reste plane; la rotation est surtout permise autour des liaisons N–Cα (φ) et Cα–C (ψ). Les angles φ/ψ et les chaînes latérales déterminent la conformation. Les formes cis sont rares (plus fréquentes avant Proline); la conformation trans prédomine.</p></section><section class="bio-lesson-section"><h3>Propriétés acido-basiques et coupures</h3><p>Les extrémités N-terminales, C-terminales et les chaînes latérales ionisables déterminent le pHi et la charge nette. Les résidus acides (Asp/Glu), basiques (Lys/Arg/His) et le pH du milieu gouvernent la migration et les interactions électrostatiques.</p><ul><li><strong>Trypsine :</strong> coupe après Lys/Arg, sauf avant Pro.</li><li><strong>Chymotrypsine :</strong> coupe après Phe/Trp/Tyr, sauf avant Pro.</li><li><strong>BrCN :</strong> coupe après Met.</li><li><strong>Hydrolyse acide :</strong> rompt globalement les liaisons peptidiques; Trp est détruit et Asn/Gln sont désamidés.</li></ul><p>Les fragments de plusieurs digestions spécifiques se recouvrent pour établir l’ordre des résidus. Edman identifie successivement l’extrémité N-terminale.</p></section>`,
        td: `<h3>TD — Peptides</h3><details class="bio-exam-item"><summary>Exercice 1 — Nomenclature et charge</summary><p>Nommer Ala–Gly–Lys dans le sens N→C et discuter qualitativement sa charge à pH 2 puis à pH 12.</p><p><strong>Corrigé :</strong> alanyl-glycyl-lysine. À pH très acide, les extrémités et groupes ionisables sont protonés; à pH très alcalin, ils sont déprotonés. La charge exacte demande les pK de chaque groupe ionisable.</p></details><details class="bio-exam-item"><summary>Exercice 2 — Carte de coupure</summary><p>Pour Ala–Lys–Gly–Phe–Arg–Pro–Met, donner les coupures théoriques de trypsine, chymotrypsine et BrCN.</p><p><strong>Corrigé :</strong> trypsine coupe après Lys et après Arg seulement si le résidu suivant n’est pas Pro; chymotrypsine après Phe (ici suivi d’Arg); BrCN après Met si un résidu suit. Respecter les exceptions avant Pro.</p></details>`,
        exams: `<h3>Examens — Peptides</h3><details class="bio-exam-item"><summary>Sujet — Séquençage par fragments</summary><p>Un peptide donne des fragments chevauchants après traitement par trypsine, chymotrypsine et BrCN. Expliquer comment reconstituer la séquence et préciser la contribution de l’analyse des extrémités.</p><p><strong>Correction :</strong> classer chaque fragment par enzyme, respecter les positions de coupure et les exceptions avant Pro, puis superposer les séquences communes. Une analyse N-terminale (Edman) et l’identification du C-terminal lèvent l’ambiguïté d’orientation.</p></details>`,
        quiz: [
            { question: "Dans quelle direction écrit-on conventionnellement une séquence peptidique ?", choices: ["C-terminal vers N-terminal", "N-terminal vers C-terminal", "Du résidu le plus lourd au plus léger"], answer: 1 },
            { question: "Quelle enzyme coupe après les résidus aromatiques ?", choices: ["Chymotrypsine", "Trypsine", "Amylase"], answer: 0 },
            { question: "La liaison peptidique est plane principalement à cause :", choices: ["De la charge du carbone α", "De sa résonance et de son caractère partiel de double liaison", "De la présence obligatoire de proline"], answer: 1 }
        ]
    },
    {
        id: "proteines", name: "Protéines", summary: "Organisation primaire à quaternaire, repliement, dénaturation, propriétés, purification et dosage.",
        course: `<section class="bio-lesson-section"><h3>Niveaux de structure</h3><ol><li><strong>Primaire :</strong> ordre des acides aminés et ponts disulfure éventuels.</li><li><strong>Secondaire :</strong> hélice α et feuillet β stabilisés par liaisons hydrogène entre les groupements du squelette.</li><li><strong>Tertiaire :</strong> repliement tridimensionnel d’une chaîne, stabilisé par interactions hydrophobes, liaisons H, interactions ioniques, Van der Waals et ponts disulfure.</li><li><strong>Quaternaire :</strong> association de plusieurs sous-unités polypeptidiques.</li></ol><h4>Repliement et dénaturation</h4><p>La séquence et l’environnement orientent le repliement vers un état fonctionnel; les chaperonnes limitent les agrégations et favorisent l’acquisition de la conformation. La chaleur, les pH extrêmes, solvants, détergents ou agents chaotropes peuvent déstabiliser les interactions et dénaturer la protéine. La structure primaire est généralement conservée lors d’une dénaturation non hydrolytique; l’activité peut être perdue et l’agrégation devenir irréversible.</p></section><section class="bio-lesson-section"><h3>Propriétés, purification et dosage</h3><p>La solubilité dépend du pH, de la force ionique, de la température et de la composition en acides aminés. Au pHi, la charge nette est minimale et la solubilité peut diminuer. Les protéines sont amphotères, absorbent dans l’UV (notamment Tyr/Trp à 280 nm) et peuvent précipiter par relargage salin.</p><ul><li><strong>Purification :</strong> centrifugation différentielle, précipitation au sulfate d’ammonium, dialyse, chromatographie d’exclusion, échange d’ions, affinité et électrophorèse.</li><li><strong>Dosage :</strong> A₂₈₀ estime les protéines riches en aromatiques; Biuret détecte les liaisons peptidiques; Bradford (Coomassie) et Lowry sont des méthodes colorimétriques étalonnées avec une gamme de référence.</li></ul><p>Comparer les résultats à un blanc et à une courbe d’étalonnage; tenir compte de toute dilution.</p></section><section class="bio-lesson-section"><h3>Complément préexistant : enzymologie et métabolisme</h3><p>Les enzymes possèdent un site actif. Dans le modèle de Michaelis-Menten : $v_0 = \\frac{V_{\\max}[S]}{K_m+[S]}$; $K_m$ est la concentration en substrat pour laquelle $v_0=V_{\\max}/2$ dans les conditions du modèle. La glycolyse cytosolique forme deux pyruvates, de l’ATP et du NADH; le cycle de Krebs et la phosphorylation oxydative complètent le métabolisme énergétique.</p></section>`,
        td: `<h3>TD — Protéines</h3><details class="bio-exam-item"><summary>Exercice 1 — Niveaux structuraux</summary><p>Associer une hélice α, l’ordre des résidus, une association de sous-unités et le repliement global à leur niveau structural.</p><p><strong>Corrigé :</strong> hélice α = secondaire; ordre des résidus = primaire; repliement d’une chaîne = tertiaire; association de sous-unités = quaternaire.</p></details><details class="bio-exam-item"><summary>Exercice 2 — Dosage par étalonnage</summary><p>Une solution diluée donne une absorbance située dans la gamme étalon. Décrire les étapes pour obtenir la concentration de l’échantillon initial.</p><p><strong>Corrigé :</strong> établir la droite d’étalonnage, interpoler la concentration de la solution mesurée, multiplier par le facteur de dilution et rapporter l’incertitude ainsi que la méthode utilisée.</p></details>`,
        exams: `<h3>Examens — Protéines</h3><details class="bio-exam-item"><summary>Sujet — Structure, dénaturation et purification</summary><p>Décrire les quatre niveaux de structure, expliquer une dénaturation thermique et proposer une stratégie pour isoler une protéine d’un extrait complexe puis la doser.</p><p><strong>Correction :</strong> définir chaque niveau; la chaleur perturbe les interactions non covalentes et peut faire perdre l’activité sans rompre la séquence; clarifier l’extrait, fractionner par solubilité ou chromatographie selon charge/taille/affinité, vérifier la pureté par électrophorèse et doser par méthode adaptée avec étalonnage.</p></details>`,
        quiz: [
            { question: "Les liaisons hydrogène du squelette stabilisent surtout :", choices: ["La structure secondaire", "La structure primaire", "La séquence génétique"], answer: 0 },
            { question: "Une protéine est souvent la moins soluble autour de :", choices: ["Son pHi", "pH 7 uniquement", "Son pKa le plus élevé"], answer: 0 },
            { question: "Quel dosage exploite l’absorbance des résidus aromatiques ?", choices: ["A₂₈₀", "Biuret uniquement", "Ninhydrine"], answer: 0 }
        ]
    },
    {
        id: "acides-nucleiques", name: "Acides nucléiques", summary: "Nucléotides, ADN, ARN, complémentarité, absorbance UV, dénaturation et température de fusion.",
        course: `<section class="bio-lesson-section"><h3>Nucléotides et nucléosides</h3><p>Un nucléotide comprend une base azotée, un pentose et un ou plusieurs phosphates; base + sucre sans phosphate = nucléoside. Les bases puriques sont A et G; les pyrimidiques sont C, T et U. Le ribose est présent dans l’ARN; le désoxyribose dans l’ADN. Les nucléotides sont reliés par des liaisons phosphodiester 3′–5′, donnant un squelette sucre-phosphate orienté.</p><h4>ADN et ARN</h4><p>L’ADN est généralement une double hélice formée de deux brins antiparallèles et complémentaires : A s’apparie avec T (2 liaisons hydrogène) et G avec C (3). L’ARN utilise U à la place de T; il est souvent simple brin mais peut se replier en structures secondaires. Les principales formes fonctionnelles comprennent ARNm, ARNt et ARNr.</p><h4>Propriétés spectrales et thermiques</h4><p>Les bases absorbent à 260 nm. La dénaturation des doubles brins augmente l’absorbance à 260 nm (effet hyperchrome). La température de fusion Tm dépend de la longueur, de la teneur en GC, de la force ionique et de la séquence; les paires G≡C contribuent généralement à une Tm plus élevée. Le refroidissement peut permettre la renaturation si les brins complémentaires et des conditions adaptées sont présents.</p><div class="bio-formula-highlight">ADN : A = T, G ≡ C • ARN : A = U, G ≡ C • Tm augmente avec la fraction GC à longueur et conditions comparables</div></section>`,
        td: `<h3>TD — Acides nucléiques</h3><details class="bio-exam-item"><summary>Exercice 1 — Complémentarité</summary><p>Écrire le brin complémentaire antiparallèle de 5′–ATGCCGTA–3′.</p><p><strong>Corrigé :</strong> 3′–TACGGCAT–5′. Écrit dans le sens 5′→3′, le brin complémentaire inversé est 5′–TACGGCAT–3′.</p></details><details class="bio-exam-item"><summary>Exercice 2 — Composition en bases</summary><p>Un ADN bicaténaire contient 20 % de A. Déterminer les proportions de T, G et C.</p><p><strong>Corrigé :</strong> A=T=20 %; les 60 % restants sont répartis également entre G et C : 30 % chacun.</p></details><details class="bio-exam-item"><summary>Exercice 3 — Dénaturation</summary><p>Expliquer l’effet hyperchrome et citer deux facteurs qui modifient la Tm.</p><p><strong>Corrigé :</strong> la séparation des brins expose les bases et augmente l’absorbance à 260 nm. La teneur GC, la longueur, la séquence et la force ionique influencent la Tm.</p></details>`,
        exams: `<h3>Examens — Acides nucléiques</h3><details class="bio-exam-item"><summary>Sujet — Nucléotides, appariement et propriétés</summary><ol><li>Comparer nucléoside et nucléotide; distinguer purines et pyrimidines.</li><li>Écrire le complémentaire d’un fragment donné en indiquant les polarités.</li><li>Interpréter une augmentation d’absorbance à 260 nm pendant la fusion.</li><li>Prédire l’effet d’une augmentation de la fraction GC sur Tm.</li></ol><p><strong>Correction :</strong> nucléotide = nucléoside + phosphate; A/G sont purines et C/T/U pyrimidines. Les brins sont complémentaires et antiparallèles. L’absorbance augmente à la dénaturation (effet hyperchrome); à conditions comparables, plus de GC tend à élever Tm.</p></details>`,
        quiz: [
            { question: "Quelle base remplace la thymine dans l’ARN ?", choices: ["Uracile", "Cytosine", "Guanine"], answer: 0 },
            { question: "Quelle paire de bases forme trois liaisons hydrogène ?", choices: ["A–T", "G–C", "A–U"], answer: 1 },
            { question: "Les acides nucléiques absorbent principalement dans l’UV autour de :", choices: ["280 nm", "260 nm", "450 nm"], answer: 1 },
            { question: "Les deux brins d’ADN sont généralement :", choices: ["Parallèles et identiques", "Antiparallèles et complémentaires", "Sans orientation"], answer: 1 }
        ]
    }
];

function injectBiochimieNavigationStyles() {
    if (document.getElementById("biochimie-navigation-styles")) return;
    const style = document.createElement("style");
    style.id = "biochimie-navigation-styles";
    style.textContent = `
        #biochimie-hub-screen, #biochimie-section-view { width:100%; min-width:0; max-width:1140px; margin:20px auto 30px; color:#f8fafc; }
        .bio-axis-grid, .bio-section-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr)); gap:16px; }
        .bio-axis-card, .bio-section-card { width:100%; min-width:0; padding:22px; border-radius:16px; text-align:left; color:#f8fafc; background:linear-gradient(180deg,rgba(30,58,138,.46),rgba(15,23,42,.94)); border:1px solid rgba(96,165,250,.34); cursor:pointer; transition:transform .18s ease,border-color .18s ease,background .18s ease; }
        .bio-axis-card:hover, .bio-section-card:hover, .bio-axis-card:focus-visible, .bio-section-card:focus-visible { transform:translateY(-2px); border-color:#38bdf8; background:linear-gradient(180deg,rgba(30,64,175,.55),rgba(15,23,42,.98)); outline:none; }
        .bio-axis-card h3, .bio-section-card h3 { margin:5px 0 8px; color:#f8fafc; }
        .bio-axis-card p, .bio-section-card p { margin:0; color:#cbd5e1; line-height:1.55; }
        .bio-card-kicker { color:#60a5fa; font-weight:800; letter-spacing:.1em; font-size:.72rem; }
        .bio-navtrail { display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin:0 0 18px; color:#94a3b8; font-size:.9rem; }
        .bio-navtrail button, .bio-nav-back { border:1px solid rgba(96,165,250,.36); border-radius:9px; padding:8px 12px; color:#dbeafe; background:rgba(30,41,59,.86); cursor:pointer; }
        .bio-navtrail button:hover, .bio-nav-back:hover { border-color:#38bdf8; color:#fff; }
        .bio-section-panel { min-width:0; width:100%; padding:clamp(14px,3vw,24px); border:1px solid rgba(96,165,250,.3); border-radius:16px; background:rgba(15,23,42,.92); }
        .bio-section-panel > h2 { margin:0 0 8px; color:#f8fafc; }
        .bio-course-content { min-width:0; color:#e2e8f0; line-height:1.7; overflow-wrap:anywhere; }
        .bio-course-content .bio-lesson-section { margin:18px 0; padding:clamp(14px,2.4vw,22px); border:1px solid rgba(96,165,250,.18); border-radius:14px; background:rgba(15,23,42,.66); }
        .bio-course-content .bio-lesson-section h3 { color:#7dd3fc; margin:0 0 12px; border-bottom:1px solid rgba(56,189,248,.2); padding-bottom:7px; }
        .bio-course-content h4 { color:#f8fafc; margin:15px 0 7px; }
        .bio-course-content ul, .bio-course-content ol { padding-left:22px; }
        .bio-table-responsive { width:100%; max-width:100%; overflow-x:auto; margin:14px 0; border:1px solid rgba(56,189,248,.28); border-radius:12px; -webkit-overflow-scrolling:touch; }
        .bio-aa-table { width:100%; min-width:690px; border-collapse:collapse; background:rgba(2,6,23,.54); }
        .bio-aa-table th, .bio-aa-table td { padding:9px 10px; text-align:left; border-bottom:1px solid rgba(148,163,184,.15); vertical-align:top; }
        .bio-aa-table thead th { background:rgba(30,64,175,.58); color:#dbeafe; }
        .bio-aa-table tbody th { color:#f8fafc; }
        .bio-aa-table code { color:#5eead4; background:rgba(20,184,166,.12); border-radius:5px; padding:2px 5px; white-space:nowrap; }
        .bio-code-badge, .bio-aa-badge { display:inline-block; padding:3px 8px; margin:2px; border-radius:999px; color:#bfdbfe; background:rgba(37,99,235,.25); border:1px solid rgba(96,165,250,.35); font-weight:800; font-size:.78rem; }
        .bio-code-single { color:#99f6e4; background:rgba(13,148,136,.2); border-color:rgba(45,212,191,.36); }
        .bio-aa-muted { color:#94a3b8; font-size:.88rem; }
        .bio-aa-hero { padding:20px; margin-bottom:16px; border-radius:14px; border:1px solid rgba(96,165,250,.35); background:linear-gradient(135deg,rgba(30,64,175,.35),rgba(15,23,42,.94)); }
        .bio-aa-hero h3 { margin:4px 0; color:#fff; font-size:1.45rem; }
        .bio-aa-hero p { margin:0; color:#cbd5e1; }
        .bio-aa-kicker { font-size:.72rem; color:#7dd3fc; letter-spacing:.1em; font-weight:800; }
        .bio-aa-family-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,235px),1fr)); gap:12px; margin:14px 0; }
        .bio-aa-family-grid article { min-width:0; padding:14px; border-radius:11px; background:rgba(30,41,59,.64); border:1px solid rgba(148,163,184,.15); }
        .bio-aa-family-grid p { margin:7px 0 0; }
        .bio-badge-blue { color:#bfdbfe; background:rgba(37,99,235,.22); }
        .bio-badge-teal { color:#99f6e4; background:rgba(13,148,136,.2); }
        .bio-badge-amber { color:#fde68a; background:rgba(180,83,9,.2); }
        .bio-badge-red { color:#fecaca; background:rgba(185,28,28,.2); }
        .bio-badge-violet { color:#ddd6fe; background:rgba(109,40,217,.2); }
        .bio-badge-green { color:#bbf7d0; background:rgba(22,163,74,.2); border-color:rgba(74,222,128,.32); }
        .bio-badge-rose { color:#fbcfe8; background:rgba(190,24,93,.2); border-color:rgba(244,114,182,.3); }
        .bio-svg-card { margin:14px 0; padding:12px; max-width:100%; text-align:center; border-radius:12px; background:rgba(2,6,23,.58); border:1px solid rgba(96,165,250,.24); }
        .bio-svg-card svg { display:block; width:100%; max-width:720px; height:auto; margin:auto; }
        .bio-svg-card figcaption { margin-top:8px; color:#cbd5e1; font-size:.86rem; }
        .bio-formula-highlight { padding:12px; text-align:center; border-radius:9px; color:#a5f3fc; background:rgba(8,145,178,.14); border:1px solid rgba(34,211,238,.25); }
        .bio-exam-item { margin:12px 0; padding:14px; border:1px solid rgba(96,165,250,.25); border-radius:11px; background:rgba(30,41,59,.58); }
        .bio-exam-item summary { color:#bfdbfe; font-weight:700; cursor:pointer; }
        .bio-quiz-question { margin:14px 0; padding:15px; border:1px solid rgba(96,165,250,.25); border-radius:12px; background:rgba(30,41,59,.6); }
        .bio-quiz-question fieldset { border:0; padding:0; margin:0; }
        .bio-quiz-question legend { margin-bottom:9px; font-weight:700; color:#f8fafc; }
        .bio-quiz-option { display:flex; align-items:flex-start; gap:8px; padding:5px 0; color:#dbeafe; }
        .bio-quiz-option input { margin-top:5px; accent-color:#38bdf8; }
        .bio-quiz-check { margin-top:10px; padding:8px 12px; border:1px solid rgba(56,189,248,.45); border-radius:8px; color:#e0f2fe; background:rgba(30,64,175,.35); cursor:pointer; }
        .bio-quiz-feedback { min-height:1.4em; margin:8px 0 0; font-weight:700; }
        @media(max-width:600px) { .bio-axis-card,.bio-section-card { padding:17px; } .bio-navtrail { align-items:flex-start; } }
    `;
    document.head.appendChild(style);
}

function mountBiochimieBranch() {
    injectBiochimieNavigationStyles();
    clearSimTimers();

    const explorer = document.getElementById("explorateur");
    const title = document.getElementById("exp-title");
    const video = document.getElementById("video-area");
    const axes = document.getElementById("axes-list");
    const detailTitle = document.getElementById("detail-title");
    const summary = document.getElementById("axe-summary-section");
    const description = document.getElementById("exp-desc");
    const videoStage = video && video.closest(".video-stage");
    const contentPanel = axes && axes.closest(".content-panel");
    [description, videoStage, contentPanel, summary].forEach((el) => {
        if (el) el.style.display = "none";
    });
    if (video) {
        const player = video.querySelector("video");
        if (player) player.pause();
    }

    let hub = document.getElementById("biochimie-hub-screen");
    if (!hub) {
        hub = document.createElement("div");
        hub.id = "biochimie-hub-screen";
        title.parentElement.insertAdjacentElement("afterend", hub);
    }
    let sectionView = document.getElementById("biochimie-section-view");
    if (!sectionView) {
        sectionView = document.createElement("div");
        sectionView.id = "biochimie-section-view";
        hub.insertAdjacentElement("afterend", sectionView);
    }
    hub.style.display = "block";
    sectionView.style.display = "none";
    sectionView.innerHTML = "";

    const hideGlucidesCourse = () => {
        if (typeof window.hideBiochimieGlucides === "function") {
            window.hideBiochimieGlucides();
        }
    };
    const breadcrumb = (axis, section) => `
        <nav class="bio-navtrail" aria-label="Fil d’Ariane Biochimie">
            ${axis ? `<button type="button" data-bio-back="axes">Biochimie (5 axes)</button><span aria-hidden="true">›</span><button type="button" data-bio-back="sections">${axis.name}</button>` : `<span aria-current="page">Biochimie (5 axes)</span>`}
            ${section ? `<span aria-hidden="true">›</span><span aria-current="page">${section}</span>` : ""}
        </nav>`;

    const showAxes = () => {
        hideGlucidesCourse();
        sectionView.style.display = "none";
        sectionView.innerHTML = "";
        hub.style.display = "block";
        hub.innerHTML = `
            ${breadcrumb(null, null)}
            <h3>Choisissez un axe de Biochimie</h3>
            <p style="color:#cbd5e1;margin:0 0 18px;">Chaque axe rassemble son Cours, ses TD, ses Examens et son Quiz.</p>
            <div class="bio-axis-grid">${BIOCHIMIE_AXES.map((axis, index) => `
                <button type="button" class="bio-axis-card" data-bio-axis="${axis.id}">
                    <span class="bio-card-kicker">AXE ${String(index + 1).padStart(2, "0")}</span>
                    <h3>${axis.name}</h3><p>${axis.summary}</p>
                </button>`).join("")}</div>
            <button type="button" class="bio-nav-back" data-bio-back="disciplines" style="margin-top:18px;">← Retour aux disciplines</button>
        `;
        hub.querySelectorAll("[data-bio-axis]").forEach((card) => {
            card.addEventListener("click", () => showSections(card.dataset.bioAxis));
        });
        hub.querySelector('[data-bio-back="disciplines"]').addEventListener("click", closeExplorer);
    };

    const showQuiz = (axis) => axis.quiz.map((item, index) => {
        const groupName = `bioquiz-${axis.id}-${index}`;
        return `
            <section class="bio-quiz-question">
                <fieldset><legend>${index + 1}. ${item.question}</legend>
                    ${item.choices.map((choice, choiceIndex) => `
                        <label class="bio-quiz-option"><input type="radio" name="${groupName}" value="${choiceIndex}"><span>${choice}</span></label>
                    `).join("")}
                </fieldset>
                <button type="button" class="bio-quiz-check" data-bio-quiz="${index}">Vérifier</button>
                <p class="bio-quiz-feedback" id="${groupName}-feedback" aria-live="polite"></p>
            </section>`;
    }).join("");

    const showSections = (axisId) => {
        const axis = BIOCHIMIE_AXES.find((item) => item.id === axisId);
        if (!axis) return;
        hideGlucidesCourse();
        sectionView.style.display = "none";
        sectionView.innerHTML = "";
        hub.style.display = "block";
        hub.innerHTML = `
            ${breadcrumb(axis, null)}
            <h3>${axis.name} — choisissez une sous-section</h3>
            <p style="color:#cbd5e1;margin:0 0 18px;">Accédez aux ressources dédiées à cet axe.</p>
            <div class="bio-section-grid">
                ${[["cours", "Cours", "Notions, schémas et rappels structurés."], ["td", "TD", "Exercices d’application et corrigés."], ["examens", "Examens", "Sujets de révision avec éléments de correction."], ["quiz", "Quiz", "Questions interactives pour s’autoévaluer."]].map(([id, label, description], index) => `
                    <button type="button" class="bio-section-card" data-bio-section="${id}">
                        <span class="bio-card-kicker">SECTION ${String(index + 1).padStart(2, "0")}</span>
                        <h3>${label}</h3><p>${description}</p>
                    </button>`).join("")}
            </div>
            <button type="button" class="bio-nav-back" data-bio-back="axes" style="margin-top:18px;">← Retour à Biochimie (5 axes)</button>
        `;
        hub.querySelectorAll("[data-bio-section]").forEach((card) => {
            card.addEventListener("click", () => showSection(axis, card.dataset.bioSection));
        });
        hub.querySelector('[data-bio-back="axes"]').addEventListener("click", showAxes);
    };

    const showSection = (axis, section) => {
        hideGlucidesCourse();
        hub.style.display = "none";
        sectionView.style.display = "block";
        const label = section === "td" ? "TD" : section === "examens" ? "Examens" : section === "quiz" ? "Quiz" : "Cours";
        let content = "";

        if (axis.id === "glucides" && section === "td") {
            const src = "td_glucides_svi_s3_100ex.html";
            content = `<h2>Travaux Dirigés — Glucides (100 Exercices Interactifs)</h2><p>La série d’exercices existante est conservée.</p><div class="bio-table-responsive"><iframe src="${src}" title="Travaux Dirigés — Glucides (100 Exercices Interactifs)" style="display:block;width:100%;height:880px;border:0;border-radius:12px;background:#f8fafc;" loading="lazy"></iframe></div><a href="${src}" target="_blank" rel="noopener">Ouvrir les TD en plein écran ↗</a>`;
        } else if (axis.id === "glucides" && section === "quiz") {
            const src = "quiz_glucides_svi_s3_100q.html";
            content = `<h2>Quiz — Biochimie Structurale : Les Glucides (100 Questions)</h2><p>Le quiz interactif existant est conservé.</p><div class="bio-table-responsive"><iframe src="${src}" title="Quiz — Biochimie Structurale : Les Glucides (100 Questions)" style="display:block;width:100%;height:880px;border:0;border-radius:12px;background:#f8fafc;" loading="lazy"></iframe></div><a href="${src}" target="_blank" rel="noopener">Ouvrir le quiz en plein écran ↗</a>`;
        } else if (section === "cours") {
            content = axis.course;
        } else if (section === "td") {
            content = axis.td || `<h2>TD — ${axis.name}</h2><p>Exercices corrigés dédiés à cet axe.</p>`;
        } else if (section === "examens") {
            content = axis.exams;
        } else {
            content = `<h2>Quiz interactif — ${axis.name}</h2><p>Sélectionnez une réponse pour chaque question, puis vérifiez-la.</p>${showQuiz(axis)}`;
        }

        sectionView.innerHTML = `
            <div class="bio-section-panel">
                ${breadcrumb(axis, label)}
                <button type="button" class="bio-nav-back" data-bio-back="sections" style="margin-bottom:16px;">← Retour aux sections de ${axis.name}</button>
                <div class="bio-course-content">${content}</div>
            </div>`;
        sectionView.querySelectorAll(".bio-svg-card").forEach((figure) => figure.classList.add("tex2jax_ignore"));
        sectionView.querySelector('[data-bio-back="axes"]').addEventListener("click", showAxes);
        sectionView.querySelectorAll('[data-bio-back="sections"]').forEach((button) => {
            button.addEventListener("click", () => showSections(axis.id));
        });

        if (axis.id === "glucides" && section === "cours") {
            const slot = sectionView.querySelector("#bio-glucides-course-slot");
            if (slot && typeof window.renderBiochimieGlucides === "function") {
                window.renderBiochimieGlucides(slot);
            }
        }
        sectionView.querySelectorAll("[data-bio-quiz]").forEach((button) => {
            button.addEventListener("click", () => {
                const questionIndex = Number(button.dataset.bioQuiz);
                const question = axis.quiz[questionIndex];
                const groupName = `bioquiz-${axis.id}-${questionIndex}`;
                const selected = sectionView.querySelector(`input[name="${groupName}"]:checked`);
                const feedback = sectionView.querySelector(`#${groupName}-feedback`);
                if (!selected) {
                    feedback.textContent = "Choisissez une réponse avant de vérifier.";
                    feedback.style.color = "#fbbf24";
                    return;
                }
                const correct = Number(selected.value) === question.answer;
                feedback.textContent = correct ? "Bonne réponse !" : `Réponse incorrecte. Réponse attendue : ${question.choices[question.answer]}.`;
                feedback.style.color = correct ? "#5eead4" : "#fca5a5";
            });
        });
        if (typeof window.typesetMathContent === "function") {
            window.typesetMathContent(sectionView);
        }
    };

    showAxes();
}

const grid = document.getElementById("branches-grid");
let currentBranch = null;

disciplinesData.forEach((branch) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
        <img src="${branch.image}" alt="${branch.title}" class="card-thumb">
        <div class="card-body">
            <h3>${branch.title}</h3>
            <p>${branch.shortDesc}</p>
        </div>
    `;
    card.onclick = () => openExplorer(branch);
    grid.appendChild(card);
});

function openExplorer(branch) {
    currentBranch = branch;
    document.getElementById("explorateur").classList.remove("hidden");
    document.getElementById("exp-title").innerText = branch.title;
    document.getElementById("exp-desc").innerText = branch.shortDesc;
    document.getElementById("axes-branch-name").innerText = branch.title;
    document.getElementById("video-caption").innerText = `Vidéo — ${branch.title}`;

    const videoArea = document.getElementById("video-area");
    if (branch.video) {
        videoArea.innerHTML = `<video src="${branch.video}" controls autoplay loop muted playsinline></video>`;
        const vid = videoArea.querySelector("video");
        if (vid) {
            vid.muted = true;
            vid.volume = 0;
            vid.loop = true;
            vid.onended = () => {
                vid.currentTime = 0;
                vid.play().catch(() => {});
            };
        }
    } else {
        videoArea.innerHTML = `<div class="no-video-msg">Aucune vidéo associée à cette branche pour le moment.</div>`;
    }

    const axesList = document.getElementById("axes-list");
    axesList.innerHTML = "";

    branch.axes.forEach((axe, index) => {
        const btn = document.createElement("button");
        btn.className = "axe-btn";
        btn.innerText = axe.title;
        btn.onclick = () => selectAxe(index, btn);
        axesList.appendChild(btn);
    });

    if (branch.id === "biochimie") {
        mountBiochimieBranch();
        return;
    }

    if (branch.axes.length > 0 && axesList.firstChild) {
        selectAxe(0, axesList.firstChild);
    }
const explorerEl = document.getElementById("explorateur");
  let atomHub = document.getElementById("atomistique-hub-screen");
  let atomSectionView = document.getElementById("atomistique-section-view");

  const expTitleEl = document.getElementById("exp-title");
  const expDescEl = document.getElementById("exp-desc");
  const axesListEl = document.getElementById("axes-list");
  const detailTitleEl = document.getElementById("detail-title");
  const summarySectionEl = document.getElementById("axe-summary-section");

  // نجمع العناصر الداخلية فقط لتفادي إخفاء #explorateur نفسه
  const atomCourseTargets = [
    expDescEl,
    videoArea,
    axesListEl,
    detailTitleEl,
    summarySectionEl,
    videoArea && videoArea.parentElement,
    axesListEl && axesListEl.parentElement,
    detailTitleEl && detailTitleEl.parentElement,
    videoArea && videoArea.closest(".grid, .row, .columns, .content-grid, .explorer-grid, .course-layout"),
    axesListEl && axesListEl.closest(".grid, .row, .columns, .content-grid, .explorer-grid, .course-layout")
  ].filter((el, i, arr) => {
    if (!el || el === explorerEl || arr.indexOf(el) !== i) return false;
    // لا نُخفي عنصراً إذا كان يحتوي على عنوان الفرع أو بطاقاتنا الجديدة
    if (expTitleEl && el.contains(expTitleEl)) return false;
    return true;
  });

  const setAtomCourseVisible = (show) => {
    atomCourseTargets.forEach((el) => {
      el.style.display = show ? "" : "none";
    });
  };

  if (branch.id === "atomistique") {
    if (!atomHub && explorerEl) {
      atomHub = document.createElement("div");
      atomHub.id = "atomistique-hub-screen";
      atomHub.style.cssText = "max-width:1140px;margin:24px auto 32px;text-align:center;color:#f8fafc;";
      if (expTitleEl && expTitleEl.parentElement) {
        expTitleEl.parentElement.insertAdjacentElement("afterend", atomHub);
      } else {
        explorerEl.prepend(atomHub);
      }
    }

    if (!atomSectionView && atomHub) {
      atomSectionView = document.createElement("div");
      atomSectionView.id = "atomistique-section-view";
      atomSectionView.style.cssText = "display:none;max-width:1140px;margin:20px auto 32px;padding:24px;border-radius:16px;background:rgba(15,23,42,0.9);border:1px solid rgba(96,165,250,0.3);color:#f8fafc;text-align:left;";
      atomHub.insertAdjacentElement("afterend", atomSectionView);
    }

    const showFourCardsScreen = () => {
      if (atomSectionView) atomSectionView.style.display = "none";
      setAtomCourseVisible(false);
      if (!atomHub) return;
      atomHub.style.display = "block";
      atomHub.innerHTML = `
        <div style="font-size:1.5rem;font-weight:700;margin-bottom:8px;">Atomistique et liaison chimique</div>
        <div style="color:#cbd5e1;margin-bottom:24px;">Choisissez la section souhaitée :</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px;">
          <div class="atom-card-item" data-sec="cours" style="cursor:pointer;padding:26px 20px;border-radius:16px;background:linear-gradient(180deg,rgba(30,58,138,0.48),rgba(15,23,42,0.9));border:1px solid rgba(96,165,250,0.35);">
            <div style="font-size:11px;letter-spacing:1.5px;color:#60a5fa;font-weight:700;margin-bottom:10px;">SECTION 01</div>
            <div style="font-size:1.3rem;font-weight:700;margin-bottom:10px;">Cours</div>
            <div style="font-size:0.9rem;color:#cbd5e1;line-height:1.5;margin-bottom:16px;">Cours complets, chapitres, résumés et axes d'atomistique.</div>
            <div style="font-size:0.9rem;color:#93c5fd;font-weight:600;">Ouvrir le cours →</div>
          </div>

          <div class="atom-card-item" data-sec="td" style="cursor:pointer;padding:26px 20px;border-radius:16px;background:linear-gradient(180deg,rgba(30,58,138,0.48),rgba(15,23,42,0.9));border:1px solid rgba(96,165,250,0.35);">
            <div style="font-size:11px;letter-spacing:1.5px;color:#60a5fa;font-weight:700;margin-bottom:10px;">SECTION 02</div>
            <div style="font-size:1.3rem;font-weight:700;margin-bottom:10px;">Travaux Dirigés</div>
            <div style="font-size:0.9rem;color:#cbd5e1;line-height:1.5;margin-bottom:16px;">Séries de travaux dirigés et exercices d'application.</div>
            <div style="font-size:0.9rem;color:#93c5fd;font-weight:600;">Ouvrir les TD →</div>
          </div>

          <div class="atom-card-item" data-sec="examens" style="cursor:pointer;padding:26px 20px;border-radius:16px;background:linear-gradient(180deg,rgba(30,58,138,0.48),rgba(15,23,42,0.9));border:1px solid rgba(96,165,250,0.35);">
            <div style="font-size:11px;letter-spacing:1.5px;color:#60a5fa;font-weight:700;margin-bottom:10px;">SECTION 03</div>
            <div style="font-size:1.3rem;font-weight:700;margin-bottom:10px;">Examens</div>
            <div style="font-size:0.9rem;color:#cbd5e1;line-height:1.5;margin-bottom:16px;">Examens et corrigés pour préparer l'évaluation.</div>
            <div style="font-size:0.9rem;color:#93c5fd;font-weight:600;">Ouvrir les examens →</div>
          </div>

          <div class="atom-card-item" data-sec="quiz" style="cursor:pointer;padding:26px 20px;border-radius:16px;background:linear-gradient(180deg,rgba(30,58,138,0.48),rgba(15,23,42,0.9));border:1px solid rgba(96,165,250,0.35);">
            <div style="font-size:11px;letter-spacing:1.5px;color:#60a5fa;font-weight:700;margin-bottom:10px;">SECTION 04</div>
            <div style="font-size:1.3rem;font-weight:700;margin-bottom:10px;">Quiz</div>
            <div style="font-size:0.9rem;color:#cbd5e1;line-height:1.5;margin-bottom:16px;">Quiz interactifs pour tester vos connaissances.</div>
            <div style="font-size:0.9rem;color:#93c5fd;font-weight:600;">Ouvrir le quiz →</div>
          </div>
        </div>
      `;

      atomHub.querySelectorAll(".atom-card-item").forEach((card) => {
        card.addEventListener("click", () => {
          const sec = card.getAttribute("data-sec");
          atomHub.style.display = "none";

          if (sec === "cours") {
            if (atomSectionView) atomSectionView.style.display = "none";
            setAtomCourseVisible(true);
            return;
          }
          setAtomCourseVisible(false);
          if (atomSectionView) {
            atomSectionView.style.display = "block";

            if (sec === "td" || sec === "quiz") {
              const isTd = sec === "td";
              const fileSrc = isTd ? "td-atomistique.html" : "quiz-atomistique.html";
              const frameTitle = isTd
                ? "TD Atomistique et Liaisons Chimiques BCG-S1"
                : "Quiz Atomistique et Liaison Chimique (100 Questions)";

              atomSectionView.innerHTML = `
                <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px;">
                  <button type="button" id="atom-back-sections" style="cursor:pointer;padding:8px 14px;border-radius:10px;border:1px solid rgba(148,163,184,0.35);background:rgba(30,41,59,0.9);color:#f8fafc;">← Retour aux sections (Cours / TD / Examens / Quiz)</button>
                  <a href="${fileSrc}" target="_blank" rel="noopener" style="font-size:0.85rem;color:#93c5fd;text-decoration:none;padding:8px 12px;border-radius:10px;border:1px solid rgba(96,165,250,0.35);background:rgba(30,58,138,0.35);">Ouvrir en plein écran ↗</a>
                </div>
                <iframe
                  src="${fileSrc}"
                  title="${frameTitle}"
                  style="width:100%;height:960px;border:0;border-radius:14px;background:#f8fafc;"
                  loading="lazy"
                ></iframe>
              `;
            } else {
              const titles = {
                examens: "Examens — Atomistique et liaison chimique"
              };
              const descs = {
                examens: "Sujets d'examens et corrigés d'atomistique et liaison chimique."
              };
              atomSectionView.innerHTML = `
                <button type="button" id="atom-back-sections" style="cursor:pointer;margin-bottom:18px;padding:8px 14px;border-radius:10px;border:1px solid rgba(148,163,184,0.35);background:rgba(30,41,59,0.9);color:#f8fafc;">← Retour aux sections (Cours / TD / Examens / Quiz)</button>
                <h3 style="margin:0 0 10px;">${titles[sec] || "Section"}</h3>
                <p style="margin:0;color:#cbd5e1;line-height:1.6;">${descs[sec] || ""}</p>
              `;
            }

            document.getElementById("atom-back-sections")?.addEventListener("click", showFourCardsScreen);
          }
        });
      });
    };

    // يبدأ دائماً بشاشة البطاقات الأربع فقط
    showFourCardsScreen();
  } else {
    if (atomHub) atomHub.style.display = "none";
    if (atomSectionView) atomSectionView.style.display = "none";
    setAtomCourseVisible(true);
 }

 if (branch && branch.id === "microbiologie") {
    const expEl = document.getElementById("explorateur");
    const titleEl = document.getElementById("exp-title");
    const vidEl = typeof videoArea !== "undefined" ? videoArea : document.getElementById("video-area");
    const axesEl = document.getElementById("axes-list");
    const detailTitleEl = document.getElementById("detail-title");
    const summaryEl = document.getElementById("axe-summary-section");
    const descEl = document.getElementById("exp-desc");

    let hubEl = document.getElementById("microbiologie-hub-screen");
    if (!hubEl && expEl) {
      hubEl = document.createElement("div");
      hubEl.id = "microbiologie-hub-screen";
      hubEl.style.cssText = "max-width:1140px;margin:24px auto 32px;text-align:center;color:#f8fafc;";
      if (titleEl && titleEl.parentElement) {
        titleEl.parentElement.insertAdjacentElement("afterend", hubEl);
      } else {
        expEl.prepend(hubEl);
      }
    }

    let secViewEl = document.getElementById("microbiologie-section-view");
    if (!secViewEl && hubEl) {
      secViewEl = document.createElement("div");
      secViewEl.id = "microbiologie-section-view";
      secViewEl.style.cssText = "display:none;max-width:1140px;margin:20px auto 32px;padding:24px;border-radius:16px;background:rgba(15,23,42,0.9);border:1px solid rgba(96,165,250,0.3);color:#f8fafc;text-align:left;";
      hubEl.insertAdjacentElement("afterend", secViewEl);
    }

    const targetsToToggle = [
      descEl,
      vidEl,
      axesEl,
      detailTitleEl,
      summaryEl,
      vidEl && vidEl.parentElement,
      axesEl && axesEl.parentElement,
      detailTitleEl && detailTitleEl.parentElement
    ].filter((el, i, arr) => el && el !== expEl && arr.indexOf(el) === i && (!titleEl || !el.contains(titleEl)));

    const setMicroCourseVisible = (show) => {
      targetsToToggle.forEach((el) => {
        el.style.display = show ? "" : "none";
      });
      if (summaryEl) {
        summaryEl.style.display = show ? "block" : "none";
      }
    };

    const showMicroHub = () => {
      if (secViewEl) secViewEl.style.display = "none";
      setMicroCourseVisible(false);
      if (!hubEl) return;
      hubEl.style.display = "block";
      hubEl.innerHTML = `
        <div style="font-size:1.5rem;font-weight:700;margin-bottom:8px;">Microbiologie</div>
        <div style="color:#cbd5e1;margin-bottom:24px;">Choisissez la section souhaitée :</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px;">
          <div class="micro-hub-card" data-sec="cours" style="cursor:pointer;padding:26px 20px;border-radius:16px;background:linear-gradient(180deg,rgba(30,58,138,0.48),rgba(15,23,42,0.9));border:1px solid rgba(96,165,250,0.35);">
            <div style="font-size:11px;letter-spacing:1.5px;color:#60a5fa;font-weight:700;margin-bottom:10px;">SECTION 01</div>
            <div style="font-size:1.3rem;font-weight:700;margin-bottom:10px;">Cours</div>
            <div style="font-size:0.9rem;color:#cbd5e1;line-height:1.5;margin-bottom:16px;">Cours complets, chapitres, résumés et axes de microbiologie.</div>
            <div style="font-size:0.9rem;color:#93c5fd;font-weight:600;">Ouvrir le cours →</div>
          </div>

          <div class="micro-hub-card" data-sec="td" style="cursor:pointer;padding:26px 20px;border-radius:16px;background:linear-gradient(180deg,rgba(30,58,138,0.48),rgba(15,23,42,0.9));border:1px solid rgba(96,165,250,0.35);">
            <div style="font-size:11px;letter-spacing:1.5px;color:#60a5fa;font-weight:700;margin-bottom:10px;">SECTION 02</div>
            <div style="font-size:1.3rem;font-weight:700;margin-bottom:10px;">Travaux Dirigés</div>
            <div style="font-size:0.9rem;color:#cbd5e1;line-height:1.5;margin-bottom:16px;">Séries de travaux dirigés et exercices d'application.</div>
            <div style="font-size:0.9rem;color:#93c5fd;font-weight:600;">Ouvrir les TD →</div>
          </div>

          <div class="micro-hub-card" data-sec="examens" style="cursor:pointer;padding:26px 20px;border-radius:16px;background:linear-gradient(180deg,rgba(30,58,138,0.48),rgba(15,23,42,0.9));border:1px solid rgba(96,165,250,0.35);">
            <div style="font-size:11px;letter-spacing:1.5px;color:#60a5fa;font-weight:700;margin-bottom:10px;">SECTION 03</div>
            <div style="font-size:1.3rem;font-weight:700;margin-bottom:10px;">Examens</div>
            <div style="font-size:0.9rem;color:#cbd5e1;line-height:1.5;margin-bottom:16px;">Examens et corrigés pour préparer l'évaluation.</div>
            <div style="font-size:0.9rem;color:#93c5fd;font-weight:600;">Ouvrir les examens →</div>
          </div>

          <div class="micro-hub-card" data-sec="quiz" style="cursor:pointer;padding:26px 20px;border-radius:16px;background:linear-gradient(180deg,rgba(30,58,138,0.48),rgba(15,23,42,0.9));border:1px solid rgba(96,165,250,0.35);">
            <div style="font-size:11px;letter-spacing:1.5px;color:#60a5fa;font-weight:700;margin-bottom:10px;">SECTION 04</div>
            <div style="font-size:1.3rem;font-weight:700;margin-bottom:10px;">Quiz</div>
            <div style="font-size:0.9rem;color:#cbd5e1;line-height:1.5;margin-bottom:16px;">Quiz interactifs pour tester vos connaissances.</div>
            <div style="font-size:0.9rem;color:#93c5fd;font-weight:600;">Ouvrir le quiz →</div>
          </div>
        </div>
      `;

      hubEl.querySelectorAll(".micro-hub-card").forEach((card) => {
        card.addEventListener("click", () => {
          const sec = card.getAttribute("data-sec");
          hubEl.style.display = "none";

          if (sec === "cours") {
            if (secViewEl) secViewEl.style.display = "none";
            setMicroCourseVisible(true);
            return;
          }

          setMicroCourseVisible(false);
         if (secViewEl) {
            const frames = {
              td: {
                title: "Travaux Dirigés — Microbiologie Générale (100 Questions)",
                src: "td_microbiologie_svi_s3_100q.html"
              },
              examens: {
                title: "Examens — Microbiologie",
                desc: "Sujets d'examens et corrigés de microbiologie."
              },
              quiz: {
                title: "Quiz — Microbiologie Générale (100 Questions)",
                src: "quiz_microbiologie_svi_s3_100q.html"
              }
            };
            const cfg = frames[sec] || { title: "Microbiologie", desc: "" };
            secViewEl.style.display = "block";

            if (cfg.src) {
              secViewEl.innerHTML = `
                <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px;">
                  <button type="button" id="micro-back-sections" style="cursor:pointer;padding:8px 14px;border-radius:10px;border:1px solid rgba(148,163,184,0.35);background:rgba(30,41,59,0.9);color:#f8fafc;">← Retour aux sections (Cours / TD / Examens / Quiz)</button>
                  <a href="${cfg.src}" target="_blank" rel="noopener" style="padding:8px 14px;border-radius:10px;border:1px solid rgba(96,165,250,0.45);background:rgba(30,58,138,0.5);color:#93c5fd;text-decoration:none;font-size:0.9rem;font-weight:600;">Ouvrir en plein écran ↗</a>
                </div>
                <h3 style="margin:0 0 14px;">${cfg.title}</h3>
                <iframe src="${cfg.src}" title="${cfg.title}" style="width:100%;height:880px;border:1px solid rgba(148,163,184,0.25);border-radius:14px;background:#f1f5f9;" loading="lazy"></iframe>
              `;
            } else {
              secViewEl.innerHTML = `
                <button type="button" id="micro-back-sections" style="cursor:pointer;margin-bottom:18px;padding:8px 14px;border-radius:10px;border:1px solid rgba(148,163,184,0.35);background:rgba(30,41,59,0.9);color:#f8fafc;">← Retour aux sections (Cours / TD / Examens / Quiz)</button>
                <h3 style="margin:0 0 10px;">${cfg.title}</h3>
                <p style="margin:0;color:#cbd5e1;line-height:1.6;">${cfg.desc || ""}</p>
              `;
            }

            document.getElementById("micro-back-sections")?.addEventListener("click", showMicroHub);
          }
        });
      });
    };

    showMicroHub();
  } else {
    const hubEl = document.getElementById("microbiologie-hub-screen");
    const secViewEl = document.getElementById("microbiologie-section-view");
    if (hubEl) hubEl.style.display = "none";
    if (secViewEl) secViewEl.style.display = "none";
  }
if (branch && branch.id === "biochimie") {
    const expEl = document.getElementById("explorateur");
    const titleEl = document.getElementById("exp-title");
    const vidEl = typeof videoArea !== "undefined" ? videoArea : document.getElementById("video-area");
    const axesEl = document.getElementById("axes-list");
    const detailTitleEl = document.getElementById("detail-title");
    const summaryEl = document.getElementById("axe-summary-section");
    const descEl = document.getElementById("exp-desc");

    let hubEl = document.getElementById("biochimie-hub-screen");
    if (!hubEl && expEl) {
      hubEl = document.createElement("div");
      hubEl.id = "biochimie-hub-screen";
      hubEl.style.cssText = "max-width:1140px;margin:24px auto 32px;text-align:center;color:#f8fafc;";
      if (titleEl && titleEl.parentElement) {
        titleEl.parentElement.insertAdjacentElement("afterend", hubEl);
      } else {
        expEl.prepend(hubEl);
      }
    }

    let secViewEl = document.getElementById("biochimie-section-view");
    if (!secViewEl && hubEl) {
      secViewEl = document.createElement("div");
      secViewEl.id = "biochimie-section-view";
      secViewEl.style.cssText = "display:none;max-width:1140px;margin:20px auto 32px;padding:24px;border-radius:16px;background:rgba(15,23,42,0.9);border:1px solid rgba(96,165,250,0.3);color:#f8fafc;text-align:left;";
      hubEl.insertAdjacentElement("afterend", secViewEl);
    }

    const targetsToToggle = [
      descEl,
      vidEl,
      axesEl,
      detailTitleEl,
      summaryEl,
      vidEl && vidEl.parentElement,
      axesEl && axesEl.parentElement,
      detailTitleEl && detailTitleEl.parentElement
    ].filter((el, i, arr) => el && el !== expEl && arr.indexOf(el) === i && (!titleEl || !el.contains(titleEl)));

    const setBioCourseVisible = (show) => {
      targetsToToggle.forEach((el) => {
        el.style.display = show ? "" : "none";
      });
      if (summaryEl) {
        summaryEl.style.display = show ? "block" : "none";
      }
      if (show && typeof window.mountBiochimieGlucides === "function") {
        window.mountBiochimieGlucides();
      }
    };

    const showBioHub = () => {
      if (secViewEl) secViewEl.style.display = "none";
      setBioCourseVisible(false);
      if (!hubEl) return;
      hubEl.style.display = "block";
      hubEl.innerHTML = `
        <div style="font-size:1.5rem;font-weight:700;margin-bottom:8px;">Biochimie</div>
        <div style="color:#cbd5e1;margin-bottom:24px;">Choisissez la section souhaitée :</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px;">
          <div class="bio-hub-card" data-sec="cours" style="cursor:pointer;padding:26px 20px;border-radius:16px;background:linear-gradient(180deg,rgba(30,58,138,0.48),rgba(15,23,42,0.9));border:1px solid rgba(96,165,250,0.35);">
            <div style="font-size:11px;letter-spacing:1.5px;color:#60a5fa;font-weight:700;margin-bottom:10px;">SECTION 01</div>
            <div style="font-size:1.3rem;font-weight:700;margin-bottom:10px;">Cours</div>
            <div style="font-size:0.9rem;color:#cbd5e1;line-height:1.5;margin-bottom:16px;">Cours complets, chapitres, résumés et axes de biochimie.</div>
            <div style="font-size:0.9rem;color:#93c5fd;font-weight:600;">Ouvrir le cours →</div>
          </div>

          <div class="bio-hub-card" data-sec="td" style="cursor:pointer;padding:26px 20px;border-radius:16px;background:linear-gradient(180deg,rgba(30,58,138,0.48),rgba(15,23,42,0.9));border:1px solid rgba(96,165,250,0.35);">
            <div style="font-size:11px;letter-spacing:1.5px;color:#60a5fa;font-weight:700;margin-bottom:10px;">SECTION 02</div>
            <div style="font-size:1.3rem;font-weight:700;margin-bottom:10px;">Travaux Dirigés</div>
            <div style="font-size:0.9rem;color:#cbd5e1;line-height:1.5;margin-bottom:16px;">Séries de travaux dirigés et exercices d'application.</div>
            <div style="font-size:0.9rem;color:#93c5fd;font-weight:600;">Ouvrir les TD →</div>
          </div>

          <div class="bio-hub-card" data-sec="examens" style="cursor:pointer;padding:26px 20px;border-radius:16px;background:linear-gradient(180deg,rgba(30,58,138,0.48),rgba(15,23,42,0.9));border:1px solid rgba(96,165,250,0.35);">
            <div style="font-size:11px;letter-spacing:1.5px;color:#60a5fa;font-weight:700;margin-bottom:10px;">SECTION 03</div>
            <div style="font-size:1.3rem;font-weight:700;margin-bottom:10px;">Examens</div>
            <div style="font-size:0.9rem;color:#cbd5e1;line-height:1.5;margin-bottom:16px;">Examens et corrigés pour préparer l'évaluation.</div>
            <div style="font-size:0.9rem;color:#93c5fd;font-weight:600;">Ouvrir les examens →</div>
          </div>

          <div class="bio-hub-card" data-sec="quiz" style="cursor:pointer;padding:26px 20px;border-radius:16px;background:linear-gradient(180deg,rgba(30,58,138,0.48),rgba(15,23,42,0.9));border:1px solid rgba(96,165,250,0.35);">
            <div style="font-size:11px;letter-spacing:1.5px;color:#60a5fa;font-weight:700;margin-bottom:10px;">SECTION 04</div>
            <div style="font-size:1.3rem;font-weight:700;margin-bottom:10px;">Quiz</div>
            <div style="font-size:0.9rem;color:#cbd5e1;line-height:1.5;margin-bottom:16px;">Quiz interactifs pour tester vos connaissances.</div>
            <div style="font-size:0.9rem;color:#93c5fd;font-weight:600;">Ouvrir le quiz →</div>
          </div>
        </div>
      `;

      hubEl.querySelectorAll(".bio-hub-card").forEach((card) => {
        card.addEventListener("click", () => {
          const sec = card.getAttribute("data-sec");
          hubEl.style.display = "none";

          if (secViewEl) {
            const frames = {
              td: {
                title: "Travaux Dirigés — Glucides (100 Exercices Interactifs)",
                src: "td_glucides_svi_s3_100ex.html"
              },
              examens: {
                title: "Examens — Biochimie",
                desc: "Sujets d'examens et corrigés de biochimie."
              },
              quiz: {
                title: "Quiz — Biochimie Structurale : Les Glucides (100 Questions)",
                src: "quiz_glucides_svi_s3_100q.html"
              }
            };
            const cfg = frames[sec] || { title: "Biochimie", desc: "" };
            secViewEl.style.display = "block";

            if (cfg.src) {
              secViewEl.innerHTML = `
                <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px;">
                  <button type="button" id="bio-back-sections" style="cursor:pointer;padding:8px 14px;border-radius:10px;border:1px solid rgba(148,163,184,0.35);background:rgba(30,41,59,0.9);color:#f8fafc;">← Retour aux sections (Cours / TD / Examens / Quiz)</button>
                  <a href="${cfg.src}" target="_blank" rel="noopener" style="padding:8px 14px;border-radius:10px;border:1px solid rgba(96,165,250,0.45);background:rgba(30,58,138,0.5);color:#93c5fd;text-decoration:none;font-size:0.9rem;font-weight:600;">Ouvrir en plein écran ↗</a>
                </div>
                <h3 style="margin:0 0 14px;">${cfg.title}</h3>
                <iframe src="${cfg.src}" title="${cfg.title}" style="width:100%;height:880px;border:1px solid rgba(148,163,184,0.25);border-radius:14px;background:#f8fafc;" loading="lazy"></iframe>
              `;
            } else {
              secViewEl.innerHTML = `
                <button type="button" id="bio-back-sections" style="cursor:pointer;margin-bottom:18px;padding:8px 14px;border-radius:10px;border:1px solid rgba(148,163,184,0.35);background:rgba(30,41,59,0.9);color:#f8fafc;">← Retour aux sections (Cours / TD / Examens / Quiz)</button>
                <h3 style="margin:0 0 10px;">${cfg.title}</h3>
                <p style="margin:0;color:#cbd5e1;line-height:1.6;">${cfg.desc || ""}</p>
              `;
            }

            document.getElementById("bio-back-sections")?.addEventListener("click", showBioHub);
          }
        });
      });
    };

    showBioHub();
    setTimeout(() => {
      if (hubEl && hubEl.style.display !== "none") {
        setBioCourseVisible(false);
      }
    }, 0);
  } else {
    const hubEl = document.getElementById("biochimie-hub-screen");
    const secViewEl = document.getElementById("biochimie-section-view");
    if (hubEl) hubEl.style.display = "none";
    if (secViewEl) secViewEl.style.display = "none";
  }
}

function selectAxe(index, btnElement) {
    if (!currentBranch || !currentBranch.axes[index]) return;

    document.querySelectorAll(".axe-btn").forEach((b) => b.classList.remove("active"));
    if (btnElement) btnElement.classList.add("active");

    const axe = currentBranch.axes[index];
    document.getElementById("breadcrumb").innerText = `${currentBranch.title} > Axe ${index + 1}`;
    document.getElementById("detail-title").innerText = axe.title;
    document.getElementById("detail-body").innerHTML = `<p>${axe.summary}</p>`;

    const summarySection = document.getElementById("axe-summary-section");
    if (summarySection) {
        summarySection.innerHTML = `
            <h3>Résumé complet : ${axe.title}</h3>
            ${axe.content || `<p>${axe.summary}</p>`}
            <div id="sim-container"></div>
        `;
        mountSimulator(axe.sim, document.getElementById("sim-container"));
    }
}

function clearSimTimers() {
    clearInterval(window._bInt);
    clearInterval(window._atomAnim);
    clearInterval(window._anySimTimer);
}

function mountSimulator(simType, container) {
    console.log("SIM_TYPE =>", simType);
    clearSimTimers();
    if (!simType || !container) return;

    // SIMULATEURS BIOLOGIE CELLULAIRE (CHAPITRES I À V)
    if (simType === "cell_microscopy_prok_euk") {
        container.innerHTML = `
            <div class="sim-box">
                <h4>Simulateur : Échelle d'Imagerie &amp; Procaryotes vs Eucaryotes</h4>
                <div class="sim-controls" id="cmBtns"></div>
                <canvas id="cmCvs" width="720" height="225" style="width:100%;max-width:720px;background:#050912;border-radius:10px;border:1px solid rgba(255,255,255,0.1);"></canvas>
                <p id="cmOut" style="margin-top:8px;color:#00f2fe;font-weight:600;"></p>
            </div>`;
        const modes = [
            { lbl: "Échelle de Résolution", draw: (ctx, t) => {
                ctx.fillStyle = "#94a3b8"; ctx.font = "bold 13px sans-serif";
                ctx.fillText("0,2 nm (MET)", 50, 55);
                ctx.fillText("200 nm (Optique)", 270, 55);
                ctx.fillText("0,1 mm (Œil nu)", 520, 55);
                ctx.fillStyle = "#38bdf8"; ctx.fillRect(50, 72, 340, 14);
                ctx.fillStyle = "#10b981"; ctx.fillRect(270, 96, 360, 14);
                const px = 50 + ((t * 95) % 580);
                ctx.beginPath(); ctx.arc(px, 145, 8, 0, Math.PI * 2); ctx.fillStyle = "#f59e0b"; ctx.fill();
                ctx.fillStyle = "#fff"; ctx.fillText("Balayage des échelles : atome/protéine → virus → bactérie → cellule eucaryote", 50, 185);
            }, info: "Microscopie optique ≈ 0,2 µm (200 nm) ; MET ≈ 0,2 nm ; MEB = relief 3D ; Fluorescence = fluorophores." },
            { lbl: "Procaryote (1–10 µm)", draw: (ctx) => {
                ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 3;
                ctx.strokeRect(110, 55, 240, 110);
                ctx.beginPath(); ctx.arc(210, 110, 26, 0, Math.PI * 2); ctx.strokeStyle = "#f43f5e"; ctx.stroke();
                ctx.fillStyle = "#fff"; ctx.font = "bold 15px sans-serif";
                ctx.fillText("Nucléoïde libre (pas d'enveloppe)", 385, 80);
                ctx.fillStyle = "#00f2fe"; ctx.fillText("Ribosomes 70S • Plasmide • Scissiparité", 385, 115);
            }, info: "Cellule procaryote (bactéries, archées) : 1 à 10 µm, sans noyau délimité ni organites membraneux, division par scissiparité." },
            { lbl: "Eucaryote (10–100 µm)", draw: (ctx) => {
                ctx.strokeStyle = "#10b981"; ctx.lineWidth = 3;
                ctx.beginPath(); ctx.ellipse(210, 110, 125, 62, 0, 0, Math.PI * 2); ctx.stroke();
                ctx.beginPath(); ctx.arc(175, 110, 28, 0, Math.PI * 2); ctx.fillStyle = "rgba(56,189,248,0.28)"; ctx.fill(); ctx.strokeStyle = "#38bdf8"; ctx.stroke();
                ctx.fillStyle = "#fff"; ctx.font = "bold 15px sans-serif";
                ctx.fillText("Vrai noyau + Nucléole + Compartiments", 365, 80);
                ctx.fillStyle = "#34d399"; ctx.fillText("Ribosomes 80S • Cytosquelette • Mitose/Méiose", 365, 115);
            }, info: "Cellule eucaryote : 10 à 100 µm, noyau avec nucléole, organites membraneux, cytosquelette, ribosomes 80S, mitose/méiose." }
        ];
        let cur = modes[0];
        const bar = document.getElementById("cmBtns");
        modes.forEach((m, i) => {
            const b = document.createElement("button");
            b.className = "sim-btn" + (i === 0 ? " active" : "");
            b.innerText = m.lbl;
            b.onclick = () => {
                document.querySelectorAll("#cmBtns .sim-btn").forEach((el) => el.classList.remove("active"));
                b.classList.add("active");
                cur = m;
                document.getElementById("cmOut").innerText = m.info;
            };
            bar.appendChild(b);
        });
        document.getElementById("cmOut").innerText = cur.info;
        let t = 0;
        window._anySimTimer = setInterval(() => {
            t += 0.04;
            const cvs = document.getElementById("cmCvs"); if (!cvs) return;
            const ctx = cvs.getContext("2d"); ctx.clearRect(0, 0, cvs.width, cvs.height);
            cur.draw(ctx, t);
        }, 35);
        return;
    }

    if (simType === "membrane_full_sim") {
        container.innerHTML = `
            <div class="sim-box">
                <h4>Simulateur : Mosaïque Fluide, Fluidité &amp; Transports Membranaires</h4>
                <div class="sim-controls" id="mbBtns"></div>
                <canvas id="mbCvs" width="720" height="225" style="width:100%;max-width:720px;background:#050912;border-radius:10px;border:1px solid rgba(255,255,255,0.1);"></canvas>
                <p id="mbOut" style="margin-top:8px;color:#00f2fe;font-weight:600;"></p>
            </div>`;
        const tabs = [
            { lbl: "Bicouche & Glycocalyx", draw: (ctx, t) => {
                for (let x = 50; x < 670; x += 26) {
                    const dy = Math.sin(t * 2 + x * 0.05) * 2;
                    ctx.beginPath(); ctx.arc(x, 85 + dy, 7, 0, Math.PI * 2); ctx.fillStyle = "#38bdf8"; ctx.fill();
                    ctx.strokeStyle = "#f59e0b"; ctx.beginPath(); ctx.moveTo(x, 92 + dy); ctx.lineTo(x, 118 + dy); ctx.stroke();
                    ctx.beginPath(); ctx.arc(x, 145 - dy, 7, 0, Math.PI * 2); ctx.fillStyle = "#38bdf8"; ctx.fill();
                    ctx.strokeStyle = "#f59e0b"; ctx.beginPath(); ctx.moveTo(x, 138 - dy); ctx.lineTo(x, 112 - dy); ctx.stroke();
                    if (x % 52 === 0) {
                        ctx.strokeStyle = "#10b981"; ctx.beginPath(); ctx.moveTo(x, 78 + dy); ctx.lineTo(x + 6, 62 + dy); ctx.stroke();
                    }
                }
                ctx.fillStyle = "#10b981"; ctx.font = "bold 13px sans-serif"; ctx.fillText("Glycocalyx (face externe uniquement — 7 à 8 nm)", 50, 38);
            }, info: "Épaisseur 7–8 nm ; glycolipides à 100% sur la face externe ; cholestérol (~25%) régule la fluidité et forme les lipid rafts." },
            { lbl: "Diffusion Simple vs Facilitée", draw: (ctx, t) => {
                ctx.strokeStyle = "#94a3b8"; ctx.beginPath(); ctx.moveTo(70, 175); ctx.lineTo(70, 40); ctx.lineTo(350, 175); ctx.moveTo(70, 175); ctx.lineTo(420, 175); ctx.stroke();
                ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(70, 175); ctx.lineTo(360, 50); ctx.stroke();
                ctx.strokeStyle = "#10b981"; ctx.beginPath(); ctx.moveTo(70, 175); ctx.quadraticCurveTo(170, 62, 390, 62); ctx.stroke();
                ctx.fillStyle = "#fff"; ctx.font = "bold 14px sans-serif";
                ctx.fillText("Bleu : Diffusion simple (linéaire)", 440, 85);
                ctx.fillStyle = "#34d399"; ctx.fillText("Vert : Diffusion facilitée (plateau Vmax)", 440, 115);
                const sx = 70 + ((t * 70) % 280);
                ctx.beginPath(); ctx.arc(sx, 175 - (sx - 70) * 0.42, 5, 0, Math.PI * 2); ctx.fillStyle = "#f59e0b"; ctx.fill();
            }, info: "Diffusion simple : linéaire sans saturation. Diffusion facilitée (perméase / canal) : spécifique et saturable à Vmax." },
            { lbl: "Osmose (Hypo / Iso / Hyper)", draw: (ctx, t) => {
                const pulse = Math.sin(t * 2) * 4;
                ctx.fillStyle = "#38bdf8"; ctx.font = "bold 14px sans-serif"; ctx.fillText("Hypotonique", 80, 55);
                ctx.beginPath(); ctx.arc(125, 115, 34 + pulse, 0, Math.PI * 2); ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5; ctx.stroke();
                ctx.fillStyle = "#10b981"; ctx.fillText("Isotonique", 310, 55);
                ctx.beginPath(); ctx.arc(350, 115, 28, 0, Math.PI * 2); ctx.strokeStyle = "#10b981"; ctx.stroke();
                ctx.fillStyle = "#f59e0b"; ctx.fillText("Hypertonique", 530, 55);
                ctx.beginPath(); ctx.arc(575, 115, 21 - pulse * 0.6, 0, Math.PI * 2); ctx.strokeStyle = "#f59e0b"; ctx.stroke();
            }, info: "Hypotonique : entrée d'eau (turgescence/hémolyse) ; Isotonique : équilibre ; Hypertonique : sortie d'eau (crénelure/plasmolyse)." },
            { lbl: "Pompe Na⁺/K⁺ & Vrac", draw: (ctx, t) => {
                ctx.fillStyle = "#00f2fe"; ctx.font = "bold 16px sans-serif";
                ctx.fillText("Pompe Na⁺/K⁺-ATPase (Primaire) : 3 Na⁺ sortent  |  2 K⁺ entrent (ATP → ADP + Pi)", 45, 75);
                ctx.fillStyle = "#f59e0b"; ctx.font = "bold 14px sans-serif";
                ctx.fillText("Uniport / Symport (Na⁺+Glc) / Antiport (Na⁺/H⁺)  •  Endocytose (Phago/Pino) & Exocytose", 45, 118);
                const x = 60 + ((t * 90) % 580);
                ctx.beginPath(); ctx.arc(x, 155, 7, 0, Math.PI * 2); ctx.fillStyle = "#34d399"; ctx.fill();
            }, info: "Transport actif primaire (3 Na+ out / 2 K+ in), secondaire (symport/antiport) et transport en vrac (phagocytose, pinocytose, exocytose)." }
        ];
        let cur = tabs[0];
        const bar = document.getElementById("mbBtns");
        tabs.forEach((tb, i) => {
            const b = document.createElement("button");
            b.className = "sim-btn" + (i === 0 ? " active" : "");
            b.innerText = tb.lbl;
            b.onclick = () => {
                document.querySelectorAll("#mbBtns .sim-btn").forEach((el) => el.classList.remove("active"));
                b.classList.add("active");
                cur = tb;
                document.getElementById("mbOut").innerText = tb.info;
            };
            bar.appendChild(b);
        });
        document.getElementById("mbOut").innerText = cur.info;
        let t = 0;
        window._anySimTimer = setInterval(() => {
            t += 0.04;
            const cvs = document.getElementById("mbCvs"); if (!cvs) return;
            const ctx = cvs.getContext("2d"); ctx.clearRect(0, 0, cvs.width, cvs.height);
            cur.draw(ctx, t);
        }, 35);
        return;
    }

    if (simType === "hyaloplasme_sim") {
        container.innerHTML = `
            <div class="sim-box">
                <h4>Simulateur : Hyaloplasme / Cytosol (54% Volume, 85% Eau)</h4>
                <div class="sim-controls" id="hyBtns"></div>
                <canvas id="hyCvs" width="720" height="215" style="width:100%;max-width:720px;background:#050912;border-radius:10px;border:1px solid rgba(255,255,255,0.1);"></canvas>
                <p id="hyOut" style="margin-top:8px;color:#00f2fe;font-weight:600;"></p>
            </div>`;
        const items = [
            { lbl: "Composition (85% H₂O)", txt: "54% du volume cellulaire ; 85% d'eau ; ions (Na+, K+, Ca2+), gaz (O2, CO2), métabolites, enzymes, ARN & ribosomes libres.", col: "#38bdf8" },
            { lbl: "Structures (Fibrillaire / Granulaire)", txt: "Fibrillaire (cytosquelette : 7, 10, 25 nm) ; Granulaire (glycogène, gouttelettes lipidiques) ; Globulaire.", col: "#10b981" },
            { lbl: "Métabolisme & Protéasome", txt: "Glycolyse, synthèse de certains acides gras, initiation de la traduction et dégradation protéique par le protéasome.", col: "#f59e0b" }
        ];
        let cur = items[0];
        const bar = document.getElementById("hyBtns");
        items.forEach((it, i) => {
            const b = document.createElement("button");
            b.className = "sim-btn" + (i === 0 ? " active" : "");
            b.innerText = it.lbl;
            b.onclick = () => {
                document.querySelectorAll("#hyBtns .sim-btn").forEach((el) => el.classList.remove("active"));
                b.classList.add("active");
                cur = it;
                document.getElementById("hyOut").innerText = it.txt;
            };
            bar.appendChild(b);
        });
        document.getElementById("hyOut").innerText = cur.txt;
        let t = 0;
        window._anySimTimer = setInterval(() => {
            t += 0.05;
            const cvs = document.getElementById("hyCvs"); if (!cvs) return;
            const ctx = cvs.getContext("2d"); ctx.clearRect(0, 0, cvs.width, cvs.height);
            for (let i = 0; i < 16; i++) {
                const x = 60 + i * 40 + Math.cos(t + i) * 6;
                const y = 105 + Math.sin(t * 1.4 + i) * 28;
                ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fillStyle = cur.col; ctx.fill();
            }
            ctx.fillStyle = "#fff"; ctx.font = "bold 16px sans-serif"; ctx.fillText(cur.lbl, 50, 50);
        }, 35);
        return;
    }

    if (simType === "nucleus_genetics_sim") {
        container.innerHTML = `
            <div class="sim-box">
                <h4>Simulateur : Noyau, Compaction Chromatinienne &amp; Flux Génétique</h4>
                <div class="sim-controls" id="ngBtns"></div>
                <canvas id="ngCvs" width="720" height="215" style="width:100%;max-width:720px;background:#050912;border-radius:10px;border:1px solid rgba(255,255,255,0.1);"></canvas>
                <p id="ngOut" style="margin-top:8px;color:#00f2fe;font-weight:600;"></p>
            </div>`;
        const steps = [
            { lbl: "Enveloppe, Lamina & Nucléole", info: "Double membrane (espace périnucléaire 20–50 nm), lamina (lamines A, B, C : 10–20 nm), pores nucléaires (import NLS / export ARN & 40S/60S), nucléole (ARNr 45S & 5S)." },
            { lbl: "Compaction (2 → 1400 nm)", info: "ADN (2 nm) → nucléosomes / collier de perles (11 nm : octamère H2A/H2B/H3/H4 + H1) → fibre 30 nm / boucles 300 nm → chromosome (1400 nm) ; euchromatine active vs hétérochromatine." },
            { lbl: "Réplication, Transcription & Traduction", info: "Réplication semi-conservatrice (hélicase, primase, Pol III continu/Okazaki, Pol I, ligase) ; transcription (5'→3', U remplace T) ; traduction (AUG → élongation → STOP UAA/UAG/UGA)." }
        ];
        let cur = steps[0];
        const bar = document.getElementById("ngBtns");
        steps.forEach((st, i) => {
            const b = document.createElement("button");
            b.className = "sim-btn" + (i === 0 ? " active" : "");
            b.innerText = st.lbl;
            b.onclick = () => {
                document.querySelectorAll("#ngBtns .sim-btn").forEach((el) => el.classList.remove("active"));
                b.classList.add("active");
                cur = st;
                document.getElementById("ngOut").innerText = st.info;
            };
            bar.appendChild(b);
        });
        document.getElementById("ngOut").innerText = cur.info;
        let t = 0;
        window._anySimTimer = setInterval(() => {
            t += 0.05;
            const cvs = document.getElementById("ngCvs"); if (!cvs) return;
            const ctx = cvs.getContext("2d"); ctx.clearRect(0, 0, cvs.width, cvs.height);
            ctx.fillStyle = "#00f2fe"; ctx.font = "bold 18px sans-serif"; ctx.fillText(cur.lbl, 45, 65);
            ctx.strokeStyle = "#34d399"; ctx.lineWidth = 2.5;
            ctx.beginPath();
            for (let x = 45; x < 660; x += 8) {
                const y = 125 + Math.sin(x * 0.04 + t * 2) * 22;
                x === 45 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
            }
            ctx.stroke();
        }, 35);
        return;
    }

    if (simType === "organelles_endomembrane_sim") {
        container.innerHTML = `
            <div class="sim-box">
                <h4>Simulateur : Mitochondrie, RER/REL, Golgi, Lysosomes &amp; Peroxysomes</h4>
                <div class="sim-controls" id="oeBtns"></div>
                <canvas id="oeCvs" width="720" height="215" style="width:100%;max-width:720px;background:#050912;border-radius:10px;border:1px solid rgba(255,255,255,0.1);"></canvas>
                <p id="oeOut" style="margin-top:8px;color:#00f2fe;font-weight:600;"></p>
            </div>`;
        const orgs = [
            { lbl: "Mitochondrie (36 ATP)", title: "5 compartiments • Crêtes • ADNmt • 36 ATP / glucose", sub: "Membrane externe (porines) | Espace IM (H+) | Membrane interne (cardiolipines, chaîne resp., ATP synthétase) | Matrice (Krebs)." },
            { lbl: "RER & REL", title: "RER (SRP, translocon, N-glycosylation Asn) | REL (lipides, stéroïdes, P450, Ca²⁺)", sub: "Dolichol-phosphate (14 sucres : 2 GlcNAc + 9 Man + 3 Glc) sur Asn ; REL : phosphatidylcholine, hormones stéroïdes, Ca2+." },
            { lbl: "Appareil de Golgi", title: "Face cis → Zone médiane → Face trans (maturation cisternale)", sub: "Glycosylation finale, sulfatation, tri/emballage, stockage (insuline) et synthèse de pectines/hémicelluloses végétales." },
            { lbl: "Lysosomes & Peroxysomes", title: "Lysosomes (pH 4,5–5,5, >60 hydrolases, M6P) | Peroxysomes (oxydases & catalases)", sub: "Lysosomes : H+-ATPases, hétérophagie/autophagie/crinophagie. Peroxysomes : H2O2 → H2O + O2, β-oxydation longues chaînes, plasmalogènes, 50% alcool." }
        ];
        let cur = orgs[0];
        const bar = document.getElementById("oeBtns");
        orgs.forEach((o, i) => {
            const b = document.createElement("button");
            b.className = "sim-btn" + (i === 0 ? " active" : "");
            b.innerText = o.lbl;
            b.onclick = () => {
                document.querySelectorAll("#oeBtns .sim-btn").forEach((el) => el.classList.remove("active"));
                b.classList.add("active");
                cur = o;
                document.getElementById("oeOut").innerText = o.sub;
            };
            bar.appendChild(b);
        });
        document.getElementById("oeOut").innerText = cur.sub;
        window._anySimTimer = setInterval(() => {
            const cvs = document.getElementById("oeCvs"); if (!cvs) return;
            const ctx = cvs.getContext("2d"); ctx.clearRect(0, 0, cvs.width, cvs.height);
            ctx.fillStyle = "#00f2fe"; ctx.font = "bold 18px sans-serif"; ctx.fillText(cur.title, 40, 82);
            ctx.fillStyle = "#e2e8f0"; ctx.font = "14px sans-serif"; ctx.fillText(cur.sub, 40, 125);
        }, 80);
        return;
    }

    if (simType === "cytoskeleton_sim") {
        container.innerHTML = `
            <div class="sim-box">
                <h4>Simulateur : Cytosquelette (25 nm / 7 nm / 10 nm)</h4>
                <div class="sim-controls" id="cyBtns"></div>
                <canvas id="cyCvs" width="720" height="215" style="width:100%;max-width:720px;background:#050912;border-radius:10px;border:1px solid rgba(255,255,255,0.1);"></canvas>
                <p id="cyOut" style="margin-top:8px;color:#00f2fe;font-weight:600;"></p>
            </div>`;
        const fil = [
            { lbl: "Microtubules (~25 nm)", d: "13 protofilaments (α/β-tubuline), polarité (+)/(-), instabilité dynamique (GTP), MAP, colchicine, fuseau/cils/transport.", col: "#38bdf8" },
            { lbl: "Actine (~7 nm)", d: "Actine G → double hélice actine F (ATP, Mg2+/Ca2+), fimbrine, α-actinine, filamine, sarcomère, cortex, microvillosités, motilité.", col: "#10b981" },
            { lbl: "Filaments Intermédiaires (~10 nm)", d: "Monomères → dimères → tétramères → 8 protofilaments ; très stables, sans polarité ; kératines, vimentine/desmine, neurofilaments, lamines A/B/C.", col: "#f59e0b" }
        ];
        let cur = fil[0];
        const bar = document.getElementById("cyBtns");
        fil.forEach((f, i) => {
            const b = document.createElement("button");
            b.className = "sim-btn" + (i === 0 ? " active" : "");
            b.innerText = f.lbl;
            b.onclick = () => {
                document.querySelectorAll("#cyBtns .sim-btn").forEach((el) => el.classList.remove("active"));
                b.classList.add("active");
                cur = f;
                document.getElementById("cyOut").innerText = f.d;
            };
            bar.appendChild(b);
        });
        document.getElementById("cyOut").innerText = cur.d;
        window._anySimTimer = setInterval(() => {
            const cvs = document.getElementById("cyCvs"); if (!cvs) return;
            const ctx = cvs.getContext("2d"); ctx.clearRect(0, 0, cvs.width, cvs.height);
            ctx.fillStyle = cur.col; ctx.font = "bold 20px sans-serif"; ctx.fillText(cur.lbl, 45, 75);
            ctx.fillStyle = "#e2e8f0"; ctx.font = "14px sans-serif"; ctx.fillText(cur.d, 45, 118);
        }, 80);
        return;
    }

    if (simType === "cell_cycle_mitosis_meiosis_sim") {
        container.innerHTML = `
            <div class="sim-box">
                <h4>Simulateur : Cycle Cellulaire, Mitose (2n→2n) &amp; Méiose (2n→n)</h4>
                <div class="sim-controls" id="ccBtns"></div>
                <canvas id="ccCvs" width="720" height="215" style="width:100%;max-width:720px;background:#050912;border-radius:10px;border:1px solid rgba(255,255,255,0.1);"></canvas>
                <p id="ccOut" style="margin-top:8px;color:#00f2fe;font-weight:600;"></p>
            </div>`;
        const ph = [
            { lbl: "Interphase (G1, S, G2)", t1: "G1 (croissance, ARN/protéines) → S (réplication ADN Q→2Q, histones, centrosome) → G2 (contrôle & préparation M)", t2: "Préparation complète de la cellule avant la phase M." },
            { lbl: "Mitose (2n → 2n)", t1: "Prophase → Prométaphase → Métaphase (plaque équatoriale) → Anaphase (chromatides sœurs) → Télophase + Cytocinèse", t2: "2 cellules filles diploïdes (2n) génétiquement identiques." },
            { lbl: "Méiose I & II (2n → n)", t1: "Méiose I réductionnelle (bivalents, brassage, séparation homologues) → Méiose II équationnelle (chromatides sœurs)", t2: "4 cellules filles / gamètes haploïdes (n) génétiquement différents." }
        ];
        let cur = ph[0];
        const bar = document.getElementById("ccBtns");
        ph.forEach((p, i) => {
            const b = document.createElement("button");
            b.className = "sim-btn" + (i === 0 ? " active" : "");
            b.innerText = p.lbl;
            b.onclick = () => {
                document.querySelectorAll("#ccBtns .sim-btn").forEach((el) => el.classList.remove("active"));
                b.classList.add("active");
                cur = p;
                document.getElementById("ccOut").innerText = p.t1 + " | " + p.t2;
            };
            bar.appendChild(b);
        });
        document.getElementById("ccOut").innerText = cur.t1 + " | " + cur.t2;
        window._anySimTimer = setInterval(() => {
            const cvs = document.getElementById("ccCvs"); if (!cvs) return;
            const ctx = cvs.getContext("2d"); ctx.clearRect(0, 0, cvs.width, cvs.height);
            ctx.fillStyle = "#00f2fe"; ctx.font = "bold 18px sans-serif"; ctx.fillText(cur.lbl, 45, 70);
            ctx.fillStyle = "#fff"; ctx.font = "14px sans-serif"; ctx.fillText(cur.t1, 45, 108);
            ctx.fillStyle = "#34d399"; ctx.fillText(cur.t2, 45, 142);
        }, 80);
        return;
    }

        // 1. SIMULATEUR SPECTRES D'ÉMISSION & D'ABSORPTION (BOHR / HYDROGÉNOÏDES)
    if (simType === "bohr") {
        container.innerHTML = `
            <div class="sim-box">
                <h4>Simulateur : Spectres d'Émission et d'Absorption de l'Atome d'Hydrogène (Bohr)</h4>
                <div class="sim-controls" id="bohrModeBar">
                    <button class="sim-btn active" id="modeEmitBtn" onclick="setBohrMode('emission')">Émission (n₂ → n₁, photon émis)</button>
                    <button class="sim-btn" id="modeAbsBtn" onclick="setBohrMode('absorption')">Absorption (n₁ → n₂, photon absorbé)</button>
                </div>
                <div class="sim-controls" id="bohrTransitionsBar"></div>
                <canvas id="bohrCvs" width="720" height="230" style="width:100%;max-width:720px;background:#050912;border-radius:10px;border:1px solid rgba(255,255,255,0.1);"></canvas>
                <p id="bohrOut" style="margin-top:8px;color:#00f2fe;font-weight:600;"></p>
            </div>`;

        window._bohrMode = "emission";
        const emitPresets = [
            { nStart: 2, nEnd: 1, name: "Lyman α (Émission 2→1 UV)", col: "#a855f7" },
            { nStart: 3, nEnd: 1, name: "Lyman β (Émission 3→1 UV)", col: "#9333ea" },
            { nStart: 3, nEnd: 2, name: "Balmer Hα (Émission 3→2 Visible)", col: "#ef4444" },
            { nStart: 4, nEnd: 2, name: "Balmer Hβ (Émission 4→2 Visible)", col: "#06b6d4" },
            { nStart: 5, nEnd: 2, name: "Balmer Hγ (Émission 5→2 Visible)", col: "#3b82f6" },
            { nStart: 4, nEnd: 3, name: "Paschen (Émission 4→3 IR)", col: "#10b981" }
        ];
        const absPresets = [
            { nStart: 1, nEnd: 2, name: "Absorption Lyman α (1→2 UV)", col: "#a855f7" },
            { nStart: 1, nEnd: 3, name: "Absorption Lyman β (1→3 UV)", col: "#9333ea" },
            { nStart: 2, nEnd: 3, name: "Absorption Balmer Hα (2→3 Visible)", col: "#ef4444" },
            { nStart: 2, nEnd: 4, name: "Absorption Balmer Hβ (2→4 Visible)", col: "#06b6d4" },
            { nStart: 2, nEnd: 5, name: "Absorption Balmer Hγ (2→5 Visible)", col: "#3b82f6" },
            { nStart: 3, nEnd: 4, name: "Absorption Paschen (3→4 IR)", col: "#10b981" }
        ];

        window.runBohr = (nStart, nEnd, name, col) => {
            window._bohrCur = { nStart, nEnd, name, col };
            document.querySelectorAll("#bohrTransitionsBar .sim-btn").forEach((b) => {
                b.classList.toggle("active", b.dataset.lbl === name);
            });
            const dE = Math.abs(13.6 * (1 / (nEnd * nEnd) - 1 / (nStart * nStart)));
            const lam = 1239.84 / dE;
            const sigma = 1e7 / lam;
            const actionTxt = window._bohrMode === "absorption"
                ? `Absorption d'un photon : n=${nStart} → n=${nEnd} (n_f > n_i)`
                : `Émission d'un photon : n=${nStart} → n=${nEnd} (n_f < n_i)`;
            document.getElementById("bohrOut").innerText =
                `${actionTxt} | ${name} | ΔE = ${dE.toFixed(3)} eV | λ = ${lam.toFixed(1)} nm | σ = ${sigma.toFixed(0)} cm⁻¹`;

            const cvs = document.getElementById("bohrCvs"), ctx = cvs.getContext("2d");
            let t = 0;
            clearInterval(window._bInt);
            window._bInt = setInterval(() => {
                t += 0.05;
                ctx.clearRect(0, 0, cvs.width, cvs.height);
                const cx = 130, cy = 115;
                for (let n = 1; n <= 6; n++) {
                    ctx.beginPath();
                    ctx.arc(cx, cy, n * 15, 0, Math.PI * 2);
                    ctx.strokeStyle = (n === nStart || n === nEnd) ? col : "rgba(148,163,184,0.28)";
                    ctx.lineWidth = (n === nStart || n === nEnd) ? 2.2 : 1;
                    ctx.stroke();
                }
                ctx.beginPath(); ctx.arc(cx, cy, 6, 0, Math.PI * 2); ctx.fillStyle = "#f59e0b"; ctx.fill();

                const cycle = (t * 0.45) % 1;
                const r = (nStart + (nEnd - nStart) * cycle) * 15;
                const ex = cx + r * Math.cos(t * 3.5), ey = cy + r * Math.sin(t * 3.5);
                ctx.beginPath(); ctx.arc(ex, ey, 5, 0, Math.PI * 2); ctx.fillStyle = "#00f2fe"; ctx.fill();

                const sx = 265, sy = 165, sw = 420, sh = 24;
                const isAbs = window._bohrMode === "absorption";
                ctx.fillStyle = isAbs ? "#e2e8f0" : "#0f172a";
                ctx.fillRect(sx, sy, sw, sh);
                ctx.strokeStyle = "rgba(255,255,255,0.2)"; ctx.strokeRect(sx, sy, sw, sh);

                const rays = [121.6, 410.2, 434.0, 486.1, 656.3, 1875];
                rays.forEach((_, idx) => {
                    const rx = sx + 25 + idx * 70;
                    const activeLine = Math.abs(lam - rays[_]) < 15;
                    ctx.fillStyle = isAbs ? (activeLine ? "#050912" : "rgba(148,163,184,0.45)") : col;
                    ctx.fillRect(rx, sy - (activeLine ? 8 : 2), activeLine ? 5 : 2, sh + (activeLine ? 16 : 4));
                });

                ctx.beginPath();
                for (let x = 0; x < 410; x++) {
                    const phase = isAbs ? (x * 0.14 + t * 12) : (x * 0.14 - t * 12);
                    const y = 90 + Math.sin(phase) * 16;
                    x === 0 ? ctx.moveTo(270 + x, y) : ctx.lineTo(270 + x, y);
                }
                ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke();
                ctx.fillStyle = col; ctx.font = "bold 13px sans-serif";
                ctx.fillText(
                    isAbs ? `Photon absorbé hν (n_i=${nStart} → n_f=${nEnd}) : ${name}` : `Photon émis hν (n_i=${nStart} → n_f=${nEnd}) : ${name}`,
                    272, 55
                );
            }, 30);
        };

        window.setBohrMode = (mode) => {
            window._bohrMode = mode;
            document.getElementById("modeEmitBtn").classList.toggle("active", mode === "emission");
            document.getElementById("modeAbsBtn").classList.toggle("active", mode === "absorption");
            const list = mode === "absorption" ? absPresets : emitPresets;
            const bar = document.getElementById("bohrTransitionsBar");
            bar.innerHTML = "";
            list.forEach((p, i) => {
                const b = document.createElement("button");
                b.className = "sim-btn" + (i === 2 ? " active" : "");
                b.dataset.lbl = p.name;
                b.innerText = p.name.split(" (")[0];
                b.onclick = () => window.runBohr(p.nStart, p.nEnd, p.name, p.col);
                bar.appendChild(b);
            });
            const def = list[2] || list[0];
            window.runBohr(def.nStart, def.nEnd, def.name, def.col);
        };

        window.setBohrMode("emission");
        return;
    }

    // 2. SIMULATEUR ORBITALES ATOMIQUES & NOMBRES QUANTIQUES (n, l, m, s)
    if (simType === "orbitals") {
        container.innerHTML = `
            <div class="sim-box">
                <h4>Simulateur : Orbitales Atomiques &amp; Nombres Quantiques (n, l, m, s)</h4>
                <div class="sim-controls" id="qnControls"></div>
                <canvas id="orbCvs" width="720" height="220" style="width:100%;max-width:720px;background:#050912;border-radius:10px;border:1px solid rgba(255,255,255,0.1);"></canvas>
                <div id="orbBoxes" class="orbital-boxes"></div>
                <p id="orbOut" style="margin-top:8px;color:#00f2fe;font-weight:600;"></p>
            </div>`;
        window._qn = { n: 2, l: 1, m: 0, s: "+1/2" };
        window.updQN = (k, v) => {
            window._qn[k] = v;
            if (window._qn.l >= window._qn.n) window._qn.l = window._qn.n - 1;
            if (Math.abs(window._qn.m) > window._qn.l) window._qn.m = 0;
            const { n, l, m, s } = window._qn;
            const letters = ["s", "p", "d", "f"];
            const sub = letters[l];
            const ms = [];
            for (let i = -l; i <= l; i++) ms.push(i);

            document.getElementById("qnControls").innerHTML = `
                <span>Couche n :</span>
                ${[1,2,3,4].map(x => `<button class="sim-btn ${x===n?'active':''}" onclick="updQN('n',${x})">n=${x}</button>`).join("")}
                <span style="margin-left:8px;">l :</span>
                ${[0,1,2,3].map(x => `<button class="sim-btn ${x===l?'active':''}" ${x>=n?'disabled':''} onclick="updQN('l',${x})">l=${x} (${letters[x]})</button>`).join("")}
                <span style="margin-left:8px;">m :</span>
                ${ms.map(x => `<button class="sim-btn ${x===m?'active':''}" onclick="updQN('m',${x})">m=${x>0?'+'+x:x}</button>`).join("")}
                <span style="margin-left:8px;">Spin s :</span>
                <button class="sim-btn active" onclick="updQN('s','${s==='+1/2'?'-1/2':'+1/2'}')">s = ${s} (${s==='+1/2'?'↑':'↓'})</button>
            `;

            const boxesHtml = ms.map((mv) => {
                const arrow = mv === m ? (s === "+1/2" ? "↑" : "↓") : "";
                return `<div class="q-box" style="${mv===m?'border-color:#00f2fe;box-shadow:0 0 8px rgba(0,242,254,0.35);':''}">${arrow || "·"}</div>`;
            }).join("");
            document.getElementById("orbBoxes").innerHTML = boxesHtml;

            document.getElementById("orbOut").innerText =
                `Orbitale ${n}${sub} | Quadruplet (${n}, ${l}, ${m}, ${s}) | Cases quantiques : ${2*l+1} | Nœuds totaux : ${n-1}`;

            const cvs = document.getElementById("orbCvs"), ctx = cvs.getContext("2d");
            ctx.clearRect(0, 0, cvs.width, cvs.height);
            const cx = 360, cy = 110;
            ctx.strokeStyle = "rgba(255,255,255,0.18)";
            ctx.beginPath(); ctx.moveTo(cx-150, cy); ctx.lineTo(cx+150, cy); ctx.moveTo(cx, cy-90); ctx.lineTo(cx, cy+90); ctx.stroke();

            if (l === 0) {
                ctx.beginPath(); ctx.arc(cx, cy, 34 + n * 10, 0, Math.PI * 2);
                ctx.fillStyle = "rgba(0,242,254,0.35)"; ctx.fill(); ctx.strokeStyle = "#00f2fe"; ctx.stroke();
                if (n > 1) {
                    ctx.beginPath(); ctx.arc(cx, cy, 24, 0, Math.PI * 2);
                    ctx.strokeStyle = "#f59e0b"; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
                }
            } else if (l === 1) {
                const ang = m === -1 ? 0 : m === 1 ? Math.PI / 4 : -Math.PI / 2;
                ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
                ctx.fillStyle = "rgba(0,242,254,0.55)"; ctx.beginPath(); ctx.ellipse(44, 0, 40, 19, 0, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = "rgba(244,63,94,0.55)"; ctx.beginPath(); ctx.ellipse(-44, 0, 40, 19, 0, 0, Math.PI * 2); ctx.fill();
                ctx.strokeStyle = "#f59e0b"; ctx.setLineDash([4, 4]);
                ctx.beginPath(); ctx.moveTo(0, -70); ctx.lineTo(0, 70); ctx.stroke(); ctx.setLineDash([]);
                ctx.restore();
            } else {
                for (let k = 0; k < 4; k++) {
                    ctx.save(); ctx.translate(cx, cy); ctx.rotate((k * Math.PI) / 2 + m * 0.25);
                    ctx.fillStyle = k % 2 === 0 ? "rgba(0,242,254,0.55)" : "rgba(244,63,94,0.55)";
                    ctx.beginPath(); ctx.ellipse(38, 0, 34, 14, 0, 0, Math.PI * 2); ctx.fill();
                    ctx.restore();
                }
            }
        };
        window.updQN("n", 2);
        return;
    }

    // 3 & 4. CONFIGURATION ÉLECTRONIQUE (+ / -) & TABLEAU PÉRIODIQUE INTERACTIF
    if (simType === "config_pt") {
        const order = [
            ["1s",2,1],["2s",2,2],["2p",6,2],["3s",2,3],["3p",6,3],
            ["4s",2,4],["3d",10,3],["4p",6,4],["5s",2,5],["4d",10,4],["5p",6,5]
        ];
        const elems = [
            [1,"H","Hydrogène",1.008,1,1,"Non-métal"],[2,"He","Hélium",4.003,1,18,"Gaz noble"],
            [3,"Li","Lithium",6.94,2,1,"Métal alcalin"],[4,"Be","Béryllium",9.012,2,2,"Alcalino-terreux"],
            [5,"B","Bore",10.81,2,13,"Métalloïde"],[6,"C","Carbone",12.011,2,14,"Non-métal"],
            [7,"N","Azote",14.007,2,15,"Non-métal"],[8,"O","Oxygène",15.999,2,16,"Non-métal"],
            [9,"F","Fluor",18.998,2,17,"Halogène"],[10,"Ne","Néon",20.18,2,18,"Gaz noble"],
            [11,"Na","Sodium",22.99,3,1,"Métal alcalin"],[12,"Mg","Magnésium",24.305,3,2,"Alcalino-terreux"],
            [13,"Al","Aluminium",26.982,3,13,"Métal pauvre"],[14,"Si","Silicium",28.085,3,14,"Métalloïde"],
            [15,"P","Phosphore",30.974,3,15,"Non-métal"],[16,"S","Soufre",32.06,3,16,"Non-métal"],
            [17,"Cl","Chlore",35.45,3,17,"Halogène"],[18,"Ar","Argon",39.948,3,18,"Gaz noble"],
            [19,"K","Potassium",39.098,4,1,"Métal alcalin"],[20,"Ca","Calcium",40.078,4,2,"Alcalino-terreux"],
            [21,"Sc","Scandium",44.956,4,3,"Métal de transition"],[22,"Ti","Titane",47.867,4,4,"Métal de transition"],
            [23,"V","Vanadium",50.942,4,5,"Métal de transition"],[24,"Cr","Chrome ★",51.996,4,6,"Métal de transition"],
            [25,"Mn","Manganèse",54.938,4,7,"Métal de transition"],[26,"Fe","Fer",55.845,4,8,"Métal de transition"],
            [27,"Co","Cobalt",58.933,4,9,"Métal de transition"],[28,"Ni","Nickel",58.693,4,10,"Métal de transition"],
            [29,"Cu","Cuivre ★",63.546,4,11,"Métal de transition"],[30,"Zn","Zinc",65.38,4,12,"Métal de transition"]
        ];

        const getCfg = (Z) => {
            if (Z === 24) return "1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ 3d⁵ (Anomalie Cr)";
            if (Z === 29) return "1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ 3d¹⁰ (Anomalie Cu)";
            let rem = Z, parts = [];
            for (const [sub, cap] of order) {
                if (rem <= 0) break;
                const take = Math.min(rem, cap);
                parts.push(`${sub}${take}`);
                rem -= take;
            }
            return parts.join(" ");
        };

        container.innerHTML = `
            <div class="sim-box">
                <h4>Simulateur : Configuration Électronique (+ / −) &amp; Tableau Périodique</h4>
                <div class="sim-controls">
                    <button class="sim-btn" onclick="chgZ(-1)">− Diminuer</button>
                    <strong style="font-size:1.05rem;">Z = <span id="zNum">18</span></strong>
                    <button class="sim-btn" onclick="chgZ(1)">+ Augmenter</button>
                    <span id="cfgTxt" style="color:#34d399;font-weight:700;margin-left:8px;"></span>
                </div>
                <canvas id="atomCvs" width="320" height="210" style="background:#050912;border-radius:10px;border:1px solid rgba(255,255,255,0.1);"></canvas>

                <h4 style="margin-top:1.5rem;">Tableau Périodique Interactif</h4>
                <div class="pt-controls-row">
                    <input id="ptSearch" class="pt-search" type="text" placeholder="Rechercher (ex: Cu, Fer, 24)...">
                    <select id="ptFilter" class="pt-select">
                        <option value="ALL">Toutes les familles</option>
                        <option value="Métal alcalin">Métaux alcalins</option>
                        <option value="Alcalino-terreux">Alcalino-terreux</option>
                        <option value="Métal de transition">Métaux de transition</option>
                        <option value="Non-métal">Non-métaux</option>
                        <option value="Halogène">Halogènes</option>
                        <option value="Gaz noble">Gaz nobles</option>
                    </select>
                </div>
                <div id="ptBox" class="pt-grid"></div>
                <div id="ptInfo" class="exam-box" style="margin-top:10px;"></div>
            </div>`;

        window._z = 18;
        let rotAngle = 0;
        clearInterval(window._atomAnim);
        window._atomAnim = setInterval(() => {
            rotAngle += 0.025;
            drawAtom(window._z, rotAngle);
        }, 35);

        function drawAtom(Z, angOffset) {
            const cvs = document.getElementById("atomCvs");
            if (!cvs) return;
            const ctx = cvs.getContext("2d");
            ctx.clearRect(0, 0, cvs.width, cvs.height);
            const cx = 160, cy = 105;
            ctx.beginPath(); ctx.arc(cx, cy, 13, 0, Math.PI * 2); ctx.fillStyle = "#ef4444"; ctx.fill();
            ctx.fillStyle = "#fff"; ctx.font = "bold 9px sans-serif"; ctx.fillText(`Z=${Z}`, cx - 10, cy + 3);

            const shells = [Math.min(2, Z), Math.max(0, Math.min(8, Z-2)), Math.max(0, Math.min(18, Z-10)), Math.max(0, Z-28)];
            const activeShells = shells.filter((c) => c > 0);
            shells.forEach((cnt, idx) => {
                if (!cnt) return;
                const rad = 28 + idx * 19;
                const isValence = idx === activeShells.length - 1;
                ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2);
                ctx.strokeStyle = isValence ? "#10b981" : "rgba(56,189,248,0.45)";
                ctx.lineWidth = isValence ? 2 : 1;
                ctx.stroke();
                for (let i = 0; i < cnt; i++) {
                    const a = angOffset * (idx % 2 === 0 ? 1 : -1) + (i * 2 * Math.PI) / cnt;
                    ctx.beginPath(); ctx.arc(cx + rad * Math.cos(a), cy + rad * Math.sin(a), 3.6, 0, Math.PI * 2);
                    ctx.fillStyle = isValence ? "#10b981" : "#00f2fe";
                    ctx.fill();
                }
            });
        }

        window.chgZ = (d) => {
            window._z = Math.max(1, Math.min(30, window._z + d));
            const Z = window._z;
            const numEl = document.getElementById("zNum");
            const cfgEl = document.getElementById("cfgTxt");
            if (numEl) numEl.innerText = Z;
            if (cfgEl) cfgEl.innerText = getCfg(Z);
            drawAtom(Z, rotAngle);
        };

        const renderGrid = () => {
            const q = (document.getElementById("ptSearch")?.value || "").trim().toLowerCase();
            const fam = document.getElementById("ptFilter")?.value || "ALL";
            const gridBox = document.getElementById("ptBox");
            if (!gridBox) return;
            gridBox.innerHTML = "";
            elems.forEach(([Z, sym, nm, mass, row, col, family]) => {
                const matchesQ = !q || sym.toLowerCase().includes(q) || nm.toLowerCase().includes(q) || String(Z) === q;
                const matchesF = fam === "ALL" || family === fam;
                if (!matchesQ || !matchesF) return;
                const cell = document.createElement("div");
                cell.className = "pt-cell" + (Z === window._z ? " selected" : "");
                cell.style.gridRow = row;
                cell.style.gridColumn = col;
                cell.innerHTML = `<span>${Z}</span><strong>${sym}</strong>`;
                cell.onclick = () => {
                    window._z = Z;
                    window.chgZ(0);
                    document.querySelectorAll(".pt-cell").forEach((el) => el.classList.remove("selected"));
                    cell.classList.add("selected");
                    document.getElementById("ptInfo").innerHTML = `
                        <strong>${nm} (${sym})</strong> — Z = ${Z} | Masse : <strong>${mass} u.m.a</strong> | Période ${row}, Groupe ${col} | <em>${family}</em><br>
                        Configuration électronique : <code>${getCfg(Z)}</code>
                    `;
                };
                gridBox.appendChild(cell);
            });
        };

        document.getElementById("ptSearch")?.addEventListener("input", renderGrid);
        document.getElementById("ptFilter")?.addEventListener("change", renderGrid);
        window.chgZ(0);
        renderGrid();
        const arCell = [...document.querySelectorAll(".pt-cell")].find((el) => el.innerText.startsWith("18"));
        if (arCell) arCell.click();
        return;
    }

    // SIMULATEURS POUR TOUS LES AUTRES AXES (Biologie, Microbiologie, Écologie, Liaison Chimique, Analyse, Biochimie, Géologie)
    const simsCatalog = {
        nuclide_isotopes: {
            title: "Simulateur : Nucléide A_Z X, Isotopes & Masse Atomique Moyenne",
            controls: [
                { label: "⁶³Cu (69,15%)", fn: () => ({ z: 29, a: 63, info: "⁶³Cu : Z=29 protons, N=34 neutrons, 29 e⁻ | Abondance 69,15%" }) },
                { label: "⁶⁵Cu (30,85%)", fn: () => ({ z: 29, a: 65, info: "⁶⁵Cu : Z=29 protons, N=36 neutrons, 29 e⁻ | Abondance 30,85%" }) },
                { label: "¹²C vs ¹⁴C", fn: () => ({ z: 6, a: 14, info: "¹⁴C : Z=6 protons, N=8 neutrons (isotope radioactif du carbone ¹²C, N=6)" }) },
                { label: "³⁵Cl / ³⁷Cl", fn: () => ({ z: 17, a: 35, info: "³⁵Cl : Z=17 protons, N=18 neutrons | M̄(Cl) ≈ 35,45 u.m.a" }) }
            ],
            draw: (ctx, st) => {
                const cx = 180, cy = 105;
                ctx.beginPath(); ctx.arc(cx, cy, 42, 0, Math.PI * 2);
                ctx.fillStyle = "rgba(239,68,68,0.22)"; ctx.fill(); ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 2; ctx.stroke();
                const nNeut = st.a - st.z;
                for (let i = 0; i < Math.min(24, st.z); i++) {
                    const ang = i * 2.4; const rad = 8 + (i % 4) * 8;
                    ctx.beginPath(); ctx.arc(cx + rad * Math.cos(ang), cy + rad * Math.sin(ang), 4, 0, Math.PI * 2);
                    ctx.fillStyle = "#f97316"; ctx.fill();
                }
                for (let j = 0; j < Math.min(24, nNeut); j++) {
                    const ang = j * 2.7 + 1; const rad = 10 + (j % 4) * 7;
                    ctx.beginPath(); ctx.arc(cx + rad * Math.cos(ang), cy + rad * Math.sin(ang), 4, 0, Math.PI * 2);
                    ctx.fillStyle = "#38bdf8"; ctx.fill();
                }
                ctx.fillStyle = "#fff"; ctx.font = "bold 20px sans-serif";
                ctx.fillText(`A = ${st.a}`, 340, 75);
                ctx.fillStyle = "#00f2fe";
                ctx.fillText(`Z = ${st.z}`, 340, 110);
                ctx.fillStyle = "#34d399"; ctx.font = "bold 15px sans-serif";
                ctx.fillText(`Neutrons N = A - Z = ${nNeut}`, 340, 145);
            }
        },
        lewis_fc: {
            title: "Simulateur : Charges Formelles (CF) & Hypervalence (PCl₅ / SO₄²⁻)",
            controls: [
                { label: "NH₃ (Octet)", fn: () => ({ v: 5, lp: 2, bp: 6, info: "N dans NH₃ : V=5, non-liants=2, liants=6 ⇒ CF(N) = 5 - 2 - 3 = 0" }) },
                { label: "PCl₅ (Hypervalent)", fn: () => ({ v: 5, lp: 0, bp: 10, info: "P dans PCl₅ (3s→3d) : 10 e⁻ de valence ⇒ CF(P) = 5 - 0 - 5 = 0" }) },
                { label: "SO₄²⁻ (CF=0)", fn: () => ({ v: 6, lp: 0, bp: 12, info: "S dans SO₄²⁻ (2 S=O + 2 S-O⁻) : CF(S) = 6 - 0 - 6 = 0" }) },
                { label: "NCl₅ (Impossible)", fn: () => ({ v: 5, lp: 0, bp: 10, info: "Azote (n=2) n'a pas d'orbitales 2d : l'hypervalence NCl₅ est impossible" }) }
            ],
            draw: (ctx, st, t) => {
                const cf = st.v - st.lp - st.bp / 2;
                ctx.fillStyle = "#fff"; ctx.font = "bold 18px sans-serif";
                ctx.fillText(`Électrons de valence : ${st.v} | Non-liants : ${st.lp} | Liants : ${st.bp}`, 40, 65);
                ctx.fillStyle = cf === 0 ? "#34d399" : "#f59e0b"; ctx.font = "bold 22px sans-serif";
                ctx.fillText(`Charge Formelle CF = ${cf > 0 ? "+" + cf : cf}`, 40, 110);
                for (let i = 0; i < st.bp / 2; i++) {
                    const x = 60 + i * 55;
                    ctx.strokeStyle = "#00f2fe"; ctx.lineWidth = 3;
                    ctx.beginPath(); ctx.moveTo(x, 145 + Math.sin(t + i) * 3); ctx.lineTo(x + 26, 145 - Math.sin(t + i) * 3); ctx.stroke();
                }
            }
        },
        vsepr_3d: {
            title: "Simulateur : Géométrie VSEPR (AXₘEₙ) & Effet des Doublets Libres",
            controls: [
                { label: "CH₄ (AX₄E₀ 109,5°)", fn: () => ({ m: 4, n: 0, ang: 109.5, info: "CH₄ (AX₄E₀) : Tétraèdre régulier, angle 109,5°" }) },
                { label: "NH₃ (AX₃E₁ 107°)", fn: () => ({ m: 3, n: 1, ang: 107, info: "NH₃ (AX₃E₁) : Pyramide trigonale, doublet E referme l'angle à ~107°" }) },
                { label: "H₂O (AX₂E₂ 104,5°)", fn: () => ({ m: 2, n: 2, ang: 104.5, info: "H₂O (AX₂E₂) : Coudée en V, deux doublets E referment l'angle à ~104,5°" }) },
                { label: "SF₆ (AX₆E₀ 90°)", fn: () => ({ m: 6, n: 0, ang: 90, info: "SF₆ (AX₆E₀) : Octaèdre régulier, angles 90°" }) }
            ],
            draw: (ctx, st, t) => {
                const cx = 190, cy = 110;
                ctx.beginPath(); ctx.arc(cx, cy, 14, 0, Math.PI * 2); ctx.fillStyle = "#38bdf8"; ctx.fill();
                for (let i = 0; i < st.m; i++) {
                    const a = (i * Math.PI * 2) / st.m + Math.sin(t) * 0.05;
                    const x = cx + 65 * Math.cos(a), y = cy + 65 * Math.sin(a);
                    ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2.5;
                    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x, y); ctx.stroke();
                    ctx.beginPath(); ctx.arc(x, y, 10, 0, Math.PI * 2); ctx.fillStyle = "#10b981"; ctx.fill();
                }
                for (let j = 0; j < st.n; j++) {
                    const a = -Math.PI / 2 + (j - 0.5) * 0.6;
                    const lx = cx + 48 * Math.cos(a), ly = cy + 48 * Math.sin(a);
                    ctx.beginPath(); ctx.ellipse(lx, ly, 12, 7, a, 0, Math.PI * 2);
                    ctx.fillStyle = "rgba(245,158,11,0.45)"; ctx.fill(); ctx.strokeStyle = "#f59e0b"; ctx.stroke();
                }
                ctx.fillStyle = "#00f2fe"; ctx.font = "bold 17px sans-serif";
                ctx.fillText(`Notation : AX${st.m}E${st.n}`, 330, 85);
                ctx.fillStyle = "#fff";
                ctx.fillText(`Angle : ${st.ang}°`, 330, 120);
            }
        },
        hybrid_sigma_pi: {
            title: "Simulateur : Hybridation (sp, sp², sp³) & Liaisons σ / π",
            controls: [
                { label: "sp³ (CH₄)", fn: () => ({ h: "sp³ (25% s / 75% p)", s: 4, p: 0, info: "CH₄ : 4 orbitales hybrides sp³ ⇒ 4 liaisons σ, 0 liaison π" }) },
                { label: "sp² (C₂H₄)", fn: () => ({ h: "sp² (33% s / 67% p)", s: 5, p: 1, info: "Éthylène C₂H₄ : C en sp² ⇒ 1 liaison σ + 1 liaison π (blocage rotation)" }) },
                { label: "sp (C₂H₂)", fn: () => ({ h: "sp (50% s / 50% p)", s: 3, p: 2, info: "Acétylène C₂H₂ : C en sp ⇒ 1 liaison σ + 2 liaisons π (linéaire 180°)" }) },
                { label: "Acrylonitrile", fn: () => ({ h: "sp² & sp", s: 6, p: 3, info: "Acrylonitrile (H₂C=CH-C≡N) : 6 liaisons σ et 3 liaisons π" }) }
            ],
            draw: (ctx, st) => {
                ctx.fillStyle = "#00f2fe"; ctx.font = "bold 19px sans-serif";
                ctx.fillText(`Hybridation : ${st.h}`, 40, 70);
                ctx.fillStyle = "#34d399";
                ctx.fillText(`Liaisons σ (axiales) : ${st.s}`, 40, 112);
                ctx.fillStyle = "#f43f5e";
                ctx.fillText(`Liaisons π (latérales) : ${st.p}`, 40, 152);
            }
        },
        mo_lcao: {
            title: "Simulateur : Orbitales Moléculaires (LCAO) & Indice de Liaison",
            controls: [
                { label: "N₂ (nₗ = 3)", fn: () => ({ mol: "N₂", b: 8, ab: 2, mag: "Diamagnétique", info: "N₂ (Z≤7) : nₗ = (8 - 2)/2 = 3 (triple liaison forte, diamagnétique)" }) },
                { label: "O₂ (nₗ = 2)", fn: () => ({ mol: "O₂", b: 8, ab: 4, mag: "Paramagnétique (2 e⁻ π*)", info: "O₂ (Z>7) : nₗ = (8 - 4)/2 = 2 (2 e⁻ célibataires en π* ⇒ paramagnétique)" }) },
                { label: "O₂⁺ (nₗ = 2,5)", fn: () => ({ mol: "O₂⁺", b: 8, ab: 3, mag: "Plus stable que O₂", info: "O₂⁺ : nₗ = (8 - 3)/2 = 2,5 (liaison renforcée et plus courte)" }) },
                { label: "O₂⁻ (nₗ = 1,5)", fn: () => ({ mol: "O₂⁻", b: 8, ab: 5, mag: "Moins stable que O₂", info: "O₂⁻ : nₗ = (8 - 5)/2 = 1,5 (liaison plus longue et plus faible)" }) }
            ],
            draw: (ctx, st) => {
                const bo = (st.b - st.ab) / 2;
                ctx.fillStyle = "#fff"; ctx.font = "bold 20px sans-serif";
                ctx.fillText(`Espèce : ${st.mol} | Indice de liaison nₗ = ${bo}`, 40, 72);
                ctx.fillStyle = "#00f2fe"; ctx.font = "bold 16px sans-serif";
                ctx.fillText(`Électrons liants (n) = ${st.b} | Anti-liants (n*) = ${st.ab}`, 40, 112);
                ctx.fillStyle = "#f59e0b";
                ctx.fillText(`Propriété : ${st.mag}`, 40, 152);
            }
        },
        membrane_transport: {
            title: "Simulateur : Transports Membranaires (Passif vs Actif)",
            controls: [
                { label: "Diffusion simple", fn: () => ({ mode: "Passif (sans ATP)", rate: 75, info: "Passage direct à travers la bicouche selon le gradient (O₂, CO₂)" }) },
                { label: "Diffusion facilitée", fn: () => ({ mode: "Passif (Canal/Perméase)", rate: 55, info: "Passage via protéine membranaire selon le gradient de concentration" }) },
                { label: "Transport actif (ATP)", fn: () => ({ mode: "Actif (avec ATP)", rate: 90, info: "Transport contre le gradient nécessitant de l'ATP (ex. pompe Na⁺/K⁺)" }) }
            ],
            draw: (ctx, st, t) => {
                ctx.fillStyle = "rgba(56,189,248,0.18)"; ctx.fillRect(320, 35, 28, 140);
                ctx.strokeStyle = "#38bdf8"; ctx.strokeRect(320, 35, 28, 140);
                ctx.fillStyle = "#fff"; ctx.font = "bold 16px sans-serif";
                ctx.fillText(`Type : ${st.mode}`, 35, 75);
                const x = 110 + ((t * st.rate * 1.4) % 340);
                ctx.beginPath(); ctx.arc(x, 105, 11, 0, Math.PI * 2); ctx.fillStyle = "#00f2fe"; ctx.fill();
            }
        },
        gene_expression: {
            title: "Simulateur : Transcription & Maturation de l'ARNm",
            controls: [
                { label: "ADN → Pré-ARNm", fn: () => ({ step: "Transcription (ARN polymérase)", seq: "5'-AUG-GCU-UAA-3'", info: "Synthèse d'un brin d'ARN complémentaire à partir du brin matrice d'ADN" }) },
                { label: "Épissage (Introns/Exons)", fn: () => ({ step: "Excision des introns & épissage", seq: "Exon 1 + Exon 2 → ARNm mature", info: "Élimination des séquences non codantes (introns) et soudure des exons" }) }
            ],
            draw: (ctx, st) => {
                ctx.fillStyle = "#00f2fe"; ctx.font = "bold 18px sans-serif"; ctx.fillText(st.step, 40, 80);
                ctx.fillStyle = "#34d399"; ctx.font = "bold 17px monospace"; ctx.fillText(st.seq, 40, 125);
            }
        },
        endomembrane_flow: {
            title: "Simulateur : Flux Vésiculaire (REG → Golgi → Membrane/Lysosome)",
            controls: [
                { label: "Synthèse REG", fn: () => ({ dest: "Réticulum Rugueux (REG)", p: 0.25, info: "Traduction co-traductionnelle et début de glycosylation" }) },
                { label: "Maturation Golgi", fn: () => ({ dest: "Appareil de Golgi (cis → trans)", p: 0.65, info: "Remodelage des sucres et tri vers la destination finale" }) },
                { label: "Sécrétion / Lysosome", fn: () => ({ dest: "Exocytose ou Lysosome", p: 0.95, info: "Adressage précis des protéines matures" }) }
            ],
            draw: (ctx, st) => {
                const stages = ["REG", "Golgi", "Destination"];
                stages.forEach((s, i) => {
                    const bx = 60 + i * 190;
                    ctx.fillStyle = "#0f172a"; ctx.fillRect(bx, 75, 130, 55);
                    ctx.strokeStyle = "#38bdf8"; ctx.strokeRect(bx, 75, 130, 55);
                    ctx.fillStyle = "#fff"; ctx.font = "bold 14px sans-serif"; ctx.fillText(s, bx + 20, 108);
                });
                ctx.beginPath(); ctx.arc(125 + st.p * 380, 102, 9, 0, Math.PI * 2); ctx.fillStyle = "#00f2fe"; ctx.fill();
            }
        },
        mito_cytoskeleton: {
            title: "Simulateur : Production d'ATP & Réseau du Cytosquelette",
            controls: [
                { label: "Chaîne respiratoire & ATP", fn: () => ({ mode: "Mitochondrie : Gradient H⁺ → ATP synthase", val: "~30-32 ATP / glucose", info: "Le gradient de protons à travers la membrane interne pilote la synthèse d'ATP" }) },
                { label: "Microtubules & Actine", fn: () => ({ mode: "Cytosquelette : Rails & Structure", val: "25 nm (MT) | 7 nm (Actine) | 10 nm (FI)", info: "Assure la forme cellulaire, le transport vésiculaire et la division" }) }
            ],
            draw: (ctx, st) => {
                ctx.fillStyle = "#00f2fe"; ctx.font = "bold 18px sans-serif"; ctx.fillText(st.mode, 40, 82);
                ctx.fillStyle = "#34d399"; ctx.font = "bold 17px sans-serif"; ctx.fillText(st.val, 40, 125);
            }
        },
        gram_stain: {
            title: "Simulateur : Test de Coloration de Gram (Gram+ vs Gram-)",
            controls: [
                { label: "Gram+ (Violet)", fn: () => ({ g: "Bactérie Gram+", col: "#a855f7", wall: "Peptidoglycane épais + acides téichoïques", info: "Reste violette après lavage à l'alcool" }) },
                { label: "Gram- (Rose)", fn: () => ({ g: "Bactérie Gram-", col: "#f43f5e", wall: "Peptidoglycane fin + membrane externe à LPS", info: "Décolorée à l'alcool puis rose à la fuchsine/safranine" }) }
            ],
            draw: (ctx, st) => {
                ctx.beginPath(); ctx.ellipse(150, 110, 75, 35, 0, 0, Math.PI * 2);
                ctx.fillStyle = st.col; ctx.fill();
                ctx.fillStyle = "#fff"; ctx.font = "bold 18px sans-serif"; ctx.fillText(st.g, 260, 85);
                ctx.fillStyle = "#cbd5e1"; ctx.font = "14px sans-serif"; ctx.fillText(st.wall, 260, 120);
            }
        },
        bacterial_growth: {
            title: "Simulateur : Courbe de Croissance Bactérienne",
            controls: [
                { label: "g = 20 min", fn: () => ({ g: 20, info: "Division rapide (ex. E. coli en conditions optimales)" }) },
                { label: "g = 40 min", fn: () => ({ g: 40, info: "Croissance modérée selon le milieu ou la température" }) }
            ],
            draw: (ctx, st) => {
                ctx.strokeStyle = "#00f2fe"; ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(50, 160);
                ctx.lineTo(130, 155); // latence
                ctx.quadraticCurveTo(240, 140, 340, 50); // exponentielle
                ctx.lineTo(460, 50); // stationnaire
                ctx.lineTo(560, 125); // déclin
                ctx.stroke();
                ctx.fillStyle = "#fff"; ctx.font = "bold 15px sans-serif";
                ctx.fillText(`Latence | Exponentielle (g=${st.g} min) | Stationnaire | Déclin`, 50, 192);
            }
        },
        viral_cycle: {
            title: "Simulateur : Cycle Lytique vs Cycle Lysogénique",
            controls: [
                { label: "Cycle lytique", fn: () => ({ cyc: "Cycle lytique", col: "#ef4444", info: "Réplication virale immédiate, assemblage de nouveaux virions et lyse cellulaire" }) },
                { label: "Cycle lysogénique", fn: () => ({ cyc: "Cycle lysogénique", col: "#10b981", info: "Intégration du génome viral dans l'ADN hôte (prophage/provirus) sans lyse immédiate" }) }
            ],
            draw: (ctx, st) => {
                ctx.fillStyle = st.col; ctx.font = "bold 21px sans-serif"; ctx.fillText(st.cyc, 45, 95);
                ctx.fillStyle = "#e2e8f0"; ctx.font = "15px sans-serif"; ctx.fillText(st.info, 45, 132);
            }
        },
        ecosystem_niche: {
            title: "Simulateur : Écosystème & Interactions (+ / − / 0)",
            controls: [
                { label: "Mutualisme (+/+)", fn: () => ({ inter: "Mutualisme (+ / +)", info: "Bénéfice réciproque pour les deux partenaires (ex. mycorhizes, pollinisation)" }) },
                { label: "Compétition (-/-)", fn: () => ({ inter: "Compétition (- / -)", info: "Concurrence pour une ressource limitante (lumière, eau, territoire)" }) },
                { label: "Prédation (+/-)", fn: () => ({ inter: "Prédation / Parasitisme (+ / -)", info: "Un organisme tire profit aux dépens d'un autre" }) }
            ],
            draw: (ctx, st) => {
                ctx.fillStyle = "#00f2fe"; ctx.font = "bold 20px sans-serif"; ctx.fillText(st.inter, 45, 95);
                ctx.fillStyle = "#cbd5e1"; ctx.font = "14px sans-serif"; ctx.fillText(st.info, 45, 132);
            }
        },
        trophic_flux: {
            title: "Simulateur : Flux d'Énergie & Pyramide Trophique",
            controls: [
                { label: "Rendement 10%", fn: () => ({ y: 0.10, info: "1000 kJ (Producteurs) → 100 kJ (C1) → 10 kJ (C2)" }) },
                { label: "Rendement 15%", fn: () => ({ y: 0.15, info: "1000 kJ (Producteurs) → 150 kJ (C1) → 22,5 kJ (C2)" }) }
            ],
            draw: (ctx, st) => {
                const levels = [
                    { name: "Producteurs", e: 1000, w: 320, c: "#10b981" },
                    { name: "Consommateurs I", e: Math.round(1000 * st.y), w: 220, c: "#38bdf8" },
                    { name: "Consommateurs II", e: Math.round(1000 * st.y * st.y), w: 130, c: "#f59e0b" }
                ];
                levels.forEach((lv, i) => {
                    const y = 45 + i * 50;
                    ctx.fillStyle = lv.c; ctx.fillRect(60, y, lv.w, 34);
                    ctx.fillStyle = "#060a13"; ctx.font = "bold 13px sans-serif";
                    ctx.fillText(`${lv.name} : ${lv.e} kJ`, 70, y + 22);
                });
            }
        },
        pop_biogeo: {
            title: "Simulateur : Croissance Logistique & Capacité de Charge (K)",
            controls: [
                { label: "K = 500", fn: () => ({ k: 500, info: "Stabilisation de la population autour de la capacité limite K = 500" }) },
                { label: "K = 1000", fn: () => ({ k: 1000, info: "Capacité de charge plus élevée selon la disponibilité des ressources" }) }
            ],
            draw: (ctx, st) => {
                ctx.strokeStyle = "#94a3b8"; ctx.setLineDash([5, 5]);
                ctx.beginPath(); ctx.moveTo(50, 60); ctx.lineTo(540, 60); ctx.stroke(); ctx.setLineDash([]);
                ctx.strokeStyle = "#00f2fe"; ctx.lineWidth = 3;
                ctx.beginPath(); ctx.moveTo(50, 170); ctx.bezierCurveTo(180, 165, 240, 65, 540, 62); ctx.stroke();
                ctx.fillStyle = "#fff"; ctx.font = "bold 15px sans-serif"; ctx.fillText(`Capacité de charge K = ${st.k}`, 360, 48);
            }
        },
        beer_lambert: {
            title: "Simulateur : Loi de Beer-Lambert (A = ε · l · c)",
            controls: [
                { label: "c = 0,05 mol/L", fn: () => ({ c: 0.05, info: "Pour ε = 100 L·mol⁻¹·cm⁻¹ et l = 1 cm ⇒ A = 0,05" }) },
                { label: "c = 0,20 mol/L", fn: () => ({ c: 0.20, info: "Pour ε = 100 L·mol⁻¹·cm⁻¹ et l = 1 cm ⇒ A = 0,20" }) },
                { label: "c = 0,50 mol/L", fn: () => ({ c: 0.50, info: "Pour ε = 100 L·mol⁻¹·cm⁻¹ et l = 1 cm ⇒ A = 0,50" }) }
            ],
            draw: (ctx, st) => {
                const a = (1.0 * st.c).toFixed(2);
                ctx.fillStyle = `rgba(0, 242, 254, ${Math.min(0.85, 0.15 + st.c)})`;
                ctx.fillRect(140, 55, 80, 100);
                ctx.strokeStyle = "#38bdf8"; ctx.strokeRect(140, 55, 80, 100);
                ctx.fillStyle = "#fff"; ctx.font = "bold 18px sans-serif";
                ctx.fillText(`Concentration c = ${st.c} mol/L`, 260, 88);
                ctx.fillStyle = "#00f2fe";
                ctx.fillText(`Absorbance A = ${a}`, 260, 125);
            }
        },
        chromatography_sim: {
            title: "Simulateur : Migration Chromatographique & Rf",
            controls: [
                { label: "Soluté polaire (Rf = 0,30)", fn: () => ({ rf: 0.30, c: "#f43f5e", info: "Forte affinité pour la phase stationnaire polaire ⇒ Rf faible (0,30)" }) },
                { label: "Soluté apolaire (Rf = 0,80)", fn: () => ({ rf: 0.80, c: "#00f2fe", info: "Forte affinité pour l'éluant/phase mobile ⇒ Rf élevé (0,80)" }) }
            ],
            draw: (ctx, st) => {
                ctx.strokeStyle = "#94a3b8"; ctx.strokeRect(120, 30, 120, 150);
                const frontY = 45, baseY = 165;
                const spotY = baseY - st.rf * (baseY - frontY);
                ctx.beginPath(); ctx.arc(180, spotY, 9, 0, Math.PI * 2); ctx.fillStyle = st.c; ctx.fill();
                ctx.fillStyle = "#fff"; ctx.font = "bold 17px sans-serif"; ctx.fillText(`Rf = ${st.rf.toFixed(2)}`, 280, 105);
            }
        },
        dilution_precision: {
            title: "Simulateur : Facteur de Dilution (Cf = Ci · Vi / Vf)",
            controls: [
                { label: "Dilution ×10", fn: () => ({ f: 10, info: "Ex. 10 mL de solution mère prélevés dans une fiole de 100 mL" }) },
                { label: "Dilution ×100", fn: () => ({ f: 100, info: "Ex. 1 mL de solution mère prélevés dans une fiole de 100 mL" }) }
            ],
            draw: (ctx, st) => {
                ctx.fillStyle = "#00f2fe"; ctx.font = "bold 20px sans-serif";
                ctx.fillText(`Facteur de dilution : 1 / ${st.f}`, 45, 90);
                ctx.fillStyle = "#cbd5e1"; ctx.font = "15px sans-serif";
                ctx.fillText(`Concentration finale Cf = Ci / ${st.f}`, 45, 130);
            }
        },
        biomolecules_gl: {
            title: "Simulateur : Glucides & Lipides",
            controls: [
                { label: "Glucose (C₆H₁₂O₆)", fn: () => ({ name: "Hexose (Glucose)", role: "Substrat énergétique cellulaire et monomère de l'amidon/glycogène" }) },
                { label: "Phospholipide", fn: () => ({ name: "Lipide polaire membranaire", role: "Tête polaire hydrophile + 2 chaînes d'acides gras hydrophobes" }) }
            ],
            draw: (ctx, st) => {
                ctx.fillStyle = "#34d399"; ctx.font = "bold 20px sans-serif"; ctx.fillText(st.name, 45, 88);
                ctx.fillStyle = "#e2e8f0"; ctx.font = "14px sans-serif"; ctx.fillText(st.role, 45, 128);
            }
        },
        proteins_nucleic: {
            title: "Simulateur : Complémentarité ADN / ARN",
            controls: [
                { label: "Brin ADN → ADN", fn: () => ({ title: "Appariement ADN", pair: "A ↔ T  |  G ≡ C (antiparallèle 5'→3' / 3'→5')", info: "Liaisons hydrogène : 2 entre A et T, 3 entre G et C" }) },
                { label: "Brin ADN → ARN", fn: () => ({ title: "Transcription vers ARN", pair: "A → U  |  T → A  |  G → C  |  C → G", info: "L'uracile (U) remplace la thymine (T) dans l'ARN" }) }
            ],
            draw: (ctx, st) => {
                ctx.fillStyle = "#00f2fe"; ctx.font = "bold 19px sans-serif"; ctx.fillText(st.title, 45, 80);
                ctx.fillStyle = "#fff"; ctx.font = "bold 17px monospace"; ctx.fillText(st.pair, 45, 125);
            }
        },
        michaelis_menten: {
            title: "Simulateur : Cinétique Enzymatique de Michaelis-Menten",
            controls: [
                { label: "[S] = Km (v = Vmax/2)", fn: () => ({ ratio: 0.5, lbl: "v₀ = 0,5 · Vmax" }) },
                { label: "[S] = 9·Km (v = 0,9·Vmax)", fn: () => ({ ratio: 0.9, lbl: "v₀ = 0,9 · Vmax (approche du plateau)" }) }
            ],
            draw: (ctx, st) => {
                ctx.strokeStyle = "#94a3b8";
                ctx.beginPath(); ctx.moveTo(60, 170); ctx.lineTo(60, 35); ctx.moveTo(60, 170); ctx.lineTo(480, 170); ctx.stroke();
                ctx.strokeStyle = "#00f2fe"; ctx.lineWidth = 3;
                ctx.beginPath(); ctx.moveTo(60, 170); ctx.bezierCurveTo(130, 55, 240, 42, 470, 40); ctx.stroke();
                ctx.fillStyle = "#34d399"; ctx.font = "bold 17px sans-serif"; ctx.fillText(st.lbl, 250, 95);
            }
        },
        tectonics_earth: {
            title: "Simulateur : Limites de Plaques Tectoniques",
            controls: [
                { label: "Divergence (Dorsale)", fn: () => ({ type: "Divergence", info: "Écartement de deux plaques et montée de magma (création de croûte océanique)" }) },
                { label: "Convergence (Subduction)", fn: () => ({ type: "Convergence / Subduction", info: "Plongée de la lithosphère océanique plus dense sous une plaque chevauchante" }) }
            ],
            draw: (ctx, st) => {
                ctx.fillStyle = "#f59e0b"; ctx.font = "bold 20px sans-serif"; ctx.fillText(st.type, 45, 85);
                ctx.fillStyle = "#e2e8f0"; ctx.font = "14px sans-serif"; ctx.fillText(st.info, 45, 125);
            }
        },
        rock_cycle: {
            title: "Simulateur : Les 3 Grandes Familles de Roches",
            controls: [
                { label: "Magmatique", fn: () => ({ r: "Roches magmatiques", desc: "Refroidissement/cristallisation d'un magma (granite, basalte)" }) },
                { label: "Sédimentaire", fn: () => ({ r: "Roches sédimentaires", desc: "Accumulation et diagenèse de sédiments (grès, calcaire)" }) },
                { label: "Métamorphique", fn: () => ({ r: "Roches métamorphiques", desc: "Recristallisation à l'état solide sous P et/ou T (gneiss, schiste)" }) }
            ],
            draw: (ctx, st) => {
                ctx.fillStyle = "#00f2fe"; ctx.font = "bold 20px sans-serif"; ctx.fillText(st.r, 45, 85);
                ctx.fillStyle = "#e2e8f0"; ctx.font = "14px sans-serif"; ctx.fillText(st.desc, 45, 125);
            }
        },
        stratigraphy_dating: {
            title: "Simulateur : Décroissance Radioactive (N(t) = N₀ · e^(-λt))",
            controls: [
                { label: "t = 1 T½ (50%)", fn: () => ({ rem: 50, info: "Après 1 période T½ : 50% du nucléide père reste intact" }) },
                { label: "t = 2 T½ (25%)", fn: () => ({ rem: 25, info: "Après 2 périodes T½ : 25% du nucléide père reste intact" }) },
                { label: "t = 3 T½ (12,5%)", fn: () => ({ rem: 12.5, info: "Après 3 périodes T½ : 12,5% du nucléide père reste intact" }) }
            ],
            draw: (ctx, st) => {
                ctx.fillStyle = "#0f172a"; ctx.fillRect(60, 80, 320, 32);
                ctx.fillStyle = "#00f2fe"; ctx.fillRect(60, 80, 320 * (st.rem / 100), 32);
                ctx.strokeStyle = "#38bdf8"; ctx.strokeRect(60, 80, 320, 32);
                ctx.fillStyle = "#fff"; ctx.font = "bold 17px sans-serif";
                ctx.fillText(`Fraction restante : ${st.rem}%`, 60, 145);
            }
        }
    };

    const cfg = simsCatalog[simType];
    if (!cfg) return;

    let state = cfg.controls[0].fn();
    container.innerHTML = `
        <div class="sim-box">
            <h4>${cfg.title}</h4>
            <div class="sim-controls" id="genSimBtns"></div>
            <canvas id="genSimCvs" width="720" height="210" style="width:100%;max-width:720px;background:#050912;border-radius:10px;border:1px solid rgba(255,255,255,0.1);"></canvas>
            <p id="genSimInfo" style="margin-top:8px;color:#00f2fe;font-weight:600;"></p>
        </div>`;

    const btnsWrap = document.getElementById("genSimBtns");
    cfg.controls.forEach((cItem, idx) => {
        const b = document.createElement("button");
        b.className = "sim-btn" + (idx === 0 ? " active" : "");
        b.innerText = cItem.label;
        b.onclick = () => {
            document.querySelectorAll("#genSimBtns .sim-btn").forEach((el) => el.classList.remove("active"));
            b.classList.add("active");
            state = cItem.fn();
            document.getElementById("genSimInfo").innerText = state.info || "";
        };
        btnsWrap.appendChild(b);
    });
    document.getElementById("genSimInfo").innerText = state.info || "";

    let tick = 0;
    clearInterval(window._anySimTimer);
    window._anySimTimer = setInterval(() => {
        tick += 0.05;
        const cvs = document.getElementById("genSimCvs");
        if (!cvs) return;
        const ctx = cvs.getContext("2d");
        ctx.clearRect(0, 0, cvs.width, cvs.height);
        cfg.draw(ctx, state, tick);
    }, 35);
}

function closeExplorer() {
    clearSimTimers();
    const vid = document.querySelector("#video-area video");
    if (vid) vid.pause();
    document.getElementById("explorateur").classList.add("hidden");
}
/* ============================================================================
   REMPLACEMENT CIBLÉ : membrane_full_sim & cell_cycle_mitosis_meiosis_sim
   À coller tout en bas de script.js
   ============================================================================ */
(function () {
  if (typeof window.mountSimulator !== "function") return;

  const baseMountSimulator = window.mountSimulator;

  function drawBilayer(ctx, w, memY, tick, opts = {}) {
    const { gapChannel = null, gapPump = null, showGlyco = false } = opts;
    const headR = 5.5;
    const tailLen = 22;
    const step = 15;

    ctx.fillStyle = "rgba(14, 165, 233, 0.04)";
    ctx.fillRect(0, 0, w, memY - tailLen);
    ctx.fillStyle = "rgba(16, 185, 129, 0.04)";
    ctx.fillRect(0, memY + tailLen, w, 250 - (memY + tailLen));

    ctx.font = "600 11px sans-serif";
    ctx.fillStyle = "#7dd3fc";
    ctx.fillText("Milieu extracellulaire", 14, 17);
    ctx.fillStyle = "#6ee7b7";
    ctx.fillText("Cytoplasme (Milieu intracellulaire)", 14, 238);

    for (let x = 24; x < w - 20; x += step) {
      const inChannel =
        gapChannel &&
        x >= gapChannel.x - gapChannel.width / 2 &&
        x <= gapChannel.x + gapChannel.width / 2;
      const inPump =
        gapPump &&
        x >= gapPump.x - gapPump.width / 2 &&
        x <= gapPump.x + gapPump.width / 2;

      if (inChannel || inPump) continue;

      const wave = Math.sin(tick * 1.4 + x * 0.08) * 1.5;
      const topY = memY - tailLen + wave;
      const botY = memY + tailLen - wave;

      ctx.strokeStyle = "rgba(148, 163, 184, 0.55)";
      ctx.lineWidth = 1.5;

      ctx.beginPath();
      ctx.moveTo(x - 2, topY + headR);
      ctx.lineTo(x - 2, memY - 1);
      ctx.moveTo(x + 2, topY + headR);
      ctx.lineTo(x + 2, memY - 1);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(x - 2, botY - headR);
      ctx.lineTo(x - 2, memY + 1);
      ctx.moveTo(x + 2, botY - headR);
      ctx.lineTo(x + 2, memY + 1);
      ctx.stroke();

      ctx.fillStyle = "#38bdf8";
      ctx.beginPath();
      ctx.arc(x, topY, headR, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#2dd4bf";
      ctx.beginPath();
      ctx.arc(x, botY, headR, 0, Math.PI * 2);
      ctx.fill();

      if (showGlyco && x % 45 === 24) {
        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(x, topY - headR);
        ctx.lineTo(x - 4, topY - headR - 9);
        ctx.moveTo(x, topY - headR);
        ctx.lineTo(x + 5, topY - headR - 11);
        ctx.stroke();
      }
    }
  }

  function drawChannelProtein(ctx, cx, memY, color = "#a855f7") {
    const halfW = 24;
    const h = 56;
    const openOffset = 9;

    ctx.fillStyle = color;
    ctx.globalAlpha = 0.88;

    ctx.beginPath();
    ctx.roundRect(cx - halfW - openOffset, memY - h / 2, 13, h, 6);
    ctx.fill();

    ctx.beginPath();
    ctx.roundRect(cx + halfW - 13 + openOffset, memY - h / 2, 13, h, 6);
    ctx.fill();

    ctx.globalAlpha = 1;
  }

  function drawPump(ctx, cx, memY, phase) {
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 3;
    ctx.fillStyle = "rgba(245, 158, 11, 0.16)";

    ctx.beginPath();
    ctx.roundRect(cx - 34, memY - 29, 68, 58, 12);
    ctx.fill();
    ctx.stroke();

    ctx.font = "bold 11px sans-serif";
    ctx.fillStyle = phase < 0.5 ? "#fde047" : "#94a3b8";
    ctx.fillText(phase < 0.5 ? "⚡ ATP → ADP" : "Pi libéré", cx - 34, memY + 46);

    // 3 Na+ sortants
    for (let i = 0; i < 3; i++) {
      const p = (phase * 1.2 + i * 0.14) % 1;
      const y = memY + 38 - p * 82;
      const x = cx - 16 + i * 16;
      ctx.fillStyle = "#ef4444";
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.font = "bold 8px sans-serif";
      ctx.fillText("Na⁺", x - 5.5, y + 3);
    }

    // 2 K+ entrants
    for (let j = 0; j < 2; j++) {
      const p = ((phase + 0.45) * 1.2 + j * 0.18) % 1;
      const y = memY - 42 + p * 84;
      const x = cx - 10 + j * 20;
      ctx.fillStyle = "#3b82f6";
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.font = "bold 8px sans-serif";
      ctx.fillText("K⁺", x - 5, y + 3);
    }
  }

  function makeMembraneSim() {
    const simpleMols = Array.from({ length: 8 }, (_, i) => ({
      x: 70 + i * 72,
      prog: (i * 0.17) % 1,
      speed: 0.008 + (i % 3) * 0.002
    }));

    const channelMols = Array.from({ length: 6 }, (_, i) => ({
      prog: (i * 0.22) % 1,
      lane: i % 2
    }));

    return {
      controls: [
        {
          label: "Diffusion Simple",
          fn: () => ({
            mode: "simple",
            info: "Diffusion simple : passage direct de petites molécules apolaires / liposolubles à travers la bicouche lipidique selon le gradient de concentration."
          })
        },
        {
          label: "Diffusion Facilitée (Canaux)",
          fn: () => ({
            mode: "channel",
            info: "Diffusion facilitée : passage de molécules/ions via des canaux membranaires spécifiques selon le gradient, sans ATP."
          })
        },
        {
          label: "Pompe Na⁺/K⁺ (3 Na⁺ sortent / 2 K⁺ entrent)",
          fn: () => ({
            mode: "pump",
            info: "Transport actif primaire : 3 ions Na⁺ sortent et 2 ions K⁺ entrent contre leur gradient grâce à l'hydrolyse d'ATP."
          })
        }
      ],
      draw(ctx, state, tick) {
        const w = ctx.canvas.width;
        const memY = 122;
        const mode = state?.mode || "simple";

        if (mode === "simple") {
          drawBilayer(ctx, w, memY, tick, { showGlyco: true });
          simpleMols.forEach((m) => {
            m.prog += m.speed;
            if (m.prog > 1) m.prog = 0;
            const y = 32 + m.prog * 175;
            const x = m.x + Math.sin(tick * 2 + m.x) * 4;

            ctx.fillStyle = "#fde047";
            ctx.beginPath();
            ctx.arc(x, y, 5.5, 0, Math.PI * 2);
            ctx.fill();
          });
        } else if (mode === "channel") {
          const ch1 = 220;
          const ch2 = 490;
          drawBilayer(ctx, w, memY, tick, { gapChannel: { x: ch1, width: 48 } });
          for (let x = ch2 - 24; x <= ch2 + 24; x += 15) {
            ctx.clearRect(x - 8, memY - 30, 16, 60);
          }
          drawChannelProtein(ctx, ch1, memY, "#a855f7");
          drawChannelProtein(ctx, ch2, memY, "#c084fc");

          channelMols.forEach((m) => {
            m.prog += 0.009;
            if (m.prog > 1) m.prog = 0;
            const cx = m.lane === 0 ? ch1 : ch2;
            const y = 28 + m.prog * 182;

            ctx.fillStyle = "#38bdf8";
            ctx.beginPath();
            ctx.arc(cx, y, 6, 0, Math.PI * 2);
            ctx.fill();
          });
        } else {
          const pumpX = 360;
          drawBilayer(ctx, w, memY, tick, { gapPump: { x: pumpX, width: 68 } });
          drawPump(ctx, pumpX, memY, (tick * 0.12) % 1);
        }
      }
    };
  }

  function makeDivisionSim() {
    const steps = [
      {
        key: "auto",
        label: "Cycle Complet (Début → Fin)",
        info: "Cycle complet : Interphase → Prophase → Métaphase → Anaphase → Télophase & Cytocinèse."
      },
      {
        key: "interphase",
        label: "1. Interphase",
        info: "Interphase : cellule en croissance, chromatine dans le noyau et réplication de l'ADN."
      },
      {
        key: "prophase",
        label: "2. Prophase",
        info: "Prophase : condensation des chromosomes à 2 chromatides et migration des pôles."
      },
      {
        key: "metaphase",
        label: "3. Métaphase",
        info: "Métaphase : alignement des chromosomes sur la plaque équatoriale."
      },
      {
        key: "anaphase",
        label: "4. Anaphase",
        info: "Anaphase : séparation des chromatides sœurs vers les pôles opposés."
      },
      {
        key: "telophase",
        label: "5. Télophase & Cytocinèse",
        info: "Télophase & Cytocinèse : formation de deux cellules filles identiques."
      }
    ];

    function drawPhase(ctx, w, h, stage, localT, tick) {
      const cx = w / 2;
      const cy = h / 2 + 4;
      const colors = ["#f472b6", "#34d399", "#fbbf24", "#60a5fa"];

      ctx.font = "bold 12px sans-serif";
      ctx.fillStyle = "#38bdf8";
      ctx.fillText("Phase : " + stage.toUpperCase(), 16, 20);

      if (stage === "interphase") {
        ctx.strokeStyle = "#22d3ee";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 88, 66, 0, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = "#94a3b8";
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.arc(cx, cy, 34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = "#a78bfa";
        ctx.lineWidth = 1.6;
        for (let i = 0; i < 4; i++) {
          ctx.beginPath();
          ctx.moveTo(cx - 16 + i * 8, cy - 10);
          ctx.bezierCurveTo(cx - 25, cy + 8, cx + 22, cy - 14, cx + 14 - i * 6, cy + 12);
          ctx.stroke();
        }
      } else if (stage === "prophase") {
        ctx.strokeStyle = "#22d3ee";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 94, 70, 0, 0, Math.PI * 2);
        ctx.stroke();

        const poleShift = Math.min(1, localT) * 22;
        ctx.fillStyle = "#facc15";
        ctx.beginPath();
        ctx.arc(cx, cy - 18 - poleShift, 5, 0, Math.PI * 2);
        ctx.arc(cx, cy + 18 + poleShift, 5, 0, Math.PI * 2);
        ctx.fill();

        colors.forEach((col, idx) => {
          const ang = (idx * Math.PI) / 2 + tick * 0.3;
          const rx = cx + Math.cos(ang) * 26;
          const ry = cy + Math.sin(ang) * 18;
          ctx.strokeStyle = col;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(rx - 6, ry - 6);
          ctx.lineTo(rx + 6, ry + 6);
          ctx.moveTo(rx + 6, ry - 6);
          ctx.lineTo(rx - 6, ry + 6);
          ctx.stroke();
        });
      } else if (stage === "metaphase") {
        ctx.strokeStyle = "#22d3ee";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 102, 72, 0, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = "rgba(255,255,255,0.22)";
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(cx, cy - 68);
        ctx.lineTo(cx, cy + 68);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = "rgba(250, 204, 21, 0.35)";
        ctx.lineWidth = 1;
        [-30, -10, 10, 30].forEach((oy) => {
          ctx.beginPath();
          ctx.moveTo(cx - 86, cy);
          ctx.lineTo(cx, cy + oy);
          ctx.lineTo(cx + 86, cy);
          ctx.stroke();
        });

        colors.forEach((col, idx) => {
          const y = cy - 30 + idx * 20;
          ctx.strokeStyle = col;
          ctx.lineWidth = 2.8;
          ctx.beginPath();
          ctx.moveTo(cx - 6, y - 5);
          ctx.lineTo(cx + 6, y + 5);
          ctx.moveTo(cx + 6, y - 5);
          ctx.lineTo(cx - 6, y + 5);
          ctx.stroke();
        });
      } else if (stage === "anaphase") {
        ctx.strokeStyle = "#22d3ee";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 118, 72, 0, 0, Math.PI * 2);
        ctx.stroke();

        const pull = 18 + Math.sin(localT * Math.PI) * 28;
        colors.forEach((col, idx) => {
          const y = cy - 28 + idx * 19;
          ctx.strokeStyle = col;
          ctx.lineWidth = 2.5;

          ctx.beginPath();
          ctx.moveTo(cx - pull, y - 5);
          ctx.lineTo(cx - pull - 7, y);
          ctx.lineTo(cx - pull, y + 5);
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(cx + pull, y - 5);
          ctx.lineTo(cx + pull + 7, y);
          ctx.lineTo(cx + pull, y + 5);
          ctx.stroke();
        });
      } else {
        const sep = 62 + Math.min(1, localT) * 26;
        [cx - sep, cx + sep].forEach((cellX) => {
          ctx.strokeStyle = "#34d399";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(cellX, cy, 56, 0, Math.PI * 2);
          ctx.stroke();

          ctx.strokeStyle = "#93c5fd";
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(cellX, cy, 24, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = "#f472b6";
          ctx.beginPath();
          ctx.arc(cellX - 7, cy - 5, 3, 0, Math.PI * 2);
          ctx.arc(cellX + 7, cy + 6, 3, 0, Math.PI * 2);
          ctx.fill();
        });
      }
    }

    return {
      controls: steps.map((s) => ({
        label: s.label,
        fn: () => ({ mode: s.key, info: s.info })
      })),
      draw(ctx, state, tick) {
        const w = ctx.canvas.width;
        const h = ctx.canvas.height;
        const mode = state?.mode || "auto";

        if (mode === "auto") {
          const order = ["interphase", "prophase", "metaphase", "anaphase", "telophase"];
          const dur = 12;
          const tGlob = (tick * 0.21) % dur;
          const idx = Math.min(order.length - 1, Math.floor((tGlob / dur) * order.length));
          const span = dur / order.length;
          const localT = (tGlob - idx * span) / span;
          drawPhase(ctx, w, h, order[idx], localT, tick);
        } else {
          drawPhase(ctx, w, h, mode, (tick * 0.05) % 1, tick);
        }
      }
    };
  }

  window.mountSimulator = function (simType, container) {
    if (simType !== "membrane_full_sim" && simType !== "cell_cycle_mitosis_meiosis_sim") {
      return baseMountSimulator(simType, container);
    }

    if (typeof window.clearSimTimers === "function") window.clearSimTimers();
    clearInterval(window._anySimTimer);

    const cfg = simType === "membrane_full_sim" ? makeMembraneSim() : makeDivisionSim();

    container.innerHTML = `
      <div>
        <div id="genSimBtns" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;"></div>
        <canvas id="genSimCvs" width="720" height="250" style="width:100%;max-width:720px;background:#050912;border-radius:10px;border:1px solid rgba(56,189,248,0.25);display:block;"></canvas>
        <p id="genSimInfo" style="margin-top:8px;color:#a0f2fe;font-weight:600;font-size:13px;"></p>
      </div>
    `;

    let state = cfg.controls[0].fn();
    const btnsWrap = document.getElementById("genSimBtns");
    const infoEl = document.getElementById("genSimInfo");
    infoEl.innerText = state.info || "";

    cfg.controls.forEach((cItem, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "sim-btn" + (idx === 0 ? " active" : "");
      b.innerText = cItem.label;
      b.onclick = () => {
        document.querySelectorAll("#genSimBtns .sim-btn").forEach((el) => el.classList.remove("active"));
        b.classList.add("active");
        state = cItem.fn();
        infoEl.innerText = state.info || "";
      };
      btnsWrap.appendChild(b);
    });

    let tick = 0;
    window._anySimTimer = setInterval(() => {
      tick += 0.05;
      const cvs = document.getElementById("genSimCvs");
      if (!cvs) return;
      const ctx = cvs.getContext("2d");
      ctx.clearRect(0, 0, cvs.width, cvs.height);
      cfg.draw(ctx, state, tick);
    }, 35);
  };
})();/* ============================================================================
   PATCH FINAL AUTONOME (À COLLER TOUT EN BAS DE script.js)
   Remplace visuellement Membrane, Division et ADN sans toucher au reste
   ============================================================================ */
(function () {
  const TARGETS = {
    membrane: {
      match(text) {
        return text.includes("Bicouche") || text.includes("Diffusion simple") || text.includes("Pompe Na");
      },
      modes: [
        { id: "simple", lbl: "Diffusion Simple", info: "Diffusion simple : passage direct de molécules liposolubles/apolaires à travers la bicouche lipidique." },
        { id: "canal", lbl: "Diffusion Facilitée (Canaux)", info: "Diffusion facilitée : passage via des canaux protéiques membranaires spécifiques selon le gradient." },
        { id: "pompe", lbl: "Pompe Na⁺/K⁺ (3 Na⁺ sort / 2 K⁺ entre)", info: "Pompe Na⁺/K⁺-ATPase : 3 Na⁺ sortent vers l'extérieur et 2 K⁺ entrent vers l'intérieur (ATP)." }
      ],
      draw(ctx, mode, t) {
        const w = ctx.canvas.width, h = ctx.canvas.height, memY = 122;
        ctx.font = "600 11px sans-serif";
        ctx.fillStyle = "#7dd3fc"; ctx.fillText("Milieu extracellulaire", 14, 16);
        ctx.fillStyle = "#6ee7b7"; ctx.fillText("Cytoplasme", 14, h - 8);

        const skipX = mode === "canal" ? [220, 490] : mode === "pompe" ? [360] : [];
        const skipW = mode === "pompe" ? 36 : 26;

        for (let x = 24; x < w - 20; x += 15) {
          if (skipX.some(sx => Math.abs(x - sx) < skipW)) continue;
          const wave = Math.sin(t * 1.4 + x * 0.08) * 1.5;
          const topY = memY - 22 + wave, botY = memY + 22 - wave;
          ctx.strokeStyle = "rgba(148,163,184,0.55)"; ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(x - 2, topY + 5); ctx.lineTo(x - 2, memY - 1);
          ctx.moveTo(x + 2, topY + 5); ctx.lineTo(x + 2, memY - 1);
          ctx.moveTo(x - 2, botY - 5); ctx.lineTo(x - 2, memY + 1);
          ctx.moveTo(x + 2, botY - 5); ctx.lineTo(x + 2, memY + 1);
          ctx.stroke();
          ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(x, topY, 5.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#2dd4bf"; ctx.beginPath(); ctx.arc(x, botY, 5.5, 0, Math.PI * 2); ctx.fill();
        }

        if (mode === "simple") {
          for (let i = 0; i < 8; i++) {
            const p = ((t * 0.16) + i * 0.14) % 1;
            const x = 65 + i * 74 + Math.sin(t * 2 + i) * 4;
            const y = 30 + p * 175;
            ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(x, y, 5.5, 0, Math.PI * 2); ctx.fill();
          }
        } else if (mode === "canal") {
          [220, 490].forEach((cx, idx) => {
            ctx.fillStyle = idx === 0 ? "#a855f7" : "#c084fc";
            ctx.beginPath();
            ctx.roundRect(cx - 28, memY - 28, 12, 56, 5);
            ctx.roundRect(cx + 16, memY - 28, 12, 56, 5);
            ctx.fill();
          });
          for (let i = 0; i < 6; i++) {
            const p = ((t * 0.18) + i * 0.2) % 1;
            const cx = i % 2 === 0 ? 220 : 490;
            ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(cx, 26 + p * 184, 6, 0, Math.PI * 2); ctx.fill();
          }
        } else {
          const px = 360, ph = (t * 0.12) % 1;
          ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 3; ctx.fillStyle = "rgba(245,158,11,0.15)";
          ctx.beginPath(); ctx.roundRect(px - 34, memY - 29, 68, 58, 12); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#fde047"; ctx.font = "bold 11px sans-serif";
          ctx.fillText(ph < 0.5 ? "⚡ ATP → ADP" : "Pi libéré", px - 34, memY + 46);
          for (let i = 0; i < 3; i++) {
            const p = (ph * 1.2 + i * 0.14) % 1;
            const x = px - 16 + i * 16, y = memY + 38 - p * 82;
            ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#fff"; ctx.font = "bold 8px sans-serif"; ctx.fillText("Na⁺", x - 5.5, y + 3);
          }
          for (let j = 0; j < 2; j++) {
            const p = ((ph + 0.45) * 1.2 + j * 0.18) % 1;
            const x = px - 10 + j * 20, y = memY - 42 + p * 84;
            ctx.fillStyle = "#3b82f6"; ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#fff"; ctx.font = "bold 8px sans-serif"; ctx.fillText("K⁺", x - 5, y + 3);
          }
        }
      }
    },

    division: {
      match(text) {
        return text.includes("Mitose") || text.includes("Méiose") || text.includes("Cycle cellulaire") || text.includes("Anaphase");
      },
      modes: [
        { id: "auto", lbl: "Cycle Complet", info: "Déroulement complet : Interphase → Prophase → Métaphase → Anaphase → Télophase & Cytocinèse." },
        { id: "interphase", lbl: "1. Interphase", info: "Interphase : croissance et réplication de l'ADN dans le noyau." },
        { id: "prophase", lbl: "2. Prophase", info: "Prophase : condensation des chromosomes et séparation des pôles." },
        { id: "metaphase", lbl: "3. Métaphase", info: "Métaphase : alignement sur la plaque équatoriale." },
        { id: "anaphase", lbl: "4. Anaphase", info: "Anaphase : séparation des chromatides sœurs vers les pôles." },
        { id: "telophase", lbl: "5. Télophase & Cytocinèse", info: "Télophase & Cytocinèse : formation de 2 cellules filles." }
      ],
      draw(ctx, mode, t) {
        const w = ctx.canvas.width, h = ctx.canvas.height, cx = w / 2, cy = h / 2 + 4;
        const order = ["interphase", "prophase", "metaphase", "anaphase", "telophase"];
        const stage = mode === "auto" ? order[Math.min(4, Math.floor(((t * 0.22) % 10) / 2))] : mode;
        const localT = (t * 0.12) % 1;
        const cols = ["#f472b6", "#34d399", "#fbbf24", "#60a5fa"];

        ctx.font = "bold 12px sans-serif"; ctx.fillStyle = "#38bdf8";
        ctx.fillText("DIVISION CELLULAIRE — " + stage.toUpperCase(), 16, 18);

        if (stage === "interphase") {
          ctx.strokeStyle = "#22d3ee"; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.ellipse(cx, cy, 88, 64, 0, 0, Math.PI * 2); ctx.stroke();
          ctx.strokeStyle = "#94a3b8"; ctx.setLineDash([4, 3]);
          ctx.beginPath(); ctx.arc(cx, cy, 32, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
          ctx.strokeStyle = "#a78bfa"; ctx.lineWidth = 1.6;
          for (let i = 0; i < 4; i++) {
            ctx.beginPath(); ctx.moveTo(cx - 14 + i * 7, cy - 8);
            ctx.bezierCurveTo(cx - 22, cy + 8, cx + 20, cy - 12, cx + 12 - i * 5, cy + 10); ctx.stroke();
          }
        } else if (stage === "prophase") {
          ctx.strokeStyle = "#22d3ee"; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.ellipse(cx, cy, 94, 68, 0, 0, Math.PI * 2); ctx.stroke();
          cols.forEach((c, i) => {
            const a = i * Math.PI / 2 + t * 0.3, rx = cx + Math.cos(a) * 25, ry = cy + Math.sin(a) * 16;
            ctx.strokeStyle = c; ctx.lineWidth = 2.5; ctx.beginPath();
            ctx.moveTo(rx - 6, ry - 6); ctx.lineTo(rx + 6, ry + 6);
            ctx.moveTo(rx + 6, ry - 6); ctx.lineTo(rx - 6, ry + 6); ctx.stroke();
          });
        } else if (stage === "metaphase") {
          ctx.strokeStyle = "#22d3ee"; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.ellipse(cx, cy, 102, 70, 0, 0, Math.PI * 2); ctx.stroke();
          ctx.strokeStyle = "rgba(255,255,255,0.25)"; ctx.setLineDash([5, 5]);
          ctx.beginPath(); ctx.moveTo(cx, cy - 64); ctx.lineTo(cx, cy + 64); ctx.stroke(); ctx.setLineDash([]);
          cols.forEach((c, i) => {
            const y = cy - 28 + i * 19;
            ctx.strokeStyle = c; ctx.lineWidth = 2.8; ctx.beginPath();
            ctx.moveTo(cx - 6, y - 5); ctx.lineTo(cx + 6, y + 5);
            ctx.moveTo(cx + 6, y - 5); ctx.lineTo(cx - 6, y + 5); ctx.stroke();
          });
        } else if (stage === "anaphase") {
          ctx.strokeStyle = "#22d3ee"; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.ellipse(cx, cy, 118, 70, 0, 0, Math.PI * 2); ctx.stroke();
          const pull = 18 + Math.sin(localT * Math.PI) * 28;
          cols.forEach((c, i) => {
            const y = cy - 26 + i * 18;
            ctx.strokeStyle = c; ctx.lineWidth = 2.5; ctx.beginPath();
            ctx.moveTo(cx - pull, y - 5); ctx.lineTo(cx - pull - 7, y); ctx.lineTo(cx - pull, y + 5);
            ctx.moveTo(cx + pull, y - 5); ctx.lineTo(cx + pull + 7, y); ctx.lineTo(cx + pull, y + 5);
            ctx.stroke();
          });
        } else {
          const sep = 62 + localT * 24;
          [cx - sep, cx + sep].forEach(bx => {
            ctx.strokeStyle = "#34d399"; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.arc(bx, cy, 54, 0, Math.PI * 2); ctx.stroke();
            ctx.strokeStyle = "#93c5fd"; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.arc(bx, cy, 22, 0, Math.PI * 2); ctx.stroke();
          });
        }
      }
    },

    dna: {
      match(text) {
        return text.includes("Réplication") && text.includes("Transcription") && text.includes("Traduction");
      },
      modes: [
        { id: "full", lbl: "Cycle Complet (Réplication → Traduction)", info: "Flux complet : fourche & hélicase (réplication) → synthèse ARNm (transcription) → ribosome & protéine (traduction)." },
        { id: "rep", lbl: "1. Fourche & Hélicase", info: "Réplication : l'hélicase ouvre la double hélice au niveau de la fourche ; brin continu et fragments d'Okazaki." },
        { id: "transc", lbl: "2. Transcription", info: "Transcription : synthèse d'ARNm (5'→3') sur matrice ADN (3'→5'), U remplace T." },
        { id: "trad", lbl: "3. Traduction", info: "Traduction : le ribosome lit les codons (AUG → STOP) et forme la chaîne polypeptidique." }
      ],
      draw(ctx, mode, t) {
        const w = ctx.canvas.width, midY = 122;
        const p = (t * 0.14) % 1;
        const step = mode === "full" ? (["rep", "transc", "trad"][Math.floor(((t * 0.25) % 15) / 5)]) : mode;
        const sp = mode === "full" ? (((t * 0.25) % 15) % 5) / 5 : p;

        ctx.font = "bold 12px sans-serif";
        if (step === "rep") {
          const forkX = 150 + sp * 340;
          ctx.fillStyle = "#38bdf8"; ctx.fillText("RÉPLICATION — Fourche & Hélicase", 16, 18);
          ctx.lineWidth = 2.5; ctx.strokeStyle = "#f472b6"; ctx.beginPath();
          for (let x = forkX; x < w - 24; x += 4) {
            const y = midY + Math.sin((x - forkX) * 0.09 + t * 2) * 20;
            x === forkX ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
          }
          ctx.stroke();
          ctx.strokeStyle = "#38bdf8"; ctx.beginPath();
          for (let x = forkX; x < w - 24; x += 4) {
            const y = midY - Math.sin((x - forkX) * 0.09 + t * 2) * 20;
            x === forkX ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
          }
          ctx.stroke();
          ctx.strokeStyle = "#f472b6"; ctx.beginPath(); ctx.moveTo(24, midY - 34); ctx.lineTo(forkX, midY); ctx.stroke();
          ctx.strokeStyle = "#38bdf8"; ctx.beginPath(); ctx.moveTo(24, midY + 34); ctx.lineTo(forkX, midY); ctx.stroke();
          ctx.strokeStyle = "#34d399"; ctx.beginPath(); ctx.moveTo(24, midY - 22); ctx.lineTo(forkX - 10, midY - 6); ctx.stroke();
          ctx.strokeStyle = "#fbbf24";
          for (let i = 0; i < 3; i++) {
            const sx = 34 + i * 38;
            if (sx + 24 < forkX) { ctx.beginPath(); ctx.moveTo(sx, midY + 22); ctx.lineTo(sx + 24, midY + 22); ctx.stroke(); }
          }
          ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.arc(forkX, midY, 13, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#050912"; ctx.font = "bold 9px sans-serif"; ctx.fillText("Hél", forkX - 7, midY + 3);
        } else if (step === "transc") {
          ctx.fillStyle = "#34d399"; ctx.fillText("TRANSCRIPTION — Synthèse d'ARNm (U remplace T)", 16, 18);
          ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(40, 95); ctx.lineTo(640, 95); ctx.stroke();
          const len = Math.max(40, sp * 540);
          ctx.strokeStyle = "#34d399"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(40, 145); ctx.lineTo(40 + len, 145); ctx.stroke();
          ctx.fillStyle = "#a855f7"; ctx.beginPath(); ctx.arc(40 + len, 120, 14, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#fff"; ctx.font = "bold 9px sans-serif"; ctx.fillText("Pol", 33 + len, 123);
        } else {
          ctx.fillStyle = "#fbbf24"; ctx.fillText("TRADUCTION — Ribosome & Chaîne Polypeptidique", 16, 18);
          ctx.strokeStyle = "#34d399"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(50, 92); ctx.lineTo(660, 92); ctx.stroke();
          const ribX = 90 + sp * 460;
          ctx.fillStyle = "rgba(59,130,246,0.25)"; ctx.strokeStyle = "#60a5fa"; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.roundRect(ribX - 36, 68, 72, 48, 12); ctx.fill(); ctx.stroke();
          const aas = ["Met", "Ser", "Gly", "Thr", "Lys", "STOP"];
          const cnt = Math.min(5, Math.floor(sp * 5) + 1);
          for (let i = 0; i < cnt; i++) {
            const ax = 95 + i * 75;
            if (i > 0) { ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ax - 62, 46); ctx.lineTo(ax - 12, 46); ctx.stroke(); }
            ctx.fillStyle = "#ec4899"; ctx.beginPath(); ctx.arc(ax, 46, 12, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#fff"; ctx.font = "bold 8px sans-serif"; ctx.fillText(aas[i], ax - 9, 49);
          }
        }
      }
    }
  };

  let activeTimer = null;
  let tick = 0;

  function upgradeBoxes() {
    document.querySelectorAll(".sim-box").forEach((box) => {
      if (box.dataset.patched === "1") return;
      const txt = box.innerText || "";
      const key = Object.keys(TARGETS).find(k => TARGETS[k].match(txt));
      if (!key) return;

      box.dataset.patched = "1";
      const cfg = TARGETS[key];
      let currentMode = cfg.modes[0].id;

      box.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;"></div>
        <canvas width="720" height="250" style="width:100%;max-width:720px;background:#050912;border-radius:10px;border:1px solid rgba(56,189,248,0.25);display:block;"></canvas>
        <p style="margin-top:8px;color:#a0f2fe;font-weight:600;font-size:13px;">${cfg.modes[0].info}</p>
      `;

      const btnsDiv = box.querySelector("div");
      const cvs = box.querySelector("canvas");
      const infoP = box.querySelector("p");

      cfg.modes.forEach((m, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "sim-btn" + (idx === 0 ? " active" : "");
        btn.innerText = m.lbl;
        btn.onclick = () => {
          btnsDiv.querySelectorAll("button").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          currentMode = m.id;
          infoP.innerText = m.info;
        };
        btnsDiv.appendChild(btn);
      });

      clearInterval(activeTimer);
      activeTimer = setInterval(() => {
        tick += 0.05;
        if (!document.body.contains(cvs)) return;
        const ctx = cvs.getContext("2d");
        ctx.clearRect(0, 0, cvs.width, cvs.height);
        cfg.draw(ctx, currentMode, tick);
      }, 35);
    });
  }

  new MutationObserver(upgradeBoxes).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener("load", upgradeBoxes);
})();/* ============================================================================
   MISE À JOUR RÉPLICATION : HÉLICASE JUSQU'AU BOUT + PRIMASE + POL 5'->3' + OKAZAKI
   À coller tout en bas de script.js
   ============================================================================ */
(function () {
  const oldInterval = window.setInterval;
  window.setInterval = function (fn, ms, ...args) {
    if (ms === 35 && String(fn).includes("cfg.draw")) {
      const wrapped = function () {
        const result = fn.apply(this, arguments);
        const cvs = document.querySelector(".sim-box canvas");
        const activeBtn = document.querySelector(".sim-box button.active");
        if (cvs && activeBtn && activeBtn.innerText.includes("Fourche")) {
          const ctx = cvs.getContext("2d");
          const w = cvs.width;
          const midY = 122;
          const t = (performance.now() * 0.001);
          const p = (t * 0.14) % 1; // من 0 إلى 1 من البداية حتى نهاية اللولب

          // يبدأ من اليسار (x = 70) ويمتد حتى آخر اللولب المزدوج (x = w - 35)
          const startX = 70;
          const endX = w - 35;
          const forkX = startX + p * (endX - startX);
          const spread = Math.min(36, 12 + p * 26);

          ctx.clearRect(0, 0, w, cvs.height);
          ctx.font = "bold 12px sans-serif";
          ctx.fillStyle = "#38bdf8";
          ctx.fillText(
            "RÉPLICATION (5'→3') : Hélicase → Primase (Amorce) → ADN Pol → Fragments d'Okazaki",
            16,
            18
          );

          // 1) الجزء المتبقي من اللولب المزدوج غير المفتوح حتى النهاية
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = "#f472b6";
          ctx.beginPath();
          for (let x = forkX; x <= endX; x += 4) {
            const yTop = midY - spread * (1 - (x - forkX) / Math.max(1, endX - forkX)) + Math.sin((x - forkX) * 0.1 + t * 4) * 14;
            x === forkX ? ctx.moveTo(x, yTop) : ctx.lineTo(x, yTop);
          }
          ctx.stroke();

          ctx.strokeStyle = "#38bdf8";
          ctx.beginPath();
          for (let x = forkX; x <= endX; x += 4) {
            const yBot = midY + spread * (1 - (x - forkX) / Math.max(1, endX - forkX)) - Math.sin((x - forkX) * 0.1 + t * 4) * 14;
            x === forkX ? ctx.moveTo(x, yBot) : ctx.lineTo(x, yBot);
          }
          ctx.stroke();

          // 2) السلسلتان الأصليتان المفتوحتان (القالب العلوي 3'->5' والقالب السفلي 5'->3')
          const topTemplateY = midY - spread;
          const botTemplateY = midY + spread;

          ctx.strokeStyle = "#f472b6";
          ctx.beginPath();
          ctx.moveTo(startX, topTemplateY);
          ctx.lineTo(forkX, midY);
          ctx.stroke();

          ctx.strokeStyle = "#38bdf8";
          ctx.beginPath();
          ctx.moveTo(startX, botTemplateY);
          ctx.lineTo(forkX, midY);
          ctx.stroke();

          // 3) الخيط المستمر (Brin continu : 5' -> 3') على القالب العلوي (3' -> 5')
          const contEndX = Math.max(startX + 18, forkX - 10);
          ctx.strokeStyle = "#34d399";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(startX + 14, topTemplateY + 10);
          ctx.lineTo(contEndX, topTemplateY + 10);
          ctx.stroke();

          // سهم اتجاه البناء 5' -> 3' للخيط المستمر
          ctx.fillStyle = "#34d399";
          ctx.beginPath();
          ctx.moveTo(contEndX + 5, topTemplateY + 10);
          ctx.lineTo(contEndX - 3, topTemplateY + 6);
          ctx.lineTo(contEndX - 3, topTemplateY + 14);
          ctx.fill();

          // 4) شظايا Okazaki + الأمورسات (Primase) على القالب السفلي (5' -> 3')
          // كل شظية تتكون من أمورسة (أصفر/برتقالي) ثم امتداد ADN polymérase نحو اليسار (5' -> 3')
          const fragSpan = 56;
          const maxFrags = Math.floor((forkX - startX - 15) / fragSpan);
          for (let i = 0; i <= maxFrags; i++) {
            const fragAnchorX = startX + 20 + i * fragSpan;
            if (fragAnchorX >= forkX - 12) break;

            const fragLen = Math.min(34, Math.max(8, (forkX - 14 - fragAnchorX)));
            const leftTipX = fragAnchorX;
            const rightPrimerX = fragAnchorX + fragLen;

            // أمورسة ARN (وضعها ADN primase)
            ctx.strokeStyle = "#fde047";
            ctx.lineWidth = 3.5;
            ctx.beginPath();
            ctx.moveTo(rightPrimerX - 7, botTemplateY - 10);
            ctx.lineTo(rightPrimerX, botTemplateY - 10);
            ctx.stroke();

            // امتداد شظية Okazaki بواسطة ADN polymérase (5' -> 3')
            ctx.strokeStyle = "#fb923c";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(rightPrimerX - 7, botTemplateY - 10);
            ctx.lineTo(leftTipX, botTemplateY - 10);
            ctx.stroke();

            // سهم اتجاه 5' -> 3' لشظية Okazaki
            ctx.fillStyle = "#fb923c";
            ctx.beginPath();
            ctx.moveTo(leftTipX - 4, botTemplateY - 10);
            ctx.lineTo(leftTipX + 3, botTemplateY - 14);
            ctx.lineTo(leftTipX + 3, botTemplateY - 6);
            ctx.fill();
          }

          // 5) إنزيم Hélicase عند رأس الشوكة يقطع حتى النهاية
          ctx.fillStyle = "#ef4444";
          ctx.beginPath();
          ctx.arc(forkX, midY, 12, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#fff";
          ctx.font = "bold 8.5px sans-serif";
          ctx.fillText("Hél", forkX - 7, midY + 3);

          // 6) إنزيم ADN primase يضع الأمورسة قرب الشوكة
          if (forkX > startX + 35) {
            const primX = forkX - 18;
            const primY = botTemplateY - 22;
            ctx.fillStyle = "#eab308";
            ctx.beginPath();
            ctx.arc(primX, primY, 9, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#050912";
            ctx.font = "bold 7.5px sans-serif";
            ctx.fillText("Pri", primX - 6, primY + 3);
          }

          // 7) إنزيم ADN polymérase يبني 5' -> 3'
          const polX = Math.max(startX + 26, forkX - 24);
          const polY = topTemplateY + 22;
          ctx.fillStyle = "#a855f7";
          ctx.beginPath();
          ctx.arc(polX, polY, 9.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#fff";
          ctx.font = "bold 7.5px sans-serif";
          ctx.fillText("Pol", polX - 6.5, polY + 3);

          // تسميات الاتجاهات والشرح
          ctx.font = "bold 10px monospace";
          ctx.fillStyle = "#e2e8f0";
          ctx.fillText("3'", startX - 16, topTemplateY + 3);
          ctx.fillText("5'", startX - 16, topTemplateY + 13);
          ctx.fillText("5'", startX - 16, botTemplateY + 3);
          ctx.fillText("3'", startX - 16, botTemplateY - 7);

          ctx.font = "10px sans-serif";
          ctx.fillStyle = "#cbd5e1";
          ctx.fillText("Brin continu (5'→3')", startX + 14, topTemplateY - 8);
          ctx.fillText("Amorce (jaune) + Okazaki (orange, 5'→3')", startX + 14, botTemplateY + 15);
        }
        return result;
      };
      return oldInterval.call(this, wrapped, ms, ...args);
    }
    return oldInterval.call(this, fn, ms, ...args);
  };
})();/* ============================================================================
   PATCH DIRECT POUR biomolecules_gl (À COLLER TOUT EN BAS DE script.js)
   ============================================================================ */
(function () {
  if (typeof window.mountSimulator !== "function") return;

  const prevMountGl = window.mountSimulator;

  const MODES = [
    {
      id: "cyclisation",
      label: "1. Cyclisation & Mutarotation (α / β)",
      steps: [
        "Étape 1/3 — Fischer (Série D) : le -OH du dernier carbone asymétrique (C(n-1)) est à droite ; le groupement carbonyle (C1 aldose ou C2 cétose) est prêt pour la cyclisation.",
        "Étape 2/3 — Passage à Haworth : à droite → en bas, à gauche → en haut, et -CH₂OH en haut (série D). Cycle pyranique (6 sommets) ou furanique (5 sommets).",
        "Étape 3/3 — Mutarotation (α / β) : en solution, équilibre entre l'anomère α (-OH en bas) et l'anomère β (-OH en haut) via la forme linéaire."
      ]
    },
    {
      id: "epimerie",
      label: "2. Épimères, 2ᴺ & Osazones",
      steps: [
        "Étape 1/3 — Stéréoisomères (2ᴺ) : Aldohexose (n = 6) → 4 C* → 2⁴ = 16 stéréoisomères (8 D, 8 L). Cétohexose (n = 6) → 3 C* → 2³ = 8 stéréoisomères.",
        "Étape 2/3 — Épimères : D-Mannose = épimère du D-Glucose en C2 ; D-Galactose = épimère du D-Glucose en C4.",
        "Étape 3/3 — Osazones : D-Glucose, D-Mannose et D-Fructose donnent la même osazone (même configuration de C3 à C6)."
      ]
    },
    {
      id: "biot",
      label: "3. Loi de Biot & Calcul du PRS ([α])",
      steps: [
        "Étape 1/3 — Longueur en dm : L(dm) = L(cm) / 10 (ex. 20 cm = 2 dm).",
        "Étape 2/3 — Loi de Biot : α = [α] · Cₘ(g/mL) · L(dm) → [α] = α / (Cₘ · L).",
        "Étape 3/3 — Concentrations : Cₘ(g/L) = Cₘ(g/mL) × 1000 ; concentration molaire C (mol/L) = Cₘ(g/L) / M."
      ]
    }
  ];

  function drawSimGl(ctx, modeId, stepIdx, vals, t) {
    const w = ctx.canvas.width, h = ctx.canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.font = "bold 12px sans-serif";

    if (modeId === "cyclisation") {
      ctx.fillStyle = "#38bdf8";
      if (stepIdx === 0) {
        ctx.fillText("Étape 1 : Chaîne linéaire de Fischer (Série D → -OH en C(n-1) à droite)", 16, 22);
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(140, 48); ctx.lineTo(140, 205); ctx.stroke();
        const rows = ["C1: CHO", "C2: -OH (droite)", "C3: -OH (gauche)", "C4: -OH (droite)", "C5: -OH (D → droite)", "C6: -CH₂OH"];
        rows.forEach((txt, i) => {
          const y = 52 + i * 28;
          ctx.fillStyle = i === 0 ? "#fde047" : i === 4 ? "#34d399" : "#e2e8f0";
          ctx.fillText(txt, 165, y);
          ctx.beginPath(); ctx.arc(140, y - 4, 4, 0, Math.PI * 2); ctx.fill();
        });
      } else if (stepIdx === 1) {
        ctx.fillText("Étape 2 : Fischer → Haworth (Droite = Bas | Gauche = Haut | D = CH₂OH Haut)", 16, 22);
        const cx = 360, cy = 128;
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const ang = -Math.PI / 2 + (i * Math.PI) / 3;
          const px = cx + Math.cos(ang) * 58;
          const py = cy + Math.sin(ang) * 42;
          i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        }
        ctx.closePath(); ctx.stroke();
        ctx.fillStyle = "#34d399"; ctx.fillText("CH₂OH (haut - Série D)", cx - 64, cy - 52);
        ctx.fillStyle = "#fbbf24"; ctx.fillText("OH (gauche → haut)", cx + 50, cy - 14);
        ctx.fillStyle = "#93c5fd"; ctx.fillText("OH (droite → bas)", cx - 52, cy + 64);
      } else {
        ctx.fillText("Étape 3 : Mutarotation entre anomères α (OH bas) et β (OH haut)", 16, 22);
        const pulse = 0.5 + 0.5 * Math.sin(t * 2);
        ctx.strokeStyle = "#34d399"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(225, 125, 44, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = "#34d399"; ctx.fillText("α (-OH en bas)", 172, 70);
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(225, 176, 5.5 + pulse * 2, 0, Math.PI * 2); ctx.fill();

        ctx.strokeStyle = "#a855f7"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(495, 125, 44, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = "#c084fc"; ctx.fillText("β (-OH en haut)", 442, 70);
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(495, 74, 5.5 + (1 - pulse) * 2, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = "#38bdf8"; ctx.font = "bold 16px sans-serif";
        ctx.fillText("⇄", 352, 130);
      }
    } else if (modeId === "epimerie") {
      ctx.fillStyle = "#34d399";
      if (stepIdx === 0) {
        ctx.fillText("Étape 1 : Nombre de stéréoisomères = 2ᴺ (Aldose : n - 2 | Cétose : n - 3)", 16, 22);
        ctx.fillStyle = "#93c5fd";
        ctx.fillText("Aldohexose (n = 6) : N = 4 C* → 2⁴ = 16 stéréoisomères (8 D et 8 L)", 32, 72);
        ctx.fillText("Cétohexose (n = 6) : N = 3 C* → 2³ = 8 stéréoisomères (4 D et 4 L)", 32, 110);
        ctx.fillStyle = "#fde047";
        ctx.fillText("Dihydroxyacétone (0 C*) : achiral, ni D ni L", 32, 148);
      } else if (stepIdx === 1) {
        ctx.fillText("Étape 2 : Épimères du D-Glucose (un seul carbone asymétrique différent)", 16, 22);
        ctx.fillStyle = "#e2e8f0"; ctx.fillText("D-Glucose : C2(droite), C3(gauche), C4(droite)", 32, 72);
        ctx.fillStyle = "#f472b6"; ctx.fillText("D-Mannose (épimère en C2) : seul C2 change → C2(gauche)", 32, 110);
        ctx.fillStyle = "#38bdf8"; ctx.fillText("D-Galactose (épimère en C4) : seul C4 change → C4(gauche)", 32, 148);
      } else {
        ctx.fillText("Étape 3 : Même osazone (D-Glucose, D-Mannose et D-Fructose)", 16, 22);
        ["D-Glucose", "D-Mannose (épimère C2)", "D-Fructose (cétose)"].forEach((lbl, idx) => {
          const y = 66 + idx * 38;
          ctx.fillStyle = "#1e293b"; ctx.fillRect(32, y - 14, 225, 24);
          ctx.fillStyle = "#f8fafc"; ctx.fillText(lbl, 42, y + 2);
          ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(265, y - 2); ctx.lineTo(355, y - 2); ctx.stroke();
        });
        ctx.fillStyle = "#14532d"; ctx.strokeStyle = "#34d399"; ctx.lineWidth = 2;
        ctx.fillRect(365, 68, 310, 58); ctx.strokeRect(365, 68, 310, 58);
        ctx.fillStyle = "#6ee7b7";
        ctx.fillText("MÊME OSAZONE (C3 → C6 identiques)", 380, 102);
      }
    } else {
      const { alpha, lenCm, concGml, molarMass } = vals;
      const lenDm = lenCm / 10;
      const prs = lenDm * concGml !== 0 ? alpha / (lenDm * concGml) : 0;
      const concGl = concGml * 1000;
      const concMol = molarMass > 0 ? concGl / molarMass : 0;

      ctx.fillStyle = "#fbbf24";
      ctx.fillText(`Étape ${stepIdx + 1} — Loi de Biot : α = [α] · Cₘ(g/mL) · L(dm)`, 16, 22);

      const rotRad = ((alpha * Math.sin(t * 2)) * Math.PI) / 180;
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(40, 115); ctx.lineTo(240, 115); ctx.stroke();

      ctx.save();
      ctx.translate(145, 115);
      ctx.rotate(rotRad);
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(0, 30); ctx.stroke();
      ctx.restore();

      ctx.font = "12px monospace"; ctx.fillStyle = "#e2e8f0";
      ctx.fillText(`• L = ${lenCm} cm = ${lenDm.toFixed(2)} dm`, 275, 62);
      ctx.fillText(`• α = ${alpha >= 0 ? "+" : ""}${alpha}° | Cₘ = ${concGml} g/mL (${concGl.toFixed(1)} g/L)`, 275, 90);
      ctx.fillStyle = "#6ee7b7";
      ctx.fillText(`• [α] = ${prs >= 0 ? "+" : ""}${prs.toFixed(2)} °·mL·g⁻¹·dm⁻¹`, 275, 118);
      ctx.fillStyle = "#93c5fd";
      ctx.fillText(`• C (M = ${molarMass} g/mol) = ${concMol.toFixed(3)} mol/L`, 275, 146);
    }
  }

  window.mountSimulator = function (simType, container) {
    const s = String(simType || "").toLowerCase();
    if (!s.includes("biomolecules_gl") && !s.includes("glucid")) {
      return prevMountGl(simType, container);
    }

    if (typeof window.clearSimTimers === "function") window.clearSimTimers();
    clearInterval(window._anySimTimer);
    clearInterval(window._glSimTimer);

    container.innerHTML = `
      <div class="sim-box" style="padding:16px;border-radius:12px;">
        <div id="glModeBtns" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;"></div>
        <div id="glStepBtns" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;"></div>
        <canvas id="glSimCvs" width="720" height="215" style="width:100%;max-width:720px;background:#050912;border-radius:10px;border:1px solid rgba(56,189,248,0.25);display:block;"></canvas>
        <div id="glBiotInputs" style="display:none;flex-wrap:wrap;gap:12px;margin-top:10px;padding:10px;background:rgba(15,23,42,0.85);border-radius:8px;font-size:12px;color:#cbd5e1;">
          <label>α (°): <input id="glAlpha" type="number" step="0.05" value="2.85" style="width:70px;background:#050912;color:#fff;border:1px solid #475569;border-radius:4px;padding:2px 6px;"></label>
          <label>L (cm): <input id="glLen" type="number" step="1" value="20" style="width:65px;background:#050912;color:#fff;border:1px solid #475569;border-radius:4px;padding:2px 6px;"></label>
          <label>Cₘ (g/mL): <input id="glConc" type="number" step="0.005" value="0.075" style="width:75px;background:#050912;color:#fff;border:1px solid #475569;border-radius:4px;padding:2px 6px;"></label>
          <label>M (g/mol): <input id="glMass" type="number" step="1" value="150" style="width:70px;background:#050912;color:#fff;border:1px solid #475569;border-radius:4px;padding:2px 6px;"></label>
        </div>
        <p id="glStepText" style="margin-top:10px;color:#a0f2fe;font-weight:600;font-size:13px;line-height:1.5;"></p>
      </div>
    `;

    let mIdx = 0, sIdx = 0;
    const modeWrap = document.getElementById("glModeBtns");
    const stepWrap = document.getElementById("glStepBtns");
    const stepText = document.getElementById("glStepText");
    const biotInputs = document.getElementById("glBiotInputs");

    function refreshSteps() {
      stepWrap.innerHTML = "";
      const curMode = MODES[mIdx];
      curMode.steps.forEach((_, idx) => {
        const sb = document.createElement("button");
        sb.type = "button";
        sb.className = "sim-btn" + (idx === sIdx ? " active" : "");
        sb.innerText = `Étape ${idx + 1}`;
        sb.onclick = () => {
          sIdx = idx;
          refreshSteps();
        };
        stepWrap.appendChild(sb);
      });
      stepText.innerText = curMode.steps[sIdx];
      biotInputs.style.display = curMode.id === "biot" ? "flex" : "none";
    }

    MODES.forEach((m, idx) => {
      const mb = document.createElement("button");
      mb.type = "button";
      mb.className = "sim-btn" + (idx === 0 ? " active" : "");
      mb.innerText = m.label;
      mb.onclick = () => {
        modeWrap.querySelectorAll(".sim-btn").forEach((el) => el.classList.remove("active"));
        mb.classList.add("active");
        mIdx = idx;
        sIdx = 0;
        refreshSteps();
      };
      modeWrap.appendChild(mb);
    });

    refreshSteps();

    let t = 0;
    window._glSimTimer = setInterval(() => {
      t += 0.04;
      const cvs = document.getElementById("glSimCvs");
      if (!cvs) return;
      const ctx = cvs.getContext("2d");
      const vals = {
        alpha: parseFloat(document.getElementById("glAlpha")?.value) || 0,
        lenCm: parseFloat(document.getElementById("glLen")?.value) || 20,
        concGml: parseFloat(document.getElementById("glConc")?.value) || 0.075,
        molarMass: parseFloat(document.getElementById("glMass")?.value) || 150
      };
      drawSimGl(ctx, MODES[mIdx].id, sIdx, vals, t);
    }, 35);
  };
})();// تغليف جميع الجداول تلقائياً لتعمل بسلاسة على الهاتف
const wrapTables = () => {
  document.querySelectorAll('table').forEach((table) => {
    if (!table.parentElement.classList.contains('table-responsive')) {
      const wrapper = document.createElement('div');
      wrapper.className = 'table-responsive';
      table.parentNode.insertBefore(wrapper, table);
      wrapper.appendChild(table);
    }
  });
};

// مراقبة أي محتوى جديد يُضاف للصفحة وتطبيق التغليف عليه فوراً
const observer = new MutationObserver(wrapTables);
observer.observe(document.body, { childList: true, subtree: true });
wrapTables();
