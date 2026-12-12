// ==================== MICROBIOLOGIE : CONTENU COMPLET (CHAPITRES 1 À 7) ====================
const MICROBIOLOGIE_COURSE_AXES = [
  {
    title: "Chapitre 1 : Le Monde Microbien & Historique",
    summary: "Définitions, débat génération spontanée vs biogenèse, postulats de Koch, disciplines appliquées, classification en 3 domaines (Woese) et virus.",
    content: `
      <div class="micro-course-block">
        <h4>SCIENCES DE LA VIE (SVI - SEMESTRE 3) — SYNTHÈSE COMPLÈTE &amp; PRÉPARATION AUX EXAMENS</h4>
        <p><strong>MICROBIOLOGIE GÉNÉRALE</strong> — Cours détaillés, démonstrations, schémas explicatifs, exercices corrigés (TD) et pièges d'examens (Chapitres 1 à 7).</p>

        <h5>PARTIE 1 : CHAPITRE 1 - LE MONDE MICROBIEN &amp; HISTORIQUE</h5>
        <h6>1. Résumé Détaillé du Cours</h6>

        <p><strong>A. Définitions &amp; Objet de la Microbiologie</strong></p>
        <p><strong>Définition classique :</strong> La microbiologie est l'étude des organismes vivants invisibles à l'œil nu, ayant un diamètre généralement inférieur à 1 mm. Cela regroupe les bactéries, les virus, les protozoaires, certaines algues et champignons microscopiques.</p>
        <p><strong>Définition selon Roger Stanier (1916-1982) :</strong> Devant la présence d'organismes microscopiques visibles à l'œil nu (ex. certaines algues ou moisissures), Stanier a défini la microbiologie par ses techniques de travail spécifiques : isolement d'une souche pure à partir d'une population, culture sur milieux nutritifs synthétiques ou complexes, et stérilisation.</p>

        <p><strong>B. Historique &amp; Réfutation de la Génération Spontanée</strong></p>
        <p><strong>Premières observations :</strong> Le Hollandais Antonie van Leeuwenhoek (1632-1723) construit des microscopes simples (lentilles biconvexes grossissant de 50 à 300 fois) et observe pour la première fois les « animalcules » (bactéries et protozoaires).</p>
        <p><strong>Le débat Abiogenèse (Génération Spontanée) vs Biogenèse :</strong></p>
        <ul>
          <li><strong>Aristote (384-322 av. J.-C.) :</strong> Théorie de l'abiogenèse (la vie émerge spontanément de la matière inerte).</li>
          <li><strong>Francesco Redi (1668) :</strong> Démontre que les asticots sur la viande proviennent des œufs déposés par les mouches et ne naissent pas spontanément (expérience avec flacons ouverts, fermés et recouverts de gaze fine).</li>
          <li><strong>John Needham (1748) :</strong> Fait bouillir du bouillon de mouton, le scelle après chauffage et observe un trouble microbien. Il conclut à tort à l'existence d'une « force vitale ».</li>
          <li><strong>Lazzaro Spallanzani (1729-1799) :</strong> Améliore le protocole de Needham en scellant hermétiquement les flacons avant un chauffage prolongé (3/4 h) : aucune croissance n'apparaît.</li>
          <li><strong>Louis Pasteur (1822-1895) :</strong> Apporte la preuve définitive du refus de la génération spontanée grâce à l'expérience des flacons à col de cygne. Mécanisme : Le bouillon nutritif est porté à ébullition dans un flacon dont le col est étiré en « S ». L'air entre librement, mais les poussières et les germes s'arrêtent par gravité dans la courbure du col. Le liquide reste stérile indéfiniment. Si le col est cassé ou si le liquide entre en contact avec le coude, la culture se trouble immédiatement.</li>
          <li><strong>John Tyndall (1877) :</strong> Confirme le rôle de la poussière comme vecteur de germes et découvre des formes bactériennes extrêmement thermorésistantes (les endospores).</li>
        </ul>

        <p><strong>C. Théorie des Germes &amp; Postulats de Koch</strong></p>
        <p>Robert Koch (1843-1910) établit la méthodologie scientifique permettant de prouver qu'un microorganisme spécifique est le responsable d'une maladie donnée. Il applique ses méthodes à <em>Bacillus anthracis</em> (fièvre charbonneuse) et <em>Mycobacterium tuberculosis</em> (tuberculose).</p>
        <p><strong>Les 4 Postulats de Koch (Indispensables pour l'examen) :</strong></p>
        <ol>
          <li>Le microorganisme suspect doit être présent dans chaque cas de maladie, et absent des organismes sains.</li>
          <li>Le microorganisme doit être isolé de l'hôte malade et cultivé en culture pure.</li>
          <li>La même maladie doit se développer lorsqu'on inocule cette culture pure à un hôte sain et réceptif.</li>
          <li>Le même microorganisme doit être ré-isolé à partir de l'hôte rendu malade.</li>
        </ol>
        <p><strong>Figure 1.1 :</strong> Protocole expérimental de démonstration de l'étiologie microbienne (Postulats de Koch) : Organisme malade (1. Présence germe) → [Isolement] → Culture pure (2. Gélose nutritive) → [Inoculation] → Hôte sain infecté (3. Mêmes symptômes) → [Ré-isolement] → Même Culture (4. Identification).</p>

        <p><strong>D. Naissance des Disciplines Appliquées</strong></p>
        <p><strong>Vaccination (Pasteur) :</strong> Découverte de l'atténuation sur le choléra des poules (les cultures vieillies protègent contre les réinfections par des cultures fraîches virulentes) et création du vaccin contre la rage.</p>
        <p><strong>Antitoxines (von Behring &amp; Kitasato) :</strong> Production de l'antitoxine du tétanos par injection de toxine inactivée chez le lapin.</p>
        <p><strong>Microbiologie industrielle (Pasteur) :</strong> Démontre que les fermentations (alcoolique, lactique) sont dues à l'activité métabolique de levures et bactéries spécifiques, infirmant la théorie des instabilités chimiques.</p>
        <p><strong>Écologie microbienne :</strong></p>
        <ul>
          <li><strong>Sergei Winogradsky (1856-1953) :</strong> Découvre la chimiolithotrophie (bactéries oxydant le fer, le soufre ou l'ammoniac) et la fixation d'azote par des bactéries anaérobies.</li>
          <li><strong>Martinus Beijerinck (1851-1931) :</strong> Isole <em>Azotobacter</em> (fixatrice d'azote aérobie), <em>Rhizobium</em> (symbiotique des légumineuses) et développe les cultures d'enrichissement et l'usage de milieux sélectifs.</li>
        </ul>

        <p><strong>E. Taxonomie : La Classification en 3 Domaines (Woese, 1990)</strong></p>
        <p>Historiquement, la classification est passée de 2 règnes (Linné), à 3 règnes (Haeckel, 1866 : Protistes, Plantes, Animaux), puis à 5 règnes (Whittaker, 1969 : Monères, Protistes, Fungi, Plantes, Animaux). En 1990, Carl Woese introduit la classification phylogénétique fondée sur la séquence de l'ARNr 16S / 18S, divisant le vivant en 3 Domaines :</p>
        <table class="micro-table">
          <thead>
            <tr>
              <th>Caractéristiques</th>
              <th>Domaine Bacteria</th>
              <th>Domaine Archaea</th>
              <th>Domaine Eucarya</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Enveloppe nucléaire</td>
              <td>Absente</td>
              <td>Absente</td>
              <td>Présente</td>
            </tr>
            <tr>
              <td>Organites membraneux</td>
              <td>Absents</td>
              <td>Absents</td>
              <td>Présents</td>
            </tr>
            <tr>
              <td>Peptidoglycane dans la paroi</td>
              <td>Présent</td>
              <td>Absent</td>
              <td>Absent</td>
            </tr>
            <tr>
              <td>Lipides membranaires</td>
              <td>Chaînes carbonées linéaires (liaisons ester)</td>
              <td>Chaînes ramifiées d'isoprène (liaisons éther)</td>
              <td>Chaînes carbonées linéaires (liaisons ester)</td>
            </tr>
            <tr>
              <td>ARN polymérase</td>
              <td>Un seul type</td>
              <td>Plusieurs types</td>
              <td>Plusieurs types</td>
            </tr>
            <tr>
              <td>Initiateur de traduction</td>
              <td>Formyl-méthionine (fMet)</td>
              <td>Méthionine (Met)</td>
              <td>Méthionine (Met)</td>
            </tr>
            <tr>
              <td>Sensibilité au chloramphenicol / streptomycine</td>
              <td>Inhibition de la croissance</td>
              <td>Aucune inhibition</td>
              <td>Aucune inhibition</td>
            </tr>
            <tr>
              <td>Forme de l'ADN chromosomique</td>
              <td>Circulaire (anneau)</td>
              <td>Circulaire (anneau)</td>
              <td>Linéaire</td>
            </tr>
          </tbody>
        </table>
        <p><strong>Les Virus :</strong> Entités acellulaires de 20 à 300 nm, composées d'un génome (ADN ou ARN) protégé par une capside protéique. Parasites intracellulaires obligatoires, ils ne possèdent pas de métabolisme propre et ne sont affectés à aucun des 5 règnes ni aux 3 domaines cellulaires.</p>

        <h6>2. Exercice Corrigé &amp; Démonstration Raisonnée</h6>
        <p><strong>Exercice d'Application (Type Examen SVI S3) :</strong> Une souche bactérienne inconnue X est isolée du sol. L'analyse biochimique et moléculaire donne les caractéristiques suivantes : (1) Sa paroi résiste complètement à l'action de la pénicilline et du lysozyme ; (2) Sa membrane plasmique contient des lipides constitués de chaînes d'isoprène reliées au glycérol par des liaisons éther ; (3) La synthèse protéique débute par un acide aminé de type Méthionine ; (4) Sa croissance n'est pas inhibée par le chloramphenicol.</p>
        <p><strong>Questions :</strong> 1. À quel Domaine du vivant appartient la souche X ? Justifiez méthodiquement. 2. Expliquez par quelle démonstration de structure chimique cette souche résiste à la pénicilline et au lysozyme. 3. Lors d'un test de stérilisation à 100 °C, certaines bactéries du sol résistent. Quel chercheur a découvert ces formes de résistance et comment se nomment-elles ?</p>
        <p><strong>Correction Détaillée &amp; Démonstration :</strong></p>
        <ol>
          <li><strong>Identification du Domaine :</strong> Le critère de la liaison éther reliant des unités ramifiées d'isoprène au glycérol est exclusif au domaine des Archaea (les Bacteria et Eucarya possèdent des liaisons ester et des chaînes linéaires d'acides gras). L'initiateur de la traduction étant la Méthionine (et non fMet), cela exclut les Bacteria. L'insensibilité au chloramphenicol et l'absence d'enveloppe nucléaire confirment son appartenance au Domaine des Archaea.</li>
          <li><strong>Démonstration de la résistance à la pénicilline et au lysozyme :</strong> Le lysozyme coupe les liaisons glycosidiques β(1,4) entre le N-acétylglucosamine (NAG) et l'acide N-acétylmuramique (NAM) du peptidoglycane. La pénicilline inhibe la transpeptidase (FtsI/PBP) responsable de la formation des ponts peptidiques du peptidoglycane. Or, les Archaea sont totalement dépourvues de peptidoglycane dans leur paroi (elles possèdent parfois de la pseudomuréine à liaisons β(1,3) ou des couches S). Sans cible moléculaire, la pénicilline et le lysozyme sont totalement inactifs.</li>
          <li><strong>Formes de résistance et Historique :</strong> C'est John Tyndall (1877) qui a découvert ces formes thermorésistantes : les endospores bactériennes (produites par <em>Bacillus</em> ou <em>Clostridium</em>).</li>
        </ol>

        <h6>3. Astuces, Pièges d'Examen &amp; Questions Récurrentes</h6>
        <p><strong>Les Pièges Clés de l'Examen :</strong></p>
        <ul>
          <li><strong>Le Piège du Peptidoglycane :</strong> Faux : « Les Archées et les Bactéries ont toutes les deux du peptidoglycane. » Vrai : Seules les Bacteria possèdent du peptidoglycane.</li>
          <li><strong>Le Piège de l'Acide Aminé Initiateur :</strong> Bacteria = Formyl-méthionine (fMet) ; Archaea et Eucarya = Méthionine (Met).</li>
          <li><strong>Le Piège des Flacons à Col de Cygne de Pasteur :</strong> Ne répondez pas « Parce que l'air ne rentre pas » (l'air entre librement !). Répondez : « Parce que les poussières et les germes en suspension sont piégés par gravité dans la courbure du col coudé. »</li>
        </ul>
        <p><strong>✔ Questions Qui Se Répètent Souvent :</strong> (1) Énumérer les 4 postulats de Koch et expliquer leur importance. (2) Compléter le tableau comparatif Bacteria / Archaea / Eucarya. (3) Appariement (TD1) : Leeuwenhoek (premier observateur) ; Pasteur (col de cygne, vaccins rage/choléra) ; Koch (postulats, charbon, tuberculose) ; Winogradsky &amp; Beijerinck (écologie microbienne, chimiolithotrophie, cultures d'enrichissement).</p>
      </div>
    `
  },
  {
    title: "Chapitre 2 : Structure de la Cellule Procaryote",
    summary: "Morphologie, rapport S/V, membrane plasmique et transports, peptidoglycane et coloration de Gram, structures externes et endospore.",
    content: `
      <div class="micro-course-block">
        <h5>PARTIE 2 : CHAPITRE 2 - STRUCTURE DE LA CELLULE PROCARYOTE</h5>
        <h6>1. Résumé Détaillé du Cours</h6>

        <p><strong>A. Caractéristiques Générales &amp; Morphologie</strong></p>
        <p>La cellule procaryote se caractérise par l'absence de membrane nucléaire (matériel génétique condensé dans le nucléoïde), l'absence d'organites délimités par une membrane, et une enveloppe multistratifiée.</p>
        <p><strong>Coques (sphériques) :</strong> isolés, diplocoques (paires), streptocoques (chaînettes), staphylocoques (amas en grappe).</p>
        <p><strong>Bacilles (bâtonnets) :</strong> droits, incurvés en virgule (vibrions), ou spiralés (spirilles et spirochètes).</p>

        <p><strong>B. Démonstration du Rapport Surface / Volume (S/V)</strong></p>
        <p>Les bactéries mesurent généralement entre 0,5 et 2 µm. Pour une bactérie sphérique de rayon r :</p>
        <p>Surface (S) = 4πr² | Volume (V) = (4/3)πr³ | S/V = 3/r</p>
        <p><strong>Démonstration biologique :</strong> Plus le rayon r est petit, plus le rapport S/V est élevé. Ce rapport élevé assure une surface de contact maximale avec le milieu extérieur, favorisant des échanges de nutriments et de déchets extrêmement rapides, expliquant les taux de multiplication très élevés des procaryotes.</p>

        <p><strong>C. La Membrane Plasmique et le Transport Transmembranaire</strong></p>
        <p><strong>Structure chez les Bacteria :</strong> Double couche de phospholipides (têtes hydrophiles de phosphate de glycérol et queues hydrophobes d'acides gras reliées par des liaisons ester). Dépourvue de stérols (sauf chez les mycoplasmes), mais stabilisée par des hopanoïdes.</p>
        <p><strong>Structure chez les Archaea :</strong> Chaînes d'isoprène ramifiées reliées au glycérol par des liaisons éther, pouvant former une monocouche de tétraéther très résistante aux conditions extrêmes.</p>
        <p><strong>Les 3 Types de Transports Transmembranaires :</strong></p>
        <ul>
          <li><strong>Transport simple :</strong> Uniport (un soluté dans un sens), Symport (deux molécules dans le même sens, ex. Lactose/H⁺ chez <em>E. coli</em>), Antiport (deux molécules en sens inverse).</li>
          <li><strong>Translocation de groupe :</strong> La substance est chimiquement modifiée pendant sa traversée. Exemple clé (PTS / Système Phosphotransférase) : Le glucose est phosphorylé en Glucose-6-Phosphate en consommant du phosphoénolpyruvate (PEP).</li>
          <li><strong>Systèmes ABC (ATP-Binding Cassette) :</strong> Protéine périplasmique de liaison + canal transmembranaire + protéine hydrolysant l'ATP côté cytoplasmique.</li>
        </ul>

        <p><strong>D. La Paroi Cellulaire et le Peptidoglycane (Muréine)</strong></p>
        <p>Le peptidoglycane assure la rigidité et la protection contre la lyse osmotique. Son squelette osidique est une alternance de N-acétylglucosamine (NAG / G) et d'acide N-acétylmuramique (NAM / M) reliés par des liaisons β(1,4). Sur le NAM est fixée une chaîne tétrapeptidique : L-Alanine - Acide D-Glutamique - L-Lysine (Gram+) ou Acide Diaminopimélique / DAP (Gram−) – D-Alanine.</p>
        <p><strong>Réticulation Gram-négatives :</strong> Liaison directe covalente entre le groupe amine du DAP (position 3) et le carboxyle de la D-Ala (position 4) voisine.</p>
        <p><strong>Réticulation Gram-positives :</strong> Liaison indirecte via un pont interpeptidique d'acides aminés (ex. pont de pentaglycine chez <em>Staphylococcus aureus</em>).</p>
        <p><strong>Figure 2.1 :</strong> Architecture comparée des parois bactériennes Gram-positives et Gram-négatives :</p>
        <ul>
          <li><strong>Enveloppe Gram-Positive (Gram+) :</strong> Acides téichoïques &amp; lipotéichoïques | Peptidoglycane épais (20–80 nm) | Espace périplasmique étroit | Membrane Plasmique (Bicouche) | CYTOPLASME.</li>
          <li><strong>Enveloppe Gram-Négative (Gram−) :</strong> LPS (Lipide A + Core + Antigène O) | Membrane Externe | Porine (canal) | Peptidoglycane fin (2–7 nm) dans Périplasme | Membrane Plasmique (Bicouche) | CYTOPLASME.</li>
        </ul>
        <table class="micro-table">
          <thead>
            <tr>
              <th>Critère</th>
              <th>Bactéries Gram-positives (Gram+)</th>
              <th>Bactéries Gram-négatives (Gram−)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Épaisseur du peptidoglycane</td>
              <td>Épais (20 à 80 nm), couche homogène.</td>
              <td>Fin (2 à 7 nm), situé dans le périplasme.</td>
            </tr>
            <tr>
              <td>Acides téichoïques / lipotéichoïques</td>
              <td>Présents (polymères anioniques chargés négativement).</td>
              <td>Absents.</td>
            </tr>
            <tr>
              <td>Membrane externe</td>
              <td>Absente.</td>
              <td>Présente, ancrée par la lipoprotéine de Braun.</td>
            </tr>
            <tr>
              <td>Lipopolysaccharide (LPS)</td>
              <td>Absent.</td>
              <td>Présent sur le feuillet externe de la membrane externe.</td>
            </tr>
            <tr>
              <td>Porines</td>
              <td>Absentes.</td>
              <td>Présentes (canaux de perméabilité).</td>
            </tr>
            <tr>
              <td>Espace périplasmique</td>
              <td>Étroit / réduit.</td>
              <td>Volumineux et très développé.</td>
            </tr>
          </tbody>
        </table>
        <p><strong>Focus LPS (Lipopolysaccharide) :</strong> Composé de 3 parties : (1) Lipide A (ancré dans la membrane externe, agit comme une endotoxine responsable de la fièvre et du choc septique) ; (2) Polysaccharide central (KDO) ; (3) Chaîne latérale O (Antigène O) (polysaccharide externe reconnu par le système immunitaire).</p>

        <p><strong>E. Structures Externes, Inclusions et Endospore</strong></p>
        <p><strong>Flagelles et Corps Basal :</strong> Moteur rotatif mû par la force proton-motrice (flux d'ions H⁺).</p>
        <ul>
          <li><strong>Gram-négatives (4 anneaux) :</strong> L (LPS / Membrane externe), P (Peptidoglycane), MS (Membrane Systémique / Plasmique), C (Cytoplasmique).</li>
          <li><strong>Gram-positives (2 anneaux) :</strong> Uniquement les anneaux MS et C.</li>
          <li><strong>Mouvement :</strong> Rotation antihoraire = course en avant ; rotation horaire = culbute (réorientation).</li>
        </ul>
        <p><strong>Pili et Fimbriae :</strong> Fimbriae (pili communs : courts, nombreux, adhérence aux surfaces) ; Pili sexuels (plus longs, 1 à 10 par cellule, codés par le facteur F, indispensables à la conjugaison).</p>
        <p><strong>L'Endospore Bactérienne :</strong> Structure de résistance extrême (<em>Bacillus</em>, <em>Clostridium</em>). Le cœur sporal est très déshydraté et riche en calcium associé à l'acide dipicolinique (DPAG) qui stabilise l'ADN et les protéines.</p>
        <p>I (Filament axial d'ADN) → II (Septum asymétrique) → III (Englobement) → IV (Cortex + DPAG) → V (Tunique protéique) → VI (Maturation &amp; thermorésistance) → VII (Lyse du sporange &amp; Spore libre)</p>

        <h6>2. Exercice Corrigé &amp; Démonstration Raisonnée</h6>
        <p><strong>Exercice d'Application (Examen SVI S3 - Anatomie &amp; Coloration) :</strong></p>
        <p><strong>Partie A :</strong> Soit une bactérie sphérique B₁ de rayon r₁ = 1 µm et une cellule eucaryote sphérique E₁ de rayon r₂ = 10 µm. Calculez le rapport S/V pour B₁ et E₁ puis déduisez la conséquence physiologique directe.</p>
        <p><strong>Partie B :</strong> Expliquez le comportement des enveloppes des bactéries Gram+ et Gram− lors de l'étape de décoloration à l'alcool (95°).</p>
        <p><strong>Correction Détaillée &amp; Démonstration :</strong></p>
        <p><strong>Partie A :</strong> Pour B₁ : S₁/V₁ = 3/1 = 3 µm⁻¹. Pour E₁ : S₂/V₂ = 3/10 = 0,3 µm⁻¹. Le rapport S/V de la bactérie est 10 fois supérieur à celui de la cellule eucaryote. Chaque micromètre cube de cytoplasme bactérien dispose d'une surface d'échange 10 fois plus grande, assurant une absorption ultra-rapide des nutriments et un taux de division extrêmement élevé.</p>
        <p><strong>Partie B :</strong> Chez les Gram-positives, l'alcool déshydrate la couche épaisse de peptidoglycane (20-80 nm) ; les pores se rétractent et piègent définitivement le complexe insoluble Cristal Violet - Iode (bactérie violette). Chez les Gram-négatives, l'alcool (solvant lipidique) dissout la membrane externe et solubilise le LPS ; le peptidoglycane fin (2-7 nm) laisse échapper le complexe Cristal Violet - Iode. La bactérie devient incolore puis fixe la Safranine/Fuchsine (rose/rouge).</p>

        <h6>3. Astuces, Pièges d'Examen &amp; Questions Récurrentes</h6>
        <p><strong>Les Pièges Clés de l'Examen :</strong></p>
        <ul>
          <li><strong>Éléments Obligatoires vs Facultatifs :</strong> Obligatoires (chez toutes les bactéries) : Membrane plasmique, Paroi/Peptidoglycane (sauf Mycoplasmes), Cytoplasme, Ribosomes, Nucléoïde/Chromosome. Facultatifs : Capsule, Flagelles, Pili/Fimbriae, Plasmides, Inclusions, Endospore.</li>
          <li><strong>Mnémonique des 4 anneaux flagellaires Gram− :</strong> LP-MS-C (LPS, Peptidoglycane, Membrane Systémique, Cytoplasme).</li>
          <li><strong>Paroi sporale vs Cortex :</strong> Le Cortex (peptidoglycane lâche) est détruit lors de la germination ; la Paroi sporale (peptidoglycane classique) reste intacte et devient la paroi de la nouvelle cellule végétative.</li>
        </ul>
        <p><strong>✔ Questions Qui Se Répètent Souvent :</strong> (1) Annoter le schéma d'une cellule bactérienne en séparant structures obligatoires et facultatives. (2) Comparer Gram+ et Gram− en tableau. (3) Composition responsable de la thermorésistance de l'endospore et les 7 étapes de la sporogenèse.</p>
      </div>
    `
  },
  {
    title: "Chapitre 3 : Nutrition Bactérienne & Types Trophiques",
    summary: "Métabolisme, macro/micronutriments, types trophiques, assimilation N/S/P, facteurs de croissance/auxotrophie et toxicité de l'oxygène.",
    content: `
      <div class="micro-course-block">
        <h5>PARTIE 3 : CHAPITRE 3 - NUTRITION BACTÉRIENNE &amp; TYPES TROPHIQUES</h5>
        <h6>1. Résumé Détaillé du Cours</h6>

        <p><strong>A. Définition, Métabolisme et Besoins Nutritifs</strong></p>
        <p><strong>Catabolisme :</strong> Réactions de dégradation exergoniques produisant de l'énergie (ATP) et du pouvoir réducteur.</p>
        <p><strong>Anabolisme (Biosynthèse) :</strong> Réactions de synthèse endergoniques consommant de l'énergie pour fabriquer des composés cellulaires.</p>
        <p><strong>Macronutriments (&gt; 95% du poids sec) :</strong> C, O, H, N, S, P (constituants des glucides, lipides, protéines, acides nucléiques) et cations K⁺, Ca²⁺, Mg²⁺, Fe²⁺/Fe³⁺ (cofacteurs enzymatiques et stabilisateurs membranaires/ribosomiques).</p>
        <p><strong>Micronutriments (Oligoéléments) :</strong> Indispensables en traces : Mn, Zn, Co, Mo, Ni, Cu (cofacteurs métalliques du site actif des enzymes).</p>

        <p><strong>B. Classification des Types Trophiques (Nutritionnels)</strong></p>
        <p><strong>Figure 3.1 : Les trois axes déterminant le type trophique d'un microorganisme :</strong></p>
        <ul>
          <li><strong>Source de Carbone :</strong> Autotrophe (CO₂) | Hétérotrophe (Organique)</li>
          <li><strong>Source d'Énergie :</strong> Phototrophe (Lumière) | Chimiotrophe (Oxydation chim.)</li>
          <li><strong>Source d'Électrons :</strong> Lithotrophe (Minérale / Inorg.) | Organotrophe (Organique)</li>
        </ul>
        <table class="micro-table">
          <thead>
            <tr>
              <th>Type Trophique</th>
              <th>Source de Carbone</th>
              <th>Source d'Énergie</th>
              <th>Source d'Électrons</th>
              <th>Exemples de Microorganismes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Photolithoautotrophie (Photoautotrophes)</td>
              <td>CO₂</td>
              <td>Lumière</td>
              <td>Donneur inorganique (H₂O, H₂S, S⁰)</td>
              <td>Cyanobactéries, bactéries sulfureuses pourpres et vertes.</td>
            </tr>
            <tr>
              <td>Photoorganohétérotrophie (Photoorganotrophes)</td>
              <td>Carbone organique (et CO₂)</td>
              <td>Lumière</td>
              <td>Donneur organique</td>
              <td>Bactéries non sulfureuses pourpres et vertes.</td>
            </tr>
            <tr>
              <td>Chimiolithoautotrophie (Chimiolithotrophes)</td>
              <td>CO₂</td>
              <td>Oxydation de composés inorganiques</td>
              <td>Donneur inorganique (H₂, NH₄⁺, NO₂⁻, Fe²⁺)</td>
              <td>Bactéries nitrifiantes, oxydatrices du soufre, du fer, méthanogènes.</td>
            </tr>
            <tr>
              <td>Chimiolithohétérotrophie (Mixotrophes)</td>
              <td>Carbone organique</td>
              <td>Oxydation inorganique</td>
              <td>Donneur inorganique</td>
              <td>Certaines bactéries oxydatrices du soufre (<em>Beggiatoa</em>).</td>
            </tr>
            <tr>
              <td>Chimioorganohétérotrophie (Chimiohétérotrophes)</td>
              <td>Carbone organique</td>
              <td>Oxydation de composés organiques</td>
              <td>Donneur organique</td>
              <td>Plupart des bactéries non photosynthétiques, pathogènes, champignons.</td>
            </tr>
          </tbody>
        </table>

        <p><strong>C. Assimilation de l'Azote, du Soufre et du Phosphore</strong></p>
        <p><strong>Source d'Azote (N ~ 10% du poids sec) :</strong> Assimilé sous forme de Nitrate (NO₃⁻), Nitrite (NO₂⁻), Azote atmosphérique (N₂ fixé par <em>Azotobacter</em> ou <em>Rhizobium</em>), Ammoniac (NH₃) ou azote organique (R-NH₂).</p>
        <p><strong>Incorporation de NH₃ :</strong> Combiné à l'acide α-cétoglutarique pour former l'acide glutamique (glutamate déshydrogénase + NADPH), puis distribué par transamination.</p>
        <p><strong>Source de Soufre (S) :</strong> Constituant de la cystéine, méthionine et coenzymes. Assimilé sous forme de sulfate (SO₄²⁻), sulfure (H₂S) ou acides aminés soufrés.</p>
        <p><strong>Source de Phosphore (P) :</strong> Synthèse d'ATP, ADN/ARN et phospholipides. Toujours absorbé sous forme de phosphate inorganique libre (PO₄³⁻).</p>

        <p><strong>D. Facteurs de Croissance &amp; Auxotrophie</strong></p>
        <p>Un facteur de croissance est une molécule organique essentielle qu'une bactérie est incapable de synthétiser par manque d'enzymes spécifiques, et qu'elle doit trouver préformée dans son milieu. 3 classes fondamentales : (1) Acides aminés ; (2) Purines et Pyrimidines ; (3) Vitamines (précurseurs de coenzymes : Biotine pour fixation du CO₂, Niacine pour NAD/NADP, Pyridoxine B6 pour transamination, Riboflavine B2 pour FAD, Vitamine K pour transport d'électrons).</p>
        <p><strong>Prototrophe :</strong> Bactérie capable de pousser sur milieu minimal sans aucun facteur de croissance.</p>
        <p><strong>Auxotrophe :</strong> Bactérie déficiente nécessitant l'incorporation d'un ou plusieurs facteurs de croissance spécifiques.</p>

        <p><strong>E. Facteurs Environnementaux &amp; Toxicité de l'Oxygène</strong></p>
        <p><strong>Températures Cardinales (TOM = Température Optimale de Multiplication) :</strong> Psychrophiles (TOM &lt; 15 °C, poussent à 0 °C) ; Psychrotrophes / Psychrotolérants (poussent à 0 °C, TOM 20-30 °C) ; Mésophiles (TOM 20-40 °C : saprophytes à 30 °C, pathogènes à 37 °C) ; Thermophiles (TOM 45-65 °C) ; Hyperthermophiles (TOM &gt; 80 °C, surtout des Archaea).</p>
        <p><strong>Oxygène &amp; Stress Oxydatif :</strong> Aérobies stricts (exigent O₂) ; Microaérophiles (faibles concentrations en O₂) ; Anaérobies facultatifs (respirent avec O₂ et fermentent sans O₂) ; Anaérobies aérotolérants (tolèrent O₂ mais fermentent uniquement) ; Anaérobies stricts (tués par O₂).</p>
        <p><strong>Démonstration de la toxicité de l'O₂ (ROS) :</strong></p>
        <p>O₂ + e⁻ → O₂•⁻ (Anion superoxyde) | O₂•⁻ + e⁻ + 2H⁺ → H₂O₂ (Peroxyde d'hydrogène)</p>
        <p>Superoxyde Dismutase (SOD) : 2 O₂•⁻ + 2H⁺ → H₂O₂ + O₂ | Catalase : 2 H₂O₂ → 2 H₂O + O₂</p>

        <h6>2. Exercice Corrigé &amp; Démonstration Raisonnée (TD 2 / Examen)</h6>
        <p><strong>Exercice d'Application (Examen SVI S3 - Analyse de Souches &amp; Milieux) :</strong></p>
        <p>Milieu 1 (Minimal) : Glucose (2 g), K₂HPO₄ (1 g), KNO₃ (0,5 g), MgSO₄ (0,2 g), CaCl₂ (0,1 g), NaCl (0,1 g), Eau (1 L).</p>
        <p>Milieu 2 : Milieu 1 + 4 g d'hydrolysat de caséine (acides aminés préformés). Milieu 3 : Milieu 2 + 2 g d'extrait de levure (vitamines et bases azotées).</p>
        <table class="micro-table">
          <thead>
            <tr>
              <th>Souche</th>
              <th>Milieu 1 (Minimal)</th>
              <th>Milieu 2 (+ Acides aminés)</th>
              <th>Milieu 3 (+ Vitamines &amp; Bases)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Souche A</td>
              <td>+</td>
              <td>+</td>
              <td>+</td>
            </tr>
            <tr>
              <td>Souche B</td>
              <td>-</td>
              <td>+</td>
              <td>+</td>
            </tr>
            <tr>
              <td>Souche C</td>
              <td>-</td>
              <td>-</td>
              <td>+</td>
            </tr>
          </tbody>
        </table>
        <p><strong>Correction Détaillée :</strong> (1) Rôle des composants : Glucose = source de carbone organique, d'énergie (ATP) et d'électrons (NADH) ; K₂HPO₄ = source de phosphore (ATP/ADN), de potassium (K⁺) et tampon pH ; KNO₃ = source d'azote inorganique (NO₃⁻). (2) Phénotypes : Souche A pousse sur milieu minimal → Prototrophe. Souche B exige l'hydrolysat de caséine → Auxotrophe pour les acides aminés. Souche C exige l'extrait de levure → Auxotrophe exigeante (vitamines ou bases puriques/pyrimidiques).</p>

        <h6>3. Astuces, Pièges d'Examen &amp; Questions Récurrentes</h6>
        <p><strong>Les Pièges Clés de l'Examen :</strong></p>
        <ul>
          <li><strong>Autotrophe vs Auxotrophe :</strong> Faux : « Une bactérie auxotrophe utilise le CO₂ comme source de carbone » (c'est l'autotrophe !). Vrai : Auxotrophe = bactérie qui nécessite un facteur de croissance organique.</li>
          <li><strong>Facteurs de croissance vs Macronutriments :</strong> Les minéraux (K, Mg, Fe) ne sont PAS des facteurs de croissance.</li>
          <li><strong>Extrait de levure / Peptone :</strong> Leur présence transforme immédiatement un milieu synthétique défini en un milieu complexe (empirique).</li>
        </ul>
        <p><strong>✔ Questions Qui Se Répètent Souvent :</strong> (1) Déterminer le type trophique (ex. lumière + H₂S + CO₂ → Photolithoautotrophe). (2) Équations de détoxification de la SOD et de la Catalase. (3) Rôle de chaque constituant d'un milieu de culture.</p>
      </div>
    `
  },
  {
    title: "Chapitre 4 : Croissance Bactérienne & Cinétique",
    summary: "Cycle cellulaire et divisome, méthodes de dénombrement (TD 4), cinétique de croissance en batch (TD 3) et culture continue.",
    content: `
      <div class="micro-course-block">
        <h5>PARTIE 4 : CHAPITRE 4 - CROISSANCE BACTÉRIENNE &amp; CINÉTIQUE</h5>
        <h6>1. Résumé Détaillé du Cours</h6>

        <p><strong>A. Le Cycle Cellulaire Procaryote &amp; Protéines du Divisome</strong></p>
        <p>Chez les procaryotes unicellulaires, la croissance correspond à l'augmentation du nombre d'individus par scissiparité (fission binaire). Chez les organismes cœnocytiques (multinucléés), elle correspond uniquement à une augmentation de taille sans division.</p>
        <p><strong>Protéines Fts (Filamentous temperature sensitive) du Divisome :</strong> FtsZ (homologue de la tubuline eucaryote, forme l'anneau contractile central) ; ZipA &amp; FtsA (ancrent FtsZ à la membrane ; FtsA hydrolyse l'ATP) ; FtsI / PBP (synthétise le peptidoglycane du septum ; cible de la pénicilline) ; FtsK (ségrégation des chromosomes).</p>
        <p><strong>Régulation du site de division :</strong> Le complexe MinCD inhibe FtsZ aux pôles, tandis que MinE chasse MinCD vers les pôles pour libérer le centre. La protéine SulA bloque FtsZ en cas de lésion de l'ADN pour empêcher la division avant réparation.</p>

        <p><strong>B. Méthodes de Mesure et Dénombrement (TD 4)</strong></p>
        <p><strong>Méthodes Directes (Toutes les cellules : vivantes + mortes) :</strong> Comptage au microscope sur cellule de Petroff-Hausser ou de Malassez (rapide mais ne distingue pas vivantes et mortes) ; Épifluorescence à l'orange d'acridine (vert = vivantes, rouge = mortes) ; Compteur de Coulter / cytométrie en flux.</p>
        <p><strong>Méthodes Indirectes (Cellules viables uniquement) :</strong> Culture sur milieu solide exprimée en UFC / CFU (règle statistique : retenir uniquement les boîtes contenant entre 30 et 300 colonies) ; Filtration sur membrane (porosité 0,2 µm ou 0,45 µm pour échantillons très dilués) ; Nombre Le Plus Probable (NPP / MPN - Méthode de Mac Grady) en milieu liquide.</p>
        <p><strong>Mesure de la Masse Cellulaire :</strong> Turbidimétrie (Spectrophotométrie) à 600 nm ou 660 nm (absorbance proportionnelle à la masse aux faibles densités) ; Poids sec (séchage à 100 °C, utilisé pour les champignons filamenteux).</p>

        <p><strong>C. Paramètres Cinétiques de la Croissance (TD 3)</strong></p>
        <p>En milieu fermé (Batch), la courbe ln N = f(t) présente 6 phases : (1) Latence (μ = 0) : adaptation, synthèse d'ATP, ribosomes et enzymes ; (2) Accélération ; (3) Exponentielle (μ = μ_max) : vitesse maximale constante ; (4) Ralentissement : épuisement des nutriments et accumulation de déchets ; (5) Stationnaire : équilibre divisions = mortalité ; (6) Déclin (μ &lt; 0) : mortalité par autolyse enzymatique.</p>
        <p><strong>Figure 4.1 : Courbe de croissance bactérienne en milieu fermé (Batch) présentant les 6 phases cinétiques :</strong> ln N (Population) en fonction du Temps (t) : 1. Latence → 2. Acc. → 3. Exponentielle → 4. Ral. → 5. Stationnaire → 6. Déclin (μ &lt; 0).</p>
        <p>N_t = N_0 · 2ⁿ ⇒ n = (log N_t − log N_0) / log 2 = (log N_t − log N_0) / 0,301</p>
        <p>Taux de croissance (μ) = n / t = (log N_t − log N_0) / (t · 0,301) | Temps de génération (g) = t / n = 1 / μ</p>

        <p><strong>D. Culture Continue (Système Ouvert)</strong></p>
        <p><strong>Chémostat :</strong> Le débit d'alimentation en milieu frais est fixé par la concentration d'un nutriment limitant.</p>
        <p><strong>Turbidostat :</strong> Une cellule photoélectrique ajuste automatiquement le débit de dilution pour maintenir l'absorbance (turbidité) constante.</p>

        <h6>2. Exercices Corrigés &amp; Démonstrations Raisonnées (TD 3 &amp; TD 4)</h6>
        <p><strong>Exercice 1 : Calculs de Cinétique (TD 3 - Ex. 2) :</strong> Une culture en phase exponentielle contient 10⁵ cellules/mL à t = 0. Après 4 heures, elle atteint 10⁸ cellules/mL. Calculez n, μ et g.</p>
        <p><strong>Correction :</strong> n = (log 10⁸ − log 10⁵) / 0,301 = (8 − 5) / 0,301 ≈ 9,966 générations. μ = 9,966 / 4 h = 2,49 h⁻¹. g = 1 / 2,49 ≈ 0,401 h (soit 0,401 × 60 = 24,1 minutes).</p>

        <p><strong>Exercice 2 : Dénombrement sur Boîte (TD 4 - Ex. 2) :</strong> Ensemencement de 0,1 mL d'urine par boîte : 10⁻¹ (Incomptable), 10⁻² (490, 501, 520), 10⁻³ (95, 110, 120), 10⁻⁴ (2, 0, 5).</p>
        <p><strong>Correction :</strong> La dilution retenue est 10⁻³ (valeurs comprises dans l'intervalle valide [30 ; 300]). Moyenne : N_moyen = (95 + 110 + 120) / 3 = 108,33 colonies. Concentration : C = (N_moyen · F) / V = (108,33 · 10³) / 0,1 = 1,0833 × 10⁶ UFC/mL.</p>

        <h6>3. Astuces, Pièges d'Examen &amp; Questions Récurrentes</h6>
        <p><strong>Les Pièges Clés de l'Examen :</strong></p>
        <ul>
          <li><strong>Piège du Volume Ensemencé :</strong> Si l'énoncé indique 0,1 mL (ou 100 µL), n'oubliez pas de diviser par 0,1 (ce qui multiplie le résultat par 10 supplémentaires !).</li>
          <li><strong>Méthode Directe vs Indirecte :</strong> Le comptage direct au microscope (Petroff-Hausser/Malassez) donne toujours un chiffre plus élevé que la gélose car il compte les cellules vivantes ET mortes.</li>
          <li><strong>Pente semi-logarithmique :</strong> Sur log N = f(t), la pente vaut μ · log 2 = 0,301 · μ.</li>
        </ul>
        <p><strong>✔ Questions Qui Se Répètent Souvent :</strong> Tracer la courbe ln N = f(t) et nommer les 6 phases ; calculer μ et g (ex. Rattrapage : passage de 200 000 à 200 000 000 cellules/mL en 4 h) ; définir g, UFC et scissiparité.</p>
      </div>
    `
  },
  {
    title: "Chapitre 5 : Métabolisme Bactérien, Respiration & Fermentation",
    summary: "ATP, 3 voies du glucose, respiration aérobie/anaérobie, fermentations, chimiolithotrophie, phototrophie et bilan énergétique.",
    content: `
      <div class="micro-course-block">
        <h5>PARTIE 5 : CHAPITRE 5 – MÉTABOLISME BACTÉRIEN, RESPIRATION &amp; FERMENTATION</h5>
        <h6>1. Résumé Détaillé du Cours</h6>

        <p><strong>A. Vue d'Ensemble du Métabolisme &amp; Rôle de l'ATP</strong></p>
        <p>L'ATP est la monnaie énergétique universelle (ATP + H₂O ⇌ ADP + P_i ; ΔG°' = −7,3 kcal/mole). Deux mécanismes de synthèse : (1) Phosphorylation au niveau du substrat (transfert direct d'un phosphate d'un intermédiaire riche en énergie comme le PEP à l'ADP) ; (2) Phosphorylation oxydative (ATP synthase entraînée par le gradient électrochimique de protons ou Force Proton-Motrice / FPM).</p>

        <p><strong>B. Les 3 Voies de Dégradation du Glucose en Pyruvate</strong></p>
        <table class="micro-table">
          <thead>
            <tr>
              <th>Voie Métabolique</th>
              <th>Intermédiaire Clé / Caractéristique</th>
              <th>Bilan Net par Glucose</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1. Embden-Meyerhof (Glycolyse)</td>
              <td>Fructose 1,6-bisphosphate → 2 Glycéraldéhyde 3-P (G3P). La plus commune.</td>
              <td>2 Pyruvates + 2 ATP + 2 NADH</td>
            </tr>
            <tr>
              <td>2. Pentoses Phosphate</td>
              <td>Ribulose 5-P. Fournit des précurseurs (Ribose 5-P, Érythrose 4-P) et du NADPH.</td>
              <td>Pour 3 Glc-6-P : 2 Frc-6-P + 1 G3P + 3 CO₂ + 6 NADPH</td>
            </tr>
            <tr>
              <td>3. Entner-Doudoroff</td>
              <td>KDPG / CDPG (2-céto-3-désoxy-6-phosphogluconate). Chez Gram− (<em>Pseudomonas</em>).</td>
              <td>2 Pyruvates + 1 ATP + 1 NADH + 1 NADPH</td>
            </tr>
          </tbody>
        </table>

        <p><strong>C. Métabolisme Énergétique des Chimio-organotrophes</strong></p>
        <p><strong>1. Respiration Aérobie (Accepteur final = O₂) :</strong></p>
        <ul>
          <li><strong>Décarboxylation du pyruvate :</strong> Pyruvate → Acétyl-CoA + CO₂ + NADH.</li>
          <li><strong>Cycle de Krebs (ATC) par Acétyl-CoA :</strong> 2 CO₂ + 3 NADH + 1 FADH₂ + 1 GTP(ATP).</li>
          <li><strong>Chaîne de transport d'électrons &amp; FPM :</strong> 1 NADH → 3 ATP ; 1 FADH₂ → 2 ATP. Rendement théorique maximal : 38 ATP / glucose (rendement réel ~30 ATP).</li>
          <li><strong>Cas particulier d'<em>Escherichia coli</em> :</strong> Branche bo (forte aération / phase log : pompe plus de protons, meilleur rendement) vs Branche bd (faible aération / phase stationnaire : très forte affinité pour O₂ mais pompe moins de protons).</li>
        </ul>
        <p><strong>2. Respiration Anaérobie (Accepteur final exogène autre que O₂ ; chaîne d'électrons + FPM présents) :</strong></p>
        <ul>
          <li><strong>Dénitrification :</strong> NO₃⁻ → NO₂⁻ → N₂O → N₂ (<em>Pseudomonas</em>, <em>Bacillus</em>, <em>Paracoccus</em>).</li>
          <li><strong>Sulfato-réduction :</strong> SO₄²⁻ → H₂S (<em>Desulfovibrio</em>).</li>
          <li><strong>Méthanogenèse :</strong> CO₂ → CH₄ (Archaea méthanogènes). <strong>Réduction du fer :</strong> Fe³⁺ → Fe²⁺ (<em>Geobacter</em>).</li>
        </ul>
        <p><strong>3. Les Fermentations :</strong> Pas de chaîne respiratoire, pas de FPM, accepteur endogène (pyruvate ou dérivé) pour réoxyder le NADH. ATP uniquement par phosphorylation au niveau du substrat (2 ATP / glucose). Types : Lactique (<em>Lactobacillus</em>, <em>Streptococcus</em>), Alcoolique (Levures, <em>Zymomonas</em>), Propionique (<em>Propionibacterium</em>), Acide mixte &amp; 2,3-butanediolique (Entérobactéries).</p>

        <p><strong>D. Chimiolithotrophie &amp; Phototrophie</strong></p>
        <p><strong>Chimiolithotrophes :</strong> Hydrogénobactéries (H₂ + ½ O₂ → H₂O) ; Ferrobactéries (Fe²⁺ → Fe³⁺, <em>Thiobacillus ferrooxidans</em>) ; Sulfo-oxydantes (H₂S / S⁰ → SO₄²⁻) ; Nitrifiantes : Nitrosantes (NH₃ → NO₂⁻, <em>Nitrosomonas</em>) et Nitratantes (NO₂⁻ → NO₃⁻, <em>Nitrobacter</em>).</p>
        <p><strong>Phototrophes :</strong></p>
        <ul>
          <li><strong>Photosynthèse Oxygénique (Cyanobactéries) :</strong> Chlorophylle a, PS II (P680) + PS I (P700), donneur = H₂O, libère O₂.</li>
          <li><strong>Photosynthèse Anoxygénique (Bactéries pourpres et vertes) :</strong> Bactériochlorophylles, 1 photosystème, donneur = H₂S ou S⁰, pas d'O₂ libéré (bactéries pourpres utilisent le flux inverse d'électrons pour le NAD(P)H).</li>
          <li><strong>Phototrophie à la Rhodopsine (<em>Halobacterium salinarum</em>) :</strong> Pas de chlorophylle ; la bactériorhodopsine agit directement comme pompe à protons activée par la lumière.</li>
        </ul>

        <h6>2. Exercice Corrigé &amp; Démonstration Raisonnée (Examen)</h6>
        <p><strong>Exercice d'Application (Bilan Métabolique d'<em>E. coli</em>) :</strong> Comparez le bilan stœchiométrique d'ATP produit par mole de glucose en présence d'O₂ (Condition 1) et en anaérobiose stricte sans accepteur exogène (Condition 2).</p>
        <p><strong>Correction :</strong> Condition 1 (Respiration aérobie) : Glycolyse (+2 ATP directs + 2 NADH × 3 = +6 ATP) + Décarboxylation de 2 pyruvates (2 NADH × 3 = +6 ATP) + 2 tours de Krebs (+2 GTP/ATP directs + 6 NADH × 3 = +18 ATP + 2 FADH₂ × 2 = +4 ATP) = 38 ATP théoriques / mole de glucose. Condition 2 (Fermentation) : Chaîne respiratoire inactive ; les 2 NADH de la glycolyse servent à réduire le pyruvate sans gain d'ATP. Bilan net = 2 ATP / glucose. La respiration aérobie est 19 fois plus rentable.</p>

        <h6>3. Astuces, Pièges d'Examen &amp; Questions Récurrentes</h6>
        <p><strong>Les Pièges Clés :</strong> (1) Respiration Anaérobie vs Fermentation : La respiration anaérobie possède une chaîne d'électrons, une FPM et un accepteur exogène (NO₃⁻, SO₄²⁻, CO₂) ; la fermentation n'a ni chaîne ni FPM et utilise un accepteur endogène. (2) Bactériorhodopsine : Photophosphorylation sans photosynthèse ni chlorophylle.</p>
        <p><strong>✔ Questions Récurrentes :</strong> Tableau comparatif Respiration aérobie / anaérobie / fermentation ; intermédiaire clé (KDPG) et bilan de la voie d'Entner-Doudoroff ; réactions de nitrification.</p>
      </div>
    `
  },
  {
    title: "Chapitre 6 : Éléments de Génétique Bactérienne",
    summary: "Génome et plasmides, réplication, transcription/traduction, opérons lac et trp, mutations/test d'Ames, transferts horizontaux et croisements.",
    content: `
      <div class="micro-course-block">
        <h5>PARTIE 6 : CHAPITRE 6 – ÉLÉMENTS DE GÉNÉTIQUE BACTÉRIENNE</h5>
        <h6>1. Résumé Détaillé du Cours</h6>

        <p><strong>A. Structure et Organisation du Génome Bactérien</strong></p>
        <p><strong>Chromosome Bactérien :</strong> ADN double brin circulaire (linéaire chez <em>Streptomyces</em>) condensé dans le nucléoïde (0,58 Mpb chez <em>Mycoplasma</em>, 4,6 Mpb chez <em>E. coli</em>, 8,66 Mpb chez <em>Streptomyces</em>). Compacté par surenroulement négatif via l'ADN gyrase (topoisomérase II). Remarque : Chez les hyperthermophiles, la reverse-gyrase induit des supers tours positifs protégeant l'ADN de la dénaturation thermique.</p>
        <p><strong>Plasmides :</strong> Petits ADN extrachromosomiques circulaires autonomes (origine oriR, &lt; 30 gènes) : résistance aux antibiotiques (facteurs R), virulence, pili sexuels, bactériocines.</p>

        <p><strong>B. La Réplication chez les Procaryotes</strong></p>
        <p>Semi-conservative et bidirectionnelle à partir de oriC. Enzymes clés : DnaA / Hélicase (ouvre oriC sur 13 pb avec ATP) ; Protéines SSB (stabilisent le simple brin) ; Topoisomérases / Gyrase (relâchent la torsion) ; Primase (amorces ARN avec 3'-OH libre) ; ADN Polymérase III (synthèse 5'→3' + relecture exonucléase 3'→5') ; ADN Polymérase I (élimine les amorces ARN via exonucléase 5'→3' et remplace par ADN) ; ADN Ligase (liaison phosphodiester entre fragments d'Okazaki de 1-2 kb du brin tardif).</p>

        <p><strong>C. Expression Génique : Transcription et Traduction</strong></p>
        <p><strong>Transcription :</strong> ARN polymérase (2α, β, β', σ, ω). Le facteur sigma (σ) reconnaît la Boîte -35 (5'-TTGACA-3') et ouvre la double hélice à la Boîte -10 / Pribnow (5'-TATAAT-3'). Produit des ARNm polycistroniques.</p>
        <p><strong>Traduction Couplée :</strong> Simultanée à la transcription dans le cytoplasme. Reconnaissance par le ribosome de la séquence Shine-Dalgarno (5'-AGGAGG-3') en amont du codon d'initiation AUG (fMet). Codons STOP : UAA, UAG, UGA.</p>

        <p><strong>D. Régulation de l'Expression Génique : Les Opérons</strong></p>
        <table class="micro-table">
          <thead>
            <tr>
              <th>Caractéristique</th>
              <th>Opéron Lactose (lac) - Inductible</th>
              <th>Opéron Tryptophane (trp) - Répressible</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Voie métabolique</td>
              <td>Catabolisme du lactose (lacZ, lacY, lacA).</td>
              <td>Anabolisme / Biosynthèse du tryptophane (trpE-A).</td>
            </tr>
            <tr>
              <td>Sans effecteur</td>
              <td>Répresseur (lacI) ACTIF fixé à l'opérateur → OFF.</td>
              <td>Apo-répresseur (trpR) INACTIF → ON.</td>
            </tr>
            <tr>
              <td>Avec effecteur</td>
              <td>Allolactose (inducteur) inactive le répresseur → ON.</td>
              <td>Tryptophane (corépresseur) active le répresseur → OFF.</td>
            </tr>
          </tbody>
        </table>

        <p><strong>E. Mutations, Agents Mutagènes &amp; Test d'Ames</strong></p>
        <p><strong>Mutations :</strong> Substitutions : Transition (Purine ↔ Purine ou Pyrimidine ↔ Pyrimidine) vs Transversion (Purine ↔ Pyrimidine). Conséquences : Silencieuse, Faux-sens, Non-sens (codon STOP), Décalage du cadre (Frameshift).</p>
        <p><strong>Agents Mutagènes :</strong> UV (260 nm) (dimères de thymine T-T) ; Analogues de bases (5-bromouracile → transitions A-T ↔ G-C) ; Agents intercalants (bromure d'éthidium, acridine orange → frameshift).</p>
        <p><strong>Test d'Ames :</strong> Dépistage de mutagénicité utilisant des souches auxotrophes His⁻ de <em>Salmonella typhimurium</em> et mesurant le taux de réversion vers His⁺ sur milieu sans histidine.</p>

        <p><strong>F. Les 3 Transferts Génétiques Horizontaux</strong></p>
        <table class="micro-table">
          <thead>
            <tr>
              <th>Critère</th>
              <th>Conjugaison</th>
              <th>Transformation</th>
              <th>Transduction</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Vecteur / Organe</td>
              <td>Contact physique direct via Pilus sexuel (Lederberg &amp; Tatum).</td>
              <td>Absorption d'ADN nu par cellule compétente (Griffith, Avery).</td>
              <td>Bactériophage (Zinder &amp; Lederberg).</td>
            </tr>
            <tr>
              <td>Modalités</td>
              <td>F⁺ × F⁻ (donne 2 F⁺) ; Hfr × F⁻ (transfert gènes chr., receveuse reste F⁻) ; F' × F⁻ (mérozygote).</td>
              <td>Dégradation d'un brin, entrée du simple brin et recombinaison homologue.</td>
              <td>Généralisée (erreur empaquetage lytique) ; Spécialisée (excision prophage λ : gal / bio).</td>
            </tr>
            <tr>
              <td>Sensibilité à la DNase</td>
              <td>Insensible (ADN protégé dans le pont).</td>
              <td>Sensible (Bloquée) (ADN nu hydrolysé).</td>
              <td>Insensible (ADN protégé dans capside).</td>
            </tr>
            <tr>
              <td>Effet du Tube en U</td>
              <td>Bloquée (filtre empêche le contact).</td>
              <td>Non bloquée.</td>
              <td>Non bloquée (le phage traverse le filtre).</td>
            </tr>
          </tbody>
        </table>

        <h6>2. Exercice Corrigé &amp; Démonstration Raisonnée (Examen)</h6>
        <p><strong>Exercice d'Application (Croisements d'<em>E. coli</em> pendant 30 min) :</strong></p>
        <ul>
          <li><strong>Croisement 1 :</strong> F⁺ Leu⁺ His⁺ Strˢ × F⁻ Leu⁻ His⁻ Strᴿ → Seul le plasmide F est transféré : receveuse devient F⁺ Leu⁻ His⁻ Strᴿ.</li>
          <li><strong>Croisement 2 :</strong> Hfr Leu⁺ His⁺ Strˢ × F⁻ Leu⁻ His⁻ Strᴿ → Transfert chromosomique de Leu⁺ et His⁺, rupture avant ~100 min : receveuse devient F⁻ Leu⁺ His⁺ Strᴿ.</li>
          <li><strong>Croisement 3 :</strong> F'lac⁺ Leu⁺ Strˢ × F⁻ lac⁻ Leu⁻ Strᴿ → Transfert du plasmide F'lac⁺ : receveuse devient mérozygote F'lac⁺ Leu⁻ Strᴿ.</li>
        </ul>

        <h6>3. Astuces, Pièges d'Examen &amp; Questions Récurrentes</h6>
        <p><strong>Les Pièges Clés :</strong> (1) Un croisement Hfr × F⁻ laisse presque toujours la receveuse F⁻ (transfert complet = 100 min). (2) Boîte -35 = reconnaissance par σ ; Boîte -10 (Pribnow) = ouverture de l'ADN.</p>
        <p><strong>✔ Questions Récurrentes :</strong> Prédire le phénotype des croisements F⁺, Hfr, F' ; fonctionnement de l'opéron lac ; test d'Ames et action de la DNase sur les 3 transferts.</p>
      </div>
    `
  },
  {
    title: "Chapitre 7 : Éléments de Virologie",
    summary: "Structure du virion, classification de Baltimore (7 groupes), cycle d'infection viral, bactériophages (lytique vs lysogène) et exercices.",
    content: `
      <div class="micro-course-block">
        <h5>PARTIE 7 : CHAPITRE 7 – ÉLÉMENTS DE VIROLOGIE</h5>
        <h6>1. Résumé Détaillé du Cours</h6>

        <p><strong>A. Définition et Structure Générale du Virion</strong></p>
        <p>Entités acellulaires, parasites intracellulaires obligatoires sans métabolisme propre ni ribosome. Taille : 20 à 300 nm (exceptions : Virus géants comme Mimivirus 400 nm et Pandoravirus 1 µm). Double existence : forme intracellulaire (génome réplicatif) et extracellulaire (Virion).</p>
        <p><strong>Génome Viral :</strong> Soit ADN, soit ARN (jamais les deux). Chez les virus à ARN simple brin : polarité positive (+ssARN, directement lu comme ARNm) ou négative (−ssARN, nécessite une ARN polymérase ARN-dépendante virale embarquée).</p>
        <p><strong>Capside :</strong> Coque protéique formée de capsomères (Génome + Capside = Nucléocapside). Symétries : Hélicoïdale (TMV, rage), Icosaédrique (20 faces triangulaires, 12 sommets : Adénovirus, Poliovirus), Complexe (bactériophages).</p>
        <p><strong>Enveloppe (Péplos) :</strong> Bicouche lipidique issue des membranes de l'hôte lors du bourgeonnement, portant des glycoprotéines virales (spicules : HA/NA de la grippe ; gp120/gp41 du VIH). Examen : Virus enveloppés = fragiles (sensibles chaleur, alcool, éther) ; Virus nus = très résistants dans le milieu extérieur.</p>

        <p><strong>B. La Classification de Baltimore (7 Groupes de Réplication)</strong></p>
        <table class="micro-table">
          <thead>
            <tr>
              <th>Groupe Baltimore</th>
              <th>Génome Viral</th>
              <th>Enzyme Clé / Mécanisme de Synthèse de l'ARNm</th>
              <th>Exemples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Groupe I</td>
              <td>dsADN</td>
              <td>ADN polymérase ADN-dépendante de l'hôte ou virale.</td>
              <td>Herpesviridae, Poxviridae, Phage T4.</td>
            </tr>
            <tr>
              <td>Groupe II</td>
              <td>ssADN</td>
              <td>Passage par un intermédiaire dsADN avant transcription.</td>
              <td>Parvoviridae.</td>
            </tr>
            <tr>
              <td>Groupe III</td>
              <td>dsARN</td>
              <td>Transcription du brin (−) par une ARN polymérase ARN-dépendante virale.</td>
              <td>Reoviridae (Rotavirus).</td>
            </tr>
            <tr>
              <td>Groupe IV</td>
              <td>+ssARN</td>
              <td>Traduction directe de l'ARN génomique en polyprotéine.</td>
              <td>Poliovirus, Hépatite A, SARS-CoV-2.</td>
            </tr>
            <tr>
              <td>Groupe V</td>
              <td>−ssARN</td>
              <td>Transcription par une ARN polymérase ARN-dépendante virale embarquée.</td>
              <td>Virus de la Grippe, Virus de la Rage.</td>
            </tr>
            <tr>
              <td>Groupe VI</td>
              <td>+ssARN-RT</td>
              <td>Conversion de l'ARN en dsADN par la Transcriptase Inverse (RT) + intégration.</td>
              <td>Rétrovirus (VIH / SIDA).</td>
            </tr>
            <tr>
              <td>Groupe VII</td>
              <td>dsADN-RT</td>
              <td>Réplication passant par un intermédiaire ARN rétrotranscrit par la RT.</td>
              <td>Virus de l'Hépatite B (Hepadnaviridae).</td>
            </tr>
          </tbody>
        </table>

        <p><strong>C. Les 6 Étapes du Cycle d'Infection Viral</strong></p>
        <p>1. Attachement (Adsorption) → 2. Pénétration → 3. Décapsidation → 4. Réplication &amp; Expression → 5. Assemblage → 6. Libération</p>
        <p><strong>Attachement :</strong> Interaction spécifique récepteur-ligand (ex. gp120 du VIH sur CD4 + CCR5/CXCR4 des lymphocytes T4).</p>
        <p><strong>Pénétration :</strong> Virus nus (endocytose ou translocation) ; Virus enveloppés (fusion directe avec la membrane plasmique ex. VIH, ou endocytose + fusion pH-dépendante avec l'endosome ex. Grippe).</p>
        <p><strong>Libération :</strong> Par Lyse cellulaire (virus nus et phages virulents) ou Par Bourgeonnement (virus enveloppés).</p>

        <p><strong>D. Les Bactériophages : Cycle Lytique vs Cycle Lysogène</strong></p>
        <p><strong>Figure 7.1 : Les deux voies de développement des bactériophages (virulents vs tempérés) :</strong></p>
        <ul>
          <li><strong>CYCLE LYTIQUE (Phage Virulent, ex. T4) :</strong> Destruction chromosome hôte &amp; réplication virale | Lyse par Holine (pores) + Endolysine (paroi) → Mort bactérienne + 100 à 200 virions.</li>
          <li><strong>CYCLE LYSOGÈNE (Phage Tempéré, ex. λ) :</strong> Intégration dans chromosome = PROPHAGE | Répresseur cI bloque les gènes lytiques → Induction (UV / RecA) → Bascule lytique.</li>
        </ul>

        <h6>2. Exercice Corrigé &amp; Démonstration Raisonnée (Examen)</h6>
        <p><strong>Exercice d'Application (Virus V1 et V2) :</strong></p>
        <ul>
          <li><strong>Virus V1 :</strong> Inactivé par l'éther (solvant lipidique) → Virus enveloppé (libération par bourgeonnement). Son génome ssARN purifié n'est pas infectieux seul et nécessite une enzyme embarquée (ARN polymérase ARN-dépendante) → Polarité négative (−ssARN), Groupe V de Baltimore.</li>
          <li><strong>Virus V2 :</strong> Résiste à l'éther → Virus nu (libération par lyse cellulaire). Son ssARN purifié déclenche directement l'infection (lu comme ARNm par les ribosomes de l'hôte) → Polarité positive (+ssARN), Groupe IV de Baltimore.</li>
        </ul>

        <h6>3. Astuces, Pièges d'Examen &amp; Questions Récurrentes</h6>
        <p><strong>Les Pièges Clés :</strong> (1) Infectivité de l'ARN purifié : +ssARN (Groupe IV) = INFECTIEUX seul ; −ssARN (Groupe V) = NON INFECTIEUX seul. (2) Enzymes de lyse des phages : Holine = pores dans la membrane plasmique ; Endolysine = hydrolyse du peptidoglycane. (3) Rétrovirus (Groupe VI) : Transcriptase Inverse (RT) synthétise un dsADN à partir d'ARN.</p>
        <p><strong>✔ Questions Récurrentes :</strong> Les 6 étapes du cycle viral (comparer pénétration virus nu vs enveloppé) ; tableau des 7 groupes de Baltimore ; cycle lytique vs lysogène et mécanisme d'induction par les UV (RecA clive le répresseur cI).</p>
      </div>
    `
  }
];

const MICRO_AIRY_CSS = `
<style id="microbiologie-airy-course-style">
  #axe-summary-section .micro-course-block {
    line-height: 2.05 !important;
    letter-spacing: 0.015em;
    padding: 18px 8px;
  }
  #axe-summary-section .micro-course-block h4,
  #axe-summary-section .micro-course-block h5,
  #axe-summary-section .micro-course-block h6 {
    margin-top: 28px !important;
    margin-bottom: 14px !important;
    line-height: 1.55 !important;
  }
  #axe-summary-section .micro-course-block p {
    margin-top: 0 !important;
    margin-bottom: 20px !important;
    line-height: 2.05 !important;
  }
  #axe-summary-section .micro-course-block ul,
  #axe-summary-section .micro-course-block ol {
    margin-top: 10px !important;
    margin-bottom: 24px !important;
    padding-left: 26px !important;
  }
  #axe-summary-section .micro-course-block li {
    margin-bottom: 14px !important;
    line-height: 1.95 !important;
  }
  #axe-summary-section .micro-course-block .micro-table {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    margin: 26px 0 30px 0 !important;
    font-size: 0.95em;
  }
  #axe-summary-section .micro-course-block .micro-table th,
  #axe-summary-section .micro-course-block .micro-table td {
    padding: 13px 15px !important;
    border: 1px solid rgba(148, 163, 184, 0.28);
    line-height: 1.75 !important;
    vertical-align: top;
  }
  #axe-summary-section .micro-course-block .micro-table th {
    background: rgba(30, 58, 138, 0.35);
    font-weight: 700;
  }
</style>
`;

(function applyMicrobiologiePdfCourse() {
  if (!document.getElementById("microbiologie-airy-course-style")) {
    document.head.insertAdjacentHTML("beforeend", MICRO_AIRY_CSS);
  }

  function isMicroHubVisible() {
    const hub = document.getElementById("microbiologie-hub-screen");
    return !!(hub && hub.style.display !== "none");
  }

  function hideMicroSummaryWhileInHub() {
    const summaryEl = document.getElementById("axe-summary-section");
    if (summaryEl && isMicroHubVisible()) {
      summaryEl.style.display = "none";
    }
  }

  function syncMicrobiologieBranch() {
    const lists = [
      typeof BRANCHES !== "undefined" && Array.isArray(BRANCHES) ? BRANCHES : null,
      typeof branches !== "undefined" && Array.isArray(branches) ? branches : null
    ].filter(Boolean);

    lists.forEach((arr) => {
      const b = arr.find((item) => item && item.id === "microbiologie");
      if (b) b.axes = MICROBIOLOGIE_COURSE_AXES;
    });

    if (typeof currentBranch !== "undefined" && currentBranch && currentBranch.id === "microbiologie") {
      currentBranch.axes = MICROBIOLOGIE_COURSE_AXES;
      const axesList = document.getElementById("axes-list");
      if (axesList && typeof window.selectAxe === "function") {
        axesList.innerHTML = "";
        MICROBIOLOGIE_COURSE_AXES.forEach((axe, idx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = idx === 0 ? "axe-btn active" : "axe-btn";
          btn.textContent = axe.title;
          btn.onclick = () => window.selectAxe(idx, btn);
          axesList.appendChild(btn);
        });
      }
    }
  }

  function renderMicrobiologieAxeContent(index, forceShow = false) {
    const axe = MICROBIOLOGIE_COURSE_AXES[index];
    const summaryEl = document.getElementById("axe-summary-section");
    if (!axe || !summaryEl) return;

    summaryEl.innerHTML = `
      <h3>Résumé complet : ${axe.title}</h3>
      ${axe.content}
      <div id="sim-container"></div>
    `;
    if (typeof mountSimulator === "function") {
      mountSimulator(axe.sim, document.getElementById("sim-container"));
    }

    if (forceShow || !isMicroHubVisible()) {
      summaryEl.style.display = "block";
    } else {
      summaryEl.style.display = "none";
    }
  }

  document.addEventListener("click", (e) => {
    const card = e.target && e.target.closest ? e.target.closest(".micro-hub-card") : null;
    if (!card) return;
    const sec = card.getAttribute("data-sec");
    setTimeout(() => {
      if (sec === "cours") {
        renderMicrobiologieAxeContent(0, true);
      } else {
        hideMicroSummaryWhileInHub();
      }
    }, 0);
  });

  syncMicrobiologieBranch();

  const origOpenExplorer = typeof window.openExplorer === "function" ? window.openExplorer : null;
  if (origOpenExplorer && !window.__microOpenExplorerWrapped) {
    window.__microOpenExplorerWrapped = true;
    window.openExplorer = function (branch) {
      if (branch && branch.id === "microbiologie") {
        branch.axes = MICROBIOLOGIE_COURSE_AXES;
      }
      const res = origOpenExplorer.apply(this, arguments);
      if (branch && branch.id === "microbiologie") {
        syncMicrobiologieBranch();
        renderMicrobiologieAxeContent(0, false);
        hideMicroSummaryWhileInHub();
      }
      return res;
    };
  }

  const origSelectAxe = typeof window.selectAxe === "function" ? window.selectAxe : null;
  if (origSelectAxe && !window.__microSelectAxeWrapped) {
    window.__microSelectAxeWrapped = true;
    window.selectAxe = function (index, btnElement) {
      if (typeof currentBranch !== "undefined" && currentBranch && currentBranch.id === "microbiologie") {
        currentBranch.axes = MICROBIOLOGIE_COURSE_AXES;
      }
      const res = origSelectAxe.apply(this, arguments);
      if (typeof currentBranch !== "undefined" && currentBranch && currentBranch.id === "microbiologie") {
        renderMicrobiologieAxeContent(index, true);
      }
      return res;
    };
  }
})();